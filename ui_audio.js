/* Paris Rush — interface et audio : menus, HUD, BD, sauvegarde, garage, défis, classement, partage, son.
   Chargé en dernier (lance le jeu). */
addEventListener("resize",rs);addEventListener("orientationchange",()=>setTimeout(rs,250));

const FONT="'Press Start 2P',monospace";
function setNight(v){NIGHT=v;try{localStorage.setItem("prNight",v?"1":"0")}catch(e){}if(state!="menu"){const pk=NIGHT?"n":"d";if(!PRE[pk]){PRE[pk]=1;["h1","h2","a","l","v","g","b"].forEach(k=>mips(texOf(k)))}}}
function setView(v){VIEW=v;try{localStorage.setItem("prView",String(v))}catch(e){}}
function setTraf(v){TRAF=v;try{localStorage.setItem("prTraf",String(v))}catch(e){}if(pl&&(state=="pause"||state=="race"||state=="count")){spawnCars(true);spawnOC()}}
function optHTML(){return "<button class='b' id='o_au'>GAZ AUTO : "+(AUTO?"OUI":"NON")+"</button><button class='b' id='o_nt'>"+(NIGHT?"MODE : NUIT":"MODE : JOUR")+"</button><button class='b' id='o_vw'>VUE : "+(VIEW?"COCKPIT":"ARRIÈRE")+"</button><button class='b' id='o_tf'>TRAFIC : "+TRN[TRAF]+"</button><button class='b' id='o_wx'>MÉTÉO : "+WXN[WXS]+"</button><button class='b' id='o_rs'>RÉSOLUTION : "+(QF()==2?"UHD":"HD")+"</button>"+(TOUCH||document.fullscreenEnabled?"<button class='b' id='o_fs'>PLEIN ÉCRAN</button>":"")}
function refreshOpt(){const s=(id,t)=>{const b=document.getElementById(id);if(b)b.textContent=t};s("o_au","GAZ AUTO : "+(AUTO?"OUI":"NON"));s("o_nt",NIGHT?"MODE : NUIT":"MODE : JOUR");s("o_vw","VUE : "+(VIEW?"COCKPIT":"ARRIÈRE"));s("o_tf","TRAFIC : "+TRN[TRAF]);s("o_rs","RÉSOLUTION : "+(QF()==2?"UHD":"HD"));s("o_wx","MÉTÉO : "+WXN[WXS])}
function optBind(){const B=(id,f)=>{const b=document.getElementById(id);if(b)b.onclick=e=>{e.stopPropagation();f();refreshOpt()}};B("o_au",()=>setAuto(!AUTO));B("o_nt",()=>setNight(!NIGHT));B("o_vw",()=>setView(VIEW?0:1));B("o_tf",()=>setTraf((TRAF+1)%5));B("o_rs",()=>{QR=QF()==2?1:2;try{localStorage.setItem("prRes",String(QR))}catch(e){}location.reload()});B("o_wx",()=>{setWx((WXS+1)%4);refreshOpt()});B("o_fs",fsGo)}
function polBest(i){try{return +(localStorage.getItem("prPol"+i)||0)}catch(e){return 0}}
function policeMenu(){POLICE=0;state="menu";ov.style.display="flex";ov.onclick=null;const ok=stars()>=UNLPOL;
 ov.innerHTML="<h1>🚓 MODE POLICE</h1><figure class='ill ill2'><img src='"+imgD("ill/pol.webp")+"' alt='' onerror=\"this.parentNode.style.display='none'\"></figure><p>"+(ok?"PRENDS LE VOLANT DE L’INTERCEPTOR ET STOPPE LES CHAUFFARDS : PERCUTE-LES AVANT LA FIN DU CHRONO.":"🔒 MODE VERROUILLÉ : "+UNLPOL+" ★ REQUISES (TU EN AS "+stars()+").")+"</p><div class='ml'>"+CHASES.map((c,i)=>"<button class='card mi pc' data-i='"+i+"' "+(ok?"":"disabled")+"><b>"+String(i+1).padStart(2,"0")+" • "+c.t+"</b><small>"+c.d+"</small><small>"+c.hp+" IMPACTS • "+fmt(c.time)+(c.night?" • DE NUIT":"")+"</small><span class='md'>"+(MEDN[polBest(i)]||"☆")+"</span></button>").join("")+"</div><button class='b' id='pbk'>◀ MISSIONS</button>";
 ov.querySelectorAll(".pc").forEach(b=>b.onclick=()=>policeStart(+b.dataset.i));document.getElementById("pbk").onclick=missionMenu}

function policeHud(){if(!POLICE||!FUG)return;const d=Math.max(0,Math.round((FUG.z-(pl.pos+PZ))/SL*SEGM));return "CHAUFFARD "+(d>0?d+" M":"AU CONTACT")+" • IMPACTS "+(CHASES[PCH].hp-FUG.hp)+"/"+CHASES[PCH].hp}
function policeEnd(win,why){if(state!="race")return;state="done";const C=CHASES[PCH],tot=raceT;let html,rows=[];if(POLICE_N){setNight(0);POLICE_N=0}
 if(win){const m=tot<=C.time*.4?3:tot<=C.time*.62?2:1,old=polBest(PCH);try{if(m>old)localStorage.setItem("prPol"+PCH,String(m))}catch(e){}const prime=250+[0,0,150,350][m];CASH+=prime;saveEco();
  html="<h1>🚓 CHAUFFARD INTERPELLÉ !</h1>"+policeBD(1)+"<p style='font-size:9px;color:#fff'>ARRESTATION EN <b style='font-size:20px;color:#ffd23f'>"+fmt(tot)+"</b><br><br>"+MEDN[m]+" "+(m==3?"OR":m==2?"ARGENT":"BRONZE")+" • OR SI ≤ "+fmt(C.time*.4)+" • ARGENT SI ≤ "+fmt(C.time*.62)+"</p><div class='eco'><h2>💶 PRIME D’INTERPELLATION</h2><table class='dv'><tr><td>PRIME</td><td class='pos'>+"+eur(prime)+"</td></tr><tr class='tt'><td>CAGNOTTE</td><td>"+eur(CASH)+"</td></tr></table></div>"}
 else html="<h1>🚨 IL S’EST ÉCHAPPÉ</h1>"+policeBD(0)+"<p>"+(why||"LE CHRONO EST À ZÉRO.")+"</p>";
 ov.style.display="flex";ov.innerHTML=html+BT;bdDraw();document.getElementById("r1").onclick=()=>policeStart(PCH);document.getElementById("r3").onclick=policeMenu;document.getElementById("r2").onclick=()=>{POLICE=0;menu()}}
function policeBD(win){const C=CHASES[PCH],fs=aiSpr(C.spr[0],C.spr[1]),P=[];
 if(win){P.push(()=>{scene("peri",NIGHT);speedL(1);carPic(80,150,80,NI(fs.c,.7));carPic(170,152,92,POLP[Math.floor(Date.now()/250)%2][0]);burst(125,118,16,"#ffd23f");sfx("BAM !",125,122,10);caption("IMPACT !",4,4,60)});
  P.push(()=>{scene("police",true);person(70,94,2.1,"max","cuffed");person(150,94,2.1,"driver","point");bubble("TERMINUS. LES MAINS SUR LE CAPOT !",120,14,114,160,62);caption("INTERPELLATION",4,4,90)});
  P.push(()=>{scene("city",NIGHT);person(80,94,2.1,"cop","give");person(160,94,2.1,"driver","up");PROP.money(120,150,1.4);bubble("BEAU TRAVAIL, COLLÈGUE !",10,16,96,70,62)})}
 else{P.push(()=>{scene("peri",NIGHT);carPic(120,140,46,NI(fs.c,.7));carPic(120,156,96,POLP[0][0]);sfx("TROP TARD...",120,40,10,"#ff3838");caption("IL DISPARAÎT AU LOIN",4,4,120)});
  P.push(()=>{scene("police",true);person(120,94,2.1,"driver","shrug");bubble("LA PROCHAINE FOIS, JE NE LE LÂCHE PAS !",60,16,120,120,62)})}
 BDQ=P;return "<div class='bd'>"+P.map((_,i)=>"<canvas class='bdp' width='480' height='320' data-i='"+i+"'></canvas>").join("")+"</div>"}
function setCol(i,k){PCOL[i]=k;try{localStorage.setItem("prCol"+i,k)}catch(e){}PSP[i]=[CARS[i].mk(0,k),CARS[i].mk(1,k)]}
function honk(){if(!ac||!AU)return;try{const t=ac.currentTime,f=330+Math.random()*120,gg=ac.createGain(),fl=ac.createBiquadFilter();fl.type="lowpass";fl.frequency.value=1600;gg.gain.setValueAtTime(0,t);gg.gain.linearRampToValueAtTime(.035,t+.02);gg.gain.setValueAtTime(.035,t+.28);gg.gain.linearRampToValueAtTime(0,t+.34);
 if(Math.random()<.5){gg.gain.setValueAtTime(0,t+.42);gg.gain.linearRampToValueAtTime(.035,t+.44);gg.gain.setValueAtTime(.035,t+.62);gg.gain.linearRampToValueAtTime(0,t+.68)}
 for(const k of[1,1.26]){const o=ac.createOscillator();o.type="square";o.frequency.value=f*k;o.connect(fl);o.start(t);o.stop(t+.72)}fl.connect(gg);gg.connect(AU.m)}catch(e){}}
const keyMap={ArrowUp:"up",KeyW:"up",KeyZ:"up",ArrowDown:"down",KeyS:"down",ArrowLeft:"left",KeyA:"left",KeyQ:"left",ArrowRight:"right",KeyD:"right",Space:"hand"};
addEventListener("keydown",e=>{const k=keyMap[e.code];if(k){keys[k]=1;e.preventDefault()}if(e.code=="KeyR"&&state!="menu")start(ci,MI);if(e.code=="KeyN")setNight(!NIGHT);if(e.code=="KeyV")setView(VIEW?0:1);if(e.code=="KeyT")setTraf((TRAF+1)%5);if(state=="menu"||state=="pause")refreshOpt();if(e.code=="Escape"){if(state=="race"||state=="count")pauseGame();else if(state=="pause")resumeGame();else menu()}});
addEventListener("keyup",e=>{const k=keyMap[e.code];if(k)keys[k]=0});
const tc=document.getElementById("tc"),pzb=document.getElementById("pz"),TK=["left","right","up","down","hand"];
function tUpd(e){if(e.cancelable)e.preventDefault();if(ac&&ac.state=="suspended")ac.resume();const on={};for(const t of e.touches){const el=document.elementFromPoint(t.clientX,t.clientY),b=el&&el.closest&&el.closest("#tc button[data-k]");if(b)on[b.dataset.k]=1}for(const k of TK)keys[k]=on[k]?1:0;tc.querySelectorAll("button[data-k]").forEach(b=>b.classList.toggle("on",!!on[b.dataset.k]))}
["touchstart","touchmove","touchend","touchcancel"].forEach(ev=>tc.addEventListener(ev,tUpd,{passive:false}));
tc.querySelectorAll("button[data-k]").forEach(b=>{const k=b.dataset.k;b.addEventListener("mousedown",e=>{keys[k]=1});["mouseup","mouseleave"].forEach(ev=>b.addEventListener(ev,()=>keys[k]=0))});
pzb.addEventListener("click",e=>{e.preventDefault();e.stopPropagation();pauseGame()});setInterval(()=>{const on=(state=="race"||state=="count");document.body.classList.toggle("dkm",on&&!document.body.classList.contains("touch"))},150);addEventListener("keydown",e=>{if(e.repeat)return;const k=e.key.toLowerCase();if(k=="m"||k=="p"){if(state=="race"||state=="count")pauseGame();else if(state=="pause")resumeGame()}});const vwb=document.getElementById("vw");vwb.addEventListener("click",e=>{e.preventDefault();setView(VIEW?0:1)});
let pzPrev="race",uiShown="";function uiSync(){const v=(TOUCH&&pl&&(state=="race"||state=="count"))?"1":"0";if(v!=uiShown){uiShown=v;tc.style.display=v=="1"?"flex":"none";pzb.style.display=v=="1"?"block":"none";vwb.style.display=v=="1"?"block":"none";if(v=="0"){for(const k of TK)keys[k]=0;tc.querySelectorAll("button").forEach(b=>b.classList.remove("on"))}}}
function shutter(){if(!ac)return;try{const n=Math.floor(ac.sampleRate*.12),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,3)*(i<n*.35||i>n*.5?1:.2);const s=ac.createBufferSource(),gg=ac.createGain();s.buffer=b;gg.gain.value=.35;s.connect(gg);gg.connect(ac.destination);s.start()}catch(e){}}
function vib(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
function fsGo(){const d=document.documentElement;try{const r=(d.requestFullscreen||d.webkitRequestFullscreen).call(d);if(r&&r.then)r.then(()=>{try{screen.orientation.lock("landscape").catch(()=>{})}catch(e){}},()=>{})}catch(e){}}
function setAuto(v){AUTO=v;try{localStorage.setItem("prAuto",v?"1":"0")}catch(e){}document.body.classList.toggle("auto",AUTO)}
function pauseGame(){if(state!="race"&&state!="count")return;pzPrev=state;state="pause";if(gn)gn.gain.value=0;if(gn2)gn2.gain.value=0;ov.style.display="flex";ov.onclick=null;
ov.innerHTML="<div class='pm'><h1>PAUSE</h1><div class='pmi'>MISSION "+String(MI+1).padStart(2,"0")+" • "+MIS[MI].t+"<br><span>"+CARS[ci].nm+" • "+fmt(raceT)+"</span></div><div class='pmb'><button class='b' id='p1'>▶ REPRENDRE"+(TOUCH?"":"<kbd>ÉCHAP / M</kbd>")+"</button><button class='b' id='p2'>↻ RECOMMENCER"+(TOUCH?"":"<kbd>R</kbd>")+"</button><button class='b' id='p3'>☰ MISSIONS</button><button class='b' id='p4'>🚗 VOITURE</button></div><div class='pmh'>RÉGLAGES</div><div class='opts'>"+optHTML()+"</div>"+(TOUCH?"":"<div class='keys'><span><kbd>← →</kbd>TOURNER</span><span><kbd>↑</kbd>GAZ</span><span><kbd>↓</kbd>FREIN</span><span><kbd>ESPACE</kbd>FREIN À MAIN</span><span><kbd>N</kbd>NUIT</span><span><kbd>V</kbd>VUE</span><span><kbd>T</kbd>TRAFIC</span><span><kbd>O</kbd>MÉTÉO</span><span><kbd>H</kbd>KLAXON</span><span><kbd>B</kbd>NITRO</span><span><kbd>X</kbd>FANTÔME</span></div>")+"</div>";
document.getElementById("p1").onclick=resumeGame;document.getElementById("p2").onclick=()=>start(ci,MI);document.getElementById("p3").onclick=missionMenu;document.getElementById("p4").onclick=menu;optBind()}
function resumeGame(){if(state!="pause")return;ov.style.display="none";state=pzPrev;last=performance.now()}
document.addEventListener("visibilitychange",()=>{if(document.hidden)pauseGame()});
function best(i,mi){try{return localStorage.getItem("pr4"+i+"_"+mi)}catch(e){return null}}
function msg(t,u=1.6){toast={t,u}}
let ac,osc,gn,os2,gn2;function initSnd(){if(ac)return;try{ac=new(window.AudioContext||window.webkitAudioContext)();osc=ac.createOscillator();osc.type="square";const f=ac.createBiquadFilter();f.type="lowpass";f.frequency.value=650;gn=ac.createGain();gn.gain.value=0;osc.connect(f);f.connect(gn);gn.connect(ac.destination);osc.start();os2=ac.createOscillator();os2.type="square";const f2=ac.createBiquadFilter();f2.type="lowpass";f2.frequency.value=1400;gn2=ac.createGain();gn2.gain.value=0;os2.connect(f2);f2.connect(gn2);gn2.connect(ac.destination);os2.start()}catch(e){ac=null}}
function title(){state="menu";ov.style.display="flex";ov.innerHTML="<div class='logo'>PARIS<br>RUSH</div><div class='sub'>BASTILLE ➜ CHAMPS-ÉLYSÉES • PÉRIPHÉRIQUE<br>PÉRIPH’ • A1 ROISSY • JOUR / NUIT • COCKPIT</div>"+dailyBanner()+"<div class='blink'>INSERT COIN</div><div class='tiny'>OU TAPE N’IMPORTE OÙ : MODE HISTOIRE</div><div class='tiny'>© 2026 PARIS RUSH CO. • CREDIT 01</div>";const go=(e,dly)=>{ov.onclick=null;removeEventListener("keydown",go);initSnd();try{ac&&ac.resume&&ac.resume()}catch(e){}if(dly===1){window._intro=1;dailyOpen();return}if(dly===2){window._intro=1;rushOpen();return}if(!window._intro){window._intro=1;introBD(menu)}else menu()};setTimeout(()=>{ov.onclick=go;addEventListener("keydown",go);const b=document.getElementById("dlyb");if(b)b.onclick=e=>{e.stopPropagation();go(e,1)};const b2=document.getElementById("rshb");if(b2)b2.onclick=e=>{e.stopPropagation();go(e,2)}},60)}
function carImg(i){return PSP[i][0].toDataURL()}
function carImgSt(i){return "width:72%;display:block;margin:6px auto 10px;image-rendering:pixelated"}
function menu(){POLICE=0;FUG=null;state="menu";ov.style.display="flex";ov.onclick=null;const L=["SPEED","ACCEL","GRIP","ARMOR"];
ov.innerHTML="<h1>CHOISIS TA VOITURE</h1><p>CHOISIS TA VOITURE ET SA COULEUR • "+stars()+" / "+MIS.length*3+" ★</p><div class='cards'>"+CARS.map((c,i)=>c.hid?"":"<div class='card"+(unlocked(i)?"":" lock")+"' role='button' tabindex='0' data-i='"+i+"'>"+(unlocked(i)?"":"<div class='lk'>🔒<br>"+UNL[i]+" ★ REQUISES<br><small>TU EN AS "+stars()+"</small><small>GAGNE DES MÉDAILLES EN MISSION</small></div>")+"<img id='pv"+i+"' src='"+carImg(i)+"' alt='' style='"+carImgSt(i)+"'><b>"+c.nm+"</b><small>"+c.sub+"</small>"+c.s.map((v,j)=>"<div class='bar'><span>"+L[j]+"</span><i><s style='width:"+v*20+"%'></s></i></div>").join("")+"<div class='cr'>"+c.cols.map(k=>"<button class='cs"+(k==PCOL[i]?" sel":"")+"' data-i='"+i+"' data-c='"+k+"' style='background:"+k+"' aria-label='Couleur'></button>").join("")+"</div></div>").join("")+"</div><div><button class='b' id='gar0'>🛠 GARAGE & COMPÉTENCES • "+eur(CASH)+"</button></div><div class='opts'>"+optHTML()+"</div><p class='tiny' style='margin-top:6px'>"+(TOUCH?"◀ ▶ À GAUCHE : TOURNER • GAZ / FREIN À DROITE • II : PAUSE<br>TÉLÉPHONE À L’HORIZONTALE CONSEILLÉ":"← → TOURNER • ↑ GAZ • ↓ FREIN • ESPACE : FREIN À MAIN<br>R : RETRY • M / ÉCHAP : MENU • N : NUIT • V : VUE • T : TRAFIC • O : MÉTÉO • H : KLAXON • B : NITRO • X : FANTÔME")+"</p>";
ov.querySelectorAll(".cs").forEach(b=>b.onclick=e=>{e.stopPropagation();const i=+b.dataset.i;setCol(i,b.dataset.c);const im=document.getElementById("pv"+i);im.src=carImg(i);im.style.cssText=carImgSt(i);ov.querySelectorAll(".cs[data-i='"+i+"']").forEach(x=>x.classList.toggle("sel",x===b))});
{const gb=document.getElementById("gar0");if(gb)gb.onclick=()=>garage(menu)}ov.querySelectorAll(".card").forEach(b=>{const go=()=>{if(!unlocked(+b.dataset.i)){b.classList.remove("shk");void b.offsetWidth;b.classList.add("shk");return}initSnd();ci=+b.dataset.i;missionMenu()};b.onclick=go;b.onkeydown=e=>{if(e.key=="Enter"||e.key==" ")go()}});
optBind()}
function missionMenu(){POLICE=0;FUG=null;if(ci==PCI)ci=0;state="menu";ov.style.display="flex";ov.onclick=null;ov.innerHTML="<h1>CHOISIS TA MISSION</h1><p>"+stars()+" / "+MIS.length*3+" ★ • "+CARS[ci].nm+" • PÉRIPHÉRIQUE ET AVENUES : DONNÉES OPENSTREETMAP</p><div class='ml'>"+MIS.map((m,i)=>{const b=best(ci,i),d=misKm(i).toFixed(1).replace(".",",")+" KM";return"<button class='card mi' data-i='"+i+"' style=\"--th:url('"+illSrc(i,1)+"')\"><b>"+String(i+1).padStart(2,"0")+" • "+m.t+"</b><small>"+m.sub+"</small><small>"+d+" • BEST "+(b?fmt(+b):"--:--")+"</small><span class='md'>"+(MEDN[medGet(i)]||"☆")+"</span></button>"}).join("")+"</div><div><button class='b' id='bk'>◀ VOITURE</button><button class='b' id='bi'>🎬 INTRO</button><button class='b' id='bpol'>🚓 MODE POLICE"+(stars()>=UNLPOL?"":" 🔒 "+UNLPOL+"★")+"</button>"+(allDone()?"<button class='b' id='bf'>🏆 LA FIN</button>":"")+"</div>";ov.querySelectorAll(".mi").forEach(b=>b.onclick=()=>briefing(+b.dataset.i));document.getElementById("bk").onclick=menu;document.getElementById("bi").onclick=()=>introBD(missionMenu);document.getElementById("bpol").onclick=policeMenu;{const bf=document.getElementById("bf");if(bf)bf.onclick=()=>outroBD(missionMenu)}}
function briefing(mi){const m=MIS[mi];let det;if(mi){const r=resolve(m);det=(m.pre?"DÉPART : "+m.start.toUpperCase()+"<br>PUIS : "+HWYIN[m.pre].road+" JUSQU’À LA "+m.from.toUpperCase()+"<br>":"DÉPART : "+m.from.toUpperCase()+"<br>")+"SENS : BD PÉRIPHÉRIQUE "+(m.dir=="int"?"INTÉRIEUR (HORAIRE)":"EXTÉRIEUR (ANTIHORAIRE)")+"<br>SORTIE : "+m.to.toUpperCase()+"<br>PUIS : "+(m.next?HWY[m.next].road+" → ":"")+m.dest.toUpperCase()+"<br>DISTANCE : "+misKm(mi).toFixed(1).replace(".",",")+" KM • TEMPS IMPARTI "+fmt(refT(mi))+"<br>🥇 OR ≤ "+fmt(Math.floor(refT(mi)*.72))+" • 🥈 ARGENT ≤ "+fmt(Math.floor(refT(mi)*.86))+" • 🥉 BRONZE ≤ "+fmt(refT(mi))+"<br><br>SERRE À DROITE À L’APPROCHE : LES PANNEAUX ANNONCENT LES SORTIES À 800, 500 ET 200 M. UNE SORTIE RATÉE = MISSION ÉCHOUÉE. LIMITE 50 KM/H SUR LE PÉRIPH’ (90 PUIS 110 SUR L’AUTOROUTE) : LES RADARS FLASHENT. UN ACCROCHAGE ET LA POLICE TE PREND EN CHASSE."}else det="DÉPART : PLACE DE LA BASTILLE<br>ARRIVÉE : ROND-POINT DES CHAMPS-ÉLYSÉES<br>DISTANCE : 4,7 KM<br>TEMPS IMPARTI : "+fmt(refT(0))+"<br>🥇 OR ≤ "+fmt(Math.floor(refT(0)*.72))+" • 🥈 ARGENT ≤ "+fmt(Math.floor(refT(0)*.86))+" • 🥉 BRONZE ≤ "+fmt(refT(0));
ov.style.display="flex";ov.innerHTML="<h1>MISSION "+String(mi+1).padStart(2,"0")+"</h1><div class='ttl'>"+m.t+"</div>"+bdHTML("intro",mi)+"<p>"+(STORY[mi]&&STORY[mi].txt||m.story)+"</p><p class='y'>"+det+"</p><div><button class='b' id='go'>GO !</button><button class='b' id='bk'>◀ MISSIONS</button></div>";document.getElementById("go").onclick=()=>start(ci,mi);document.getElementById("bk").onclick=missionMenu;bdDraw()}
const PALX=["#e9e9e9","#7a8590","#b23a3a","#2d6a4f","#e0a526","#33425b","#8d6e63","#f4f4f4","#555b63","#1f3a6e","#a3a8b0"];
/* ===== Mini-BD : briefing, réussite, arrestation, épave ===== */
const LOOK={
 chef:{skin:"#f0c8a0",hair:"#5a3a22",top:"#f4f4f0",bot:"#2a2a32",acc:"chef"},
 boss:{skin:"#e8b890",hair:"#1a1410",top:"#2b3f5a",bot:"#2b3f5a",acc:"glasses",long:1},
 fleur:{skin:"#c89068",hair:"#1a1410",top:"#2d8a4f",bot:"#3a3a48",acc:"apron"},
 garage:{skin:"#e0b088",hair:"#7a4a2a",top:"#2a4a8a",bot:"#2a4a8a",acc:"cap"},
 cine:{skin:"#8a5a3a",hair:"#1a1410",top:"#c0392b",bot:"#2a2a32",acc:"beret",long:1},
 maire:{skin:"#d8a880",hair:"#9a9aa4",top:"#3a3a48",bot:"#3a3a48",acc:"tie"},
 dev:{skin:"#f4d0b0",hair:"#c87a3a",top:"#6a3a8a",bot:"#2a3a5a",acc:"glasses",long:1},
 comte:{skin:"#f0c8a8",hair:"#d8d8e0",top:"#1a1a20",bot:"#1a1a20",acc:"tophat"},
 max:{skin:"#e0b088",hair:"#e0b030",top:"#e86a10",bot:"#2a3a5a",acc:"cap"},
 guide:{skin:"#f0c8a0",hair:"#8a4a2a",top:"#1f6a8a",bot:"#3a3a48",acc:"scarf",long:1},
 prof:{skin:"#e8c0a0",hair:"#e8e8ee",top:"#7a6a50",bot:"#4a4a52",acc:"glasses"},
 papa:{skin:"#d8a070",hair:"#2a1a10",top:"#e0b030",bot:"#3a5a8a",acc:""},
 acteur:{skin:"#e8b890",hair:"#d8b060",top:"#8a1a2a",bot:"#1a1a20",acc:"shades"},
 fan:{skin:"#a86a48",hair:"#1a1410",top:"#1f4fb4",bot:"#f4f4f0",acc:"fan"},
 usa:{skin:"#f4d0b0",hair:"#e8c070",top:"#f4f4f0",bot:"#c8a070",acc:"stetson"},
 patis:{skin:"#c89068",hair:"#1a1410",top:"#f4f4f0",bot:"#3a3a48",acc:"chef"},
 mamie:{skin:"#f0c8a8",hair:"#e8e8ee",top:"#a03a6a",bot:"#5a3a5a",acc:"glasses",long:1},
 hotesse:{skin:"#e8b890",hair:"#3a2418",top:"#1f3a7a",bot:"#1f3a7a",acc:"calot",long:1},
 driver:{skin:"#e2b48e",hair:"#16110d",top:"#16161a",bot:"#2a3a5a",acc:"beard"},
 cop:{skin:"#e0b088",hair:"#2a1a10",top:"#1f2a5a",bot:"#1f2a5a",acc:"kepi"},
 expert:{skin:"#e8c0a0",hair:"#6a6a72",top:"#c8ccd4",bot:"#3a3a48",acc:"glasses"},
 bride:{skin:"#f0c8a8",hair:"#7a4a2a",top:"#fbfbf6",bot:"#fbfbf6",acc:"veil",long:1},
 motard:{skin:"#e0b088",hair:"#2a1a10",top:"#1f2a5a",bot:"#1f2a5a",acc:"helmet"},
 kid:{skin:"#f0c8a0",hair:"#c87a3a",top:"#e83a6a",bot:"#3a5a8a",acc:""},
 boss2:{skin:"#d8a880",hair:"#3a2418",top:"#5a3a22",bot:"#2a2a32",acc:"phone"}};
const CL=[
 {n:"GÉRARD",r:"CHEF ÉTOILÉ",lk:"chef",bg:"city",req:"MON ÉMISSION TÉLÉ COMMENCE AUX CHAMPS DANS 10 MIN !",win:"PILE À L'HEURE POUR LE DIRECT !",tip:80,place:"BASTILLE"},
 {n:"MME DUVAL",r:"PDG",lk:"boss",bg:"office",req:"RÉUNION AU SOMMET PRÈS DE L'ARC. NE ME FAITES PAS ATTENDRE.",win:"PARFAIT. VOUS IREZ LOIN.",tip:120,place:"CLICHY"},
 {n:"KARIM",r:"FLEURISTE",lk:"fleur",bg:"shop",req:"LE BOUQUET DE LA MARIÉE, PLACE GAMBETTA ! VITE !",win:"LA MARIÉE PLEURE DE JOIE !",tip:60,place:"LA CHAPELLE"},
 {n:"PAULO",r:"GARAGISTE",lk:"garage",bg:"garage",req:"UN CLIENT EST EN PANNE À MALAKOFF. APPORTE-LUI LA PIÈCE !",win:"T'ES UN CHEF, LA VOITURE REDÉMARRE !",tip:50,place:"PORTE D'ITALIE"},
 {n:"INÈS",r:"RÉALISATRICE",lk:"cine",bg:"studio",req:"MON ACTEUR EST BLOQUÉ PORTE MAILLOT ! RAMÈNE-LE AU TOURNAGE À SAINT-OUEN !",win:"ACTION ! ON PEUT TOURNER !",tip:90,place:"MAILLOT"},
 {n:"M. BENALI",r:"ÉLU LOCAL",lk:"maire",bg:"city",req:"J'INAUGURE UNE ÉCOLE À AUBERVILLIERS. LE RUBAN N'ATTEND PAS !",win:"VOUS AUREZ UNE MÉDAILLE DE LA VILLE !",tip:70,place:"BAGNOLET"},
 {n:"CHLOÉ",r:"DÉVELOPPEUSE",lk:"dev",bg:"office",req:"MA DÉMO EST À ISSY DANS 20 MIN ET MON PC EST RESTÉ À MAILLOT ! TU ME L'APPORTES ?",win:"LA DÉMO A MARCHÉ DU PREMIER COUP !",tip:75,place:"MAILLOT"},
 {n:"LE COMTE",r:"ARISTOCRATE",lk:"comte",bg:"city",req:"À NEUILLY, MON BRAVE. MON THÉ EST SERVI À 18H.",win:"FORT BIEN. TENEZ, POUR VOTRE PEINE.",tip:150,place:"SÈVRES"},
 {n:"MAX",r:"PARIEUR",lk:"max",bg:"city",req:"PARI : LE TOUR DU PÉRIPH' EN UN TEMPS RECORD. T'ES CAP ?",win:"INCROYABLE ! J'AI GAGNÉ MON PARI !",tip:200,place:"MAILLOT"},
 {n:"HÉLÈNE",r:"GUIDE",lk:"guide",bg:"chateau",req:"MES TOURISTES M'ATTENDENT AU CHÂTEAU DE VINCENNES ! VIENS ME PRENDRE À BAGNOLET !",win:"LA VISITE PEUT COMMENCER !",tip:55,place:"BAGNOLET"},
 {n:"PR. LAMBERT",r:"SCIENTIFIQUE",lk:"prof",bg:"geode",req:"MA CONFÉRENCE À LA CITÉ DES SCIENCES DÉBUTE BIENTÔT !",win:"EURÊKA ! JUSTE À TEMPS !",tip:65,place:"LA CHAPELLE"},
 {n:"FAMILLE MARTIN",r:"PIQUE-NIQUE",lk:"papa",bg:"park",req:"ON A OUBLIÉ LE PANIER À VINCENNES ! APPORTEZ-LE AU PARC MONTSOURIS !",win:"À TABLE ! MERCI MONSIEUR !",tip:40,place:"VINCENNES"},
 {n:"YANIS",r:"SUPPORTER",lk:"fan",bg:"stade",req:"COUP D'ENVOI DANS 20 MIN AU STADE DE FRANCE ! VIENS ME CHERCHER À CLICHY !",win:"BUUUUT ! ON EST LÀ POUR LE COUP D'ENVOI !",tip:60,place:"CLICHY"},
 {n:"MR JOHNSON",r:"TOURISTE",lk:"usa",bg:"airport",req:"MY FLIGHT LEAVES IN 40 MINUTES ! ROISSY CDG, PLEASE !",win:"THANK YOU MY FRIEND ! AU REVOIR !",tip:100,place:"CLICHY"},
 {n:"SAMIR",r:"PÂTISSIER",lk:"patis",bg:"shop",req:"LA PIÈCE MONTÉE DOIT ARRIVER À BONDY ENTIÈRE ! JE T'ATTENDS LÀ-BAS !",win:"PAS UN CHOU CASSÉ ! BRAVO !",tip:85,place:"VINCENNES"},
 {n:"MAMIE JEANNE",r:"90 ANS",lk:"mamie",bg:"home",req:"C'EST MON ANNIVERSAIRE À SAINT-MAUR, MON PETIT !",win:"QUEL CHARMANT JEUNE HOMME !",tip:30,place:"VINCENNES"},
 {n:"LÉA",r:"HÔTESSE DE L'AIR",lk:"hotesse",bg:"airport",req:"MON VOL POUR NICE PART D'ORLY DANS 30 MIN. JE NE PEUX PAS LE RATER !",win:"EMBARQUEMENT IMMÉDIAT, MERCI !",tip:90,place:"BERCY"}];
/* ---- primitives ---- */
let bx_;
function bfr(a,b,w,h,c){bx_.fillStyle=c;bx_.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h))}
function bwrap(t,n){const w=String(t).split(" "),L=[];let c="";for(const s of w){if((c+" "+s).trim().length>n){if(c)L.push(c);c=s}else c=(c+" "+s).trim()}if(c)L.push(c);return L}
function btxt(t,x,y,col,sz,al){bx_.font=sz+"px 'Press Start 2P',monospace";bx_.textAlign=al||"left";bx_.fillStyle=col;bx_.fillText(t,x,y)}
function bubble(text,x,y,w,tx,ty,shout){const L=bwrap(text,Math.floor((w-8)/5));const h=L.length*8+7;const X=bx_;X.fillStyle="#fff";X.strokeStyle="#111";X.lineWidth=1.4;X.beginPath();if(shout){const n=14;for(let i=0;i<n;i++){const a=i/n*Math.PI*2,r=(i%2?1:1.18);X.lineTo(x+w/2+Math.cos(a)*w/2*r,y+h/2+Math.sin(a)*h/2*r*1.1)}X.closePath()}else{X.roundRect?X.roundRect(x,y,w,h,6):X.rect(x,y,w,h)}X.fill();X.stroke();
 if(tx!==undefined){const up=ty<y,ey=up?y:y+h,i1=up?1:-1;X.beginPath();const bx=Math.max(x+8,Math.min(x+w-14,tx-4));X.moveTo(bx,ey+i1);X.lineTo(tx,ty);X.lineTo(bx+9,ey+i1);X.closePath();X.fill();X.beginPath();X.moveTo(bx,ey);X.lineTo(tx,ty);X.lineTo(bx+9,ey);X.stroke()}
 L.forEach((l,i)=>btxt(l,x+w/2,y+10+i*8,"#111",5,"center"))}
