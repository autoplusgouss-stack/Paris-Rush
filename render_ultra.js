/* Paris Rush — Module Rendu Ultra (reflets bitume, particules, skidmarks, tunnels, lens flare, orage)
   À charger en dernier dans index.html (juste après ui_audio.js). Touche U : activer / désactiver en direct. */
(function(){
  let ULTRA = 1;
  try {
    const v = localStorage.getItem("prUltra");
    if (v !== null) ULTRA = v === "1" ? 1 : 0;
  } catch(e){}

  function setUltra(v){
    ULTRA = v ? 1 : 0;
    try { localStorage.setItem("prUltra", ULTRA ? "1" : "0"); } catch(e){}
  }

  /* ---- État interne & pool de particules (zéro allocation par frame) ---- */
  const MAXP = 220;
  const P = Array.from({length: MAXP}, () => ({on:0, k:0, x:0, y:0, vx:0, vy:0, r:0, a:0, life:0, max:1, col:""}));
  let pHead = 0;

  function spawnP(k, x, y, vx, vy, r, life, col){
    const p = P[pHead];
    pHead = (pHead + 1) % MAXP;
    p.on = 1; p.k = k; p.x = x; p.y = y; p.vx = vx; p.vy = vy;
    p.r = r; p.life = life; p.max = life; p.col = col;
  }

  const U = {
    lastDmg: 0,
    lastNear: 0,
    inTun: 0,
    tunOut: 0,
    hitPulse: 0,
    bolt: 0,
    boltX: 0.5,
    boltSeed: 1,
    boltCd: 7,
    skidList: [],
    segRef: null
  };

  function playerBox(){
    const CK = VIEW == 1;
    const PB = H - (TOUCH && innerHeight > innerWidth * 1.05 && !CK ? Math.min(innerHeight * .34, 300) / KS : 0);
    const c = CARS[ci], base = PSP[ci][pl.brk ? 1 : 0];
    const scl = c.u * (CD / PZ) * FX;
    const bw = Math.round(base.width * scl * 3 / (base._s || 3));
    const dh = Math.round(base.height * scl * 3 / (base._s || 3));
    const st = state == "race" ? ((keys.right ? 1 : 0) - (keys.left ? 1 : 0)) : 0;
    const pcx = Math.round(W / 2 + st * 4);
    return {CK, PB, bw, dh, pcx, st, c};
  }

  function thunderSnd(){
    if (!ac || !AU) return;
    try {
      const t = ac.currentTime, s = ac.createBufferSource();
      s.buffer = AU.nb;
      const fl = ac.createBiquadFilter();
      fl.type = "lowpass"; fl.frequency.setValueAtTime(170, t); fl.frequency.exponentialRampToValueAtTime(48, t + 1.6);
      const gg = ac.createGain();
      gg.gain.setValueAtTime(0.001, t);
      gg.gain.linearRampToValueAtTime(0.16, t + 0.12);
      gg.gain.exponentialRampToValueAtTime(0.0008, t + 1.8);
      s.connect(fl); fl.connect(gg); gg.connect(AU.m);
      s.start(t); s.stop(t + 1.85);
    } catch(e){}
  }

  /* ---- 1. Mise à jour physique des effets (particules, traces, tunnels, orage) ---- */
  const _updU = update;
  update = function(dt){
    _updU(dt);
    if (!ULTRA || !pl) return;

    if (segs !== U.segRef){
      U.segRef = segs;
      U.skidList.length = 0;
      for (let i = 0; i < MAXP; i++) P[i].on = 0;
      U.inTun = 0; U.tunOut = 0; U.lastDmg = pl.dmg || 0;
    }

    const pz = pl.pos + PZ, si = Math.floor(pz / SL), ps = segs[si];
    const {CK, PB, bw, dh, pcx, st, c} = playerBox();
    const v = Math.max(0, pl.v);

    /* Détection sortie de tunnel -> éblouissement progressif */
    const nowTun = ps && ps.tun ? 1 : 0;
    if (U.inTun && !nowTun && !NIGHT && WX != 2) U.tunOut = 1.0;
    U.inTun = nowTun;
    if (U.tunOut > 0) U.tunOut = Math.max(0, U.tunOut - dt * 1.45);
    if (U.hitPulse > 0) U.hitPulse = Math.max(0, U.hitPulse - dt * 2.4);

    /* Orage occasionnel sous la pluie */
    if (WX == 1 && state == "race"){
      U.boltCd -= dt;
      if (U.boltCd <= 0){
        U.bolt = 0.55;
        U.boltX = 0.15 + Math.random() * 0.7;
        U.boltSeed = Math.floor(Math.random() * 9999);
        U.boltCd = 9 + Math.random() * 14;
        thunderSnd();
      }
    }
    if (U.bolt > 0) U.bolt = Math.max(0, U.bolt - dt);

    /* Étincelles sur impact / collision */
    if (pl.dmg > U.lastDmg + 0.6 && state == "race"){
      const force = Math.min(1, (pl.dmg - U.lastDmg) / 14);
      U.hitPulse = Math.max(U.hitPulse, 0.35 + force * 0.55);
      const n = Math.round(14 + force * 24);
      for (let i = 0; i < n; i++){
        const ang = -Math.PI * (0.1 + Math.random() * 0.8);
        const spd = 120 + Math.random() * (260 + force * 240);
        spawnP(1, pcx + (Math.random() - 0.5) * bw * 0.8, PB - dh * (0.15 + Math.random() * 0.4),
          Math.cos(ang) * spd, Math.sin(ang) * spd - 60, 1.5 + Math.random() * 2,
          0.25 + Math.random() * 0.35, Math.random() < 0.35 ? "#ffffff" : (Math.random() < 0.5 ? "#ffe066" : "#ff7b1c"));
      }
    }
    U.lastDmg = pl.dmg;

    /* Frottement glissière / mur -> gerbe d'étincelles continue */
    const limR = MODE == 1 ? 1.02 : 1.32;
    if (state == "race" && v > 35 && Math.abs(pl.x) >= limR && !CK){
      const side = Math.sign(pl.x);
      for (let i = 0; i < 3; i++){
        spawnP(1, pcx + side * bw * 0.48, PB - dh * (0.15 + Math.random() * 0.25),
          -side * (70 + Math.random() * 160), -40 - Math.random() * 110,
          1.4 + Math.random() * 1.4, 0.18 + Math.random() * 0.22,
          Math.random() < 0.4 ? "#fff6cc" : "#ff8822");
      }
    }

    /* Drift / Frein à main / Gros freinage -> fumée volumétrique + traces de gomme */
    const drifting = state == "race" && v > 28 && (keys.hand || Math.abs(pl.drift || 0) > 0.055 || (keys.down && v > 95));
    if (drifting){
      if (ps && !ps._skid){
        ps._skid = [];
        U.skidList.push(ps);
        if (U.skidList.length > 180){
          const old = U.skidList.shift();
          if (old) old._skid = null;
        }
      }
      if (ps && ps._skid.length < 4){
        const hw = c.moto ? 0.015 : 0.105;
        ps._skid.push([pl.x - hw, pl.x + hw, keys.hand ? 0.52 : 0.34]);
      }
      if (!CK){
        const wheels = c.moto ? [0] : [-0.33, 0.33];
        for (const wx of wheels){
          if (Math.random() < 0.78){
            spawnP(2, pcx + wx * bw + (Math.random() - 0.5) * 8, PB - 4,
              -st * 45 + (Math.random() - 0.5) * 35, -18 - Math.random() * 35,
              bw * (0.07 + Math.random() * 0.06), 0.38 + Math.random() * 0.28,
              WX == 1 ? "205,215,230" : "228,228,234");
          }
        }
      }
    }

    /* Pluie -> éclaboussures d'eau derrière les pneus */
    if (WX == 1 && state == "race" && v > 38 && !CK){
      const wheels = c.moto ? [0] : [-0.36, 0.36];
      const rate = Math.min(1, v / 160);
      for (const wx of wheels){
        if (Math.random() < rate * 0.85){
          spawnP(3, pcx + wx * bw + (Math.random() - 0.5) * 10, PB - 2,
            wx * (55 + v * 0.35) + (Math.random() - 0.5) * 30, -35 - Math.random() * (45 + v * 0.25),
            bw * (0.045 + Math.random() * 0.055), 0.22 + Math.random() * 0.22,
            NIGHT ? "140,165,205" : "215,228,242");
        }
      }
    }

    /* Nitro & Retour de flamme -> braises lumineuses aux échappements */
    if ((NITROT > 0 || (typeof FEEL != "undefined" && FEEL.bf > 0)) && state == "race" && !CK){
      const pipes = (typeof EXH != "undefined" && EXH[ci]) ? EXH[ci] : [-0.24, 0.24];
      for (const e of pipes){
        for (let i = 0; i < (NITROT > 0 ? 2 : 1); i++){
          spawnP(4, pcx + e * bw + (Math.random() - 0.5) * 4, PB - dh * 0.11,
            (Math.random() - 0.5) * 45 - st * 30, 40 + Math.random() * 110,
            2 + Math.random() * 2.6, 0.14 + Math.random() * 0.16,
            NITROT > 0 ? (Math.random() < 0.5 ? "#7cf9ff" : "#3a8dff") : "#ff9b30");
        }
      }
    }

    /* Frôlage -> onde de choc subtile */
    if (typeof VW != "undefined"){
      if (VW.near > U.lastNear && state == "race" && !CK){
        spawnP(5, pcx, PB - dh * 0.5, 0, 0, bw * 0.4, 0.28, "#7cf9ff");
      }
      U.lastNear = VW.near;
    }

    /* Simulation des particules */
    for (let i = 0; i < MAXP; i++){
      const p = P[i];
      if (!p.on) continue;
      p.life -= dt;
      if (p.life <= 0){ p.on = 0; continue; }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      if (p.k == 1){ /* étincelles avec gravité + rebond */
        p.vy += 680 * dt;
        if (p.y > PB){ p.y = PB; p.vy *= -0.45; p.vx *= 0.8; }
      } else if (p.k == 2){ /* fumée de pneus */
        p.r += bw * 0.22 * dt;
        p.vy *= 0.94;
      } else if (p.k == 3){ /* eau */
        p.vy += 260 * dt;
        p.r += bw * 0.14 * dt;
      } else if (p.k == 5){ /* onde frôlage */
        p.r += bw * 2.8 * dt;
      }
    }
  };

  /* ---- 2. Ciel : halo parisien nocturne, rayons solaires, éclairs d'orage ---- */
  const _drawSkyU = drawSky;
  drawSky = function(bx){
    _drawSkyU(bx);
    if (!ULTRA) return;
    g.save();

    /* Halo de pollution lumineuse parisienne la nuit (fait ressortir la skyline) */
    if (NIGHT){
      g.globalCompositeOperation = "lighter";
      const gr = g.createLinearGradient(0, HZ - 140, 0, HZ + 10);
      gr.addColorStop(0, "rgba(40,30,90,0)");
      gr.addColorStop(0.65, "rgba(110,65,130,0.16)");
      gr.addColorStop(1, "rgba(255,155,75,0.24)");
      g.fillStyle = gr;
      g.fillRect(0, Math.max(0, HZ - 140), W, 150);
    } else if (WX == 0){
      /* Rayons solaires volumétriques (god rays) */
      const sx = FXS.x, sy = FXS.y;
      if (sx > -W * 0.2 && sx < W * 1.2){
        g.globalCompositeOperation = "lighter";
        for (let i = 0; i < 5; i++){
          const ang = 0.45 + i * 0.48 + Math.sin(T * 0.25 + i) * 0.04;
          const len = H * 0.65;
          const gr = g.createLinearGradient(sx, sy, sx + Math.cos(ang) * len, sy + Math.sin(ang) * len);
          gr.addColorStop(0, "rgba(255,244,200,0.10)");
          gr.addColorStop(1, "rgba(255,244,200,0)");
          g.fillStyle = gr;
          g.beginPath();
          g.moveTo(sx, sy);
          g.lineTo(sx + Math.cos(ang - 0.07) * len, sy + Math.sin(ang - 0.07) * len);
          g.lineTo(sx + Math.cos(ang + 0.07) * len, sy + Math.sin(ang + 0.07) * len);
          g.closePath();
          g.fill();
        }
      }
    }

    /* Éclair dans le ciel par temps de pluie */
    if (U.bolt > 0 && WX == 1){
      const fl = U.bolt > 0.42 ? 1 : (U.bolt > 0.26 && U.bolt < 0.34 ? 0.7 : U.bolt * 0.8);
      g.fillStyle = "rgba(200,220,255," + (fl * 0.28) + ")";
      g.fillRect(0, 0, W, HZ + 4);
      if (U.bolt > 0.25){
        let lx = W * U.boltX, ly = 0;
        g.strokeStyle = "rgba(235,245,255," + fl + ")";
        g.lineWidth = 2.4;
        g.shadowColor = "#99ccff";
        g.shadowBlur = 12;
        g.beginPath();
        g.moveTo(lx, ly);
        for (let k = 1; k <= 7; k++){
          lx += (hs(U.boltSeed + k * 19) - 0.5) * 44;
          ly = HZ * (k / 7);
          g.lineTo(lx, ly);
        }
        g.stroke();
      }
    }
    g.restore();
  };

  /* ---- 3. Surface de la route : skidmarks, flaques, reflets soleil & néons de tunnel ---- */
  /* tache ovale à bords doux posée sur la route */
  function pool(x, y, rx, ry, rgb, al, add){
    if (!(rx >= 1) || !(ry > 0.3)) return;
    g.save();
    if (add) g.globalCompositeOperation = "lighter";
    g.translate(x, y);
    g.scale(1, ry / rx);
    glow(0, 0, rx, rgb, al);
    g.restore();
  }

  function roadFX(s, k){
    if (!ULTRA || s.lod || s.n > 75) return;
    const y1 = Math.round(s.Y1) + 1, y2 = Math.round(s.Y2);
    if (y1 - y2 < 0.6) return;
    const a = s.sc1 * FX, b = s.sc2 * FX;
    const xAt1 = e => W / 2 + a * (e * RW - s.cx1);
    const xAt2 = e => W / 2 + b * (e * RW - s.cx2);

    /* Traces de gomme persistantes */
    if (s._skid){
      for (const sk of s._skid){
        const w = 0.036;
        g.fillStyle = "rgba(12,12,16," + (sk[2] * Math.max(0.15, 1 - s.n / 60)) + ")";
        for (let t = 0; t < 2; t++){
          const e = sk[t];
          P4(xAt1(e - w), y1, xAt1(e + w), y1, xAt2(e + w), y2, xAt2(e - w), y2, g.fillStyle);
        }
      }
    }

    /* Nappes lumineuses des néons sur le bitume des tunnels (taches ovales adoucies) */
    if (s.tun && s.i % 5 === 0){
      const al = Math.max(0, 0.3 * (1 - s.n / 55));
      if (al > 0.01) pool((xAt1(0) + xAt2(0)) / 2, (y1 + y2) / 2, (xAt1(0.82) - xAt1(-0.82)) / 2, (y1 - y2) * 1.8, "255,228,165", al, 1);
    }

    /* Flaques d'eau miroitantes sous la pluie (ovales aux bords fondus) */
    if (WX == 1 && !s.tun && s.n < 52){
      const h = hs(s.i * 13 + 7);
      if (h < 0.24){
        const cx = (hs(s.i * 31 + 3) - 0.5) * 1.45, hw = 0.16 + hs(s.i * 17) * 0.22;
        pool((xAt1(cx) + xAt2(cx)) / 2, (y1 + y2) / 2, (xAt1(cx + hw) - xAt1(cx - hw)) / 2, (y1 - y2) * 1.5, NIGHT ? "95,120,175" : "205,220,238", NIGHT ? 0.3 : 0.34, 0);
      }
    }

    /* Reflet spéculaire du soleil sur le bitume sec */
    if (!NIGHT && WX == 0 && !s.tun && s.n < 46){
      const sunOff = (FXS.x - W / 2) / Math.max(1, W * 0.65);
      if (Math.abs(sunOff) < 1.1){
        const al = Math.max(0, 0.055 * (1 - s.n / 46));
        P4(xAt1(sunOff - 0.35), y1, xAt1(sunOff + 0.35), y1, xAt2(sunOff + 0.35), y2, xAt2(sunOff - 0.35), y2, "rgba(255,240,195," + al + ")");
      }
    }
  }

  const _periTexU = periTex;
  periTex = function(s, k){ _periTexU(s, k); roadFX(s, k); };
  const _cityTexU = cityTex;
  cityTex = function(s, k){ _cityTexU(s, k); roadFX(s, k); };

  /* ---- 4. Reflets lumineux des lampadaires, feux tricolores et voitures IA sur le bitume ---- */
  const _drawSegU = drawSeg;
  drawSeg = function(s, k){
    _drawSegU(s, k);
    if (!ULTRA || s.lod || s.n > 45) return;

    const wet = WX == 1 ? 1 : 0;
    const pw = s.sc1 * FX;

    /* Flaques de lumière des lampadaires et feux tricolores sur la route */
    if (NIGHT || wet){
      g.save();
      g.globalCompositeOperation = "lighter";
      if (s.lt){
        const r = red(s.lt), col = r ? "255,45,30" : "55,255,110";
        const rx = Math.max(12, 420 * pw), ry = Math.max(4, rx * 0.22);
        const y = s.Y1;
        for (const sd of [-1, 1]){
          const xc = s.X1c + sd * 0.85 * RW * pw;
          g.save();
          g.translate(xc, y);
          g.scale(1, ry / rx);
          glow(0, 0, rx, col, NIGHT ? (wet ? 0.38 : 0.24) : 0.16);
          g.restore();
        }
      }
      if (NIGHT){
        for (const p of s.spr){
          if (p.c === PLAMP || p.c === SP.lamp){
            const xc = s.X1c + p.o * 0.72 * RW * pw;
            const rx = Math.max(10, 480 * pw), ry = Math.max(3, rx * 0.2);
            g.save();
            g.translate(xc, s.Y1);
            g.scale(1, ry / rx);
            glow(0, 0, rx, "255,195,115", wet ? 0.28 : 0.16);
            g.restore();
          }
        }
      }

      /* Reflets des feux arrière des voitures IA sur le bitume mouillé / nocturne */
      for (const c of s.cars){
        if (c.gh) continue;
        const pc = (c.z % SL) / SL, sc = s.sc1 + (s.sc2 - s.sc1) * pc;
        const dw = c.spr.c.width * c.spr.u * sc * FX;
        if (dw < 10) continue;
        const xc = s.X1c + (s.X2c - s.X1c) * pc + c.off * RW * sc * FX;
        const Y = s.Y1 + (s.Y2 - s.Y1) * pc;
        const intense = (c.br ? 0.42 : 0.22) * (wet ? 1.35 : 1);
        g.save();
        g.translate(xc, Y + dw * 0.08);
        g.scale(1, 0.28);
        glow(0, 0, dw * 0.78, "255,40,25", Math.min(0.65, intense));
        g.restore();
      }
      g.restore();
    }
  };

  /* ---- 5. Effets sur la voiture du joueur, particules, lens flare, bloom sortie tunnel ---- */
  const _wxDrawU = wxDraw;
  wxDraw = function(CK){
    if (ULTRA && pl && state != "menu"){
      const {PB, bw, dh, pcx} = playerBox();
      const pz = pl.pos + PZ, ps = segs[Math.floor(pz / SL)];
      const wet = WX == 1 ? 1 : 0;

      g.save();
      if (!CK){
        /* Reflet des feux stop / Nitro sur le bitume directement sous la voiture */
        if (NIGHT || wet || (ps && ps.tun) || NITROT > 0){
          g.globalCompositeOperation = "lighter";
          const yRef = PB + dh * 0.04;
          const col = NITROT > 0 ? "70,190,255" : "255,40,25";
          const al = NITROT > 0 ? 0.45 : (pl.brk ? 0.48 : 0.24) * (wet ? 1.3 : 1);
          g.save();
          g.translate(pcx, yRef);
          g.scale(1, 0.24);
          glow(0, 0, bw * 0.85, col, Math.min(0.7, al));
          g.restore();
        }

        /* Balayage lumineux des néons sur la carrosserie dans les tunnels */
        if (ps && ps.tun){
          const phase = ((pz / SL) % 5) / 5;
          const sy = PB - dh * (1 - phase);
          g.globalCompositeOperation = "lighter";
          const gr = g.createLinearGradient(0, sy - dh * 0.16, 0, sy + dh * 0.16);
          gr.addColorStop(0, "rgba(255,235,180,0)");
          gr.addColorStop(0.5, "rgba(255,235,180,0.22)");
          gr.addColorStop(1, "rgba(255,235,180,0)");
          g.fillStyle = gr;
          g.fillRect(pcx - bw * 0.44, Math.max(PB - dh, sy - dh * 0.16), bw * 0.88, dh * 0.32);
        }

        /* Reflet des gyrophares Police sur la carrosserie */
        if (pol.on || POLICE){
          const f = Math.floor(T * 7) % 2;
          g.globalCompositeOperation = "lighter";
          glow(pcx + (f ? -bw * 0.35 : bw * 0.35), PB - dh * 0.45, bw * 0.55, f ? "60,130,255" : "255,45,45", 0.26);
        }
      }

      /* Rendu des particules (fumée, eau, étincelles, braises, onde frôlage) */
      g.globalCompositeOperation = "source-over";
      for (let i = 0; i < MAXP; i++){
        const p = P[i];
        if (!p.on) continue;
        const f = p.life / p.max;
        if (p.k == 2 || p.k == 3){ /* fumée / éclaboussures */
          const al = f * (p.k == 2 ? 0.34 : 0.28);
          const gr = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
          gr.addColorStop(0, "rgba(" + p.col + "," + al + ")");
          gr.addColorStop(1, "rgba(" + p.col + ",0)");
          g.fillStyle = gr;
          g.fillRect(p.x - p.r, p.y - p.r, p.r * 2, p.r * 2);
        } else if (p.k == 1 || p.k == 4){ /* étincelles & braises */
          g.save();
          g.globalCompositeOperation = "lighter";
          g.strokeStyle = p.col;
          g.globalAlpha = Math.min(1, f * 1.4);
          g.lineWidth = p.r;
          g.lineCap = "round";
          g.beginPath();
          g.moveTo(p.x, p.y);
          g.lineTo(p.x - p.vx * 0.032, p.y - p.vy * 0.032);
          g.stroke();
          g.restore();
        } else if (p.k == 5){ /* onde de choc frôlage */
          g.save();
          g.globalCompositeOperation = "lighter";
          g.strokeStyle = "rgba(124,249,255," + (f * 0.45) + ")";
          g.lineWidth = 2.5 * f;
          g.beginPath();
          g.ellipse(p.x, p.y, p.r, p.r * 0.42, 0, 0, 7);
          g.stroke();
          g.restore();
        }
      }

      /* Lens Flare cinéma du soleil (jour ensoleillé hors tunnel) */
      if (!NIGHT && WX == 0 && !(ps && ps.tun)){
        const sx = FXS.x, sy = FXS.y;
        if (sx > 0 && sx < W && sy > 0 && sy < HZ + 20){
          g.globalCompositeOperation = "lighter";
          /* Trait anamorphique horizontal */
          const ag = g.createLinearGradient(sx - W * 0.28, sy, sx + W * 0.28, sy);
          ag.addColorStop(0, "rgba(255,230,170,0)");
          ag.addColorStop(0.5, "rgba(255,244,210,0.22)");
          ag.addColorStop(1, "rgba(255,230,170,0)");
          g.fillStyle = ag;
          g.fillRect(sx - W * 0.28, sy - 2, W * 0.56, 4);
          /* Anneaux bokeh le long de l'axe optique */
          const cx = W / 2, cy = H * 0.52;
          for (const [t, r, rgb, al] of [[0.45, 22, "255,220,150", 0.14], [0.85, 11, "140,210,255", 0.12], [1.35, 34, "255,180,120", 0.09]]){
            const fx = sx + (cx - sx) * t, fy = sy + (cy - sy) * t;
            glow(fx, fy, r, rgb, al);
          }
        }
      }

      /* Effet Nitro Warp (rayons périphériques bleus) */
      if (NITROT > 0 && state == "race"){
        g.globalCompositeOperation = "lighter";
        const k = Math.min(1, NITROT);
        const cx = W / 2, cy = HZ + H * 0.08;
        g.strokeStyle = "rgba(100,220,255," + (0.28 * k) + ")";
        g.lineWidth = 2.2;
        g.beginPath();
        const f = Math.floor(T * 36);
        for (let i = 0; i < 26; i++){
          const an = hs(i * 19 + f * 3) * 6.283;
          const r0 = W * (0.34 + hs(i * 7 + f) * 0.15);
          const r1 = r0 + W * 0.16;
          g.moveTo(cx + Math.cos(an) * r0, cy + Math.sin(an) * r0 * 0.65);
          g.lineTo(cx + Math.cos(an) * r1, cy + Math.sin(an) * r1 * 0.65);
        }
        g.stroke();
      }

      /* Éblouissement de sortie de tunnel (Eye Adaptation) */
      if (U.tunOut > 0){
        const a = U.tunOut * U.tunOut * 0.65;
        g.globalCompositeOperation = "lighter";
        g.fillStyle = "rgba(255,248,225," + a + ")";
        g.fillRect(0, 0, W, H);
      }

      /* Flash rouge discret sur les chocs */
      if (U.hitPulse > 0){
        const gr = g.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.85);
        gr.addColorStop(0, "rgba(255,30,20,0)");
        gr.addColorStop(1, "rgba(255,30,20," + (U.hitPulse * 0.48) + ")");
        g.fillStyle = gr;
        g.fillRect(0, 0, W, H);
      }
      g.restore();
    }
    _wxDrawU(CK);
  };

  /* ---- 6. Raccourci touche U + bouton dans les options / pause ---- */
  addEventListener("keydown", e => {
    if (e.code === "KeyU" && !e.repeat){
      setUltra(!ULTRA);
      if (typeof refreshOpt === "function") refreshOpt();
      if (state === "race" || state === "count") msg("RENDU ULTRA : " + (ULTRA ? "ON" : "OFF"), 1.5);
    }
  });

  if (typeof optHTML === "function"){
    const _optH = optHTML, _refO = refreshOpt, _optB = optBind;
    optHTML = function(){
      return _optH() + "<button class='b' id='o_ul'>RENDU ULTRA : " + (ULTRA ? "OUI" : "NON") + "</button>";
    };
    refreshOpt = function(){
      _refO();
      const b = document.getElementById("o_ul");
      if (b) b.textContent = "RENDU ULTRA : " + (ULTRA ? "OUI" : "NON");
    };
    optBind = function(){
      _optB();
      const b = document.getElementById("o_ul");
      if (b) b.onclick = e => { e.stopPropagation(); setUltra(!ULTRA); refreshOpt(); };
    };
  }
})();