function caption(t,x,y,w){const L=bwrap(t,Math.floor((w-6)/5));bfr(x,y,w,L.length*8+5,"#111");bfr(x+1,y+1,w-2,L.length*8+3,"#ffd23f");L.forEach((l,i)=>btxt(l,x+4,y+8+i*8,"#111",5))}
function person(x,y,s,lk,pose){const L=LOOK[lk]||LOOK.driver,P=(a,b,w,h,c)=>bfr(x+a*s,y+b*s,w*s,h*s,c);
 /* jambes */P(-5,22,4,14,L.bot);P(1,22,4,14,L.bot);P(-6,35,5,2,"#15151b");P(1,35,5,2,"#15151b");
 /* corps */P(-7,8,14,15,L.top);if(L.acc=="tie"){P(-1,9,2,9,"#c01818")}if(L.acc=="apron"){P(-5,12,10,11,"#f4f4f0")}if(lk=="cop"){P(-7,15,14,2,"#15151b");P(3,10,3,3,"#d8b040")}if(lk=="chef"||lk=="patis"){for(let i=0;i<3;i++)P(-1,10+i*4,2,2,"#2a2a32")}
 /* bras */const A=(side,ang)=>{bx_.save();bx_.translate(x+side*7*s,y+10*s);bx_.rotate(ang);bfr(-1.5*s,0,3*s,11*s,L.top);bfr(-1.5*s,10*s,3*s,3*s,L.skin);bx_.restore()};
 const pz={idle:[.15,-.15],wave:[.15,-2.6],phone:[.15,-2.9],up:[2.7,-2.7],point:[.15,-1.5],cuffed:[.55,-.55],shrug:[1.2,-1.2],give:[.15,-1.2],clip:[.15,-1.9],angry:[.75,-.75],hold:[.5,-.5],cheer:[2.9,-2.9],cry:[.2,-.2]}[pose||"idle"]||[.15,-.15];A(-1,pz[0]);A(1,pz[1]);
 if(pose=="cuffed"){P(-2,19,4,2,"#c8ccd4")}if(pose=="phone"){P(4,-1,3,6,"#15151b")}if(pose=="clip"){P(4,2,7,9,"#f4f0e0");P(5,3,5,1,"#555")}if(pose=="give"){P(7,6,6,3,"#3a8a4a");P(8,5,4,1,"#5aba6a")}
 /* tête */P(-5,-6,10,13,L.skin);P(-5,-7,10,4,L.hair);if(L.long){P(-6,-6,2,12,L.hair);P(4,-6,2,12,L.hair)}P(-6,-2,1,3,L.skin);P(5,-2,1,3,L.skin);
 P(-3,-1,2,2,"#111");P(1,-1,2,2,"#111");const sad=pose=="cuffed"||pose=="shrug"||pose=="angry"||pose=="cry";if(pose=="angry"){P(-4,-3,3,1,"#111");P(1,-3,3,1,"#111");P(-4,1,2,1,"#e07a6a");P(2,1,2,1,"#e07a6a")}if(pose=="cry"){P(-3,1,1,3,"#6ab4ff");P(2,1,1,3,"#6ab4ff")}P(-2,sad?4:3,4,1,"#7a2a2a");if(!sad){P(-3,2,1,1,"#7a2a2a");P(2,2,1,1,"#7a2a2a")}
 if(L.acc=="glasses"){P(-4,-2,3,3,"rgba(20,20,30,.0)");bx_.strokeStyle="#111";bx_.lineWidth=s*.7;bx_.strokeRect(x-4*s,y-2*s,3*s,3*s);bx_.strokeRect(x+1*s,y-2*s,3*s,3*s)}
 if(L.acc=="shades"){P(-4,-2,8,2,"#111")}
 if(L.acc=="beard"){P(-5,1,10,6.5,L.hair);P(-5.6,-2,1.2,7,L.hair);P(4.4,-2,1.2,7,L.hair);P(-4,-2.7,3,1,L.hair);P(1,-2.7,3,1,L.hair);P(-2,3.2,4,1,"#5a2020");P(-5,-7.6,10,2.2,L.hair)}
 if(L.acc=="chef"){P(-5,-10,10,4,"#f4f4f0");P(-6,-14,12,5,"#f4f4f0")}
 if(L.acc=="cap"){P(-5,-9,10,3,L.top);P(2,-7,6,2,L.top)}
 if(L.acc=="beret"){P(-6,-9,12,3,"#1a1a20");P(0,-10,2,1,"#1a1a20")}
 if(L.acc=="tophat"){P(-4,-16,8,9,"#111");P(-6,-8,12,2,"#111");P(-4,-10,8,1,"#8a1a1a")}
 if(L.acc=="kepi"){P(-5,-11,10,5,"#1f2a5a");P(-6,-7,12,2,"#111");P(-5,-11,10,1,"#c01818");P(-1,-10,2,2,"#d8b040")}
 if(L.acc=="stetson"){P(-5,-12,10,5,"#c8a070");P(-8,-8,16,2,"#c8a070")}
 if(L.acc=="calot"){P(-4,-9,8,3,"#1f3a7a");P(2,-9,2,1,"#d8b040")}
 if(L.acc=="scarf"){P(-5,6,10,3,"#e0b030")}if(L.acc=="fan"){P(-6,6,12,3,"#c01818");P(-6,6,4,3,"#1f4fb4");P(2,6,4,3,"#f4f4f0")}
 if(L.acc=="veil"){P(-6,-9,12,3,"#fbfbf6");P(-7,-7,2,16,"rgba(255,255,255,.75)");P(5,-7,2,16,"rgba(255,255,255,.75)")}
 if(L.acc=="helmet"){P(-6,-10,12,7,"#f4f4f0");P(-6,-5,12,1,"#1f4fb4");P(-4,-3,8,2,"rgba(40,60,90,.8)")}
 if(L.acc=="basket"){P(7,16,8,6,"#a8783a");P(8,14,6,2,"#e0b030")}}
function sprC(img,cx,by,w,a){const h=w*img.height/img.width;bx_.save();if(a)bx_.globalAlpha=a;bx_.drawImage(img,Math.round(cx-w/2),Math.round(by-h),Math.round(w),Math.round(h));bx_.restore()}
function sky(c1,c2,h){const g_=bx_.createLinearGradient(0,0,0,h);g_.addColorStop(0,c1);g_.addColorStop(1,c2);bx_.fillStyle=g_;bx_.fillRect(0,0,240,h)}
function facades(y,h,k,night){const t=night?texN(k||"h1"):texDay(k||"h1");bx_.drawImage(t,0,t.height*.18,700*(t._q||1),t.height*.82,0,y,240,h)}
function scene(t,night){const X=bx_;X.imageSmoothingEnabled=false;
 if(t=="office"){bfr(0,0,240,160,"#d8d0c0");bfr(0,0,240,8,"#b8b0a0");bfr(140,14,84,70,"#5a6a80");sky("#8ac0ee","#c8e0f4",0);bfr(142,16,80,66,"#9cc8ee");X.save();X.beginPath();X.rect(142,16,80,66);X.clip();X.drawImage(texDay("h2"),0,0,500*FQ,540*FQ,142,30,80,56);X.restore();bfr(181,14,2,70,"#5a6a80");bfr(0,118,240,42,"#8a6a4a");bfr(10,100,100,8,"#6a4a2a");bfr(14,108,6,30,"#5a3a22");bfr(98,108,6,30,"#5a3a22");bfr(40,86,26,14,"#2a2a32");bfr(42,88,22,10,"#4a8ad0");return}
 if(t=="shop"){sky("#8ac0ee","#d8ecf8",60);facades(0,120,"h2");bfr(20,70,200,60,"#2a4a3a");bfr(30,80,180,40,"#c8e0d8");for(let i=0;i<8;i++){bfr(34+i*22,104,14,12,["#e83a6a","#f0c030","#e86a10","#c8a0e0"][i%4]);bfr(39+i*22,96,4,8,"#3a8a3a")}bfr(14,58,212,14,"#c01818");for(let i=0;i<14;i++)bfr(14+i*15,58,7,14,"#f4f4f0");bfr(0,128,240,32,"#b8b4ac");return}
 if(t=="garage"){bfr(0,0,240,160,"#6a6e78");bfr(0,0,240,20,"#4a4e58");for(let i=0;i<6;i++)bfr(10+i*40,4,30,10,"#ffe8a0");bfr(0,120,240,40,"#4a4a50");bfr(150,40,80,60,"#3a3e48");for(let i=0;i<4;i++)bfr(156+i*18,48,12,40,"#8a8e98");bfr(10,60,40,6,"#c01818");bfr(10,66,6,54,"#888");bfr(44,66,6,54,"#888");return}
 if(t=="studio"){bfr(0,0,240,160,"#1a1a24");X.fillStyle="rgba(255,240,200,.18)";X.beginPath();X.moveTo(40,0);X.lineTo(10,160);X.lineTo(120,160);X.lineTo(70,0);X.fill();bfr(170,40,40,30,"#2a2a32");bfr(176,46,28,18,"#3a3a48");bfr(186,70,6,50,"#555");bfr(150,30,60,8,"#111");bfr(0,130,240,30,"#2a2a32");bfr(20,118,30,20,"#f4f4f0");bfr(20,118,30,4,"#111");for(let i=0;i<5;i++)bfr(20+i*6,118,3,4,"#f4f4f0");return}
 if(t=="home"){bfr(0,0,240,160,"#e8d8c0");for(let i=0;i<24;i++)bfr(i*10,0,4,120,"#dccab0");bfr(0,120,240,40,"#a87a5a");bfr(140,96,70,8,"#7a4a2a");bfr(150,104,6,30,"#5a3a22");bfr(196,104,6,30,"#5a3a22");bfr(160,80,40,16,"#f4f0e8");bfr(162,72,36,8,"#f8c8d8");for(let i=0;i<5;i++){bfr(166+i*7,64,2,8,"#e0e0f0");bfr(166+i*7,61,2,3,"#ffb020")}for(let i=0;i<6;i++)bfr(20+i*18,14+(i%2)*6,10,12,["#e83a6a","#4a8ad0","#f0c030"][i%3]);return}
 if(t=="scrap"){sky("#9aa4b0","#c8ccd0",80);bfr(0,80,240,80,"#6a5a48");for(let r=0;r<3;r++)for(let i=0;i<7;i++){const c=["#7a3a2a","#3a4a6a","#6a6a5a","#8a8a7a","#2a5a3a"][(i+r*3)%5];bfr(4+i*34+r*6,72-r*16,30,14,c);bfr(6+i*34+r*6,74-r*16,26,3,"rgba(0,0,0,.3)");bfr(10+i*34+r*6,76-r*16,8,4,"#2a3a4a")}bfr(0,100,240,2,"#4a3a28");for(let i=0;i<24;i++)bfr(i*10,90,1,12,"#8a8a8a");bfr(0,90,240,1,"#8a8a8a");X.strokeStyle="#5a5e66";X.lineWidth=3;X.beginPath();X.moveTo(200,90);X.lineTo(200,20);X.lineTo(150,30);X.stroke();bfr(146,30,8,14,"#3a3a40");return}
 if(t=="police"){bfr(0,0,240,160,night?"#0c1224":"#3a4a6a");facades(0,110,"h1",true);bfr(0,110,240,50,"#2a2c34");X.globalCompositeOperation="lighter";const gr=X.createRadialGradient(60,90,0,60,90,120);gr.addColorStop(0,"rgba(60,110,255,.55)");gr.addColorStop(1,"rgba(60,110,255,0)");X.fillStyle=gr;X.fillRect(0,0,240,160);X.globalCompositeOperation="source-over";return}
 if(t=="map"){bfr(0,0,240,160,"#efe8d8");for(let i=0;i<240;i+=12)bfr(i,0,1,160,"#e2d9c4");for(let i=0;i<160;i+=12)bfr(0,i,240,1,"#e2d9c4");return}
 /* extérieurs */
 sky(night?"#04060e":"#5aa0e8",night?"#1a2348":"#cfe6f8",100);bfr(0,100,240,60,night?"#1c1e26":"#9a9ea8");bfr(0,104,240,4,night?"#2a2c34":"#c8ccd4");
 if(t=="city")facades(10,94,"h1",night);
 if(t=="stade"){sprC(NI(STADE,.5),120,104,230);}
 if(t=="airport"){sprC(TOWER,40,104,24);sprC(NI(HANGAR,.5),170,104,120);sprC(PLANE,130,52,130);bfr(0,118,240,3,"#f4f4f0")}
 if(t=="chateau"){bfr(90,14,60,90,"#cfc6b0");bfr(86,10,8,18,"#bfb6a0");bfr(146,10,8,18,"#bfb6a0");for(let i=0;i<6;i++)bfr(92+i*10,8,6,6,"#cfc6b0");for(let r=0;r<4;r++)for(let i=0;i<3;i++)bfr(98+i*16,24+r*18,6,10,"#3a3a48");bfr(20,60,70,44,"#d8d0bc");bfr(150,60,70,44,"#d8d0bc");for(let i=0;i<14;i++)bfr(20+i*15,56,8,6,"#d8d0bc")}
 if(t=="geode"){const gr=X.createRadialGradient(110,50,6,120,60,48);gr.addColorStop(0,"#ffffff");gr.addColorStop(.5,"#b8c4d0");gr.addColorStop(1,"#5a6a7a");X.fillStyle=gr;X.beginPath();X.arc(120,62,44,0,7);X.fill();bfr(0,100,240,8,"#4a8ad0")}
 if(t=="park"){for(let i=0;i<5;i++)sprC(SP.tree[i&1],20+i*50,108,46);bfr(0,100,240,60,"#5a9a4a")}
 if(t=="arc"){sprC(SP.arc,120,104,110)}
 if(t=="peri"){bfr(0,62,240,40,night?"#2a2c34":"#7b7f8a");X.fillStyle=night?"#202230":"#4d5062";X.beginPath();X.moveTo(110,100);X.lineTo(130,100);X.lineTo(240,160);X.lineTo(0,160);X.fill();for(let i=0;i<5;i++)bfr(119,104+i*12,2,6,"#f0f0f0")}}
function carPic(cx,by,w,img,rot){const h=w*img.height/img.width;bx_.save();bx_.translate(cx,by);if(rot)bx_.rotate(rot);bx_.drawImage(img,-w/2,-h,w,h);bx_.restore()}
function towTruck(x,y,carImg){bfr(x,y-30,40,30,"#e0a020");bfr(x+4,y-26,16,12,"#2a3a5a");bfr(x+40,y-14,70,10,"#3a3a40");bfr(x+60,y-40,6,30,"#5a5a60");bx_.strokeStyle="#3a3a40";bx_.lineWidth=2;bx_.beginPath();bx_.moveTo(x+63,y-40);bx_.lineTo(x+110,y-30);bx_.stroke();bfr(x+6,y-4,12,8,"#15151b");bfr(x+80,y-4,12,8,"#15151b");bfr(x+14,y-36,10,6,"#ff7a20");carPic(x+128,y+2,64,carImg,-.32)}
function mapPanel(mi){const m=MIS[mi],P=PERI.portes||{},X=bx_;scene("map");const cx=120,cy=82,sc=.0105;
 X.strokeStyle="#a8a090";X.lineWidth=5;X.beginPath();let first=true;const ring=Object.entries(P).filter(([k])=>!/Jaune|Porte de Paris|Madrid|Sablons/.test(k)).map(([k,p])=>p).concat([[4300,-2100],[2600,-3550],[-6900,-1700]]).map(p=>[p[0],p[1],Math.atan2(p[1],p[0])]).sort((a,b)=>a[2]-b[2]);for(const p of ring){const px=cx+p[0]*sc,py=cy-p[1]*sc;first?X.moveTo(px,py):X.lineTo(px,py);first=false}X.closePath();X.stroke();
 X.strokeStyle="#6aa8e0";X.lineWidth=3;X.beginPath();[[-5400,-2900],[-4600,-2100],[-3900,-1300],[-3200,-600],[-2000,-60],[-1000,-150],[0,-420],[900,-950],[1700,-1750],[2700,-3600]].forEach((p,i)=>{const px=cx+p[0]*sc,py=cy-p[1]*sc;i?X.lineTo(px,py):X.moveTo(px,py)});X.stroke();
 const SH=t=>String(t).replace(/^Porte (de la |de l'|des |de |d'|du )?/,"").toUpperCase(),dot=(p,c,t,dx,dy)=>{if(!p)return;const px=cx+p[0]*sc,py=cy-p[1]*sc;bfr(px-3,py-3,6,6,"#111");bfr(px-2,py-2,4,4,c);const tx=Math.max(4,Math.min(236,px+(dx||5)));bfr(tx-(dx<0?btw(t):0)-1,py+(dy||0)-3,btw(t)+2,6,"rgba(255,255,255,.8)");btxt(t,tx,py+2+(dy||0),"#111",4,dx<0?"right":"left")},btw=t=>{bx_.font="4px 'Press Start 2P',monospace";return bx_.measureText(String(t)).width};
 if(!mi){const a=[1245,-376],b=[-3105,1360];X.strokeStyle="#c01818";X.lineWidth=2;X.setLineDash([4,3]);X.beginPath();X.moveTo(cx+a[0]*sc,cy-a[1]*sc);X.lineTo(cx+b[0]*sc,cy-b[1]*sc);X.stroke();X.setLineDash([]);dot(a,"#3cff6a","BASTILLE");dot(b,"#ff3838","CHAMPS",-5)}
 else{const AL={"Porte de Bercy":"Porte de Charenton"},A=P[m.from]||P[AL[m.from]],B=P[m.to]||P[AL[m.to]];if(A&&B){const a0=Math.atan2(A[1],A[0]),a1=Math.atan2(B[1],B[0]),cw=m.dir=="int";X.strokeStyle="#c01818";X.lineWidth=3;X.setLineDash([5,3]);X.beginPath();const pts=ring.map(p=>p).filter(()=>1);let a=a0;const step=cw?-.05:.05;let n=0,first=true;
  const rAt=t=>{let best=ring[0],bd=9;for(const p of ring){let d=Math.abs(((p[2]-t+Math.PI*3)%(Math.PI*2))-Math.PI);if(d<bd){bd=d;best=p}}return Math.hypot(best[0],best[1])};
  while(n<130){const r=rAt(a),px=cx+Math.cos(a)*r*sc,py=cy-Math.sin(a)*r*sc;first?X.moveTo(px,py):X.lineTo(px,py);first=false;const d=((a-a1)*(cw?1:-1)+Math.PI*4)%(Math.PI*2);if(d<.06&&n>2)break;a+=step;n++}X.stroke();X.setLineDash([]);
  const ov_=1;dot(A,"#3cff6a","DÉPART "+SH(m.from),A[0]>0?-5:5,ov_?8:0);dot(B,"#ffd23f","SORTIE "+SH(m.to),B[0]>0?-5:5,ov_?-6:0);
  const dir={a1:[0,1],a3:[.7,.7],a4:[1,-.15],a6:[-.05,-1]}[m.next]||null;const bx=cx+B[0]*sc,by=cy-B[1]*sc;
  if(dir){X.strokeStyle="#1f4fb4";X.lineWidth=3;X.beginPath();X.moveTo(bx,by);const ex=Math.max(14,Math.min(226,bx+dir[0]*70)),ey=Math.max(14,Math.min(150,by-dir[1]*70));X.lineTo(ex,ey);X.stroke();bfr(ex-14,ey-6,28,9,"#c81e1e");btxt(m.next.toUpperCase(),ex,ey+1,"#fff",5,"center");btxt(NORM(m.dest).slice(0,18),ex,ey+(dir[1]>0?-9:14),"#111",4,"center")}
  else{const ex=bx+(B[0]>0?-1:1)*22,ey=by+(B[1]>0?1:-1)*14;X.strokeStyle="#1f4fb4";X.lineWidth=2;X.beginPath();X.moveTo(bx,by);X.lineTo(ex,ey);X.stroke();bfr(ex-2,ey-2,4,4,"#1f4fb4");btxt(NORM(m.dest).slice(0,20),ex,ey+9,"#111",4,"center")}}}
 caption("ITINÉRAIRE",4,4,64)}
function report(){const c=CARS[ci],v=CVAL[ci]||CVAL[0],d=Math.round(pl.dmg),rep=Math.round(v.v*(1.35+d/250)/10)*10,eur=n=>n.toLocaleString("fr-FR")+" €",dt=new Date().toLocaleDateString("fr-FR"),plate=["FN-606-GT","CW-016-RS","RT-005-TB","LX-600-GT","VX-120-HY","EC-480-EV","AT-225-SV","RC-008-XX"][ci];
 const dmg=["Face arrière enfoncée","Longerons déformés","Train avant faussé","Moteur endommagé","Airbags déclenchés","Carrosserie : "+d+" % touchée"];
 return "<div class='exp'><div class='exh'><b>CABINET D'EXPERTISE AUTOMOBILE</b><span>RAPPORT N° "+(1000+((raceT*97)|0)%9000)+" • "+dt+"</span></div><table><tr><td>VÉHICULE</td><td>"+c.n.toUpperCase()+"</td></tr><tr><td>IMMATRICULATION</td><td>"+plate+"</td></tr><tr><td>KILOMÉTRAGE</td><td>"+v.km+" KM</td></tr><tr><td>LIEU DU SINISTRE</td><td>"+String(sname(Math.floor((pl.pos+PZ)/SL))).toUpperCase()+"</td></tr><tr><td>DOMMAGES</td><td>"+dmg.slice(0,3+Math.min(3,Math.floor(d/40))).join(" • ").toUpperCase()+"</td></tr><tr><td>VALEUR À DIRE D'EXPERT</td><td>"+eur(v.v)+"</td></tr><tr><td>COÛT DES RÉPARATIONS</td><td><b>"+eur(rep)+"</b></td></tr></table><p class='exc'>CONCLUSION : <b>RSV</b> — RÉPARATIONS SUPÉRIEURES À LA VALEUR DU VÉHICULE.<br>VÉHICULE ÉCONOMIQUEMENT IRRÉPARABLE (VEI). DIRECTION LA CASSE.</p><div class='stamp'>RSV</div></div>"}
/* ---- scénarios ---- */
let BDQ=[];
function bdHTML(kind){const mi=MI,cl=CL[mi]||CL[0],c=CARS[ci],img=PSP[ci][0],night=NIGHT,P=[];
 if(kind=="intro"){
  P.push(()=>{scene(cl.bg,night);person(70,92,2.1,cl.lk,"phone");caption(cl.n+" • "+cl.r,4,4,120);bubble(cl.req,112,30,122,96,80)});
  P.push(()=>{scene("city",night);carPic(150,150,100,img);person(52,96,2.1,"driver","wave");caption("TOI, AU VOLANT DE TA "+c.nm,4,4,140);bubble("C'EST PARTI ! J'ARRIVE DE "+cl.place+" !",86,24,110,64,72)});
  P.push(()=>{mapPanel(mi);mapPre(mi)})}
 if(kind=="win"){const dest=MIS[mi].dest||"CHAMPS-ÉLYSÉES",bg=mi==0?"arc":cl.bg=="office"||cl.bg=="shop"||cl.bg=="garage"||cl.bg=="studio"||cl.bg=="home"?"city":cl.bg;
  P.push(()=>{scene(bg,night);carPic(170,150,92,img);person(60,92,2.1,cl.lk,"up");caption("ARRIVÉE : "+NORM(dest).slice(0,26),4,4,170);bubble(cl.win,88,30,120,74,78)});
  P.push(()=>{scene(bg=="arc"?"city":bg,night);person(70,94,2.1,cl.lk,"give");person(160,94,2.1,"driver","up");caption("TEMPS "+fmt(raceT+pen)+(pen?" (DONT "+pen+" S DE PÉNALITÉS)":""),4,4,190);bubble("TENEZ, "+cl.tip+" € DE POURBOIRE !",14,26,110,70,66)})}
 if(kind=="busted"){
  P.push(()=>{scene("police",true);carPic(90,150,80,NI(img,.6));carPic(178,152,90,POLF[Math.floor(Date.now()/300)%2]);caption("LA POLICE T'A RATTRAPÉ...",4,4,120);bubble("RANGEZ-VOUS SUR LE CÔTÉ !",120,20,112,180,70,1)});
  P.push(()=>{scene("police",true);person(70,94,2.1,"driver","shrug");person(160,94,2.1,"cop","point");bubble("PERMIS, CARTE GRISE. ET CES ACCROCHAGES, ÇA S'EXPLIQUE ?",112,14,124,160,60);bubble("EUH... J'AVAIS UN CLIENT PRESSÉ...",6,40,96,64,74)});
  P.push(()=>{scene("police",true);carPic(170,150,96,POLR[0]);person(80,94,2.1,"driver","cuffed");person(124,94,2.1,"cop","idle");caption("GARDE À VUE. "+cl.n+" ATTEND TOUJOURS...",4,4,200);bubble("PERMIS SUSPENDU !",40,20,90,118,64,1)})}
 if(kind=="wreck"){
  P.push(()=>{scene("city",night);towTruck(16,140,NI(img,.75));caption("ROUTE EN DIRECTION DE LA CASSE...",4,4,170);bubble("ELLE A PLUS RIEN DE BON, TA "+c.nm+" !",112,28,118,52,90)});
  P.push(()=>{scene("scrap");bx_.save();bx_.translate(80,140);bx_.scale(1,.55);bx_.drawImage(NI(img,.55),-40,-60,80,60);bx_.restore();person(170,94,2.1,"expert","clip");caption("CASSE AUTO • EXPERTISE",4,4,110);bubble("RÉPARATIONS SUPÉRIEURES À LA VALEUR : RSV !",100,24,134,168,68)})}
 if(kind=="missed"){
  P.push(()=>{scene(cl.bg,night);person(80,92,2.1,cl.lk,"phone");caption(cl.n+" AU TÉLÉPHONE",4,4,120);bubble("QUOI ?! TU AS RATÉ LA SORTIE "+NORM(MS.tgt||"").replace("PTE ","")+" ?!",112,22,122,96,74,1)});
  P.push(()=>{scene("peri",night);carPic(120,152,90,img);person(36,94,2.1,"driver","shrug");bubble("PAS DE DEMI-TOUR SUR LE PÉRIPH'...",60,18,120,52,74)})}
 BDQ=P;return "<div class='bd'>"+P.map((_,i)=>"<canvas class='bdp' width='480' height='320' data-i='"+i+"'></canvas>").join("")+"</div>"+(kind=="wreck"?report():"")}
function bdDraw(){const L=document.querySelectorAll("canvas.bdp");L.forEach(cvx=>{const f=BDQ[+cvx.dataset.i];if(!f)return;bx_=cvx.getContext("2d");bx_.setTransform(2,0,0,2,0,0);bx_.imageSmoothingEnabled=false;bx_.clearRect(0,0,240,160);try{f()}catch(e){console.error(e)}bx_.setTransform(2,0,0,2,0,0);bx_.strokeStyle="#111";bx_.lineWidth=3;bx_.strokeRect(1.5,1.5,237,157)})}

/* ===== Mini-BD v2 : une histoire propre à chaque mission + fins variées ===== */
function RND(a){return a[Math.floor(Math.random()*a.length)]}
function Qd(x,y,s){return (a,b,w,h,c)=>bfr(x+a*s,y+b*s,w*s,h*s,c)}
function circ(x,y,r,c){bx_.fillStyle=c;bx_.beginPath();bx_.arc(x,y,r,0,7);bx_.fill()}
function sfx(t,x,y,sz,c1,c2){bx_.save();bx_.font=(sz||12)+"px 'Press Start 2P',monospace";bx_.textAlign="center";bx_.lineJoin="round";bx_.strokeStyle="#111";bx_.lineWidth=4;bx_.translate(x,y);bx_.rotate(-.12);bx_.strokeText(t,0,0);bx_.fillStyle=c1||"#ffd23f";bx_.fillText(t,0,0);if(c2){bx_.fillStyle=c2;bx_.fillText(t,1,-1)}bx_.restore()}
function burst(x,y,r,c){bx_.fillStyle=c||"#ffd23f";bx_.strokeStyle="#111";bx_.lineWidth=1.5;bx_.beginPath();for(let i=0;i<18;i++){const a=i/18*Math.PI*2,k=i%2?r*.55:r;bx_.lineTo(x+Math.cos(a)*k*1.4,y+Math.sin(a)*k)}bx_.closePath();bx_.fill();bx_.stroke()}
function smoke(x,y,n){for(let i=0;i<(n||6);i++)circ(x+Math.sin(i*2.1)*8+i*2,y-i*7,5+i*1.6,"rgba(70,70,78,"+(.75-i*.08)+")")}
function speedL(dir){bx_.strokeStyle="rgba(255,255,255,.55)";bx_.lineWidth=1;for(let i=0;i<14;i++){const y=20+((i*37)%130);bx_.beginPath();bx_.moveTo(dir>0?0:240,y);bx_.lineTo(dir>0?40+(i*13)%50:200-(i*13)%50,y);bx_.stroke()}}
const PROP={
 bouquet(x,y,s){const P=Qd(x,y,s);P(-1,-2,1,10,"#2d6a2d");P(1,-2,1,10,"#2d6a2d");bx_.fillStyle="#f4e8d0";bx_.beginPath();bx_.moveTo(x-6*s,y-2*s);bx_.lineTo(x+7*s,y-2*s);bx_.lineTo(x+1*s,y+10*s);bx_.fill();["#e83a6a","#f4f4f0","#f0c030","#c8a0e0","#e83a6a"].forEach((c,i)=>circ(x+(-5+i*2.6)*s,y+(-5-(i%2)*3)*s,2.2*s,c))},
 cake(x,y,s){const P=Qd(x,y,s);P(-13,-7,26,7,"#f4e8d0");P(-10,-14,20,7,"#f4e8d0");P(-7,-21,14,7,"#f4e8d0");P(-4,-27,8,6,"#f4e8d0");for(let t=0;t<4;t++)for(let i=0;i<6-t;i++)circ(x+(-11+t*3+i*(22-t*6)/(5-t||1))*s,y+(-5-t*7)*s,1.4*s,"#d89a4a");P(-1,-32,2,5,"#fff");P(-15,0,30,2,"#c8ccd4")},
 laptop(x,y,s){const P=Qd(x,y,s);P(-11,0,22,2,"#9aa0aa");P(-9,-13,18,13,"#2a2a32");P(-8,-12,16,11,"#4a8ad0");P(-6,-10,8,1,"#fff");P(-6,-8,11,1,"#bfe0ff");P(-6,-6,6,1,"#fff")},
 gear(x,y,s){bx_.save();bx_.translate(x,y);bx_.fillStyle="#9aa0aa";for(let i=0;i<8;i++){bx_.rotate(Math.PI/4);bx_.fillRect(-2*s,-9*s,4*s,4*s)}circ(0,0,7*s,"#9aa0aa");circ(0,0,3*s,"#4a4e58");bx_.restore()},
 ribbon(x,y,w){bfr(x,y,w/3,4,"#1f4fb4");bfr(x+w/3,y,w/3,4,"#f4f4f0");bfr(x+2*w/3,y,w/3,4,"#c01818");bfr(x-2,y-14,2,30,"#8a8e98");bfr(x+w,y-14,2,30,"#8a8e98")},
 scissors(x,y){bx_.strokeStyle="#c8ccd4";bx_.lineWidth=2;bx_.beginPath();bx_.moveTo(x,y);bx_.lineTo(x+12,y-6);bx_.moveTo(x,y-6);bx_.lineTo(x+12,y);bx_.stroke();circ(x-2,y,2.5,"#c01818");circ(x-2,y-6,2.5,"#c01818")},
 tea(x,y,s){const P=Qd(x,y,s);P(-6,0,12,2,"#f4f4f0");P(-4,-6,8,6,"#f4f4f0");P(4,-5,2,3,"#f4f4f0");P(-3,-6,6,1,"#a86a3a");bx_.strokeStyle="rgba(255,255,255,.7)";bx_.lineWidth=1;for(let i=0;i<2;i++){bx_.beginPath();bx_.moveTo(x+(-1+i*3)*s,y-8*s);bx_.quadraticCurveTo(x+(1+i*3)*s,y-11*s,x+(-1+i*3)*s,y-14*s);bx_.stroke()}},
 money(x,y,s){const P=Qd(x,y,s);for(let i=0;i<4;i++){P(-8+i,-3-i*3,16,5,"#3a8a4a");P(-7+i,-2-i*3,14,1,"#5aba6a");P(-1+i,-2-i*3,3,3,"#2a6a3a")}},
 camera(x,y,s){const P=Qd(x,y,s);P(-8,-10,16,10,"#2a2a32");P(8,-8,6,6,"#111");circ(x+14*s,y-5*s,2.5*s,"#4a8ad0");P(-6,-14,6,4,"#2a2a32");P(-1,-14,6,4,"#2a2a32");circ(x-3*s,y-15*s,3*s,"#2a2a32");circ(x+3*s,y-15*s,3*s,"#2a2a32");bx_.strokeStyle="#555";bx_.lineWidth=1.5;bx_.beginPath();bx_.moveTo(x,y);bx_.lineTo(x-8*s,y+22*s);bx_.moveTo(x,y);bx_.lineTo(x+8*s,y+22*s);bx_.moveTo(x,y);bx_.lineTo(x,y+22*s);bx_.stroke();circ(x+10*s,y-12*s,1.4*s,"#ff3030")},
 clap(x,y,s){const P=Qd(x,y,s);P(-9,-8,18,12,"#1a1a20");P(-8,-6,16,1,"#fff");bx_.save();bx_.translate(x-9*s,y-8*s);bx_.rotate(-.35);for(let i=0;i<5;i++){bfr(i*4*s,-4*s,4*s,4*s,i%2?"#fff":"#111")}bx_.restore();btxt("SC.4",x,y+1*s,"#fff",4,"center")},
 ball(x,y,r){circ(x,y,r,"#f4f4f0");bx_.strokeStyle="#111";bx_.lineWidth=1;bx_.beginPath();bx_.arc(x,y,r,0,7);bx_.stroke();circ(x,y,r*.35,"#111");for(let i=0;i<5;i++){const a=i/5*Math.PI*2;circ(x+Math.cos(a)*r*.8,y+Math.sin(a)*r*.8,r*.2,"#111")}},
 suitcase(x,y,s,c){const P=Qd(x,y,s);P(-7,-14,14,14,c||"#c01818");P(-3,-17,6,3,"#2a2a32");P(-7,-8,14,1,"rgba(0,0,0,.3)");P(-5,0,2,2,"#111");P(3,0,2,2,"#111")},
 clock(x,y,r,h){circ(x,y,r+2,"#111");circ(x,y,r,"#f4f4f0");for(let i=0;i<12;i++){const a=i/12*Math.PI*2;bfr(x+Math.cos(a)*(r-3)-.5,y+Math.sin(a)*(r-3)-.5,1.5,1.5,"#111")}bx_.strokeStyle="#111";bx_.lineWidth=2;bx_.beginPath();bx_.moveTo(x,y);bx_.lineTo(x,y-r*.8);bx_.stroke();bx_.strokeStyle="#c01818";bx_.beginPath();bx_.moveTo(x,y);const a=(h||9.5)/12*Math.PI*2-Math.PI/2;bx_.lineTo(x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.55);bx_.stroke()},
 balloons(x,y){["#e83a6a","#f0c030","#4a8ad0","#5aba6a"].forEach((c,i)=>{const bx=x+i*9-13,by=y-24-(i%2)*8;bx_.strokeStyle="#555";bx_.lineWidth=.7;bx_.beginPath();bx_.moveTo(bx,by+6);bx_.lineTo(x,y);bx_.stroke();circ(bx,by,5,c)})},
 basket(x,y,s){const P=Qd(x,y,s);P(-9,-8,18,9,"#a8783a");for(let i=0;i<4;i++)P(-8+i*4,-7,2,7,"#8a5a2a");bx_.strokeStyle="#8a5a2a";bx_.lineWidth=2*s/2;bx_.beginPath();bx_.arc(x,y-8*s,7*s,Math.PI,0);bx_.stroke();P(-6,-10,4,3,"#e0b030");P(1,-11,6,3,"#c01818")},
 lectern(x,y,s){const P=Qd(x,y,s);P(-8,-20,16,4,"#5a3a22");P(-5,-16,10,16,"#6a4a2a");P(-1,-26,2,6,"#2a2a32");circ(x,y-27*s,2*s,"#2a2a32")},
 book(x,y,s){const P=Qd(x,y,s);P(-7,-9,14,9,"#1f4fb4");P(-6,-8,12,7,"#f4f0e0");P(0,-9,1,9,"#1f4fb4")},
 flag(x,y,c1,c2){bfr(x,y-30,2,30,"#8a8e98");bfr(x+2,y-30,10,7,c1);bfr(x+12,y-30,10,7,c2)},
 scarf(x,y){for(let i=0;i<6;i++)bfr(x+i*7,y,7,5,i%2?"#c01818":"#1f4fb4");btxt("ALLEZ",x+21,y+4,"#fff",4,"center")},
 ticket(x,y){bfr(x,y,40,58,"#f4f4f0");bfr(x,y,40,8,"#1f4fb4");btxt("AMENDE",x+20,y+6,"#fff",4,"center");for(let i=0;i<6;i++)bfr(x+4,y+14+i*6,i==5?18:32,2,"#888");btxt("135 €",x+20,y+54,"#c01818",5,"center")},
 cone(x,y){bx_.fillStyle="#ff7a20";bx_.beginPath();bx_.moveTo(x-5,y);bx_.lineTo(x+5,y);bx_.lineTo(x,y-14);bx_.fill();bfr(x-3,y-7,6,2,"#fff");bfr(x-6,y,12,2,"#2a2a32")},
 moto(x,y,s){const P=Qd(x,y,s);circ(x-12*s,y-5*s,5*s,"#15151b");circ(x+12*s,y-5*s,5*s,"#15151b");circ(x-12*s,y-5*s,2*s,"#888");circ(x+12*s,y-5*s,2*s,"#888");P(-12,-12,24,6,"#f4f4f0");P(-4,-16,12,5,"#1f4fb4");P(8,-20,2,8,"#888");P(9,-24,4,3,"#3a6cff")},
 tv(x,y,s){const P=Qd(x,y,s);P(-14,-20,28,20,"#2a2a32");P(-12,-18,24,16,"#4a8ad0");P(-12,-6,24,4,"#c01818");P(-10,-15,6,9,"#f4f4f0");btxt("DIRECT",x,y-3*s,"#fff",3,"center")},
 plane(x,y,w,rot){bx_.save();bx_.translate(x,y);bx_.rotate(rot||0);const h=w*PLANE.height/PLANE.width;bx_.drawImage(PLANE,-w/2,-h/2,w,h);bx_.restore()},
 pc(x,y){bfr(x-12,y-4,24,4,"#2a2a32");bfr(x-10,y-20,20,16,"#2a2a32");bfr(x-8,y-18,16,12,"#3a6a3a");for(let i=0;i<4;i++)bfr(x-6,y-16+i*3,4+((i*5)%9),1,"#7aff7a")}};
function kids(x,y,n){const L=["kid","kid2"];for(let i=0;i<n;i++)person(x+i*14,y+12,1.25,"kid",i%2?"cheer":"wave")}
function tourists(x,y,n){const L=["usa","guide","dev","fan","kid","papa"];for(let i=0;i<n;i++)person(x+i*16,y+(i%2)*2,1.2,L[i%L.length],i%2?"wave":"idle")}
function chaseBg(night){scene("peri",true);speedL(1)}
/* --- l'histoire de chaque mission --- */
const STORY=[
/*0 Gérard*/{i2(){scene("studio");PROP.tv(176,90,2.2);PROP.clock(60,52,22,9.8);caption("PLATEAU TÉLÉ, CHAMPS-ÉLYSÉES",4,4,150);bubble("LA RECETTE COMMENCE SANS LE CHEF ?!",100,112,134,170,96)},
 go:"MONTEZ, CHEF ! ACCROCHEZ VOTRE TOQUE !",ride:1,
 w1(){scene("studio");PROP.camera(190,98,1.6);person(80,92,2.1,"chef","cheer");sfx("ON AIR",150,30,11,"#ff3838");caption("EN DIRECT DES CHAMPS",4,4,110)},
 bust:"TU T'ES FAIT ARRÊTER ?! JE CUISINE COMMENT, MOI, EN DIRECT ?!",wreck:"MA TOQUE ! MES COUTEAUX ! ET MON ÉMISSION !",miss:"LE GÉNÉRIQUE EST DÉJÀ LANCÉ !"},
/*1 Mme Duval*/{i2(){scene("office");PROP.laptop(150,104,1.6);bfr(60,30,60,40,"#f4f4f0");bfr(64,58,10,8,"#5aba6a");bfr(78,48,10,18,"#4a8ad0");bfr(92,38,10,28,"#e86a10");caption("SIÈGE SOCIAL • 9H58",4,4,110);bubble("LE CONSEIL M'ATTEND À 10H PILE.",110,40,120,130,92)},
 go:"BOULEVARD PÉRIPHÉRIQUE EXTÉRIEUR, MADAME. ÇA VA ALLER VITE.",ride:1,
 w1(){scene("arc");person(70,94,2.1,"boss","point");person(170,94,2.1,"maire","wave");caption("ARC DE TRIOMPHE • 9H59",4,4,120);bubble("MESSIEURS, ON COMMENCE.",88,26,100,74,74)},
 bust:"MON CHAUFFEUR EN GARDE À VUE ? VOUS ÊTES VIRÉ.",wreck:"J'ENVOIE LA FACTURE À VOTRE ASSURANCE.",miss:"VOUS ME FAITES PERDRE UN CONTRAT À 10 MILLIONS."},
/*2 Karim*/{i2(){scene("city");person(90,94,2.1,"bride","cry");caption("MAIRIE DU 20E, PLACE GAMBETTA",4,4,150);bubble("ET MON BOUQUET ?! IL EST OÙ ?!",118,34,96,104,80,1)},
 go:"LE BOUQUET EST BIEN CALÉ. ON FONCE À GAMBETTA !",prop:"bouquet",
 w1(){scene("city");person(80,94,2.1,"bride","up");PROP.bouquet(116,64,2.2);person(160,94,2.1,"fleur","cheer");sfx("OUI !",190,34,12,"#ff9ac0");caption("PLACE GAMBETTA",4,4,90)},
 bust:"LA MARIÉE VA ENTRER SANS FLEURS... C'EST UNE CATASTROPHE.",wreck:"MES ROSES ! TOUT EST ÉCRASÉ !",miss:"LA CÉRÉMONIE COMMENCE DANS 5 MINUTES !"},
/*3 Paulo*/{i2(){scene("garage");PROP.gear(120,80,2.4);caption("LA PIÈCE : UN PIGNON DE BOÎTE",4,4,160);bubble("LE CLIENT EST BLOQUÉ À MALAKOFF SANS ÇA.",8,108,140,100,96)},
 go:"LA PIÈCE EST DANS LE COFFRE, PAULO !",prop:"gear",
 w1(){scene("city");bfr(130,96,70,30,"#8a3a2a");bfr(136,86,50,12,"#6a2a1a");person(80,94,2.1,"garage","cheer");smoke(170,80,3);sfx("VROOM !",180,40,10);caption("MAIRIE DE MALAKOFF",4,4,104)},
 bust:"LA PIÈCE EST À LA FOURRIÈRE ? BEN BRAVO...",wreck:"T'AS DÉMOLI UNE VOITURE POUR EN RÉPARER UNE AUTRE ?!",miss:"MALAKOFF, C'ÉTAIT PORTE DE CHÂTILLON !"},
/*4 Inès*/{i2(){scene("studio");PROP.camera(170,96,1.6);PROP.clap(70,90,2);caption("TOURNAGE À SAINT-OUEN",4,4,120);bubble("TOUTE L'ÉQUIPE ATTEND MON ACTEUR !",96,110,138,120,92)},
 go:"L'ACTEUR EST À BORD. SILENCE, ON ROULE !",ride:1,rider:"acteur",
 w1(){scene("studio");PROP.clap(50,70,2.2);person(120,94,2.1,"acteur","up");person(190,94,2.1,"cine","point");sfx("ACTION !",90,30,11);caption("PLATEAU DE SAINT-OUEN",4,4,110)},
 bust:"COUPEZ ! ON VA DEVOIR TOURNER LA SCÈNE SANS LUI...",wreck:"BELLE CASCADE... MAIS ELLE N'ÉTAIT PAS DANS LE SCÉNARIO !",miss:"ON PERD UNE JOURNÉE DE TOURNAGE !"},
/*5 M. Benali*/{i2(){scene("city");PROP.ribbon(30,104,180);PROP.flag(30,102,"#1f4fb4","#c01818");kids(80,92,6);caption("ÉCOLE D'AUBERVILLIERS",4,4,120);bubble("LES ENFANTS ATTENDENT M. L'ÉLU !",110,20,124,140,70)},
 go:"ACCROCHEZ VOTRE ÉCHARPE TRICOLORE, ON Y VA !",ride:1,
 w1(){scene("city");PROP.ribbon(20,100,200);person(90,94,2.1,"maire","hold");PROP.scissors(118,96);kids(140,92,5);sfx("CLAC !",120,40,11);caption("INAUGURATION",4,4,80)},
 bust:"UN ÉLU AMENÉ AU COMMISSARIAT... LA PRESSE VA ADORER.",wreck:"ON VA DEVOIR INAUGURER UNE ÉPAVE !",miss:"LE DISCOURS ÉTAIT PRÊT POURTANT..."},
/*6 Chloé*/{i2(){scene("office");PROP.laptop(120,100,2.4);caption("LE PC OUBLIÉ À MAILLOT",4,4,120);bubble("TOUTE MA DÉMO EST DEDANS ! ISSY, VITE !",110,24,124,140,70)},
 go:"LE PC EST SUR LE SIÈGE PASSAGER. DIRECTION ISSY !",prop:"laptop",
 w1(){scene("office");PROP.laptop(70,100,2);person(160,94,2.1,"dev","cheer");bfr(20,26,90,46,"#2a2a32");bfr(22,28,86,42,"#4a8ad0");btxt("DÉMO OK !",65,52,"#fff",6,"center");caption("ISSY-LES-MOULINEAUX",4,4,110)},
 bust:"LES INVESTISSEURS SONT PARTIS. MERCI POUR RIEN.",wreck:"ET MON PC ?! IL ÉTAIT DANS LA VOITURE !!",miss:"LA DÉMO COMMENCE SANS MOI..."},
/*7 Le Comte*/{i2(){scene("home");PROP.tea(120,100,2.6);caption("SALON DU COMTE, NEUILLY",4,4,130);bubble("LE THÉ EST SERVI À 18H, MON BRAVE. PAS 18H01.",14,26,124,110,80)},
 go:"BIEN, MONSIEUR LE COMTE. CEINTURE, S'IL VOUS PLAÎT.",ride:1,
 w1(){scene("home");PROP.tea(150,104,2.2);person(90,94,2.1,"comte","hold");PROP.clock(200,40,16,6);caption("NEUILLY • 18H00",4,4,90)},
 bust:"DE MON TEMPS, LES COCHERS NE FINISSAIENT PAS AU POSTE.",wreck:"QUELLE VULGARITÉ, CETTE TÔLE FROISSÉE.",miss:"MON THÉ EST FROID. INADMISSIBLE."},
/*8 Max*/{i2(){scene("city");PROP.money(90,110,3);PROP.clock(170,60,22,12);caption("LE PARI DE MAX",4,4,90);bubble("UN TOUR COMPLET EN MOINS DE 30 MIN ET JE DOUBLE LA MISE !",96,100,138,90,96)},
 go:"CHRONO LANCÉ. TIENS-TOI BIEN, MAX !",ride:1,
 w1(){scene("city");PROP.money(70,120,3);person(150,94,2.1,"max","cheer");sfx("JACKPOT !",120,34,11);caption("PLACE DES TERNES",4,4,90)},
 bust:"PARI PERDU... ET C'EST TOI QUI PAIES L'AMENDE !",wreck:"J'AVAIS PAS PARIÉ SUR LA CASSE, MOI !",miss:"T'AS RATÉ LA SORTIE ?! J'AI TOUT PERDU !"},
/*9 Hélène*/{i2(){scene("chateau");tourists(30,96,6);caption("CHÂTEAU DE VINCENNES",4,4,110);bubble("40 TOURISTES ET PAS DE GUIDE !",110,104,124,80,96)},
 go:"LES TICKETS SONT DANS LA BOÎTE À GANTS. EN ROUTE !",ride:1,
 w1(){scene("chateau");person(60,94,2.1,"guide","point");tourists(110,96,6);caption("LA VISITE COMMENCE",4,4,100);bubble("ICI, LE DONJON DE CHARLES V !",80,20,110,70,74)},
 bust:"LES TOURISTES SONT REPARTIS EN CAR...",wreck:"ON VISITERA LA CASSE DE VINCENNES, ALORS ?",miss:"MES TOURISTES S'IMPATIENTENT !"},
/*10 Pr Lambert*/{i2(){scene("geode");PROP.lectern(170,124,1.8);tourists(20,100,4);caption("LA CONFÉRENCE",4,4,80);bubble("LA SALLE EST PLEINE. IL MANQUE LE PROFESSEUR !",90,20,140,170,80)},
 go:"ON VA BATTRE UN RECORD DE VITESSE, PROFESSEUR.",ride:1,
 w1(){scene("geode");PROP.lectern(120,124,1.8);person(120,74,1.6,"prof","up");tourists(10,104,3);tourists(170,104,3);sfx("EURÊKA !",120,22,10);caption("CITÉ DES SCIENCES",4,4,100)},
 bust:"STATISTIQUEMENT, C'ÉTAIT PRÉVISIBLE...",wreck:"ÉNERGIE CINÉTIQUE MAL MAÎTRISÉE, JEUNE HOMME.",miss:"LA VILLETTE ! VOUS N'AVEZ PAS VU LE PANNEAU ?"},
/*11 Famille Martin*/{i2(){scene("park");person(60,94,2.1,"papa","shrug");person(100,104,1.4,"kid","cry");person(130,104,1.4,"kid","cry");caption("PARC MONTSOURIS",4,4,90);bubble("ON A OUBLIÉ LE PANIER À VINCENNES !",104,20,130,70,74)},
 go:"LE PANIER EST CALÉ. PAS DE VIRAGE SERRÉ, PROMIS !",prop:"basket",
 w1(){scene("park");PROP.basket(120,124,2);person(60,94,2.1,"papa","up");person(170,104,1.4,"kid","cheer");person(200,104,1.4,"kid","cheer");bfr(80,124,80,8,"#c01818");caption("PIQUE-NIQUE SAUVÉ !",4,4,100)},
 bust:"LES ENFANTS ONT FAIM ET LE PANIER EST AU COMMISSARIAT !",wreck:"LE PANIER EST EN COMPOTE... ET LA VOITURE AUSSI !",miss:"LES ENFANTS PLEURENT, DÉPÊCHE-TOI !"},
/*12 Yanis*/{i2(){scene("stade",true);PROP.ball(200,130,10);PROP.scarf(20,124);caption("COUP D'ENVOI À 21H",4,4,90);bubble("80 000 PERSONNES ET MOI DEHORS ?!",98,24,130,60,110,1)},
 go:"ÉCHARPE AU VENT, DIRECTION SAINT-DENIS !",ride:1,
 w1(){scene("stade",true);person(80,94,2.1,"fan","cheer");person(150,94,2.1,"driver","cheer");PROP.ball(200,120,8);sfx("BUUUT !",120,32,13);caption("STADE DE FRANCE",4,4,90)},
 bust:"JE VAIS REGARDER LE MATCH SUR MON TÉLÉPHONE...",wreck:"CARTON ROUGE POUR TA VOITURE !",miss:"LA PREMIÈRE MI-TEMPS EST DÉJÀ FINIE !"},
/*13 Mr Johnson*/{i2(){scene("airport");PROP.suitcase(70,124,2.2,"#c01818");PROP.clock(190,40,16,11);caption("TERMINAL 2E • DÉPART 18H",4,4,140);bubble("MY FLIGHT TO NEW YORK ! HURRY UP !",96,96,134,70,112)},
 go:"BAGAGES DANS LE COFFRE. DIRECTION ROISSY !",ride:1,prop:"suitcase",
 w1(){scene("airport");PROP.plane(150,40,120,-.2);person(70,94,2.1,"usa","wave");PROP.suitcase(110,124,1.6,"#c01818");caption("ROISSY-CHARLES DE GAULLE",4,4,140)},
 bust:"OH NO ! I MISSED MY FLIGHT... MERCI LA FRANCE.",wreck:"MY LUGGAGE IS IN THE WRECK ?!",miss:"THIS IS NOT THE WAY TO THE AIRPORT !"},
/*14 Samir*/{i2(){scene("shop");PROP.cake(120,124,2.6);caption("LA PIÈCE MONTÉE",4,4,90);bubble("200 CHOUX. PAS UN SEUL NE DOIT TOMBER !",8,20,124,100,60)},
 go:"JE CONDUIS COMME SUR DES ŒUFS, SAMIR.",prop:"cake",
 w1(){scene("home");PROP.balloons(40,90);PROP.cake(120,124,2.4);person(190,94,2.1,"patis","cheer");tourists(10,104,2);caption("SALLE DES FÊTES DE BONDY",4,4,130)},
 bust:"LES INVITÉS ATTENDENT LE DESSERT DEPUIS UNE HEURE...",wreck:"200 CHOUX ÉCRASÉS... ON SERVIRA DE LA BOUILLIE !",miss:"LA CRÈME VA TOURNER !"},
/*15 Mamie Jeanne*/{i2(){scene("home");PROP.balloons(190,96);PROP.cake(130,124,1.6);caption("SAINT-MAUR • 90 BOUGIES",4,4,130);bubble("TOUTE LA FAMILLE EST LÀ, IL NE MANQUE QUE MOI !",4,22,124,60,70)},
 go:"ATTACHEZ-VOUS, MAMIE. ÇA VA SECOUER UN PEU.",ride:1,
 w1(){scene("home");PROP.balloons(40,90);PROP.cake(150,124,1.8);person(90,94,2.1,"mamie","up");tourists(170,104,3);sfx("JOYEUX ANNIV' !",120,26,8,"#ff9ac0");caption("SAINT-MAUR",4,4,70)},
 bust:"DE MON TEMPS ON ROULAIT EN 2CV ET ON ARRIVAIT À L'HEURE !",wreck:"MON DIEU, MON PETIT ! TU N'AS RIEN AU MOINS ?",miss:"ON VA SOUFFLER LES BOUGIES SANS MOI..."},
/*16 Léa*/{i2(){scene("airport");PROP.suitcase(60,124,1.8,"#1f3a7a");PROP.plane(170,60,110,0);caption("ORLY • VOL POUR NICE",4,4,110);bubble("SANS MOI, L'AVION NE DÉCOLLE PAS !",96,96,134,70,112)},
 go:"BOUCLEZ VOTRE CEINTURE, ON DÉCOLLE !",ride:1,prop:"suitcase",
 w1(){scene("airport");PROP.plane(140,34,130,-.25);person(70,94,2.1,"hotesse","wave");sfx("DÉCOLLAGE !",150,92,9);caption("AÉROPORT D'ORLY",4,4,90)},
 bust:"LE VOL PART SANS MOI. LA COMPAGNIE VA ME SANCTIONNER.",wreck:"JE PRENDRAI LE TRAIN... SI J'Y ARRIVE.",miss:"L'EMBARQUEMENT FERME DANS 10 MINUTES !"}];
function bdHTML(kind,mi0){const mi=mi0===undefined?MI:mi0,cl=CL[mi]||CL[0],S=STORY[mi]||STORY[0],c=CARS[ci],img=PSP[ci][0],night=NIGHT,P=[],dname=NORM(MIS[mi].dest||"CHAMPS-ÉLYSÉES");
 const clientBg=cl.bg=="stade"||cl.bg=="airport"||cl.bg=="chateau"||cl.bg=="geode"||cl.bg=="park"?"city":cl.bg;
 if(kind=="intro"){
  P.push(()=>{scene(clientBg,night);person(70,92,2.1,cl.lk,"phone");caption(cl.n+" • "+cl.r,4,4,120);bubble(cl.req,112,30,122,96,80)});
  P.push(S.i2);
  P.push(()=>{scene("city",night);carPic(160,150,96,img);if(S.ride){person(54,96,2.1,S.rider||cl.lk,"wave");person(96,96,2.1,"driver","point");if(S.prop)PROP[S.prop](120,150,1.2,mi==16?"#1f3a7a":"#c01818")}else{person(70,96,2.1,"driver","hold");PROP[S.prop](98,140,S.prop=="cake"?1.1:1.3,"#c01818")}caption("TOI, AU VOLANT DE TA "+c.nm,4,4,150);bubble(S.go,104,20,130,S.ride?96:80,74)});
  P.push(()=>{mapPanel(mi);mapPre(mi)})}
 if(kind=="win"){const lines=pen?["UN OU DEUX FLASHS... MAIS ÇA VALAIT LE COUP.","LES RADARS M'ONT VU PASSER, PAS GRAVE !"]:["ZÉRO FLASH, CONDUITE PROPRE !","PROPRE, NET, SANS BAVURE."];
  P.push(()=>{scene(mi<=1?"arc":(cl.bg=="office"||cl.bg=="shop"||cl.bg=="garage"||cl.bg=="studio"||cl.bg=="home"?"city":cl.bg),night);carPic(170,150,92,img);person(60,94,2.1,"driver","up");caption("ARRIVÉE : "+dname.slice(0,26),4,4,170);bubble(RND(["PILE À L'HEURE !","ET VOILÀ LE TRAVAIL !","QUI DIT MIEUX ?","LIVRAISON EXPRESS !"]),88,24,100,74,78)});
  P.push(()=>{S.w1();bubble(cl.win,8,126,160)});
  P.push(()=>{scene("city",night);person(70,94,2.1,cl.lk,"give");person(160,94,2.1,"driver","up");PROP.money(120,150,1.6);caption("TEMPS "+fmt(raceT+pen)+(pen?" (+"+pen+" S)":""),4,4,150);bubble("TENEZ, "+cl.tip+" € DE POURBOIRE !",14,26,110,70,66);bubble(RND(lines),130,40,104,160,74)})}
 if(kind=="busted"){const v=Math.floor(Math.random()*3),dlg=RND([["PERMIS, CARTE GRISE. ET CES ACCROCHAGES, ÇA S'EXPLIQUE ?","EUH... J'AVAIS UN CLIENT PRESSÉ..."],["VOUS SAVEZ À COMBIEN VOUS ROULIEZ ?","À... LA VITESSE DU CLIENT ?"],["SOUFFLEZ DANS LE BALLON, S'IL VOUS PLAÎT.","JE NE BOIS QUE DE L'EAU, MONSIEUR L'AGENT !"],["VOUS AVEZ PERCUTÉ TROIS VOITURES.","DEUX ET DEMIE, LA TROISIÈME M'A FREINÉ DEVANT !"]]);
  P.push(()=>{if(v==0){scene("police",true);carPic(90,150,80,NI(img,.6));carPic(178,152,90,POLF[0]);bubble("RANGEZ-VOUS SUR LE CÔTÉ !",120,20,112,180,70,1);caption("LA POLICE T'A RATTRAPÉ...",4,4,120)}else if(v==1){chaseBg();carPic(80,150,84,NI(img,.7));PROP.moto(180,150,1.8);person(178,108,1.3,"motard","point");sfx("STOP !",170,40,12,"#ff3838");caption("LES MOTARDS T'ONT PRIS EN CHASSE",4,4,170)}else{scene("police",true);for(let i=0;i<5;i++)PROP.cone(30+i*45,140);carPic(120,138,70,POLF[0]);carPic(120,158,90,NI(img,.7));caption("BARRAGE DE POLICE !",4,4,110);sfx("FIN DE LA COURSE",120,40,8,"#ff3838")}});
  P.push(()=>{scene("police",true);person(70,94,2.1,"driver","shrug");person(160,94,2.1,v==1?"motard":"cop","point");bubble(dlg[0],112,14,124,160,60);bubble(dlg[1],6,40,96,64,74)});
  P.push(()=>{scene(clientBg,night);person(90,92,2.1,cl.lk,"angry");caption(cl.n+" AU TÉLÉPHONE",4,4,120);bubble(S.bust,120,20,114,104,70,1)});
  P.push(()=>{const e=Math.floor(Math.random()*3);scene("police",true);if(e==0){carPic(170,150,96,POLR[0]);person(80,94,2.1,"driver","cuffed");person(124,94,2.1,"cop","idle");caption("DIRECTION LE COMMISSARIAT",4,4,140);bubble("PERMIS SUSPENDU !",40,20,90,118,64,1)}else if(e==1){towTruck(16,146,NI(img,.75));caption("TA "+c.nm+" PART À LA FOURRIÈRE",4,4,170);bubble("150 € DE FOURRIÈRE + 135 € D'AMENDE !",120,100,114,80,130)}else{PROP.ticket(150,60);person(80,94,2.1,"driver","cry");caption("RETRAIT DE 6 POINTS",4,4,110);bubble("ET MON PERMIS... IL ME RESTE QUOI ?",4,24,110,70,70)}})}
 if(kind=="wreck"){const where=String(sname(Math.floor((pl.pos+PZ)/SL))).toUpperCase().slice(0,28);
  P.push(()=>{scene(MODE==1?"peri":"city",night);carPic(120,150,110,NI(img,.7),-.25);smoke(150,90,6);burst(70,50,22,"#ff7a20");sfx(RND(["CRAAASH !","BOUM !","SCRATCH !","KRASH !"]),80,54,10);caption(where,4,4,150)});
  P.push(()=>{scene(clientBg,night);person(90,92,2.1,cl.lk,RND(["angry","cry"]));caption(cl.n+" APPREND LA NOUVELLE",4,4,150);bubble(S.wreck,118,22,116,104,70,1)});
  P.push(()=>{scene("city",night);towTruck(16,140,NI(img,.75));caption("ROUTE EN DIRECTION DE LA CASSE...",4,4,170);bubble(RND(["ELLE A PLUS RIEN DE BON, TA "+c.nm+" !","ALORS, ON A VOULU JOUER AUX PILOTES ?","JE TE FAIS UN PRIX POUR LE REMORQUAGE..."]),112,28,118,52,90)});
  P.push(()=>{scene("scrap");bx_.save();bx_.translate(80,140);bx_.scale(1,.55);bx_.drawImage(NI(img,.55),-40,-60,80,60);bx_.restore();person(170,94,2.1,"expert","clip");caption("CASSE AUTO • EXPERTISE",4,4,110);bubble("RÉPARATIONS SUPÉRIEURES À LA VALEUR : RSV !",100,24,134,168,68)})}
 if(kind=="late"){
  P.push(()=>{scene(MODE==1?"peri":"city",night);carPic(120,152,90,img);PROP.clock(190,46,22,12);sfx("TROP TARD !",80,40,11,"#ff3838");caption("LE CHRONO EST À ZÉRO",4,4,110)});
  P.push(()=>{scene(clientBg,night);person(80,92,2.1,cl.lk,"angry");caption(cl.n+" AU TÉLÉPHONE",4,4,120);bubble(S.miss,112,22,122,96,74,1)});
  P.push(()=>{scene("city",night);carPic(150,152,90,img);person(56,94,2.1,"driver","shrug");bubble(RND(["LES BOUCHONS, C'ÉTAIT PAS MOI !","LA PROCHAINE FOIS, JE PARS PLUS TÔT...","LE PÉRIPH' À CETTE HEURE-CI..."]),70,18,120,60,74)})}
 if(kind=="missed"){
  P.push(()=>{scene("peri",night);carPic(120,152,90,img);bfr(170,40,60,24,"#f4f4f0");bfr(172,42,56,20,"#1f4fb4");btxt(NORM(MS.tgt||"").replace("PTE ","").replace(/^(DE LA |DE L'|DES |DE |D')/,"").slice(0,11),200,55,"#fff",4,"center");sfx("RATÉ !",80,40,12,"#ff3838");caption("LA SORTIE S'ÉLOIGNE...",4,4,120)});
  P.push(()=>{scene(clientBg,night);person(80,92,2.1,cl.lk,"angry");caption(cl.n+" AU TÉLÉPHONE",4,4,120);bubble(S.miss,112,22,122,96,74,1)});
  P.push(()=>{scene("peri",night);carPic(140,152,90,img);person(46,94,2.1,"driver","shrug");bubble(RND(["PAS DE DEMI-TOUR SUR LE PÉRIPH'...","LE GPS M'A TRAHI !","JE PRENDS LA SUIVANTE ET JE REVIENS !"]),60,18,120,52,74)})}
 BDQ=P;return "<div class='bd'>"+P.map((_,i)=>"<canvas class='bdp' width='480' height='320' data-i='"+i+"'></canvas>").join("")+"</div>"+(kind=="wreck"?report():"")}

;["Gérard, chef étoilé, présente son émission en direct sur les Champs-Élysées dans dix minutes. Embarque-le à la Bastille, traverse Paris par la rue de Rivoli, aux feux et dans la circulation, et dépose-le sur les Champs.", "Mme Duval, PDG, préside un conseil près de l’Arc de Triomphe à 10 h pile. Prends-la Porte de Clichy, file sur le périph’ extérieur, sors Porte Maillot puis remonte jusqu’à l’Étoile.", "Karim, fleuriste, a oublié le bouquet de la mariée ! Récupère-le Porte de la Chapelle et livre-le à la mairie du 20e, place Gambetta. Sors Porte de Bagnolet sans rater la bretelle.", "Paulo, garagiste, te confie une pièce de boîte de vitesses pour un client en panne devant la mairie de Malakoff. Périph’ intérieur depuis la Porte d’Italie, prudence dans les tunnels, sortie Porte de Châtillon.", "Inès, réalisatrice, attend son acteur vedette sur le plateau de Saint-Ouen. Il est bloqué Porte Maillot : embarque-le, évite les bouchons du périph’ intérieur, sors Porte de Saint-Ouen et rejoins la mairie.", "M. Benali inaugure une école à Aubervilliers et les enfants attendent devant le ruban. Prends-le Porte de Bagnolet, remonte le périph’ extérieur, sors Porte de la Chapelle et traverse la Plaine jusqu’à la mairie.", "Chloé, développeuse, a laissé à Maillot le PC qui contient toute sa démo. Apporte-le-lui à Issy-les-Moulineaux : périph’ extérieur le long du bois de Boulogne, sortie Porte de Sèvres.", "Dix-huit heures, heure de pointe. Le Comte veut prendre son thé à Neuilly à 18 h précises. Prends-le Porte de Sèvres, trouve les failles dans les files du périph’ intérieur, sors à Maillot.", "Max a parié gros : un tour complet du périph’ extérieur, 35 km sans erreur, puis la place des Ternes. Il monte avec toi Porte Maillot. Chrono lancé !", "Hélène, guide, a 40 touristes qui l’attendent au château de Vincennes. Prends-la Porte de Bagnolet, périph’ intérieur, sortie Porte de Vincennes puis le cours jusqu’au château.", "Le Pr. Lambert donne une conférence à la Cité des Sciences et la salle est déjà pleine. Prends-le Porte de la Chapelle : course courte, sortie Porte de la Villette.", "La famille Martin pique-nique au parc Montsouris… mais le panier est resté à Vincennes ! Récupère-le et fais toute la boucle sud par l’intérieur : Porte Dorée, Bercy, Italie, Gentilly, sortie Porte d’Orléans.", "Yanis ne veut pas rater le coup d’envoi : il reste vingt minutes ! Prends-le Porte de Clichy, périph’ intérieur jusqu’à la Chapelle, puis cap sur Saint-Denis et le Stade de France.", "Mr Johnson, touriste américain, a un vol pour New York dans quarante minutes ! Prends-le avec sa valise Porte de Clichy, périph’ intérieur jusqu’à la Chapelle, puis l’A1 : tunnel du Landy, Stade de France, Le Bourget… sortie Aéroport Charles-de-Gaulle.", "Samir, pâtissier, a monté une pièce de 200 choux pour une fête à Bondy. Récupère-la Porte de Vincennes, périph’ extérieur jusqu’à Bagnolet, puis l’A3 : tunnels, Montreuil, l’échangeur de l’A86… sortie Bondy. Sans casser un chou !", "Mamie Jeanne fête ses 90 ans à Saint-Maur et toute la famille l’attend. Prends-la Porte de Vincennes, périph’ intérieur jusqu’à Bercy, puis l’A4 le long de la Seine et de la Marne… sortie Saint-Maur / Joinville.", "Léa, hôtesse de l’air, doit embarquer sur le vol pour Nice dans trente minutes ! Prends-la avec sa valise Porte de Bercy, périph’ intérieur jusqu’à la Porte d’Italie, puis l’A6 : tunnel de Bicêtre, Rungis… sortie Aéroport d’Orly."].forEach((t,i)=>{if(STORY[i])STORY[i].txt=t});
addEventListener("keydown",e=>{if(e.code=="KeyO"&&!e.repeat){setWx((WXS+1)%4);if(typeof refreshOpt=="function")refreshOpt();if(state=="race")msg("MÉTÉO : "+WXN[WXS],1.4)}});
let AU=null,lastDmg=0,horn=false,wasTh=0;
/* ---- audio ---- */
function noiseBuf(){const n=ac.sampleRate*2,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;return b}
function loopN(type,f,q,dest){const s=ac.createBufferSource();s.buffer=AU.nb;s.loop=true;const fl=ac.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const gg=ac.createGain();gg.gain.value=0;s.connect(fl);fl.connect(gg);gg.connect(dest);s.start();return gg}
function auInit(){if(AU||!ac)return;try{const m=ac.createGain();m.gain.value=1;m.connect(ac.destination);AU={m,nb:noiseBuf()};
 const eg=ac.createGain();eg.gain.value=0;const fl=ac.createBiquadFilter();fl.type="lowpass";fl.Q.value=1.2;fl.frequency.value=600;const ws=ac.createWaveShaper(),cv=new Float32Array(256);for(let i=0;i<256;i++){const x=i/128-1;cv[i]=Math.tanh(x*2.2)}ws.curve=cv;
 const lfo=ac.createGain();lfo.gain.value=1;fl.connect(ws);ws.connect(lfo);lfo.connect(eg);eg.connect(m);
 const O=[];for(const [t,mul] of [["sawtooth",1],["square",.5],["sawtooth",2]]){const o=ac.createOscillator(),gg=ac.createGain();o.type=t;o.frequency.value=50*mul;gg.gain.value=.3;o.connect(gg);gg.connect(fl);o.start();O.push([o,gg,mul])}
 const to=ac.createOscillator(),tg=ac.createGain();to.type="sine";to.frequency.value=2000;tg.gain.value=0;to.connect(tg);tg.connect(m);to.start();
 const h1=ac.createOscillator(),h2=ac.createOscillator(),hg_=ac.createGain(),hf=ac.createBiquadFilter();h1.type=h2.type="square";h1.frequency.value=392;h2.frequency.value=494;hf.type="lowpass";hf.frequency.value=1800;hg_.gain.value=0;h1.connect(hf);h2.connect(hf);hf.connect(hg_);hg_.connect(m);h1.start();h2.start();
 Object.assign(AU,{eg,fl,O,lfo,tg,to,hg:hg_,wind:loopN("bandpass",650,.7,m),skid:loopN("bandpass",2300,7,m),rain:loopN("highpass",2600,.5,m)})}catch(e){AU=null}}
function auUpd(dt,th){if(!ac)return;if(!AU)auInit();if(!AU)return;const G=GB[ci]||GB[0],t=ac.currentTime,on=state=="race"||state=="count",r=pl.rpm/G.red,f=G.ev?55+Math.max(0,pl.v)*5.5:pl.rpm/60*G.cyl/2;
 for(const [o,gg,mul] of AU.O)o.frequency.setTargetAtTime(Math.max(18,f*mul),t,.025);AU.O.forEach((q,i)=>q[1].gain.value=G.mix[i]);
 AU.fl.frequency.setTargetAtTime((220+r*1300*(th?1.25:.75))*G.cut,t,.04);
 AU.lfo.gain.value=G.lfo?.78+.22*Math.sin(t*f*.25*Math.PI*2/8):1;
 AU.eg.gain.setTargetAtTime(on?(G.ev?.45:1)*(.022+.03*th)*(.65+.45*Math.min(1,r))*(pl.sh>0&&!G.auto?.55:1):0,t,.03);
 AU.tg.gain.setTargetAtTime(on&&G.turbo?Math.max(0,pl.boost)*.009:0,t,.05);AU.to.frequency.setTargetAtTime(1700+Math.max(0,pl.boost)*2600,t,.05);
 const v=Math.max(0,pl.v);AU.wind.gain.setTargetAtTime(on?Math.pow(v/260,2)*(VIEW?.035:.06):0,t,.1);
 const skid=state=="race"&&v>25?((keys.hand?.9:0)+((keys.left||keys.right)&&v>125?.35:0)+(keys.down&&v>90?.3:0))*(WX==1?.6:1):0;AU.skid.gain.setTargetAtTime(Math.min(1,skid)*.05,t,.04);
 AU.rain.gain.setTargetAtTime(on&&WX==1?(VIEW?.05:.03):0,t,.2);AU.hg.gain.setTargetAtTime(on&&horn?.045:0,t,.01)}
function auShot(dur,type,f0,f1,q,vol,thump){if(!AU)return;try{const t=ac.currentTime,s=ac.createBufferSource();s.buffer=AU.nb;const fl=ac.createBiquadFilter();fl.type=type;fl.Q.value=q;fl.frequency.setValueAtTime(f0,t);fl.frequency.exponentialRampToValueAtTime(f1,t+dur);const gg=ac.createGain();gg.gain.setValueAtTime(vol,t);gg.gain.exponentialRampToValueAtTime(.0005,t+dur);s.connect(fl);fl.connect(gg);gg.connect(AU.m);s.start(t,Math.random());s.stop(t+dur+.05);
 if(thump){const o=ac.createOscillator(),og=ac.createGain();o.type="sine";o.frequency.setValueAtTime(90,t);o.frequency.exponentialRampToValueAtTime(35,t+.25);og.gain.setValueAtTime(vol*1.6,t);og.gain.exponentialRampToValueAtTime(.0005,t+.3);o.connect(og);og.connect(AU.m);o.start(t);o.stop(t+.35)}}catch(e){}}
function auCrash(k){auShot(.45,"lowpass",2400,300,.7,.18+.25*k,1)}
function auBlow(){auShot(.38,"bandpass",3200,900,2.5,.05)}
function auClick(){auShot(.05,"bandpass",1800,900,2,.05)}
setInterval(()=>{if(AU&&ac&&state!="race"&&state!="count"){const t=ac.currentTime;AU.eg.gain.setTargetAtTime(0,t,.02);AU.tg.gain.setTargetAtTime(0,t,.02);AU.wind.gain.setTargetAtTime(0,t,.05);AU.skid.gain.setTargetAtTime(0,t,.02);AU.rain.gain.setTargetAtTime(0,t,.1);AU.hg.gain.setTargetAtTime(0,t,.01)}},120);
addEventListener("keydown",e=>{if(e.code=="KeyH")horn=true});addEventListener("keyup",e=>{if(e.code=="KeyH")horn=false});
function parOf0(i){return i?misPar(i):misKm(0)/40*3600}function parOf(i){return refT(i)}
function medOf(tot,par){return tot<=par*.72?3:tot<=par*.86?2:tot<=par?1:0}
function medGet(i){try{return +(localStorage.getItem("prMed"+i)||0)}catch(e){return 0}}
function medSet(i,m){try{if(m>medGet(i))localStorage.setItem("prMed"+i,String(m))}catch(e){}}
function stars(){migr();let s=0;for(let i=0;i<MIS.length;i++)s+=medGet(i);return s}
function unlocked(i){return stars()>=UNL[i]}
let MIG=0;function migr(){if(MIG)return;MIG=1;try{if(!localStorage.getItem("prMedInit")){for(let i=0;i<MIS.length;i++)for(let c=0;c<5;c++){const b=best(c,i);if(b)medSet(i,medOf(+b,parOf(i)))}localStorage.setItem("prMedInit","1")}}catch(e){}}
function medBanner(tot,st0){const m=medOf(tot,parOf(MI)),old=medGet(MI);medSet(MI,m);const st=stars(),nw=CARS.map((c,i)=>UNL[i]>st0&&UNL[i]<=st?c.nm:null).filter(Boolean);
 return "<div class='medb'><div class='medi'>"+(m?MEDN[m]:"🏁")+"</div><div>"+(m==3?"MÉDAILLE D’OR":m==2?"MÉDAILLE D’ARGENT":m==1?"MÉDAILLE DE BRONZE":"MISSION TERMINÉE")+(m>old?" • +"+(m-old)+" ★":"")+"<br><small>TOTAL "+st+" / "+MIS.length*3+" ★"+(CARS.some((c,i)=>UNL[i]>st)?" • PROCHAINE VOITURE À "+Math.min(...UNL.filter(u=>u>st))+" ★":"")+"</small></div></div>"+nw.map(n=>"<div class='unl'>🔓 NOUVELLE VOITURE DÉBLOQUÉE : "+n+" !</div>").join("")+finBtn()}
function finBtn(){if(!allDone())return "";let seen=false;try{seen=localStorage.getItem("prEnd")=="1"}catch(e){}setTimeout(()=>{const b=document.getElementById("bfin");if(b)b.onclick=()=>outroBD(missionMenu)},0);if(!seen)setTimeout(()=>{if(state=="done"&&document.getElementById("bfin"))outroBD(missionMenu)},4500);return "<div class='unl' style='background:#3cff6a'>🏆 TOUTES LES MISSIONS SONT RÉUSSIES !</div><button class='b' id='bfin'>🏆 VOIR LA FIN</button>"}

/* ===== Intro (10 s) et fin (15 s) en BD animée ===== */
let BDP=null;
function confetti(t,n,top){for(let i=0;i<(n||70);i++){const h=Math.abs(Math.sin(i*12.9898)*43758.5453)%1,h2=Math.abs(Math.sin(i*78.233)*12543.21)%1,x=(h*240+Math.sin(t*2+i)*6),y=((h2*200+t*(28+h*30))%200)-30+(top||0);bfr(x,y,2,1.4,["#1f4fb4","#f4f4f0","#c81e1e","#ffd23f","#3cff6a"][i%5])}}
function fireworks(t){const X=bx_;X.globalCompositeOperation="lighter";for(let k=0;k<4;k++){const ph=((t*.8+k*.37)%1),cx=40+k*55,cy=30+(k%2)*18,r=ph*28,col=["255,80,80","255,230,120","120,180,255","255,255,255"][k];for(let i=0;i<16;i++){const a=i/16*Math.PI*2;X.fillStyle="rgba("+col+","+(1-ph)+")";X.fillRect(cx+Math.cos(a)*r,cy+Math.sin(a)*r,1.6,1.6)}}X.globalCompositeOperation="source-over"}
function crowd(y,n,s,seed){const L=["usa","guide","dev","fan","kid","papa","mamie","chef","fleur","boss","patis","hotesse","garage","cine","prof","max"];for(let i=0;i<n;i++){const k=(i*7+(seed||0))%L.length;person(6+i*(228/n),y+(i%2)*3,s,L[k],(Math.floor(performance.now()/333)+i)%3?"cheer":"up")}}
function journal(t){bfr(0,0,240,160,"#2a2a32");bx_.save();bx_.translate(120,82);bx_.rotate(-.06+Math.max(0,.6-t)*.8);bx_.scale(Math.min(1,.4+t),Math.min(1,.4+t));bfr(-90,-66,180,132,"#f2eee2");bfr(-84,-60,168,14,"#15151b");btxt("PARIS EXPRESS",0,-49,"#f2eee2",9,"center");btxt("ÉDITION SPÉCIALE",0,-38,"#c81e1e",5,"center");
 btxt("LE MEILLEUR PILOTE",0,-26,"#15151b",8,"center");btxt("DE PARIS, C'EST LUI !",0,-16,"#15151b",8,"center");bfr(-82,-8,60,64,"#d8d4c8");bx_.save();bx_.beginPath();bx_.rect(-82,-8,60,64);bx_.clip();person(-52,10,2.4,"driver","up");bx_.restore();
 for(let i=0;i<8;i++)bfr(-14,-4+i*7,92,2,"#9a968c");btxt("20 MISSIONS • 0 RETARD",32,54,"#c81e1e",4,"center");bx_.restore()}
const INTRO=[
 t=>{scene("city",true);carPic(160,150,92,NI(PSP[0][0],.55));person(70,94,2.1,"driver","idle");caption("PARIS, 1 HEURE DU MATIN.",4,4,130);bubble("TOUT LE MONDE DORT... SAUF MOI.",120,18,112,90,70)},
 t=>{scene("city",true);bfr(0,0,240,160,"rgba(0,0,0,.35)");person(120,64,4.2+t*.15,"driver","idle");caption("UN RÊVE.",4,4,60);bubble("UN JOUR, JE SERAI LE MEILLEUR PILOTE DE PARIS.",120,10,116,140,52)},
 t=>{scene("peri",true);speedL(1);carPic(120-t*8,150,96,NI(PSP[0][0],.65));sfx("VROOOM",70+t*20,40,12);caption("LE PÉRIPH'. LES PORTES. LES AUTOROUTES.",4,4,190)},
 t=>{scene("arc",false);confetti(t,30);sfx("PARIS RUSH",120,40+Math.sin(t*6)*2,16,"#ffd23f","#c81e1e");caption("20 MISSIONS • 20 CLIENTS • UN SEUL CHRONO",4,140,232)},
 t=>{scene("home",true);person(80,92,2.1,"driver","phone");if(Math.floor(t*6)%2)sfx("DRING !",170,40,10,"#ffd23f");bubble("ALLÔ ? J'AI UNE COURSE URGENTE POUR TOI !",120,62,112,180,40);caption("LA PREMIÈRE COURSE COMMENCE...",4,4,160)}];
const OUTRO=[
 t=>{scene("arc",false);carPic(170,150,90,PSP[ci][0]);person(70,94,2.1,"driver","up");sfx("BRAVO !",120,30,13);caption("20 MISSIONS RÉUSSIES.",4,4,110);confetti(t,40)},
 t=>journal(t),
 t=>{scene("city",false);crowd(102,9,1.3,0);bx_.save();bx_.translate(-30+t*60,0);carPic(120,154,100,PSP[ci][0]);person(120,78,1.6,"driver","cheer");bx_.restore();confetti(t,80);caption("LE DÉFILÉ SUR LES CHAMPS-ÉLYSÉES",4,4,170)},
 t=>{scene("city",false);crowd(70,8,2,3);confetti(t,60);bubble("BRAVO CHAMPION !",10,12,80,40,60,1);bubble("THANK YOU MY FRIEND !",150,14,84,190,60);caption("TOUS TES CLIENTS SONT LÀ",4,146,140)},
 t=>{scene("arc",true);fireworks(t);crowd(108,10,1.2,5);sfx("VIVE LE CHAMPION !",120,62,9,"#ffd23f");confetti(t,50)},
 t=>{scene("city",false);person(70,94,2.1,"maire","give");person(160,94,2.1,"driver","up");bfr(116,58,10,12,"#e0b030");bfr(119,70,4,4,"#c8a040");bubble("LA MÉDAILLE D'OR DE LA VILLE DE PARIS !",8,14,120,70,60);confetti(t,40)},
 t=>{scene("peri",false);sky("#ff9a50","#ffd27a",62);bfr(0,62,240,40,"#7b6f80");carPic(120,112-t*5,54-t*9,PSP[ci][0]);caption("LE MEILLEUR PILOTE DE PARIS.",4,4,150);bfr(0,126,240,34,"rgba(0,0,0,.55)");btxt("FIN... OU PRESQUE ?",120,140,"#fff",7,"center");btxt("MERCI D'AVOIR JOUÉ ★ "+stars()+" / "+MIS.length*3,120,152,"#ffd23f",5,"center")}];
function playBD(P,dur,title,onEnd){state="menu";ov.style.display="flex";ov.onclick=null;ov.innerHTML="<div class='bdv'><canvas id='bdc' width='720' height='480'></canvas><div class='bdbar'><i id='bdpr'></i></div><button class='b' id='bdsk'>PASSER ▶</button></div>";
 const c=document.getElementById("bdc"),x=c.getContext("2d"),t0=performance.now(),N=P.length,per=dur/N;let done=false;const end=()=>{if(done)return;done=true;cancelAnimationFrame(BDP);removeEventListener("keydown",kd);onEnd&&onEnd()},kd=e=>{if(e.key=="Escape"||e.key==" "||e.key=="Enter")end()};
 document.getElementById("bdsk").onclick=e=>{e.stopPropagation();end()};addEventListener("keydown",kd);
 const fr_=()=>{const t=(performance.now()-t0)/1000;if(t>=dur){end();return}const k=Math.min(N-1,Math.floor(t/per)),lt=t-k*per;bx_=x;x.setTransform(3,0,0,3,0,0);x.imageSmoothingEnabled=false;x.clearRect(0,0,240,160);
  try{x.save();const z=1+lt/per*.04;x.translate(120,80);x.scale(z,z);x.translate(-120,-80);P[k](lt);x.restore()}catch(e){console.error(e)}
  if(lt<.25){x.fillStyle="rgba(0,0,0,"+(1-lt/.25)+")";x.fillRect(0,0,240,160)}x.setTransform(3,0,0,3,0,0);x.strokeStyle="#111";x.lineWidth=3;x.strokeRect(1.5,1.5,237,157);
  const pr=document.getElementById("bdpr");if(pr)pr.style.width=(t/dur*100)+"%";BDP=requestAnimationFrame(fr_)};fr_()}
function allDone(){for(let i=0;i<MIS.length;i++)if(!medGet(i))return false;return true}
function introBD(next){playBD(INTRO,10,"",next)}
function outroBD(next){try{localStorage.setItem("prEnd","1")}catch(e){}playBD(OUTRO,15,"",next)}
/* ===== Cagnotte, amendes, réparations, compétences (nitro, ralenti...) ===== */
let CASH=500,UPG={},FINES=0,NITRO=0,NITROT=0,SLOWN=0,SLOWT=0;
try{const c=localStorage.getItem("prCash");if(c!==null)CASH=+c||0;UPG=JSON.parse(localStorage.getItem("prUpg")||"{}")||{}}catch(e){}
function saveEco(){try{localStorage.setItem("prCash",String(Math.round(CASH)));localStorage.setItem("prUpg",JSON.stringify(UPG))}catch(e){}}
const SKILLS=[
 {k:"nitro",n:"NITRO",d:"3 BOOSTS PAR MISSION : +40 % DE PUISSANCE ET +25 % DE VITESSE MAXI PENDANT 3 S. TOUCHE B.",p:400,ic:"🔥"},
 {k:"slow",n:"MODE FANTÔME",d:"12 S INDÉTECTABLE : LES RADARS NE TE FLASHENT PAS. TOUCHE X. 1 PAR MISSION.",p:650,ic:"👻"},
 {k:"slow2",n:"FANTÔME +",d:"2 MODES FANTÔME PAR MISSION AU LIEU D’UN.",p:900,ic:"🌫",req:"slow"},
 {k:"brk",n:"FREINS SPORT",d:"FREINAGE 30 % PLUS PUISSANT.",p:300,ic:"🛑"},
 {k:"grip",n:"PNEUS SPORT",d:"+15 % D’ADHÉRENCE, SURTOUT SOUS LA PLUIE.",p:450,ic:"🛞"},
 {k:"armor",n:"CARROSSERIE RENFORCÉE",d:"DÉGÂTS RÉDUITS DE 30 % SUR TOUTES LES VOITURES.",p:550,ic:"🛡"},
 {k:"radar",n:"AVERTISSEUR DE RADARS",d:"ALERTE ET BIP À 900 M DE CHAQUE RADAR.",p:250,ic:"📡"}];
function dmgGet(i){try{return +(localStorage.getItem("prDmg"+i)||0)}catch(e){return 0}}
function dmgSet(i,v){try{localStorage.setItem("prDmg"+i,String(Math.round(Math.max(0,Math.min(100,v)))))}catch(e){}}
function repRate(i){const v=((CVAL[i]||CVAL[0]).v);return Math.round(3+Math.sqrt(v)/20)}
function repCost(i,d){d=d===undefined?dmgGet(i):d;return Math.round(d*repRate(i)/5)*5}
function repParts(i,d){const t=repCost(i,d);if(!t)return[];return[["CARROSSERIE / PEINTURE",.36],["PARE-CHOCS & BOUCLIER",.18],["OPTIQUES & FEUX",.12],["TRAIN AVANT / GÉOMÉTRIE",.16],["MAIN D’ŒUVRE",.18]].map(([n,f])=>[n,Math.round(t*f/5)*5])}
function radFine(v,l){const o=v-l;return o>=50?1500:(o>=20||l<=50)?135:68}
const eur=n=>Math.round(n).toLocaleString("fr-FR")+" €";
function devis(i,d){const P=repParts(i,d);if(!P.length)return"<p class='tiny'>AUCUN DÉGÂT : VOITURE IMPECCABLE.</p>";return"<table class='dv'>"+P.map(([n,v])=>"<tr><td>"+n+"</td><td>"+eur(v)+"</td></tr>").join("")+"<tr class='tt'><td>TOTAL RÉPARATION ("+Math.round(d===undefined?dmgGet(i):d)+" %)</td><td>"+eur(repCost(i,d))+"</td></tr></table>"}
function ecoEnd(kind){const d=Math.min(100,kind=="wreck"?100:pl.dmg);dmgSet(ci,d);let rows=[],tot=0;
 if(kind=="win"){const km=misKm(MI),fare=Math.round((60+km*22)*(1+ci*.08)),tip=(CL[MI]||CL[0]).tip,med=medOf(raceT+pen,parOf(MI)),bonus=[0,40,100,200][med];rows.push(["PRIX DE LA COURSE ("+km.toFixed(1).replace(".",",")+" KM)",fare],["POURBOIRE DE "+(CL[MI]||CL[0]).n,tip]);if(bonus)rows.push(["BONUS MÉDAILLE",bonus])}
 if(FINES)rows.push(["AMENDES (RADARS / FEUX)",-FINES]);if(kind=="busted")rows.push(["PV + FOURRIÈRE",-300]);if(kind=="wreck")rows.push(["DÉPANNEUSE",-200]);
 for(const r of rows)tot+=r[1];CASH=Math.max(0,CASH+tot);saveEco();FINES=0;
 const rc=repCost(ci);return"<div class='eco'><h2>💶 LA CAISSE</h2><table class='dv'>"+rows.map(([n,v])=>"<tr><td>"+n+"</td><td class='"+(v<0?"neg":"pos")+"'>"+(v>0?"+":"")+eur(v)+"</td></tr>").join("")+"<tr class='tt'><td>BILAN</td><td class='"+(tot<0?"neg":"pos")+"'>"+(tot>0?"+":"")+eur(tot)+"</td></tr><tr class='tt'><td>CAGNOTTE</td><td>"+eur(CASH)+"</td></tr></table>"+(d>0?"<h3>🔧 CHIFFRAGE DES DÉGÂTS • "+CARS[ci].nm+" ("+Math.round(d)+" %)</h3>"+devis(ci,d)+"<button class='b' id='rep1'>🔧 RÉPARER MAINTENANT ("+eur(rc)+")</button>":"")+"<button class='b' id='gar1'>🛠 GARAGE & COMPÉTENCES</button></div>"}
function ecoBind(back){const r=document.getElementById("rep1");if(r)r.onclick=()=>{const c=repCost(ci);if(CASH<c){r.textContent="PAS ASSEZ D’ARGENT ("+eur(CASH)+")";return}CASH-=c;dmgSet(ci,0);saveEco();r.textContent="✔ RÉPARÉE ! RESTE "+eur(CASH);r.disabled=true};const gb=document.getElementById("gar1");if(gb)gb.onclick=()=>garage(back||missionMenu)}
function garage(back,warn){state="menu";ov.style.display="flex";ov.onclick=null;
 const cars=CARS.map((c,i)=>{if(c.hid)return"";const d=dmgGet(i),lk=!unlocked(i);return"<div class='gcar"+(lk?" lk2":"")+"'><img src='"+carImg(i)+"' alt=''><b>"+c.nm+"</b><small>"+(lk?"🔒 VERROUILLÉE":d?"DÉGÂTS "+d+" % • "+eur(repCost(i)):"✔ IMPECCABLE")+"</small>"+(d&&!lk?"<button class='b sm2' data-r='"+i+"'>RÉPARER</button>":"")+"</div>"}).join("");
 const shop=SKILLS.map(s=>{const own=!!UPG[s.k],need=s.req&&!UPG[s.req];return"<div class='gsk"+(own?" own":"")+"'><div class='gi'>"+s.ic+"</div><div class='gt'><b>"+s.n+"</b><small>"+s.d+"</small></div>"+(own?"<span class='ok'>✔ ACQUIS</span>":need?"<span class='ok'>🔒 "+SKILLS.find(q=>q.k==s.req).n+" D’ABORD</span>":"<button class='b sm2' data-b='"+s.k+"'>"+eur(s.p)+"</button>")+"</div>"}).join("");
 ov.innerHTML="<h1>🛠 GARAGE & COMPÉTENCES</h1><p class='cash'>CAGNOTTE : <b>"+eur(CASH)+"</b></p>"+(warn?"<p class='warn'>"+warn+"</p>":"")+"<h2 class='gh'>ATELIER • RÉPARATIONS</h2><div class='gcars'>"+cars+"</div><h2 class='gh'>COMPÉTENCES DU PILOTE</h2><div class='gshop'>"+shop+"</div><button class='b' id='gbk'>◀ RETOUR</button>";
 ov.querySelectorAll("[data-r]").forEach(b=>b.onclick=()=>{const i=+b.dataset.r,c=repCost(i);if(CASH<c){b.textContent="PAS ASSEZ";return}CASH-=c;dmgSet(i,0);saveEco();garage(back)});
 ov.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>{const s=SKILLS.find(q=>q.k==b.dataset.b);if(CASH<s.p){b.textContent="PAS ASSEZ";return}CASH-=s.p;UPG[s.k]=1;saveEco();garage(back)});
 document.getElementById("gbk").onclick=back}
addEventListener("keydown",e=>{if(e.repeat)return;if(e.code=="KeyB")useNitro();if(e.code=="KeyX")useSlow()});
function ecoHud(x,y){let t="";if(UPG.nitro)t+="NITRO x"+NITRO+(TOUCH?"":" [B]")+"  ";if(UPG.slow)t+="FANTÔME x"+SLOWN+(SLOWT>0?" ("+Math.ceil(SLOWT)+"S)":"")+(TOUCH?"":" [X]");if(t)tx2(t,x,y,NITROT>0?"#5ad8ff":SLOWT>0?"#c8a0ff":"#9fd8ff",7)}
/* boutons tactiles */
(function(){const mkb=(id,t,f)=>{const b=document.createElement("button");b.id=id;b.className="eb";b.textContent=t;b.addEventListener("pointerdown",e=>{e.preventDefault();f()});document.body.appendChild(b);return b};const nb=mkb("nb","NITRO",useNitro),sb=mkb("sb","FANTÔME",useSlow);
 setInterval(()=>{const on=TOUCH&&state=="race";nb.style.display=on&&UPG.nitro?"block":"none";sb.style.display=on&&UPG.slow?"block":"none";nb.classList.toggle("off",NITRO<=0);sb.classList.toggle("off",SLOWN<=0);if(on){const ga=document.querySelector("#tc .gas"),co=document.querySelector("#tc .col");if(ga){const r=ga.getBoundingClientRect();nb.style.left=r.left+"px";nb.style.width=r.width+"px";nb.style.top=(r.top-52)+"px";nb.style.bottom="auto"}if(co){const r=co.getBoundingClientRect();sb.style.left=r.left+"px";sb.style.width=r.width+"px";sb.style.top=(r.top-52)+"px";sb.style.bottom="auto"}}},200)})();

let ENDK='';
function radarShot(bw,dh,pcx,by,CK){const c=document.createElement("canvas");c.width=240;c.height=170;const x=c.getContext("2d");x.fillStyle="#000";x.fillRect(0,0,240,170);
 x.filter="grayscale(1) contrast(1.25) brightness("+(NIGHT?1.4:1)+") blur(.6px)";const sw=W*.46,sh_=sw*140/240;x.save();x.translate(240,0);x.scale(-1,1);x.drawImage(cv,(W/2-sw/2)*QQ,Math.max(0,HZ-sh_*.35)*QQ,sw*QQ,sh_*QQ,0,15,240,140);x.restore();
 x.filter="grayscale(1) contrast(1.4) brightness("+(NIGHT?1.7:1.12)+")";const im=frontOf(ci),w=CARS[ci].moto?80:150,h=w*im.height/im.width;x.drawImage(im,120-w/2,152-h,w,h);x.filter="none";
 if(NIGHT){x.globalCompositeOperation="lighter";const gr=x.createRadialGradient(120,110,10,120,110,120);gr.addColorStop(0,"rgba(255,255,255,.25)");gr.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=gr;x.fillRect(0,15,240,140);x.globalCompositeOperation="source-over"}
 x.strokeStyle="#ff3030";x.lineWidth=2;x.strokeRect(120-w*.36,152-h*.95,w*.72,h*.5);if(CARS[ci].moto)x.strokeRect(120-16,152-h+h*.74,32,12);else x.strokeRect(120-30,148-16,60,14);
 x.fillStyle="#000";x.fillRect(0,0,240,15);x.fillRect(0,155,240,15);x.font="bold 9px monospace";x.fillStyle="#f4f4f0";x.textAlign="left";const d=new Date();
 x.fillText("CONTRÔLE AUTOMATIQUE  LIM "+snapL+"  MES "+snapV+" KM/H",4,11);x.fillText(d.toLocaleDateString("fr-FR")+" "+d.toLocaleTimeString("fr-FR").slice(0,8)+"  "+String(sname(Math.floor((pl.pos+PZ)/SL))).slice(0,17),4,166);return c}
let RADS=[];
function radGal(){if(!RADS.length)return"<div class='rg'><p class='tiny'>📸 AUCUN FLASH : CONDUITE EXEMPLAIRE !</p></div>";let eu=0,pts=0;const fig=RADS.map((r,i)=>{const ov=r.v-r.l;eu+=ov>=50?1500:ov>=20||r.l<=50?135:68;pts+=ov>=50?6:ov>=40?4:ov>=30?3:ov>=20?2:1;return"<figure class='pol' style='--r:"+((i%2?1:-1)*(1+(i*7)%4))+"deg'><img src='"+r.u+"' alt='Photo radar'><figcaption><b>"+r.v+" KM/H</b> • LIM. "+r.l+"<br>"+String(r.r).slice(0,26)+"</figcaption></figure>"}).join("");return"<div class='rg'><h2>📸 TES PHOTOS RADAR ("+RADS.length+")</h2><div class='rgl'>"+fig+"</div><p class='tiny'>POINTS RETIRÉS : "+Math.min(12,pts)+(pts>=12?" • PERMIS ANNULÉ !":"")+"</p></div>"}
Object.assign(LOOK,{pizzaiolo:{skin:"#e8b890",hair:"#2a1a10",top:"#f4f4f0",bot:"#c81e1e",acc:"chef"},protocole:{skin:"#f0c8a8",hair:"#9a9aa4",top:"#1a1a20",bot:"#1a1a20",acc:"tie"},photo:{skin:"#c89068",hair:"#1a1410",top:"#5a7a3a",bot:"#2a2a32",acc:"cap",long:1},peintre:{skin:"#f0c8a0",hair:"#d8d8e0",top:"#e8e2d0",bot:"#3a3a48",acc:"beret"},garde:{skin:"#e8b890",hair:"#1a1410",top:"#1a2448",bot:"#e8e8ee",acc:"kepi"}});
CL.push({n:"POINT PIZZA",r:"PIZZERIA • SAINT-CYR-L'ÉCOLE",lk:"pizzaiolo",bg:"shop",req:"L'ÉLYSÉE COMMANDE 20 PIZZAS POUR CE SOIR ! LIVRE-LES CHAUDES !",win:"ENCORE CHAUDES ! LE CHEF DU PROTOCOLE EST CONQUIS !",tip:150,place:"SAINT-CYR-L'ÉCOLE"},
 {n:"LÉA",r:"PHOTOGRAPHE",lk:"photo",bg:"city",req:"LE SOLEIL SE COUCHE SUR LA TOUR EIFFEL DANS 10 MIN ! EMMÈNE-MOI AU TROCADÉRO !",win:"CLIC ! LA PHOTO DE L'ANNÉE !",tip:85,place:"MAILLOT"},
 {n:"MARCEL",r:"PEINTRE DE MONTMARTRE",lk:"peintre",bg:"city",req:"MON EXPO PLACE DU TERTRE OUVRE BIENTÔT ET MES TOILES SONT RESTÉES À CLICHY !",win:"MAGNIFIQUE ! TU MÉRITES TON PORTRAIT !",tip:60,place:"CLICHY"});
PROP.pizza=function(x,y,s){for(let i=0;i<5;i++){const yy=y-i*4*s;bfr(x-12*s,yy-4*s,24*s,4*s,"#f4ead8");bfr(x-12*s,yy-4*s,24*s,.8*s,"#d8c8a8");bfr(x-4*s,yy-3.2*s,8*s,2*s,"#c81e1e")}btxt("POINT PIZZA",x,y-21*s,"#c81e1e",Math.max(3,Math.round(3*s)),"center")};
function elyGate(cx,by,s){bfr(cx-46*s,by-44*s,92*s,44*s,"#e8dcc0");bfr(cx-46*s,by-46*s,92*s,3*s,"#f4ecd8");for(let i=0;i<6;i++)bfr(cx-42*s+i*16*s,by-38*s,6*s,10*s,"#26304a");bfr(cx-14*s,by-36*s,28*s,36*s,"#1a1a20");for(let i=0;i<7;i++)bfr(cx-13*s+i*4*s,by-34*s,1.2*s,34*s,"#d8b040");bfr(cx-14*s,by-38*s,28*s,3*s,"#d8b040");
 bfr(cx-2*s,by-60*s,1*s,16*s,"#3a3a40");bfr(cx-1*s,by-60*s,4*s,6*s,"#1e48b0");bfr(cx+3*s,by-60*s,4*s,6*s,"#ffffff");bfr(cx+7*s,by-60*s,4*s,6*s,"#d01818")}
STORY.push({i2(){scene("shop");bfr(20,18,200,16,"#c81e1e");btxt("POINT PIZZA • SAINT-CYR-L'ÉCOLE",120,29,"#ffffff",5,"center");PROP.pizza(180,140,1.6);person(70,94,2.1,"pizzaiolo","phone");caption("APPEL DE L'ÉLYSÉE",4,4,96);bubble("LE DÎNER D'ÉTAT EST RATÉ : IL NOUS FAUT 20 PIZZAS AU PALAIS !",96,38,140,110,80)},
 go:"20 PIZZAS BIEN CALÉES. DIRECTION L'ÉLYSÉE !",prop:"pizza",
 w1(){scene("city");elyGate(120,150,1.6);person(60,94,2.1,"protocole","cheer");person(190,94,2.1,"garde","idle");PROP.pizza(110,150,1.1);sfx("BRAVISSIMO !",130,30,10,"#ffd23f");caption("PALAIS DE L'ÉLYSÉE",4,4,110)},
 bust:"LES PIZZAS À LA FOURRIÈRE ?! L'ÉLYSÉE VA COMMANDER AILLEURS...",wreck:"VINGT PIZZAS EN MILLE MORCEAUX DANS LE COFFRE !",miss:"L'ÉLYSÉE, C'ÉTAIT LA SORTIE PORTE MAILLOT ! LES PIZZAS REFROIDISSENT !"},
 {i2(){scene("city");person(80,94,2.1,"photo","phone");PROP.camera(170,98,1.6);caption("PORTE MAILLOT • 19H52",4,4,110);bubble("LA LUMIÈRE PARFAITE, C'EST DANS 10 MINUTES !",100,30,124,100,80)},
 go:"ACCROCHE TON APPAREIL, ON FILE AU TROCADÉRO !",ride:1,rider:"photo",
 w1(){scene("city");carPic(170,152,70,MONF.eiffel(0));person(70,94,2.1,"photo","up");PROP.camera(110,98,1.3);sfx("CLIC !",150,30,12,"#ffd23f");caption("PLACE DU TROCADÉRO",4,4,110)},
 bust:"PLUS DE LUMIÈRE, PLUS DE PHOTO... MERCI LA POLICE.",wreck:"MON OBJECTIF EST EN MORCEAUX !",miss:"LA MUETTE, C'ÉTAIT LA SORTIE D'AVANT !"},
 {i2(){scene("city");person(80,94,2.1,"peintre","point");PROP.book(170,110,1.6);caption("PLACE DU TERTRE",4,4,90);bubble("MES TOILES SONT À CLICHY ET L'EXPO OUVRE BIENTÔT !",100,30,124,100,80)},
 go:"LES TOILES SONT À L'ARRIÈRE. À NOUS LA BUTTE !",ride:1,rider:"peintre",
 w1(){scene("city");carPic(130,150,150,MONF.sacre(0));person(60,94,2.1,"peintre","cheer");person(190,94,2.1,"usa","wave");caption("PARVIS DU SACRÉ-CŒUR",4,4,120);sfx("BRAVO !",120,30,12,"#ffd23f")},
 bust:"MES TOILES DANS UN COMMISSARIAT... QUELLE ÉPOQUE !",wreck:"MES TOILES ! TOUT EST RAYÉ !",miss:"MONTMARTRE, C'ÉTAIT PORTE DE CLIGNANCOURT !"});
function mapPre(mi){const m=MIS[mi];if(!m||!m.pre)return;const X=bx_,cx=120,cy=82,sc=.0105,A=PERI.portes[m.from];if(!A)return;const ax=cx+A[0]*sc,ay=cy-A[1]*sc;X.strokeStyle="#1f4fb4";X.lineWidth=3;X.setLineDash([5,3]);X.beginPath();X.moveTo(2,ay+30);X.quadraticCurveTo(20,ay+6,ax,ay);X.stroke();X.setLineDash([]);bfr(1,ay+26,8,8,"#111");bfr(2,ay+27,6,6,"#3cff6a");btxt("A13 • ST-CYR",11,ay+33,"#111",4,"left")}function imgD(p){return IMGD[p]||p}
function illSrc(mi,t){return imgD("ill/"+(t?"t":"m")+String(mi+1).padStart(2,"0")+".webp")}

const _bdH=bdHTML;
bdHTML=function(kind,mi0){const mi=mi0===undefined?MI:mi0,h=_bdH(kind,mi0);if(kind!="intro"||POLICE||!MIS[mi]||mi>=20)return h;
 const cl=CL[mi]||CL[0];BDQ=BDQ.slice(1);
 return "<div class='bd bdi'><figure class='ill'><img src='"+illSrc(mi)+"' alt='' onerror=\"this.parentNode.style.display='none'\"><span class='cap'>"+cl.n+"\u00a0• "+cl.r+"</span><span class='bub'>"+String(cl.req).replace(/ ([!?:;»])/g,"\u00a0$1")+"</span></figure>"+BDQ.map((_,i)=>"<canvas class='bdp' width='480' height='320' data-i='"+i+"'></canvas>").join("")+"</div>"};
(function(){for(const k of GFXA){const im=new Image();im.onload=()=>gfxReady(k,im);im.src=imgD("gfx/"+k+".webp")}})();

/* ===== Viralité : défi du jour (même course pour tous), série de jours, fantôme du record, écarts en direct,
   frôlages, carte de résultat à partager (texte façon Wordle + image), rejouer en un clic ===== */
const GAME_URL="https://autoplusgouss-stack.github.io/Paris-Rush/";/* ← adresse publique du jeu (itch.io, etc.) : elle apparaîtra dans les partages */
const VW={run:0,dist:0,tot:1,cp:0,spl:[],grid:[],near:0,combo:0,lastNear:-9,flash:0,fl:0,cops:0,pc:0,leg:0,lseg:null,rec:[],rt:0,nr:0,gh:null,ghc:null,win:0,badgeT:0};
let DAILY=0,DSAVE=null,DDEF=null;
const DPOOL=[0,1,9,10,14,15,18,19];
function vwLS(k,v){try{if(v===undefined){const s=localStorage.getItem(k);return s?JSON.parse(s):null}localStorage.setItem(k,JSON.stringify(v))}catch(e){return null}}
function dayNo(){const d=new Date();return Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,10,3))/864e5)+1}
function rnd32(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function dailyDef(){const n=dayNo(),r=rnd32(n*7919+13);let mi=DPOOL[Math.floor(r()*DPOOL.length)];const prev=rnd32((n-1)*7919+13);if(DPOOL[Math.floor(prev()*DPOOL.length)]==mi)mi=DPOOL[(DPOOL.indexOf(mi)+3)%DPOOL.length];
 return{n,mi,night:r()<.35?1:0,wx:r()<.3?1:0,traf:2+Math.floor(r()*2)}}
function dCond(D){return (D.night?"🌙 DE NUIT":"☀️ DE JOUR")+" • "+(D.wx?"🌧 PLUIE":"SEC")+" • TRAFIC "+["","","DENSE","TRÈS DENSE","INFERNAL"][D.traf]}
function streak(){const s=vwLS("prStreak")||{last:0,s:0};return s.last>=dayNo()-1?s.s:0}
function fmtD(d){const a=Math.abs(d);return (d<0?"−":"+")+a.toFixed(1).replace(".",",")+" S"}
(function(){try{const b=document.createElement("div");b.id="vwb";document.body.appendChild(b);const n=document.createElement("div");n.id="vwn";document.body.appendChild(n)}catch(e){}})();
function badge(t,bg,fg,dur){const b=document.getElementById("vwb");if(!b)return;b.textContent=t;b.style.background=bg;b.style.color=fg||"#111";b.style.opacity=1;clearTimeout(badge._t);badge._t=setTimeout(()=>b.style.opacity=0,(dur||2.2)*1000)}
function nearPop(t){const n=document.getElementById("vwn");if(!n)return;n.textContent=t;n.style.opacity=1;clearTimeout(nearPop._t);nearPop._t=setTimeout(()=>n.style.opacity=0,900)}
function whoosh(){if(!ac)return;try{const o=ac.createOscillator(),gg=ac.createGain();o.type="sawtooth";o.frequency.setValueAtTime(900,ac.currentTime);o.frequency.exponentialRampToValueAtTime(180,ac.currentTime+.22);gg.gain.setValueAtTime(.05,ac.currentTime);gg.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.25);o.connect(gg);gg.connect(ac.destination);o.start();o.stop(ac.currentTime+.26)}catch(e){}}
/* --- défi du jour --- */
function dailyBanner(){const D=dailyDef(),m=MIS[D.mi],st=vwLS("prDay"+D.n)||{},sk=streak();
 return "<button class='dlyb' id='dlyb'>⚡ DÉFI DU JOUR #"+D.n+(sk?" • 🔥 "+sk+" J":"")+"<small>"+m.t+" • "+dCond(D)+"<br>"+(st.best?"TON RECORD DU JOUR : "+fmt(st.best)+" ("+st.tries+" ESSAI"+(st.tries>1?"S":"")+") • FAIS MIEUX !":"MÊME COURSE POUR TOUT LE MONDE AUJOURD’HUI : FAIS TON TEMPS ET DÉFIE TES POTES")+"</small></button>"}
function bindBanner(){const b=document.getElementById("dlyb");if(b)b.onclick=e=>{e.stopPropagation();try{initSnd()}catch(_){}dailyOpen()}}
function dailyApply(D){if(!DAILY){DSAVE={n:NIGHT,w:WXS,t:TRAF};DAILY=1}DDEF=D;if(NIGHT!=D.night)setNight(D.night);setWx(D.wx);setTraf(D.traf)}
function dailyExit(){if(!DAILY)return;DAILY=0;DDEF=null;if(DSAVE){if(NIGHT!=DSAVE.n)setNight(DSAVE.n);setWx(DSAVE.w);setTraf(DSAVE.t)}DSAVE=null}
function dailyOpen(){const D=dailyDef(),m=MIS[D.mi],cl=CL[D.mi]||CL[0],st=vwLS("prDay"+D.n)||{};if(PCI!==undefined&&ci==PCI)ci=0;dailyApply(D);state="menu";ov.style.display="flex";ov.onclick=null;
 ov.innerHTML="<h1>⚡ DÉFI DU JOUR #"+D.n+"</h1><div class='ttl'>"+m.t+"</div><figure class='ill dly'><img src='"+illSrc(D.mi)+"' alt='' onerror=\"this.parentNode.style.display='none'\"><span class='cap'>"+cl.n+" • "+cl.r+"</span><span class='bub'>"+String(cl.req).replace(/ ([!?:;»])/g," $1")+"</span></figure><p class='y'>"+dCond(D)+"<br>"+(m.from?"DÉPART "+String(m.from).toUpperCase()+" → "+String(m.dest).toUpperCase():"BASTILLE → CHAMPS-ÉLYSÉES")+" • "+misKm(D.mi).toFixed(1).replace(".",",")+" KM</p><p>ESSAIS ILLIMITÉS, SEUL TON MEILLEUR TEMPS COMPTE. TON FANTÔME TE SUIT DÈS LE 2E ESSAI.<br>"+(st.best?"🏆 TON RECORD : <b style='color:#ffd23f'>"+fmt(st.best)+"</b> • "+st.tries+" ESSAI(S)":"AUCUN TEMPS AUJOURD’HUI POUR L’INSTANT")+"</p><div><button class='b big' id='dgo'>▶ GO !</button><button class='b' id='dbk'>◀ MENU</button></div>";
 document.getElementById("dgo").onclick=e=>{e.stopPropagation();dailyGo()};document.getElementById("dbk").onclick=e=>{e.stopPropagation();dailyExit();menu()}}
function dailyGo(){const D=DDEF||dailyDef();dailyApply(D);const st=vwLS("prDay"+D.n)||{};st.tries=(st.tries||0)+1;vwLS("prDay"+D.n,st);try{initSnd()}catch(e){}start(ci,D.mi);if(st.tries>1)cd=Math.min(cd,2)}
/* menus : bandeau du défi en tête */
const _menu=menu;menu=function(){dailyExit();_menu();try{ov.insertAdjacentHTML("afterbegin",dailyBanner());bindBanner()}catch(e){}};
const _missionMenu=missionMenu;missionMenu=function(){dailyExit();_missionMenu();try{const h=ov.querySelector("h1");if(h)h.insertAdjacentHTML("afterend",dailyBanner());else ov.insertAdjacentHTML("afterbegin",dailyBanner());bindBanner()}catch(e){}};
/* --- fin de course : panneau défi / record / partage --- */
const _endBtns=endBtns;endBtns=function(){_endBtns();try{vwEnd()}catch(e){console.error(e)}};
function vwEnd(){if(POLICE)return;ghDrop();const tot=raceT+pen,win=VW.win,par=refT(MI),D=DAILY&&DDEF?DDEF:null;const grid=VW.grid.slice();
 if(win){grid.push(tot<=par*.72?"🟩":tot<=par*.86?"🟨":tot<=par?"🟧":"🟥");const fin=grid[grid.length-1];while(grid.length<8)grid.splice(grid.length-1,0,fin)}while(grid.length<8)grid.push("⬛");
 const prev=vwLS(ghKey());let rec=false;if(win&&(!prev||tot<prev.t)){rec=!!prev;vwLS(ghKey(),{t:+tot.toFixed(2),rec:VW.rec,spl:VW.spl});}
 const dPrev=prev&&prev.t;let st=null;
 if(D){st=vwLS("prDay"+D.n)||{tries:1};if(win&&(!st.best||tot<st.best)){Object.assign(st,{best:+tot.toFixed(2),grid:grid.join(""),near:VW.near,flash:VW.flash,dmg:Math.round(pl.dmg),med:medOf(tot,par)})}vwLS("prDay"+D.n,st);
  if(win){const s=vwLS("prStreak")||{last:0,s:0};if(s.last!=D.n){s.s=s.last==D.n-1?s.s+1:1;s.last=D.n;vwLS("prStreak",s)}}}
 const med=win?medOf(tot,par):0,cmp=win&&dPrev?(tot<dPrev?"🏆 NOUVEAU RECORD ("+fmtD(tot-dPrev)+")":"RECORD À BATTRE : "+fmt(dPrev)+" ("+fmtD(tot-dPrev)+")"):"";
 const h="<div class='vw'>"+(D?"<div style='color:#ffd23f;font-size:10px'>⚡ DÉFI DU JOUR #"+D.n+(streak()?" • 🔥 SÉRIE : "+streak()+" J":"")+"</div>":"")+"<div class='vwg'>"+grid.join("")+"</div><div class='vwl'>"+(win?"⏱ <b>"+fmt(tot)+"</b> "+(MEDN[med]||""):"❌ "+({wreck:"ÉPAVE",busted:"ARRÊTÉ PAR LA POLICE",fail:"RATÉ"}[ENDK]||"RATÉ"))+(cmp?"<br>"+cmp:"")+(D&&st&&st.best?"<br>MEILLEUR TEMPS DU JOUR : <b>"+fmt(st.best)+"</b> • "+st.tries+" ESSAI(S)":"")+"<br>💨 "+VW.near+" FRÔLAGE(S) • 📸 "+VW.flash+" FLASH • 💥 "+Math.round(pl.dmg)+" %"+(VW.cops?" • 🚓 "+VW.cops:"")+"</div><div style='margin-top:8px'><button class='b big' id='vwre'>↻ REJOUER</button><button class='b big' id='vwsh'>📤 PARTAGER</button></div><div id='vwout'></div></div>";
 const h1=ov.querySelector("h1");if(h1)h1.insertAdjacentHTML("afterend",h);else ov.insertAdjacentHTML("afterbegin",h);
 const shareState={win,tot,grid,med,D,mi:MI,near:VW.near,flash:VW.flash,dmg:Math.round(pl.dmg),cops:VW.cops,rad:RADS.length?RADS[RADS.length-1]:null,tries:st&&st.tries};
 document.getElementById("vwre").onclick=e=>{e.stopPropagation();if(D)dailyGo();else start(ci,MI)};document.getElementById("vwsh").onclick=e=>{e.stopPropagation();vwShare(shareState)};
 if(D){const r3=document.getElementById("r3");if(r3)r3.onclick=()=>{dailyExit();missionMenu()};const r2=document.getElementById("r2");if(r2)r2.onclick=()=>{dailyExit();menu()};const r1=document.getElementById("r1");if(r1)r1.onclick=()=>dailyGo()}}
function shareText(S){const m=MIS[S.mi],u=GAME_URL||(/^https?:/.test(location.protocol)&&!/claude|anthropic|localhost/.test(location.host)?location.href.split(/[?#]/)[0]:"");
 return "🏎️ PARIS RUSH"+(S.D?" • Défi du jour #"+S.D.n:"")+"\n📍 "+m.t+(S.D?" "+(S.D.night?"🌙":"☀️")+(S.D.wx?"🌧️":""):"")+"\n"+(S.win?"⏱️ "+fmt(S.tot)+" "+(MEDN[S.med]||"")+(S.D&&S.tries?" ("+S.tries+" essai"+(S.tries>1?"s":"")+")":""):"💥 Raté…")+"\n"+S.grid.join("")+"\n💨 "+S.near+" frôlages • 📸 "+S.flash+" flash"+(S.cops?" • 🚓 "+S.cops:"")+"\n"+(S.D?"Même course pour tout le monde aujourd’hui. Bats mon temps ! 👇":"Bats mon temps ! 👇")+(u?"\n"+u:"")}
function shareCard(S,cb){const W2=1080,H2=1350,c=document.createElement("canvas");c.width=W2;c.height=H2;const x=c.getContext("2d"),m=MIS[S.mi],F="'Press Start 2P',monospace";
 const gr=x.createLinearGradient(0,0,0,H2);gr.addColorStop(0,"#0c0a2a");gr.addColorStop(.6,"#2a0f4a");gr.addColorStop(1,"#0c0a2a");x.fillStyle=gr;x.fillRect(0,0,W2,H2);
 const txt=(t,X,Y,sz,col,al)=>{x.lineJoin="round";x.font=sz+"px "+F;x.textAlign=al||"center";x.lineWidth=Math.max(4,sz/5);x.strokeStyle="#000";x.strokeText(t,X,Y);x.fillStyle=col;x.fillText(t,X,Y)};
 const draw=ill=>{txt("PARIS RUSH",W2/2,100,64,"#ffd23f");txt(S.D?"DÉFI DU JOUR #"+S.D.n:"MISSION "+String(S.mi+1).padStart(2,"0"),W2/2,160,30,"#ff5a4a");
  if(ill){const iw=960,ih=Math.round(iw*ill.height/ill.width);x.fillStyle="#000";x.fillRect(54,204,iw+12,ih+12);x.drawImage(ill,60,210,iw,ih)}else{const im=PSP[ci][0],h=430,w=Math.round(h*im.width/im.height);x.drawImage(im,(W2-w)/2,250,w,h)}
  txt(m.t,W2/2,830,30,"#fff");txt(S.win?fmt(S.tot):"RATÉ !",W2/2,950,96,S.win?"#ffd23f":"#ff5a4a");if(S.win&&S.med)txt(["","BRONZE","ARGENT","OR"][S.med],W2/2,1010,30,["","#d8925a","#d8dce4","#ffd23f"][S.med]);
  const cols={"🟩":"#3cff6a","🟨":"#ffd23f","🟧":"#ff9a3c","🟥":"#ff4a4a","⬛":"#2a2a40"};S.grid.forEach((q,i)=>{x.fillStyle="#000";x.fillRect(150+i*100-4,1046,88,88);x.fillStyle=cols[q]||"#555";x.fillRect(150+i*100,1050,80,80)});
  txt("💨 "+S.near+"   📸 "+S.flash+"   💥 "+S.dmg+"%",W2/2,1200,30,"#cfd6ff");txt(S.D?"MÊME COURSE POUR TOUS AUJOURD’HUI":"BATS MON TEMPS !",W2/2,1270,24,"#9ad");if(GAME_URL)txt(GAME_URL.replace(/^https?:\/\//,""),W2/2,1318,20,"#ffd23f");
  if(S.rad&&S.rad.u){const im=new Image();im.onload=()=>{const w=330,h=Math.round(w*im.height/im.width);x.save();x.translate(740,540);x.rotate(.06);x.fillStyle="#fff";x.fillRect(-12,-12,w+24,h+64);x.drawImage(im,0,0,w,h);x.font="18px "+F;x.fillStyle="#d01818";x.textAlign="center";x.fillText("FLASHÉ À "+S.rad.v+" KM/H",w/2,h+38);x.restore();cb(c)};im.onerror=()=>cb(c);im.src=S.rad.u}else cb(c)};
 const ill=new Image();ill.onload=()=>{let ok=1;try{const t=document.createElement('canvas');t.width=t.height=2;t.getContext('2d').drawImage(ill,0,0,2,2);t.toDataURL()}catch(e){ok=0}draw(ok?ill:null)};ill.onerror=()=>draw(null);ill.src=illSrc(S.mi)}
function vwShare(S){const t=shareText(S),out=document.getElementById("vwout");
 const fallback=(c,msg)=>{if(!out)return;out.innerHTML="<p>"+(msg||"")+"</p>"+(c?"<img alt='carte de résultat'><p>APPUI LONG OU CLIC DROIT SUR L’IMAGE POUR L’ENREGISTRER</p>":"")+"<textarea readonly></textarea>";out.querySelector("textarea").value=t;if(c){try{out.querySelector("img").src=c.toDataURL("image/png")}catch(e){}}};
 shareCard(S,c=>{const tryText=()=>{if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(()=>fallback(c,"✅ TEXTE COPIÉ ! COLLE-LE DANS TES MESSAGES, AVEC L’IMAGE CI-DESSOUS."),()=>fallback(c,"COPIE LE TEXTE CI-DESSOUS :"));else fallback(c,"COPIE LE TEXTE CI-DESSOUS :")};
  try{c.toBlob(b=>{try{const f=b&&new File([b],"paris-rush.png",{type:"image/png"});if(f&&navigator.canShare&&navigator.canShare({files:[f]}))navigator.share({files:[f],text:t}).catch(tryText);else if(navigator.share)navigator.share({text:t}).catch(tryText);else tryText()}catch(e){tryText()}},"image/png")}catch(e){tryText()}})}
const CHAL=(function(){const o={};try{(location.hash||"").replace(/^#/,"").split("&").forEach(p=>{const[k,v]=p.split("=");if(k&&v!==undefined)o[k]=+v})}catch(e){}return o})();
try{RCLIP=localStorage.getItem("prClip")===null?(("ontouchstart" in window)?0:1):+localStorage.getItem("prClip")}catch(e){}
(function(){try{const h=document.createElement("div");h.id="rh";document.body.appendChild(h)}catch(e){}})();
const POP={a:null,b:null};
badge=function(t,bg,fg,dur){POP.b={t,bg,fg:fg||"#111",u:T+(dur||2.2)}};
nearPop=function(t){POP.a={t,u:T+.9}};
const _hud=hud;hud=function(pz,c){_hud(pz,c);try{const S_=Math.min(3,WD()/320),W=WD()/S_;g.setTransform(S_,0,0,S_,0,0);
 if(RUSH&&state!="done"){const left=Math.max(0,RT-raceT),hot=left<=10;tx2("RUSH 60",8,14,"#ff5a4a",8);tx2(String(Math.ceil(left)),8,36,hot&&Math.floor(T*4)%2?"#ff3838":"#ffd23f",20);tx2(nfmt(RS.score)+" PTS",8,50,"#fff",10);if(VW.combo>1&&T-0<1e9&&VW.rt-VW.lastNear<3)tx2("COMBO ×"+Math.min(8,VW.combo),8,63,"#7cf9ff",8)}
 if(state=="race"){const b=POP.b;if(b&&b.u>T)tx2(b.t,W/2,40,b.bg=="#fff"?"#fff":b.bg,9,"center");const a=POP.a;if(a&&a.u>T)tx2(a.t,W/2,120-(1-(a.u-T)/.9)*8,"#7cf9ff",10,"center")}}catch(e){}};
function nfmt(n){return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g," ")}
function rushBest(){return +(vwLS("prRush")||0)}
/* bandeaux du titre et des menus : défi d'un ami, défi du jour, RUSH 60 */
const _dailyBanner=dailyBanner;
dailyBanner=function(){const b=rushBest(),ch=CHAL.r?"<br>🎯 UN POTE TE DÉFIE : BATS SES "+nfmt(CHAL.r)+" PTS !":"";
 const dj=CHAL.j==dayNo()&&CHAL.t?"<br>🎯 UN POTE TE DÉFIE : BATS SON "+fmt(CHAL.t)+" !":"";
 return _dailyBanner().replace("</small></button>",dj+"</small></button>")+"<button class='dlyb rsh' id='rshb'>🔥 RUSH 60 S<small>60 SECONDES SUR LE PÉRIPH’ : FONCE, FRÔLE LES VOITURES, FAIS-TOI FLASHER"+(b?"<br>TON RECORD : "+nfmt(b)+" PTS":"")+ch+"</small></button>"};
const _bindBanner=bindBanner;
bindBanner=function(){_bindBanner();const b=document.getElementById("rshb");if(b)b.onclick=e=>{e.stopPropagation();try{initSnd()}catch(_){}rushOpen()}};
function rushExit(){const h=document.getElementById("rh");if(h)h.style.display="none";if(!RUSH&&!RSAVE)return;RUSH=0;recStop();if(RSAVE){if(NIGHT!=RSAVE.n)setNight(RSAVE.n);setWx(RSAVE.w);setTraf(RSAVE.t);RSAVE=null}}
function rushOpen(){dailyExit();rushExit();if(ci==PCI||!unlocked(ci))ci=0;state="menu";ov.style.display="flex";ov.onclick=null;const b=rushBest(),rec=typeof MediaRecorder!="undefined"&&cv.captureStream;
 ov.innerHTML="<h1>🔥 RUSH 60 S</h1><img src='"+carImg(ci)+"' alt='' style='width:min(220px,50vw);image-rendering:pixelated;margin:6px auto'><p class='y'>60 SECONDES • PÉRIPH’ INTÉRIEUR • TRAFIC TRÈS DENSE</p><p>1 M PARCOURU = 1 PT<br>💨 FRÔLER UNE VOITURE : +100 × COMBO<br>📸 SE FAIRE FLASHER : + 2 × TA VITESSE<br>💥 ACCROCHAGE : −150 ET COMBO PERDU</p><p>"+(b?"🏆 TON RECORD : <b style='color:#ffd23f'>"+nfmt(b)+" PTS</b>":"AUCUN SCORE POUR L’INSTANT")+(CHAL.r?"<br>🎯 SCORE À BATTRE (DÉFI D’UN POTE) : <b style='color:#ff5a4a'>"+nfmt(CHAL.r)+" PTS</b>":"")+"</p><div><button class='b big' id='rgo'>▶ GO !</button>"+(rec?"<button class='b' id='rcl'>🎬 CLIP VIDÉO : "+(RCLIP?"OUI":"NON")+"</button>":"")+"<button class='b' id='rbk'>◀ MENU</button></div>";
 document.getElementById("rgo").onclick=e=>{e.stopPropagation();rushGo()};document.getElementById("rbk").onclick=e=>{e.stopPropagation();menu()};
 const c=document.getElementById("rcl");if(c)c.onclick=e=>{e.stopPropagation();RCLIP=RCLIP?0:1;try{localStorage.setItem("prClip",String(RCLIP))}catch(_){}c.textContent="🎬 CLIP VIDÉO : "+(RCLIP?"OUI":"NON")}}
const _menuR=menu;menu=function(){rushExit();_menuR()};
const _missionMenuR=missionMenu;missionMenu=function(){rushExit();_missionMenuR()};
const _dailyOpenR=dailyOpen;dailyOpen=function(){rushExit();_dailyOpenR()};
function rushEnd(why){if(RS.over)return;RS.over=1;state="done";pol.on=false;keys.up=keys.down=keys.left=keys.right=0;const h=document.getElementById("rh");if(h)h.style.display="none";
 const sc=RS.score,old=rushBest(),nb=sc>old;if(nb)vwLS("prRush",sc);const S={rush:1,score:sc,near:VW.near,cmax:RS.cmax,flash:VW.flash,vmax:Math.round(RS.vmax),crash:RS.crash,dist:Math.round(VW.dist),wreck:why=="wreck"};
 const fr=CHAL.r?(sc>CHAL.r?"<br>🎯 DÉFI DE TON POTE ("+nfmt(CHAL.r)+") : <b style='color:#3cff6a'>BATTU !</b> RENVOIE-LUI TON SCORE":"<br>🎯 DÉFI DE TON POTE : IL TE MANQUE <b style='color:#ff5a4a'>"+nfmt(CHAL.r-sc)+" PTS</b>"):"";
 ov.style.display="flex";ov.onclick=null;ov.innerHTML="<h1>"+(why=="wreck"?"💥 VOITURE DÉTRUITE !":"🏁 TEMPS ÉCOULÉ !")+"</h1><div class='vw'><div style='color:#ff5a4a;font-size:10px'>🔥 RUSH 60 S</div><div class='rsc'>"+nfmt(sc)+" PTS</div><div class='vwl'>"+(nb?(old?"🏆 NOUVEAU RECORD ! (+"+nfmt(sc-old)+")":"🏆 PREMIER SCORE ENREGISTRÉ"):"RECORD À BATTRE : <b>"+nfmt(old)+"</b> (IL TE MANQUE "+nfmt(old-sc)+")")+fr+"<br>🛣 "+nfmt(S.dist)+" M • 💨 "+S.near+" FRÔLAGE(S), COMBO MAX ×"+S.cmax+"<br>📸 "+S.flash+" FLASH • 💥 "+S.crash+" ACCROCHAGE(S) • 🚀 "+S.vmax+" KM/H</div><div style='margin-top:8px'><button class='b big' id='vwre'>↻ REJOUER</button><button class='b big' id='vwsh'>📤 PARTAGER</button>"+(RREC?"<button class='b big' id='vwcl'>🎬 MON CLIP</button>":"")+"<button class='b' id='rmn'>◀ MENU</button></div><div id='vwout'></div></div>";
 document.getElementById("vwre").onclick=e=>{e.stopPropagation();RS.over=0;rushGo()};document.getElementById("vwsh").onclick=e=>{e.stopPropagation();vwShare(S)};document.getElementById("rmn").onclick=e=>{e.stopPropagation();menu()};
 const cl=document.getElementById("vwcl");recStop(()=>{});if(cl)cl.onclick=e=>{e.stopPropagation();clipShow()}}
/* --- clip vidéo de la partie (enregistré dans le navigateur, rien n'est envoyé) --- */
function recStart(){RREC=null;if(!RCLIP||typeof MediaRecorder=="undefined"||!cv.captureStream)return;try{const ty=["video/mp4;codecs=avc1","video/webm;codecs=vp9","video/webm;codecs=vp8","video/webm"].find(t=>MediaRecorder.isTypeSupported(t));if(!ty)return;const st=cv.captureStream(30),r=new MediaRecorder(st,{mimeType:ty,videoBitsPerSecond:5e6}),ch=[];r.ondataavailable=e=>{if(e.data&&e.data.size)ch.push(e.data)};r.onstop=()=>{RBLOB=new Blob(ch,{type:ty.split(";")[0]});st.getTracks().forEach(t=>t.stop());if(r._cb)r._cb()};r.start(1000);RREC=r}catch(e){RREC=null}}
function recStop(cb){const r=RREC;if(!r||r.state=="inactive"){if(cb)cb();return}r._cb=cb;try{r.stop()}catch(e){if(cb)cb()}}
function clipShow(){const out=document.getElementById("vwout");if(!out)return;const go=()=>{if(!RBLOB||!RBLOB.size){out.innerHTML="<p>CLIP INDISPONIBLE SUR CE NAVIGATEUR.</p>";return}const u=URL.createObjectURL(RBLOB),ext=/mp4/.test(RBLOB.type)?"mp4":"webm";
  out.innerHTML="<video controls playsinline loop muted autoplay></video><div><a class='b' download='paris-rush-"+nfmt(RS.score).replace(/\s/g,"")+"pts."+ext+"'>⬇ TÉLÉCHARGER LE CLIP</a></div><p>POSTE-LE SUR TIKTOK / REELS / SHORTS. LA VIDÉO RESTE SUR TON APPAREIL.</p>";out.querySelector("video").src=u;out.querySelector("a").href=u};
 if(RREC&&RREC.state!="inactive")recStop(go);else setTimeout(go,RBLOB?0:400)}
/* --- partage : texte, image, lien de défi --- */
function chalHash(S){return S.rush?"#r="+S.score:S.D&&S.win?"#j="+S.D.n+"&t="+S.tot.toFixed(1):""}
function pubUrl(){return GAME_URL||(/^https?:/.test(location.protocol)&&!/claude|anthropic|localhost/.test(location.host)?location.href.split(/[?#]/)[0]:"")}
const _shareText=shareText;
shareText=function(S){const u=pubUrl();if(!S.rush){let t=_shareText(S);if(u&&chalHash(S))t=t.replace(u,u+chalHash(S));return t}
 return "🏎️ PARIS RUSH • 60 secondes sur le périph’\n🔥 "+nfmt(S.score)+" pts\n💨 "+S.near+" frôlages (combo ×"+S.cmax+") • 📸 "+S.flash+" flash • 🚀 "+S.vmax+" km/h"+(S.crash?" • 💥 "+S.crash:"")+"\nT’as 60 secondes pour faire mieux 👇"+(u?"\n"+u+chalHash(S):"")};
const _shareCard=shareCard;
shareCard=function(S,cb){if(!S.rush)return _shareCard(S,cb);const W2=1080,H2=1350,c=document.createElement("canvas");c.width=W2;c.height=H2;const x=c.getContext("2d"),F="'Press Start 2P',monospace";
 const gr=x.createLinearGradient(0,0,0,H2);gr.addColorStop(0,"#2a0a12");gr.addColorStop(.55,"#5a1020");gr.addColorStop(1,"#0c0a2a");x.fillStyle=gr;x.fillRect(0,0,W2,H2);
 x.strokeStyle="rgba(255,210,63,.18)";x.lineWidth=6;for(let i=0;i<9;i++){x.beginPath();x.moveTo(W2/2,560);x.lineTo(-300+i*210,H2);x.stroke()}
 const txt=(t,X,Y,sz,col)=>{x.lineJoin="round";x.font=sz+"px "+F;x.textAlign="center";x.lineWidth=Math.max(4,sz/5);x.strokeStyle="#000";x.strokeText(t,X,Y);x.fillStyle=col;x.fillText(t,X,Y)};
 txt("PARIS RUSH",W2/2,110,64,"#ffd23f");txt("🔥 RUSH 60 S",W2/2,180,34,"#ff5a4a");
 try{const im=PSP[ci][0],h=420,w=Math.round(h*im.width/im.height);x.imageSmoothingEnabled=true;x.drawImage(im,(W2-w)/2,250,w,h)}catch(e){}
 txt(nfmt(S.score),W2/2,850,120,"#ffd23f");txt("POINTS",W2/2,910,30,"#fff");
 txt("💨 "+S.near+" FRÔLAGES  ×"+S.cmax,W2/2,1010,30,"#7cf9ff");txt("📸 "+S.flash+" FLASH   🚀 "+S.vmax+" KM/H",W2/2,1075,30,"#cfd6ff");
 txt("60 SECONDES POUR FAIRE MIEUX",W2/2,1200,28,"#fff");const u=pubUrl();if(u)txt(u.replace(/^https?:\/\//,"").replace(/\/$/,""),W2/2,1270,20,"#ffd23f");cb(c)};
/* défi du jour lancé par un ami (lien #j=…&t=…) : verdict sur l'écran de fin */
const _endBtnsR=endBtns;endBtns=function(){_endBtnsR();try{if(DAILY&&DDEF&&CHAL.j==DDEF.n&&CHAL.t){const l=ov.querySelector(".vw .vwl");if(l){const tot=raceT+pen;l.insertAdjacentHTML("beforeend","<br>🎯 DÉFI DE TON POTE ("+fmt(CHAL.t)+") : "+(VW.win&&tot<CHAL.t?"<b style='color:#3cff6a'>BATTU ! RENVOIE-LUI TON TEMPS</b>":"<b style='color:#ff5a4a'>PAS ENCORE… REJOUE !</b>"))}}}catch(e){}};
const _hudFx=hud;hud=function(pz,c){try{fxPost()}catch(e){}_hudFx(pz,c)};
function exitHud(W){if(MODE!=1||!MS.nx||state=="done"||VIEW==1||POLICE||RUSH)return;const pz=pl.pos+PZ,t=MS.nx.find(o=>o.tgt),nx=nextEx(pz);
 if(nx&&!nx.tgt){const dn=(nx.i*SL-pz)/SL*SEGM;if(dn<300)tx2(NORM(nx.name).slice(0,20)+" : PAS CELLE-CI, TOUT DROIT",W-8,68,"#ff9a40",6,"right")}
 if(!t)return;const d=(t.i*SL-pz)/SL*SEGM,end=((t.i+NOSE)*SL-pz)/SL*SEGM;if(d>1500||end<0||(nx&&!nx.tgt))return;
 const right=pl.x>.45,bl=Math.floor(T*5)%2,act=d<700&&!right,w=166,h=36,x=W-8-w,y=45;
 g.fillStyle="#000";g.fillRect(x-1,y-1,w+2,h+2);g.fillStyle=act?(bl?"#ffd23f":"#ff8a1c"):d<=0?(bl?"#35d070":"#1c8a4a"):"#1c8a4a";g.fillRect(x,y,w,h);g.strokeStyle="#fff";g.lineWidth=1;g.strokeRect(x+2.5,y+2.5,w-5,h-5);
 const fg=act?"#1a1208":"#fff";g.fillStyle=fg;g.beginPath();g.moveTo(x+8,y+28);g.lineTo(x+18,y+18);g.lineTo(x+13.5,y+13.5);g.lineTo(x+27,y+9);g.lineTo(x+22.5,y+22.5);g.lineTo(x+18,y+18);g.lineTo(x+12,y+31);g.closePath();g.fill();
 g.font="7px "+FONT;g.textAlign="left";g.fillText("SORTIE "+NORM(t.name).slice(0,16),x+33,y+13);g.font="12px "+FONT;g.fillText(d>0?Math.max(10,Math.round(d/10)*10)+" M":"MAINTENANT !",x+33,y+29);
 if(d>0)for(let i=0;i<3;i++){g.fillStyle=d<(3-i)*100+100?fg:"rgba(255,255,255,.25)";g.beginPath();const bx=x+w-34+i*9;g.moveTo(bx,y+30);g.lineTo(bx+5,y+30);g.lineTo(bx+10,y+18);g.lineTo(bx+5,y+18);g.closePath();g.fill()}
 if(act&&toast.u<=0){g.fillStyle="rgba(0,0,0,.65)";g.fillRect(0,86,W,18);tx2(d<250?"SORTIE À DROITE, MAINTENANT  >>>":"SERRE À DROITE POUR SORTIR  >>>",W/2,99,bl?"#ffd23f":"#fff",10,"center")}}
const _hud3=hud;hud=function(pz,c){_hud3(pz,c);try{const S_=Math.min(3,WD()/320),W=WD()/S_;g.setTransform(S_,0,0,S_,0,0);if(state=="race"||state=="count"){exitHud(W);
 if(PL2.asp>.25&&VIEW!=1){tx2("ASPIRATION",W/2,134,"#7cf9ff",7,"center");g.fillStyle="#000";g.fillRect(W/2-31,137,62,6);g.fillStyle="#7cf9ff";g.fillRect(W/2-30,138,60*Math.min(1,PL2.asp/2),4)}}}catch(e){}};
/* flammes : dessinées sur les sorties d'échappement */
const _hudF=hud;hud=function(pz,c){try{if(FEEL.bf>0&&VIEW!=1&&EXH[ci]&&state=="race"){g.setTransform(1,0,0,1,0,0);const C_=CARS[ci],b=PSP[ci][0],scl=C_.u*(CD/PZ)*FX,bw=b.width*scl*3/(b._s||3),dh=b.height*scl*3/(b._s||3),a=Math.min(1,FEEL.bf/.1);g.globalCompositeOperation="lighter";for(const e of EXH[ci]){const x=W/2+e*bw,y=PB-2-dh*.1;glow(x,y,bw*.16,"255,150,40",.95*a);glow(x,y,bw*.07,"150,190,255",.9*a)}g.globalCompositeOperation="source-over"}}catch(e){}_hudF(pz,c)};
/* tunnels : le moteur résonne */
const _auUpdF=auUpd;auUpd=function(dt,th){_auUpdF(dt,th);try{if(!AU||!pl)return;const s=segs[Math.floor((pl.pos+PZ)/SL)],tn=s&&s.tun&&(state=="race"||state=="count"),t=ac.currentTime;if(FEEL.q0===null)FEEL.q0=AU.fl.Q.value;AU.fl.Q.setTargetAtTime(tn?Math.max(7,FEEL.q0*4):FEEL.q0,t,.08);if(tn){const G=GB[ci]||GB[0],r=pl.rpm/G.red;AU.fl.frequency.setTargetAtTime((220+r*1300*(th?1.25:.75))*G.cut*1.3,t,.04);AU.wind.gain.setTargetAtTime(Math.pow(Math.max(0,pl.v)/260,2)*.1,t,.1)}}catch(e){}};
/* sirène deux-tons 435/580 Hz toutes les 0,5 s, avec effet Doppler selon le rapprochement */
const _sirenF=sirenUpd;sirenUpd=function(){_sirenF();try{if(!os2||!ac)return;if(pol.on&&state=="race"&&!POLICE){const rel=Math.max(-25,Math.min(25,(FEEL.pd-pol.d)*60));FEEL.dp=(FEEL.dp||0)+(rel-(FEEL.dp||0))*.05;os2.frequency.value=(Math.floor(T*2)%2?435:580)*(1+FEEL.dp/340*2)}else if(POLICE)os2.frequency.value=Math.floor(T*2)%2?435:580;FEEL.pd=pol.d}catch(e){}};

/* ===== Classement mondial en ligne (Supabase) ===== */
const SB_URL="https://vzromhwhlvperhchiive.supabase.co",SB_KEY="sb_publishable_BuTNW33njpGh_es5hqJ3LA_FrO4-Y9d";
const LB={cache:{},tab:"rush",mi:0};

function lbNick(v){if(v!==undefined){vwLS("prNick",v);return v}return vwLS("prNick")||""}
function lbClean(s){return String(s||"").toUpperCase().replace(/[^A-Z0-9À-Ý _.-]/g,"").replace(/\s+/g," ").trim().slice(0,12)}
function lbEsc(s){return String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";")}
function lbHi(b){return b=="rush"}
function lbFmt(b,v){return lbHi(b)?nfmt(v)+" PTS":fmt(v/100)}
function lbName(b){if(b=="rush")return"RUSH 60 S";if(b[0]=="j")return"DÉFI DU JOUR #"+b.slice(1);const i=+b.slice(1)-1;return"MISSION "+b.slice(1)+(MIS[i]?" • "+MIS[i].t:"")}
function lbBoardMi(i){return"m"+String(i+1).padStart(2,"0")}
function sbPost(path,body,extra){const c=typeof AbortController!="undefined"?new AbortController():null,t=setTimeout(()=>{try{c&&c.abort()}catch(e){}},8000);
 return fetch(SB_URL+path,{method:"POST",cache:"no-store",headers:Object.assign({apikey:SB_KEY,"Content-Type":"application/json"},extra||{}),body:JSON.stringify(body),signal:c?c.signal:undefined}).finally(()=>clearTimeout(t))}
function lbGet(b){return sbPost("/rest/v1/rpc/classement",{b,p:lbNick()||null}).then(r=>r.ok?r.json():Promise.reject({st:r.status})).then(j=>{LB.cache[b]=j;return j})}
function lbSent(b){return vwLS("prLbS_"+b)}
function lbBetter(b,v){const o=lbSent(b);return o==null||(lbHi(b)?v>o:v<o)}
function lbSend(b,v,car){const n=lbNick();if(n.length<2)return Promise.reject({nick:1});
 return sbPost("/rest/v1/scores",{board:b,pseudo:n,score:Math.round(v),car:car|0},{Prefer:"return=minimal"}).then(r=>{if(r.ok){vwLS("prLbS_"+b,Math.round(v));return}return r.text().then(t=>Promise.reject({st:r.status,t}))})}
function lbErr(e){if(e&&e.t&&/trop rapide/.test(e.t))return"ATTENDS 15 SECONDES ENTRE DEUX ENVOIS.";if(e&&e.st==401||e&&e.st==403)return"SCORE REFUSÉ PAR LE SERVEUR.";if(e&&e.st==409||e&&e.st==400)return"SCORE REFUSÉ (PSEUDO : LETTRES ET CHIFFRES, 2 À 12).";return"CLASSEMENT INDISPONIBLE (PAS DE RÉSEAU ?)."}
function lbList(b,j,max){const top=(j&&j.top)||[],me=j&&j.moi,n=lbNick().toUpperCase(),M=["🥇","🥈","🥉"];
 if(!top.length)return"<p class='lbm'>PERSONNE ENCORE : SOIS LE PREMIER !</p>";
 const row=r=>"<li"+(r.pseudo==n?" class='me'":"")+"><b>"+(M[r.rang-1]||r.rang+".")+"</b><span>"+lbEsc(r.pseudo)+"<i>"+lbEsc((CARS[r.car]||CARS[0]).nm)+"</i></span><em>"+lbFmt(b,r.score)+"</em></li>";
 const sh=top.slice(0,max);let h="<ul class='lbl'>"+sh.map(row).join("");if(me&&!sh.some(r=>r.pseudo==me.pseudo))h+="<li class='gap'>…</li>"+row(me);
 return h+"</ul><p class='lbm'>"+j.total+" PILOTE"+(j.total>1?"S":"")+" CLASSÉ"+(j.total>1?"S":"")+(me?" • TOI : "+me.rang+(me.rang==1?"ER":"E"):"")+"</p>"}
function lbStop(el){["keydown","keyup","keypress"].forEach(k=>el.addEventListener(k,e=>{e.stopPropagation();if(k=="keydown"&&e.key=="Enter"){const g=document.getElementById(el.dataset.go);if(g)g.click()}}))}
function lbNickForm(id,label){return"<div class='lbf'><input id='"+id+"i' maxlength='12' placeholder='TON PSEUDO' autocomplete='nickname' value='"+lbEsc(lbNick())+"' data-go='"+id+"g'><button class='b' id='"+id+"g'>"+label+"</button></div>"}
/* panneau de fin de course : envoie le score si c'est ton meilleur et affiche le top */
function lbMount(b,v){const vw=ov.querySelector(".vw");if(!vw||document.getElementById("lbx"))return;
 vw.insertAdjacentHTML("afterend","<div class='lbx' id='lbx'><div class='lbh'>🏆 CLASSEMENT MONDIAL<br><small style='color:#cfd6ff;font-size:7px'>"+lbEsc(lbName(b))+"</small></div><div id='lbb'><p class='lbm'>CHARGEMENT…</p></div></div>");
 document.getElementById("lbx").addEventListener("click",e=>e.stopPropagation());
 const box=()=>document.getElementById("lbb");
 const show=(msg,err)=>lbGet(b).then(j=>{const x=box();if(x)x.innerHTML=(msg?"<p class='lbm"+(err?" err":"")+"'>"+msg+"</p>":"")+lbList(b,j,10)+"<div class='lbf'><button class='b' id='lbmore'>TOUS LES CLASSEMENTS</button>"+(lbNick()?"<button class='b' id='lbnk'>PSEUDO : "+lbEsc(lbNick())+"</button>":"")+"</div>";bind()}).catch(e=>{const x=box();if(x)x.innerHTML="<p class='lbm err'>"+lbErr(e)+"</p><div class='lbf'><button class='b' id='lbre'>↻ RÉESSAYER</button></div>";const r=document.getElementById("lbre");if(r)r.onclick=ev=>{ev.stopPropagation();go()}});
 const bind=()=>{const m=document.getElementById("lbmore");if(m)m.onclick=e=>{e.stopPropagation();lbOpen(b)};const k=document.getElementById("lbnk");if(k)k.onclick=e=>{e.stopPropagation();ask("CHANGER DE PSEUDO",1)}};
 const ask=(msg,chg)=>{const x=box();if(!x)return;x.innerHTML="<p class='lbm'>"+(msg||"ENTRE TON PSEUDO POUR APPARAÎTRE DANS LE CLASSEMENT")+"</p>"+lbNickForm("lbn",chg?"OK":"📤 ENVOYER");const i=document.getElementById("lbni");lbStop(i);
  document.getElementById("lbng").onclick=e=>{e.stopPropagation();const n=lbClean(i.value);if(n.length<2){i.focus();i.style.borderColor="#d6281c";return}const ch=n!=lbNick();lbNick(n);if(ch)Object.keys(localStorage).filter(k=>k.indexOf("prLbS_")==0).forEach(k=>{try{localStorage.removeItem(k)}catch(_){}});go()}};
 const go=()=>{if(!(v>0)){show();return}if(!lbNick()){ask();return}if(!lbBetter(b,v)){show("PAS MIEUX QUE TON SCORE DÉJÀ ENVOYÉ ("+lbFmt(b,lbSent(b))+").");return}
  const x=box();if(x)x.innerHTML="<p class='lbm'>ENVOI DU SCORE…</p>";lbSend(b,v,ci).then(()=>show("✔ SCORE ENVOYÉ !")).catch(e=>show(lbErr(e),1))};
 go()}
/* écran complet : onglets Rush / défi du jour / missions */
function lbOpen(b,back){dailyExit();rushExit();state="menu";ov.style.display="flex";ov.onclick=null;LB.back=back||LB.back||menu;
 if(b){LB.tab=b=="rush"?"rush":b[0]=="j"?"day":"mis";if(b[0]=="m")LB.mi=+b.slice(1)-1}
 const D=dailyDef(),bd=LB.tab=="rush"?"rush":LB.tab=="day"?"j"+D.n:lbBoardMi(LB.mi);
 const opts=MIS.map((m,i)=>"<option value='"+i+"'"+(i==LB.mi?" selected":"")+">"+String(i+1).padStart(2,"0")+" • "+lbEsc(m.t)+"</option>").join("");
 ov.innerHTML="<h1>🏆 CLASSEMENTS</h1><div class='lbt'><button class='b"+(LB.tab=="rush"?" on":"")+"' data-t='rush'>🔥 RUSH 60</button><button class='b"+(LB.tab=="day"?" on":"")+"' data-t='day'>⚡ DÉFI #"+D.n+"</button><button class='b"+(LB.tab=="mis"?" on":"")+"' data-t='mis'>🏁 MISSIONS</button></div>"+(LB.tab=="mis"?"<div class='lbt'><select id='lbsel'>"+opts+"</select></div>":"")+
 "<div class='lbx'><div class='lbh'>"+lbEsc(lbName(bd))+"</div><div id='lbb'><p class='lbm'>CHARGEMENT…</p></div></div><div class='lbf'><button class='b' id='lbnk2'>"+(lbNick()?"PSEUDO : "+lbEsc(lbNick()):"CHOISIR MON PSEUDO")+"</button><button class='b' id='lbbk'>◀ RETOUR</button></div><p class='tiny'>UN SEUL SCORE PAR PILOTE (SON MEILLEUR). LES TEMPS DES MISSIONS DÉPENDENT DE LA VOITURE : ELLE EST INDIQUÉE SOUS LE PSEUDO.</p>";
 ov.querySelectorAll("[data-t]").forEach(x=>x.onclick=e=>{e.stopPropagation();LB.tab=x.dataset.t;lbOpen()});
 const s=document.getElementById("lbsel");if(s)s.onchange=()=>{LB.mi=+s.value;lbOpen()};
 document.getElementById("lbbk").onclick=e=>{e.stopPropagation();const f=LB.back;LB.back=null;f()};
 document.getElementById("lbnk2").onclick=e=>{e.stopPropagation();const x=document.getElementById("lbb");x.innerHTML="<p class='lbm'>TON PSEUDO (2 À 12 CARACTÈRES)</p>"+lbNickForm("lbp","OK");const i=document.getElementById("lbpi");lbStop(i);i.focus();
  document.getElementById("lbpg").onclick=ev=>{ev.stopPropagation();const n=lbClean(i.value);if(n.length<2){i.style.borderColor="#d6281c";return}if(n!=lbNick()){lbNick(n);Object.keys(localStorage).filter(k=>k.indexOf("prLbS_")==0).forEach(k=>{try{localStorage.removeItem(k)}catch(_){}})}lbOpen()}};
 lbGet(bd).then(j=>{const x=document.getElementById("lbb");if(x&&!x.querySelector("input"))x.innerHTML=lbList(bd,j,20)}).catch(e=>{const x=document.getElementById("lbb");if(x)x.innerHTML="<p class='lbm err'>"+lbErr(e)+"</p>"})}
/* branchements */
const _lbBanner=dailyBanner;dailyBanner=function(){return _lbBanner()+"<button class='dlyb lbn' id='lbbn'>🏆 CLASSEMENTS MONDIAUX<small>RUSH 60, DÉFI DU JOUR ET CHAQUE MISSION : MESURE-TOI AUX AUTRES PILOTES</small></button>"};
const _lbBind=bindBanner;bindBanner=function(){_lbBind();const b=document.getElementById("lbbn");if(b)b.onclick=e=>{e.stopPropagation();const inMis=!!ov.querySelector(".ml");lbOpen(null,inMis?missionMenu:menu)}};
const _lbRush=rushEnd;rushEnd=function(why){const was=RS.over;_lbRush(why);if(was)return;try{lbMount("rush",RS.score)}catch(e){console.error(e)}};
const _lbEnd=vwEnd;vwEnd=function(){_lbEnd();try{if(POLICE)return;const D=DAILY&&DDEF?DDEF:null,tot=raceT+pen;lbMount(D?"j"+D.n:lbBoardMi(MI),VW.win?Math.round(tot*100):0)}catch(e){console.error(e)}};

/* ===== Son : reprise automatique (appli installée, retour d'arrière-plan, contexte audio interrompu) ===== */
function sndWake(gest){try{if(ac&&ac.state=="closed"){ac=null;AU=null}if(!ac){if(!gest)return;initSnd()}if(ac&&ac.state!="running"&&ac.resume){const p=ac.resume();if(p&&p.catch)p.catch(()=>{})}}catch(e){}}
["pointerdown","touchstart","touchend","mousedown","keydown","click"].forEach(t=>addEventListener(t,()=>sndWake(1),{capture:true,passive:true}));
document.addEventListener("visibilitychange",()=>{try{if(!ac)return;if(document.hidden){if(ac.state=="running"&&ac.suspend)ac.suspend()}else sndWake(0)}catch(e){}});
addEventListener("pageshow",()=>sndWake(0));addEventListener("focus",()=>sndWake(0));

/* ===== Trafic imposé en Rush 60 et défi du jour ; onglets Histoire / Rush / Défi / Classements ===== */
let TINT=0;function trafLock(){return (RUSH||DAILY)&&!TINT}
const _setTrafL=setTraf;setTraf=function(v){if(trafLock()){try{if(state=="race")msg("TRAFIC IMPOSÉ DANS CE MODE",1.4)}catch(e){}return}_setTrafL(v)};
const _dailyApplyL=dailyApply;dailyApply=function(D){TINT=1;try{_dailyApplyL(D)}finally{TINT=0}};
function trafBtn(){const b=document.getElementById("o_tf");if(!b)return;const L=trafLock();b.textContent="TRAFIC : "+TRN[TRAF]+(L?" 🔒":"");b.disabled=!!L;b.style.opacity=L?".55":"";b.title=L?"Trafic imposé en Rush 60 et défi du jour":""}
const _refreshOptL=refreshOpt;refreshOpt=function(){_refreshOptL();trafBtn()};
const _optBindL=optBind;optBind=function(){_optBindL();trafBtn()};

let NOBAN=0;
const _dailyBannerT=dailyBanner;dailyBanner=function(){if(NOBAN)return"";let n=0;try{n=MIS.filter((m,i)=>medGet(i)).length}catch(e){}
 return "<button class='dlyb his' id='hisb'>📖 MODE HISTOIRE<small>"+MIS.length+" MISSIONS DANS PARIS • "+(n?n+" TERMINÉE"+(n>1?"S":"")+" • "+stars()+" ★":"CHOISIS TA VOITURE ET LANCE-TOI")+"</small></button>"+_dailyBannerT()};
function tabsHTML(a){return "<nav class='tabs' id='tabs'>"+[["his","📖","HISTOIRE"],["rush","🔥","RUSH 60"],["day","⚡","DÉFI"],["lb","🏆","TOP"]].map(t=>"<button data-tab='"+t[0]+"'"+(t[0]==a?" class='on'":"")+"><span>"+t[1]+"</span>"+t[2]+"</button>").join("")+"</nav>"}
function tabsMount(a){try{const o=document.getElementById("tabs");if(o)o.remove();ov.insertAdjacentHTML("afterbegin",tabsHTML(a));ov.scrollTop=0;
 ov.querySelectorAll("#tabs button").forEach(b=>b.onclick=e=>{e.stopPropagation();const t=b.dataset.tab;if(t==a&&t!="his")return;try{initSnd()}catch(_){}if(t=="his")menu();else if(t=="rush")rushOpen();else if(t=="day")dailyOpen();else lbOpen(null,menu)})}catch(e){}}
const _menuT=menu;menu=function(){NOBAN=1;try{_menuT()}finally{NOBAN=0}tabsMount("his")};
const _missionMenuT=missionMenu;missionMenu=function(){NOBAN=1;try{_missionMenuT()}finally{NOBAN=0}tabsMount("his")};
const _rushOpenT=rushOpen;rushOpen=function(){_rushOpenT();tabsMount("rush")};
const _dailyOpenT=dailyOpen;dailyOpen=function(){_dailyOpenT();tabsMount("day")};
const _lbOpenT=lbOpen;lbOpen=function(b,back){_lbOpenT(b,back);tabsMount("lb")};
/* frôlages : affichés seulement en Rush 60, où ils rapportent des points */
const _nearPop3=nearPop;nearPop=function(t){if(RUSH)_nearPop3(t)};
function sirenUpd(){if(!os2||!ac)return;if((pol.on||POLICE)&&state=="race"){const I=POLICE?.55:Math.max(.25,Math.min(1,1-pol.d/450));os2.frequency.value=Math.floor(T*1.6)%2?435:580;gn2.gain.value=.012+.03*I}else gn2.gain.value=0}
function endBtns(){bdDraw();ecoBind();document.getElementById("r1").onclick=()=>start(ci,MI);document.getElementById("r3").onclick=missionMenu;document.getElementById("r2").onclick=menu}
const BT="<div><button class='b' id='r1'>REJOUER</button><button class='b' id='r3'>MISSIONS</button><button class='b' id='r2'>VOITURE</button></div>";
function tx2(t,x,y,col,sz,al){g.font=sz+"px "+FONT;g.textAlign=al||"left";g.fillStyle="#000";g.fillText(t,x+1,y+1);g.fillStyle=col;g.fillText(t,x,y)}
try{document.fonts&&document.fonts.load("8px 'Press Start 2P'").then(()=>{for(const k in GS)delete GS[k]})}catch(e){}
title();requestAnimationFrame(loop);

/* Installation de l’appli (service worker) */
if("serviceWorker" in navigator&&/^https?:$/.test(location.protocol))addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
