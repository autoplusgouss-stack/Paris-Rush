/* Paris Rush — sprites : dessin procédural des voitures, façades, monuments, mobilier urbain, textures ; chargement des images.
   Chargé en 4e. */
/* ===== NIVEAU 2 : pixel art haute densité (grille au quart d'unité), textures de chaussée, mobilier, pubs ===== */
var XLS=(UHDQ>=6?8:5),CXS=Math.max(6,XLS);
function xlOut(c,S,col){const r=Math.max(1.4,S*.34),o=document.createElement("canvas");o.width=c.width;o.height=c.height;const y=o.getContext("2d"),t=document.createElement("canvas");t.width=c.width;t.height=c.height;const z=t.getContext("2d");z.drawImage(c,0,0);z.globalCompositeOperation="source-in";z.fillStyle=col||"#0b0b14";z.fillRect(0,0,t.width,t.height);
 for(let a=0;a<12;a++)y.drawImage(t,Math.cos(a*Math.PI/6)*r,Math.sin(a*Math.PI/6)*r);y.drawImage(c,0,0);o._s=S;o._xl=1;return o}
function mkXL(w,h,fn,Q,S){S=S||XLS;Q=Q||4;const c=document.createElement("canvas");c.width=Math.round(w*S);c.height=Math.round(h*S);const x=c.getContext("2d");x.scale(S/Q,S/Q);x.lineCap="round";x.lineJoin="round";fn(x);return xlOut(c,S)}
function xlLvl(img,dw){const L=img._lv||(img._lv=[img]);let i=0;while(L[i].width>dw*1.6&&L[i].width>8){if(!L[i+1]){const c=document.createElement("canvas");c.width=Math.max(4,L[i].width>>1);c.height=Math.max(4,Math.round(c.width*img.height/img.width));const y=c.getContext("2d");y.imageSmoothingEnabled=true;y.imageSmoothingQuality="high";y.drawImage(L[i],0,0,c.width,c.height);L.push(c)}i++}return L[i]}
function rrp(x,a,b,w,h,r){x.beginPath();if(x.roundRect)x.roundRect(a,b,w,h,r);else x.rect(a,b,w,h)}
function rng(seed){let s=seed%2147483647;if(s<=0)s+=2147483646;return()=>(s=s*16807%2147483647)/2147483647}
function xlKit(x){return{
 M:(a,b,w,h,k)=>{x.fillStyle=k;x.fillRect(a,b,w,h)},
 P:(p,k)=>{x.fillStyle=k;x.beginPath();x.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)x.lineTo(p[i][0],p[i][1]);x.closePath();x.fill()},
 E:(cx,cy,rx,ry,k)=>{x.fillStyle=k;x.beginPath();x.ellipse(cx,cy,Math.max(.01,rx),Math.max(.01,ry),0,0,7);x.fill()},
 LG:(x0,y0,x1,y1,st)=>{const q=x.createLinearGradient(x0,y0,x1,y1);st.forEach(([o,k])=>q.addColorStop(o,k));return q},
 RG:(cx,cy,r0,r1,st)=>{const q=x.createRadialGradient(cx,cy,r0,cx,cy,r1);st.forEach(([o,k])=>q.addColorStop(o,k));return q},
 RR:(a,b,w,h,r,k)=>{x.fillStyle=k;rrp(x,a,b,w,h,r);x.fill()},
 LN:(p,w,k)=>{x.strokeStyle=k;x.lineWidth=w;x.beginPath();x.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)x.lineTo(p[i][0],p[i][1]);x.stroke()}}}

/* ---------- Fennec V6 niveau 2 (256 x 216 quarts d'unité) ---------- */
function golfXL(brk,col){return mkXL(64,54,x=>{const {M,P,E,LG,RG,RR,LN}=xlKit(x),c=col||"#1d4a35",L=sh(c,.42),L1=sh(c,.22),D1=sh(c,-.2),D2=sh(c,-.4),D3=sh(c,-.6),D4=sh(c,-.76);
 /* soubassement, essieu, silencieux */
 M(34,176,188,18,"#0a0a0d");M(56,186,144,4,"#1b1b21");M(56,186,144,1,"#30303a");RR(30,177,76,13,5,LG(0,177,0,190,[[0,"#3c3c44"],[.5,"#24242b"],[1,"#0e0e12"]]));M(110,182,40,6,"#121216");
 /* pneus : bande de roulement, sculptures, épaulements */
 for(const tx of[12,200]){const tw=44;RR(tx,140,tw,70,9,LG(tx,0,tx+tw,0,[[0,"#07070a"],[.16,"#1b1b21"],[.5,"#27272e"],[.84,"#1b1b21"],[1,"#07070a"]]));
  for(let y=178,r=0;y<207;y+=4.6,r++){M(tx+4,y,tw-8,1.5,"rgba(0,0,0,.6)");for(let i=0;i<4;i++)M(tx+7+i*9+(r%2)*4,y+1.5,1.3,3.1,"rgba(0,0,0,.4)")}
  M(tx+3,150,1.6,56,"rgba(255,255,255,.08)");M(tx+tw-4.6,150,1.6,56,"rgba(255,255,255,.05)");M(tx+6,207,tw-12,2,"#050507")}
 /* rétroviseurs (dos de coque) */
 for(const s of[-1,1]){const p=s<0?[[5,51],[24,48],[30,52],[30,66],[7,69],[5,65]]:[[251,51],[232,48],[226,52],[226,66],[249,69],[251,65]];
  M(s<0?26:220,56,10,6,D3);P(p,c);x.save();x.beginPath();x.moveTo(p[0][0],p[0][1]);p.forEach(q=>x.lineTo(q[0],q[1]));x.closePath();x.clip();
  x.fillStyle=LG(0,48,0,69,[[0,"rgba(255,255,255,.42)"],[.25,"rgba(255,255,255,.08)"],[.7,"rgba(0,0,0,.12)"],[1,"rgba(0,0,0,.5)"]]);x.fillRect(0,44,256,28);
  x.fillStyle=LG(s<0?5:251,0,s<0?30:226,0,[[0,"rgba(0,0,0,.35)"],[.4,"rgba(0,0,0,0)"]]);x.fillRect(0,44,256,28);x.restore()}
 /* caisse */
 const body=()=>{x.beginPath();x.moveTo(62,8);x.lineTo(194,8);x.quadraticCurveTo(204,8,207,16);x.lineTo(221,66);x.quadraticCurveTo(225,76,236,80);x.quadraticCurveTo(245,84,245,98);x.lineTo(245,154);x.lineTo(11,154);x.lineTo(11,98);x.quadraticCurveTo(11,84,20,80);x.quadraticCurveTo(31,76,35,66);x.lineTo(49,16);x.quadraticCurveTo(52,8,62,8);x.closePath()};
 body();x.fillStyle=c;x.fill();x.save();body();x.clip();
 /* reflets : ciel en haut, ligne d'horizon à l'épaulement, sol en bas */
 x.fillStyle=LG(0,8,0,154,[[0,"rgba(255,255,255,.38)"],[.06,"rgba(255,255,255,.15)"],[.4,"rgba(255,255,255,.05)"],[.46,"rgba(255,255,255,.32)"],[.495,"rgba(0,0,0,.0)"],[.75,"rgba(0,0,0,.1)"],[1,"rgba(0,0,0,.34)"]]);x.fillRect(0,0,256,160);
 x.fillStyle=LG(11,0,245,0,[[0,"rgba(0,0,0,.4)"],[.07,"rgba(0,0,0,.08)"],[.16,"rgba(0,0,0,0)"],[.84,"rgba(0,0,0,0)"],[.93,"rgba(0,0,0,.12)"],[1,"rgba(0,0,0,.5)"]]);x.fillRect(0,0,256,160);
 x.fillStyle=RG(72,92,2,52,[[0,"rgba(255,255,255,.2)"],[1,"rgba(255,255,255,0)"]]);x.fillRect(0,40,170,100);
 /* custode : léger galbe */x.fillStyle=LG(35,0,60,0,[[0,"rgba(255,255,255,.12)"],[1,"rgba(255,255,255,0)"]]);x.fillRect(30,16,30,60);
 x.restore();
 /* pavillon vu de dessus + becquet + 3e feu stop */
 P([[60,6],[196,6],[203,11],[53,11]],L1);M(66,6.3,124,.9,"rgba(255,255,255,.55)");
 x.fillStyle=LG(0,11,0,23,[[0,c],[.55,D1],[1,D4]]);x.beginPath();x.moveTo(51,11);x.lineTo(205,11);x.quadraticCurveTo(210,11,210,15);x.lineTo(208,22);x.lineTo(48,22);x.lineTo(46,15);x.quadraticCurveTo(46,11,51,11);x.closePath();x.fill();
 M(52,11,152,1.2,L);M(48,21.4,160,1.8,"#07070a");
 RR(103.5,13.4,49,5.4,1.6,"#0b0b0f");
 if(brk){RR(105,14.2,46,3.8,1.2,"#ff2a1c");M(107,15,42,1.5,"#ffe0d4");x.fillStyle=RG(128,16,2,26,[[0,"rgba(255,70,40,.5)"],[1,"rgba(255,70,40,0)"]]);x.fillRect(100,9,56,13)}
 else{RR(105,14.2,46,3.8,1.2,"#3e0a10");for(let i=0;i<11;i++)M(107+i*4,14.7,2.6,2.8,"#5c141c")}
 /* antenne */LN([[95,11],[102,2]],1.1,"#111115");E(95,11.3,2.4,1.1,"#18181c");
 /* lunette arrière : joint, habitacle visible, teinte, reflets, dégivrage */
 P([[53,22.5],[203,22.5],[216.5,72.5],[39.5,72.5]],"#050508");
 const GL=[[56,25],[200,25],[212,70],[44,70]];x.save();x.beginPath();x.moveTo(56,25);GL.forEach(p=>x.lineTo(p[0],p[1]));x.closePath();x.clip();
 M(40,20,180,9,"#22242c");x.fillStyle=LG(0,29,0,46,[[0,"#d2e0f2"],[.5,"#a8bad2"],[.6,"#8a8e98"],[1,"#70747e"]]);x.fillRect(40,29,180,17);
 M(40,44,180,5,"#0f1117");M(40,49,180,26,"#0b0d13");
 /* rétro intérieur + petit sapin parfumé */RR(119,29,18,5.4,1.6,"#09090c");LN([[128,34],[128,37]],.6,"#09090c");P([[128,36.5],[131.5,41.5],[129.6,41.5],[132.6,45.5],[123.4,45.5],[126.4,41.5],[124.5,41.5]],"#1f8a3a");
 /* siège + appuie-tête passager */RR(146,47,40,30,6,"#15151b");RR(155,35,24,13.5,5,"#25252d");M(158,35.8,18,1.3,"rgba(255,255,255,.14)");M(160,48,2,3,"#09090c");M(171,48,2,3,"#09090c");
 /* conducteur : dossier, épaules (t-shirt noir), barbe aux mâchoires, oreilles, cheveux courts bruns, appuie-tête */
 RR(67,50,46,28,6,"#141419");P([[60,74],[62,60],[68,55],[68,74]],"#19191d");P([[120,74],[118,60],[112,55],[112,74]],"#19191d");
 E(80.6,46.5,3.6,5.6,"#17100b");E(99.4,46.5,3.6,5.6,"#17100b");
 E(78.4,39.5,2.5,4.2,"#c48a68");E(101.6,39.5,2.5,4.2,"#c48a68");E(78.7,39.6,1.1,2.5,"#93603f");E(101.3,39.6,1.1,2.5,"#93603f");
 E(90,37.4,11.4,12.6,"#1b130d");x.fillStyle=RG(86,31,.5,13,[[0,"rgba(255,235,210,.16)"],[1,"rgba(255,235,210,0)"]]);x.beginPath();x.ellipse(90,37.4,11.4,12.6,0,0,7);x.fill();
 {const R=rng(606);for(let i=0;i<70;i++){const a=R()*7,d=Math.sqrt(R())*10.5,px=90+Math.cos(a)*d,py=37+Math.sin(a)*d*1.1;M(px,py,1.1,.7,R()<.5?"#2f2319":"#0f0a06")}}
 M(81,47.6,18,1.6,"#1b130d");x.strokeStyle="rgba(255,240,220,.3)";x.lineWidth=.9;x.beginPath();x.ellipse(90,37.4,11,12.2,0,3.5,5.9);x.stroke();RR(82,44.5,16,10.5,4,"#23232b");M(84,45.2,12,1.1,"rgba(255,255,255,.12)");
 /* banquette arrière + plage arrière avec haut-parleurs */
 RR(60,60,28,12,5,"#17171d");RR(168,60,28,12,5,"#17171d");M(63,60.6,22,1,"rgba(255,255,255,.08)");M(171,60.6,22,1,"rgba(255,255,255,.08)");
 M(40,66,180,6,"#09090c");for(const sx of[62,194]){E(sx,67.6,9,2.6,"#1c1c22");for(let i=-6;i<=6;i+=2)M(sx+i,67.2,.6,.8,"#2c2c34")}
 /* teinte + reflets du ciel + reflets obliques + dégivrage */
 x.fillStyle="rgba(8,12,22,.3)";x.fillRect(40,20,180,55);
 x.fillStyle=LG(0,25,0,54,[[0,"rgba(195,215,245,.44)"],[.35,"rgba(150,175,215,.12)"],[1,"rgba(150,175,215,0)"]]);x.fillRect(40,20,180,55);
 x.fillStyle="rgba(228,238,255,.15)";x.beginPath();x.moveTo(132,25);x.lineTo(150,25);x.lineTo(126,70);x.lineTo(108,70);x.closePath();x.fill();
 x.fillStyle="rgba(228,238,255,.08)";x.beginPath();x.moveTo(156,25);x.lineTo(164,25);x.lineTo(140,70);x.lineTo(132,70);x.closePath();x.fill();x.fillStyle="rgba(228,238,255,.1)";x.beginPath();x.moveTo(56,25);x.lineTo(64,25);x.lineTo(52,70);x.lineTo(44,70);x.closePath();x.fill();
 for(let y=33;y<67;y+=3.4){const xl=56-(y-25)*.267+6,xr=200+(y-25)*.267-6;M(xl,y,xr-xl,.45,"rgba(170,110,80,.2)")}
 LN([[59,30],[52,66]],.9,"rgba(150,100,70,.32)");LN([[197,30],[204,66]],.9,"rgba(150,100,70,.32)");
 x.restore();
 /* autocollant Point Pizza (coin de la lunette) */P([[188,57],[200,57],[194,67]],"#c81e1e");M(189.6,59.6,8.8,1.6,"#ffffff");
 /* essuie-glace arrière */LN([[128,70],[99,64]],2.2,"#0b0b0e");LN([[70,64.6],[127,67]],1.2,"#131317");E(128,70,3.4,2.6,"#0f0f13");E(127.2,69.2,1.2,.9,"#5c5c66");
 /* jonc de lunette + ligne de caractère */M(40,74.6,176,.9,L);M(40,75.6,176,.9,D3);
 x.strokeStyle="rgba(0,0,0,.5)";x.lineWidth=.9;x.beginPath();x.moveTo(41,76.5);x.lineTo(37,84);x.lineTo(86,84);x.moveTo(215,76.5);x.lineTo(219,84);x.lineTo(170,84);x.stroke();
 /* emblème chromé */E(128,86,7.8,7.8,"#09090c");x.fillStyle=RG(126,83,.5,8,[[0,"#ffffff"],[.5,"#c4c8d0"],[1,"#5a5e68"]]);x.beginPath();x.arc(128,86,7.1,0,7);x.fill();E(128,86,5.3,5.3,"#15233a");
 M(125.4,82.4,1.8,7.4,"#eef2f8");M(125.4,82.4,5.4,1.6,"#eef2f8");M(125.4,85.5,4.2,1.5,"#eef2f8");
 /* feux arrière Hella fumés noirs (style VR6) */
 for(const s of[-1,1]){const lx=s<0?16:170,lw=70,ly=85,lh=50,ox=s<0?lx:lx+lw-42,ix=s<0?lx+42:lx;
  RR(lx-1.6,ly-1.6,lw+3.2,lh+3.2,6,"#030304");RR(lx,ly,lw,lh,5,"#0e0e12");
  x.save();rrp(x,ox+1,ly+1,40,lh-2,4);x.clip();
  x.fillStyle=brk?LG(0,ly,0,ly+lh,[[0,"#ff3a26"],[1,"#b40c10"]]):LG(0,ly,0,ly+lh,[[0,"#380b11"],[1,"#1a0508"]]);x.fillRect(ox,ly,42,lh);
  for(const by of[ly+13,ly+36]){const bx=ox+21;x.fillStyle=RG(bx,by,0,12,brk?[[0,"#fff6ee"],[.18,"#ffbaa2"],[.5,"#ff3a26"],[1,"#9c0a0e"]]:[[0,"#7c2c32"],[.2,"#4c131a"],[.6,"#2a080c"],[1,"#130409"]]);x.beginPath();x.arc(bx,by,12,0,7);x.fill();
   x.strokeStyle=brk?"rgba(255,225,205,.35)":"rgba(255,140,140,.13)";x.lineWidth=.6;for(const r of[4,7.5,10.5]){x.beginPath();x.arc(bx,by,r,0,7);x.stroke()}
   E(bx,by,2,2,brk?"#ffffff":"#5a1a20")}
  for(let y=ly+2;y<ly+lh;y+=2.4)M(ox,y,42,.6,brk?"rgba(120,0,0,.16)":"rgba(0,0,0,.34)");x.restore();
  const iw=26,ixx=ix+1;
  for(const [yy,hh,base,bulb] of[[ly+1,23,"#1a1a20","#6e4c14"],[ly+26,23,"#212129","#9c9ca8"]]){x.save();rrp(x,ixx,yy,iw,hh,3);x.clip();x.fillStyle=base;x.fillRect(ixx,yy,iw,hh);
   x.fillStyle=RG(ixx+iw/2,yy+hh/2,0,11,[[0,bulb],[.25,"#3a3a44"],[.7,"#16161c"],[1,"#0c0c10"]]);x.beginPath();x.arc(ixx+iw/2,yy+hh/2,10,0,7);x.fill();
   x.strokeStyle="rgba(255,255,255,.07)";x.lineWidth=.6;for(const r of[4,7]){x.beginPath();x.arc(ixx+iw/2,yy+hh/2,r,0,7);x.stroke()}
   for(let i=ixx+1;i<ixx+iw;i+=2.6)M(i,yy,.5,hh,"rgba(0,0,0,.26)");x.restore()}
  M(s<0?ox+41:ox-.6,ly,1.6,lh,"#030304");M(ixx,ly+24.3,iw,1.4,"#030304");
  x.save();rrp(x,lx,ly,lw,lh,5);x.clip();
  x.fillStyle=LG(0,ly,0,ly+lh,[[0,"rgba(255,255,255,.22)"],[.08,"rgba(255,255,255,.04)"],[.5,"rgba(255,255,255,0)"],[1,"rgba(255,255,255,.05)"]]);x.fillRect(lx,ly,lw,lh);
  x.fillStyle="rgba(255,255,255,.07)";x.beginPath();x.moveTo(lx+(s<0?10:42),ly);x.lineTo(lx+(s<0?22:54),ly);x.lineTo(lx+(s<0?8:40),ly+lh);x.lineTo(lx+(s<0?-4:28),ly+lh);x.closePath();x.fill();x.restore();
  M(lx+4,ly+1,lw-8,.9,"rgba(255,255,255,.42)");E(lx+(s<0?11:59),ly+5,2.2,1.2,"rgba(255,255,255,.6)")}
 if(brk){x.save();body();x.clip();for(const ox of[16,198]){x.fillStyle=RG(ox+21,110,4,34,[[0,"rgba(255,70,40,.42)"],[1,"rgba(255,70,40,0)"]]);x.fillRect(ox-14,76,70,70)}x.restore()}
 /* bandeau noir laqué entre les feux + monogrammes chromés */
 RR(86,96,84,27,2,"#09090c");x.fillStyle=LG(0,96,0,123,[[0,"rgba(255,255,255,.17)"],[.15,"rgba(255,255,255,.03)"],[1,"rgba(255,255,255,0)"]]);rrp(x,86,96,84,27,2);x.fill();M(88,96.6,80,.8,"rgba(255,255,255,.32)");
 const chrome=LG(0,110,0,118,[[0,"#ffffff"],[.5,"#a4a8b2"],[1,"#e6eaf0"]]);x.textBaseline="alphabetic";
 x.font="bold 6.6px Arial,Helvetica,sans-serif";x.textAlign="left";x.fillStyle="#000";x.fillText("FENNEC",92.5,117.6);x.fillStyle=chrome;x.fillText("FENNEC",92,117);
 x.font="bold 8.4px Arial,Helvetica,sans-serif";x.textAlign="right";x.fillStyle="#000";x.fillText("V",160.1,118.1);x.fillStyle=chrome;x.fillText("V",159.5,117.5);x.fillStyle="#e01818";x.fillText("6",165,117.5);
 /* logement de plaque + éclaireurs */
 RR(88,123,80,27,3,LG(0,123,0,150,[[0,D4],[.3,D3],[1,D2]]));M(100,124,10,1.8,"#dde1e8");M(146,124,10,1.8,"#dde1e8");
 /* plaque FN-606-GT (bande bleue UE + département 78) */
 RR(90.6,127.6,74.8,17.8,1.8,"#111114");RR(91.6,128.6,72.8,15.8,1.3,"#f6f6f2");x.save();rrp(x,91.6,128.6,72.8,15.8,1.3);x.clip();M(91.6,128.6,8,15.8,"#1e48b0");M(156.4,128.6,8,15.8,"#1e48b0");x.restore();
 for(let i=0;i<12;i++){const a=i*Math.PI/6;M(95.6+Math.cos(a)*2.5-.35,133.4+Math.sin(a)*2.5-.35,.7,.7,"#ffd200")}
 x.textAlign="center";x.font="bold 4.6px Arial,Helvetica,sans-serif";x.fillStyle="#fff";x.fillText("F",95.6,142.6);x.font="bold 4px Arial,Helvetica,sans-serif";x.fillText("78",160.4,142.4);E(160.4,133.6,2.2,2.2,"#ffd200");E(160.4,133.6,1.2,1.2,"#1e48b0");
 x.font="bold 11px 'Arial Narrow',Arial,Helvetica,sans-serif";x.fillStyle="rgba(0,0,0,.22)";x.fillText("FN-606-GT",128.6,141.6,52);x.fillStyle="#111";x.fillText("FN-606-GT",128,140.9,52);
 /* pare-chocs couleur caisse, jonc noir, catadioptres, jupe */
 const bump=()=>{x.beginPath();x.moveTo(12,148);x.lineTo(244,148);x.quadraticCurveTo(250,149,250,156);x.lineTo(250,174);x.quadraticCurveTo(250,182,242,182);x.lineTo(14,182);x.quadraticCurveTo(6,182,6,174);x.lineTo(6,156);x.quadraticCurveTo(6,149,12,148);x.closePath()};
 M(12,146.4,232,2,"rgba(0,0,0,.55)");bump();x.fillStyle=c;x.fill();x.save();bump();x.clip();
 x.fillStyle=LG(0,148,0,182,[[0,"rgba(255,255,255,.34)"],[.1,"rgba(255,255,255,.07)"],[.45,"rgba(0,0,0,0)"],[1,"rgba(0,0,0,.48)"]]);x.fillRect(0,146,256,40);
 x.fillStyle=LG(6,0,250,0,[[0,"rgba(0,0,0,.42)"],[.08,"rgba(0,0,0,0)"],[.92,"rgba(0,0,0,0)"],[1,"rgba(0,0,0,.42)"]]);x.fillRect(0,146,256,40);
 M(0,159,256,11,"#131317");M(0,159,256,1,"#3c3c46");M(0,169,256,1,"#050507");for(let i=2;i<256;i+=3)M(i,160.5,.6,8,"rgba(255,255,255,.035)");
 for(const rx of[16,220]){M(rx,161,20,7,"#760a12");for(let i=0;i<10;i++)for(let j=0;j<3;j++)M(rx+1+i*1.9,161.6+j*2.1,1.2,1.4,(i+j)%2?"#c41a22":"#9a1018");M(rx,161,20,.8,"rgba(255,210,210,.38)")}
 M(0,176,256,6,"rgba(0,0,0,.25)");RR(194,172,10,5,1,"rgba(0,0,0,.35)");x.restore();
 /* double sortie d'échappement chromée (côté gauche) */
 for(const ex of[49,69]){E(ex,184.5,7.4,6.2,"#09090b");x.fillStyle=RG(ex-2,182,.5,7.5,[[0,"#ffffff"],[.4,"#c8ccd4"],[1,"#4a4e58"]]);x.beginPath();x.ellipse(ex,184,6.8,5.6,0,0,7);x.fill();E(ex,184.3,4.8,3.8,"#2c2c32");E(ex,184.7,3.6,2.8,"#09090b")}
},4,CXS)}


/* ===== Voitures niveau 2 (coordonnées en demi-unités, rendu au huitième d'unité) ===== */
function ckit(x,c){const K=xlKit(x),{M,P,E,LG,RG,RR,LN}=K,L=sh(c,.42),L1=sh(c,.22),D1=sh(c,-.2),D2=sh(c,-.4),D3=sh(c,-.6),D4=sh(c,-.76);
 const path=p=>{x.beginPath();x.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)x.lineTo(p[i][0],p[i][1]);x.closePath()};
 const bb=p=>{let y0=1e9,y1=-1e9,x0=1e9,x1=-1e9;for(const q of p){y0=Math.min(y0,q[1]);y1=Math.max(y1,q[1]);x0=Math.min(x0,q[0]);x1=Math.max(x1,q[0])}return[x0,y0,x1,y1]};
 const T={...K,c,L,L1,D1,D2,D3,D4,path,bb,
 /* peinture : ciel en haut, ligne d'horizon, sol en bas, flancs assombris, point chaud */
 paint(p,yh,col,soft){const k=col||c;path(p);x.fillStyle=k;x.fill();const [x0,y0,x1,y1]=bb(p),hf=Math.max(.06,Math.min(.9,((yh===undefined?y0+(y1-y0)*.42:yh)-y0)/(y1-y0)));x.save();path(p);x.clip();
  x.fillStyle=LG(0,y0,0,y1,[[0,"rgba(255,255,255,.38)"],[Math.min(.1,hf*.3),"rgba(255,255,255,.14)"],[hf*.85,"rgba(255,255,255,.04)"],[hf,soft?"rgba(255,255,255,.14)":"rgba(255,255,255,.3)"],[hf+.035,"rgba(0,0,0,0)"],[hf+(1-hf)*.5,"rgba(0,0,0,.1)"],[1,"rgba(0,0,0,.36)"]]);x.fillRect(x0,y0,x1-x0,y1-y0);
  x.fillStyle=LG(x0,0,x1,0,[[0,"rgba(0,0,0,.42)"],[.07,"rgba(0,0,0,.08)"],[.16,"rgba(0,0,0,0)"],[.84,"rgba(0,0,0,0)"],[.93,"rgba(0,0,0,.1)"],[1,"rgba(0,0,0,.46)"]]);x.fillRect(x0,y0,x1-x0,y1-y0);
  x.fillStyle=RG(x0+(x1-x0)*.28,y0+(y1-y0)*Math.min(.9,hf+.18),.5,(x1-x0)*.24,[[0,"rgba(255,255,255,.18)"],[1,"rgba(255,255,255,0)"]]);x.fillRect(x0,y0,x1-x0,y1-y0);x.restore()},
 tyre(tx,ty,w,h,moto){RR(tx,ty,w,h,moto?w*.45:Math.min(w,h)*.2,LG(tx,0,tx+w,0,[[0,"#07070a"],[.16,"#1b1b21"],[.5,"#28282f"],[.84,"#1b1b21"],[1,"#07070a"]]));
  for(let y=ty+h*.42,r=0;y<ty+h-2;y+=2.3,r++){M(tx+2,y,w-4,.75,"rgba(0,0,0,.6)");for(let i=0;i<4;i++)M(tx+3.5+i*(w-7)/4+(r%2)*2,y+.75,.65,1.5,"rgba(0,0,0,.4)")}
  M(tx+1.4,ty+4,.8,h-6,"rgba(255,255,255,.08)");M(tx+w-2.2,ty+4,.8,h-6,"rgba(255,255,255,.05)");M(tx+3,ty+h-1,w-6,1,"#050507")},
 mirror(mx,my,s){const p0=[[mx,my+2.5],[mx+8,my],[mx+10,my+1.6],[mx+10,my+10],[mx+1.2,my+10.6],[mx,my+9]],p=s>0?p0:p0.map(([a,b])=>[2*mx+10-a,b]);
  M(s>0?mx+8:mx-6,my+4,8,3.4,D3);path(p);x.fillStyle=c;x.fill();x.save();path(p);x.clip();x.fillStyle=LG(0,my,0,my+11,[[0,"rgba(255,255,255,.44)"],[.25,"rgba(255,255,255,.08)"],[.7,"rgba(0,0,0,.12)"],[1,"rgba(0,0,0,.52)"]]);x.fillRect(mx-4,my-1,18,13);
  x.fillStyle=LG(s>0?mx:mx+10,0,s>0?mx+10:mx,0,[[0,"rgba(0,0,0,.35)"],[.45,"rgba(0,0,0,0)"]]);x.fillRect(mx-4,my-1,18,13);x.restore()},
 /* conducteur (le héros : cheveux courts bruns, barbe, t-shirt noir) vu de dos */
 hero(cx,cy,s){s=s||1;RR(cx-11.5*s,cy+6.3*s,23*s,14*s,3*s,"#141419");P([[cx-15*s,cy+18*s],[cx-14*s,cy+11*s],[cx-11*s,cy+8.6*s],[cx-11*s,cy+18*s]],"#19191d");P([[cx+15*s,cy+18*s],[cx+14*s,cy+11*s],[cx+11*s,cy+8.6*s],[cx+11*s,cy+18*s]],"#19191d");
  E(cx-4.7*s,cy+4.6*s,1.8*s,2.8*s,"#17100b");E(cx+4.7*s,cy+4.6*s,1.8*s,2.8*s,"#17100b");E(cx-5.8*s,cy+1*s,1.25*s,2.1*s,"#c48a68");E(cx+5.8*s,cy+1*s,1.25*s,2.1*s,"#c48a68");E(cx-5.65*s,cy+1.05*s,.55*s,1.25*s,"#93603f");E(cx+5.65*s,cy+1.05*s,.55*s,1.25*s,"#93603f");
  E(cx,cy,5.7*s,6.3*s,"#1b130d");x.fillStyle=RG(cx-2*s,cy-3*s,.3,6.5*s,[[0,"rgba(255,235,210,.16)"],[1,"rgba(255,235,210,0)"]]);x.beginPath();x.ellipse(cx,cy,5.7*s,6.3*s,0,0,7);x.fill();
  {const R=rng(606);for(let i=0;i<46;i++){const a=R()*7,d=Math.sqrt(R())*5.2*s;M(cx+Math.cos(a)*d,cy-.2*s+Math.sin(a)*d*1.1,.55*s,.35*s,R()<.5?"#2f2319":"#0f0a06")}}
  x.strokeStyle="rgba(255,240,220,.3)";x.lineWidth=.45*s;x.beginPath();x.ellipse(cx,cy,5.5*s,6.1*s,0,3.5,5.9);x.stroke();
  RR(cx-4*s,cy+3.6*s,8*s,5.2*s,2*s,"#23232b");M(cx-3*s,cy+3.9*s,6*s,.55*s,"rgba(255,255,255,.12)")},
 person(cx,cy,s,hair,acc){s=s||1;RR(cx-10*s,cy+6.3*s,20*s,14*s,3*s,"#16161b");E(cx-5.6*s,cy+1*s,1.2*s,2*s,"#c08866");E(cx+5.6*s,cy+1*s,1.2*s,2*s,"#c08866");E(cx,cy,5.5*s,6.1*s,hair||"#3a2418");
  x.fillStyle=RG(cx-2*s,cy-3*s,.3,6*s,[[0,"rgba(255,255,255,.14)"],[1,"rgba(255,255,255,0)"]]);x.beginPath();x.ellipse(cx,cy,5.5*s,6.1*s,0,0,7);x.fill();
  if(acc=="kepi"){RR(cx-5.6*s,cy-6.4*s,11.2*s,5*s,1.2*s,"#1f2a5a");M(cx-5.6*s,cy-2.4*s,11.2*s,1.2*s,"#c8a040")}
  RR(cx-4*s,cy+3.6*s,8*s,5.2*s,2*s,"#23232b")},
 rest(cx,cy,s){s=s||1;RR(cx-10*s,cy+5*s,20*s,14*s,3*s,"#15151b");RR(cx-5*s,cy-2.5*s,10*s,6.6*s,2.4*s,"#25252d");M(cx-3.6*s,cy-2.1*s,7.2*s,.6*s,"rgba(255,255,255,.14)");M(cx-2.6*s,cy+4*s,.9*s,1.6*s,"#09090c");M(cx+1.8*s,cy+4*s,.9*s,1.6*s,"#09090c")},
 /* lunette : habitacle visible, teinte, reflets ; occ() dessine les occupants */
 glass(o,i_,occ,opt){opt=opt||{};path(o);x.fillStyle="#050508";x.fill();const [x0,ya,x1,yb]=bb(i_),hh=yb-ya;x.save();path(i_);x.clip();
  M(x0,ya,x1-x0,hh*.14,"#22242c");x.fillStyle=LG(0,ya+hh*.12,0,ya+hh*.5,[[0,"#d2e0f2"],[.5,"#a8bad2"],[.62,"#8a8e98"],[1,"#70747e"]]);x.fillRect(x0,ya+hh*.12,x1-x0,hh*.38);M(x0,ya+hh*.46,x1-x0,hh*.1,"#0f1117");M(x0,ya+hh*.56,x1-x0,hh*.5,"#0b0d13");
  if(opt.mir!==false){const mx=(x0+x1)/2;RR(mx-4,ya+hh*.2,8,2.4,.8,"#09090c")}
  if(occ)occ();
  if(opt.shelf!==false){M(x0,yb-hh*.12,x1-x0,hh*.14,"#09090c");if(opt.spk!==false)for(const sx of[x0+(x1-x0)*.12,x1-(x1-x0)*.12]){E(sx,yb-hh*.06,(x1-x0)*.04,hh*.05,"#1c1c22")}}
  x.fillStyle="rgba(8,12,22,.3)";x.fillRect(x0,ya,x1-x0,hh);x.fillStyle=LG(0,ya,0,ya+hh*.62,[[0,"rgba(195,215,245,.44)"],[.4,"rgba(150,175,215,.12)"],[1,"rgba(150,175,215,0)"]]);x.fillRect(x0,ya,x1-x0,hh);
  const wd=x1-x0,sx=x0+wd*.58;x.fillStyle="rgba(228,238,255,.15)";x.beginPath();x.moveTo(sx,ya);x.lineTo(sx+wd*.12,ya);x.lineTo(sx-wd*.04,yb);x.lineTo(sx-wd*.16,yb);x.closePath();x.fill();
  x.fillStyle="rgba(228,238,255,.08)";x.beginPath();x.moveTo(sx+wd*.16,ya);x.lineTo(sx+wd*.21,ya);x.lineTo(sx+wd*.05,yb);x.lineTo(sx,yb);x.closePath();x.fill();
  x.fillStyle="rgba(228,238,255,.1)";x.beginPath();x.moveTo(x0+wd*.04,ya);x.lineTo(x0+wd*.09,ya);x.lineTo(x0+wd*.02,yb);x.lineTo(x0-wd*.03,yb);x.closePath();x.fill();
  if(opt.def!==false)for(let y=ya+hh*.25;y<yb-hh*.12;y+=hh*.09)M(x0+wd*.08,y,wd*.84,.25,"rgba(170,110,80,.2)");x.restore();
  if(opt.wiper){const [px,py,ex,ey]=opt.wiper;LN([[px,py],[ex,ey]],1.1,"#0b0b0e");LN([[ex-(px-ex)*.75,ey+.3],[ex+(px-ex)*.75,ey+1.4]],.6,"#131317");E(px,py,1.7,1.3,"#0f0f13");E(px-.4,py-.4,.6,.45,"#5c5c66")}},
 /* plaque UE : bande bleue, étoiles, département */
 plate(cx,y,txt,w,dept){w=w||36;RR(cx-w/2-1,y-.9,w+2,9.8,1,"#111114");RR(cx-w/2,y,w,8,.7,"#f6f6f2");x.save();rrp(x,cx-w/2,y,w,8,.7);x.clip();M(cx-w/2,y,4,8,"#1e48b0");M(cx+w/2-4,y,4,8,"#1e48b0");x.restore();
  for(let i=0;i<12;i++){const a=i*Math.PI/6;M(cx-w/2+2+Math.cos(a)*1.25-.18,y+2.4+Math.sin(a)*1.25-.18,.36,.36,"#ffd200")}
  x.textAlign="center";x.textBaseline="alphabetic";x.font="bold 2.3px Arial,Helvetica,sans-serif";x.fillStyle="#fff";x.fillText("F",cx-w/2+2,y+7);x.font="bold 2px Arial,Helvetica,sans-serif";x.fillText(dept||"75",cx+w/2-2,y+7);E(cx+w/2-2,y+2.6,1.1,1.1,"#ffd200");E(cx+w/2-2,y+2.6,.6,.6,"#1e48b0");
  x.font="bold 5.6px 'Arial Narrow',Arial,Helvetica,sans-serif";x.fillStyle="rgba(0,0,0,.22)";x.fillText(txt,cx+.3,y+6.6,w-9.5);x.fillStyle="#111";x.fillText(txt,cx,y+6.25,w-9.5)},
 chrome(t,cx,cy,sz,al,col){x.font="bold "+sz+"px Arial,Helvetica,sans-serif";x.textAlign=al||"center";x.textBaseline="alphabetic";x.fillStyle="rgba(0,0,0,.6)";x.fillText(t,cx+sz*.07,cy+sz*.07);x.fillStyle=col||LG(0,cy-sz*.8,0,cy,[[0,"#ffffff"],[.5,"#a4a8b2"],[1,"#e6eaf0"]]);x.fillText(t,cx,cy)},
 /* bol réflecteur rond sous le verre */
 bowl(bx,by,r,brk,kind){const st=kind=="amber"?(brk?[[0,"#fff2c0"],[.3,"#ffb030"],[1,"#8a4a08"]]:[[0,"#ffcf70"],[.3,"#d98a18"],[1,"#5a2e06"]]):kind=="clear"?[[0,"#ffffff"],[.3,"#d8dce6"],[1,"#5a5e6a"]]:kind=="smoke"?[[0,"#7c2c32"],[.2,"#4c131a"],[.6,"#2a080c"],[1,"#130409"]]:brk?[[0,"#fff6ee"],[.18,"#ffbaa2"],[.5,"#ff3a26"],[1,"#9c0a0e"]]:[[0,"#ff7060"],[.25,"#d01820"],[.7,"#8a0c12"],[1,"#4a0408"]];
  x.fillStyle=RG(bx,by,0,r,st);x.beginPath();x.arc(bx,by,r,0,7);x.fill();x.strokeStyle="rgba(255,255,255,.14)";x.lineWidth=.3;for(const q of[.35,.65,.9]){x.beginPath();x.arc(bx,by,r*q,0,7);x.stroke()}E(bx,by,r*.18,r*.18,brk||kind=="clear"?"#ffffff":"#5a1a20")},
 /* verre de feu : rouge (ou fumé), nervures, reflet */
 lens(lx,ly,w,h,brk,o){o=o||{};const r=o.r===undefined?Math.min(w,h)*.18:o.r;RR(lx-.8,ly-.8,w+1.6,h+1.6,r+.6,"#030304");x.save();rrp(x,lx,ly,w,h,r);x.clip();
  x.fillStyle=o.col?o.col:brk?LG(0,ly,0,ly+h,[[0,"#ff4a30"],[1,"#c01014"]]):o.smoke?LG(0,ly,0,ly+h,[[0,"#380b11"],[1,"#1a0508"]]):LG(0,ly,0,ly+h,[[0,"#d0202a"],[1,"#86090f"]]);x.fillRect(lx,ly,w,h);
  if(o.bowls)for(const [bx,by,br,k] of o.bowls)T.bowl(bx,by,br,brk&&(!k||k=="red"),k||(o.smoke&&!brk?"smoke":"red"));
  if(o.ribs!==false)for(let y=ly+1;y<ly+h;y+=1.2)M(lx,y,w,.3,brk?"rgba(120,0,0,.14)":"rgba(0,0,0,.3)");
  x.fillStyle=LG(0,ly,0,ly+h,[[0,"rgba(255,255,255,.26)"],[.12,"rgba(255,255,255,.05)"],[1,"rgba(255,255,255,.04)"]]);x.fillRect(lx,ly,w,h);x.fillStyle="rgba(255,255,255,.08)";x.beginPath();x.moveTo(lx+w*.15,ly);x.lineTo(lx+w*.32,ly);x.lineTo(lx+w*.12,ly+h);x.lineTo(lx-w*.05,ly+h);x.closePath();x.fill();x.restore();
  M(lx+r*.6,ly+.25,w-r*1.2,.45,"rgba(255,255,255,.42)")},
 led(lx,ly,w,h,brk,dim){RR(lx-.6,ly-.6,w+1.2,h+1.2,h*.4,"#050506");RR(lx,ly,w,h,h*.35,brk?"#ff3020":dim||"#b0141c");M(lx+.8,ly+h*.25,w-1.6,h*.32,brk?"#ffe2d8":"#ff6a5a");if(brk){x.fillStyle="rgba(255,80,50,.35)";rrp(x,lx-1.2,ly-1.2,w+2.4,h+2.4,h*.6);x.fill()}},
 bloom(p,cx,cy,r){x.save();path(p);x.clip();x.fillStyle=RG(cx,cy,1,r,[[0,"rgba(255,70,40,.42)"],[1,"rgba(255,70,40,0)"]]);x.fillRect(cx-r,cy-r,r*2,r*2);x.restore()},
 strip(x0,y0,w,h){M(x0,y0,w,h,"#131317");M(x0,y0,w,.5,"#3c3c46");M(x0,y0+h-.5,w,.5,"#050507");for(let i=x0+1;i<x0+w;i+=1.5)M(i,y0+.75,.3,h-1.5,"rgba(255,255,255,.035)")},
 refl(rx,ry,w,h){M(rx,ry,w,h,"#760a12");for(let i=0;i<w/1;i++)for(let j=0;j<h/1;j++)M(rx+.5+i*1,ry+.3+j*1,.6,.7,(i+j)%2?"#c41a22":"#9a1018");M(rx,ry,w,.4,"rgba(255,210,210,.38)")},
 exhaust(ex,ey,w,h,oval,ti){const rr=oval?Math.min(w,h)*.48:Math.min(w,h)*.25;RR(ex-w/2-.8,ey-h/2-.8,w+1.6,h+1.6,rr+.6,"#09090b");RR(ex-w/2,ey-h/2,w,h,rr,RG(ex-w*.15,ey-h*.25,.3,w*.6,ti?[[0,"#e8f0ff"],[.4,"#9aa8c8"],[.8,"#6a5a8a"],[1,"#3a3448"]]:[[0,"#ffffff"],[.4,"#c8ccd4"],[1,"#4a4e58"]]));RR(ex-w/2+1,ey-h/2+1,w-2,h-2,Math.max(.3,rr-1),"#2c2c32");RR(ex-w/2+1.7,ey-h/2+1.7,w-3.4,h-3.4,Math.max(.2,rr-1.6),"#09090b")},
 under(x0,y0,w,h){M(x0,y0,w,h,"#0a0a0d");M(x0+w*.1,y0+h*.4,w*.8,1,"#1b1b21");M(x0+w*.1,y0+h*.4,w*.8,.4,"#30303a")},
 bumper(p,yh){T.paint(p,yh,null,1)},
 emblem(cx,cy,r,inner,txt,tc){E(cx,cy,r+.4,r+.4,"#09090c");x.fillStyle=RG(cx-r*.3,cy-r*.4,.2,r,[[0,"#ffffff"],[.5,"#c4c8d0"],[1,"#5a5e68"]]);x.beginPath();x.arc(cx,cy,r,0,7);x.fill();E(cx,cy,r*.76,r*.76,inner||"#15233a");if(txt){x.font="bold "+(r*1.25)+"px Arial,Helvetica,sans-serif";x.textAlign="center";x.textBaseline="middle";x.fillStyle=tc||"#eef2f8";x.fillText(txt,cx,cy+r*.06);x.textBaseline="alphabetic"}}};
 return T}

/* ---- Cyclone 16S : petite sportive, feux verticaux, logo doré ---- */
function clioXL(brk,col){const c=col||"#1f4fb4";return mkXL(64,50,x=>{const k=ckit(x,c),{M,P,E,LG,RR}=k;
 k.under(12,82,104,8);k.exhaust(28,88.5,9,5.5);for(const tx of[8,98])k.tyre(tx,66,22,32);
 k.mirror(4,22,1);k.mirror(114,22,-1);
 const B=[[33,6],[95,6],[101,7.4],[106,12],[112,33],[115,37],[116,42],[116,80],[12,80],[12,42],[13,37],[16,33],[22,12],[27,7.4]];k.paint(B,40);
 x.fillStyle=LG(0,3.5,0,8.5,[[0,c],[.5,k.D1],[1,k.D4]]);x.beginPath();x.moveTo(34,3.6);x.lineTo(94,3.6);x.lineTo(98.5,8);x.lineTo(29.5,8);x.closePath();x.fill();M(34,3.6,60,.5,k.L);
 if(brk){RR(55,4.3,18,2.3,.8,"#ff2a1c");M(56,4.8,16,.7,"#ffe0d4")}else RR(55,4.3,18,2.3,.8,"#4a0c12");
 k.glass([[28,11.5],[100,11.5],[108.4,36.3],[19.6,36.3]],[[30,13.5],[98,13.5],[105.4,34.2],[22.6,34.2]],()=>{k.rest(84,22,.85);k.hero(46,21.5,.88)},{wiper:[64,34.3,44,31.2]});
 M(20,37.2,88,.5,k.D3);M(18,40,92,.6,k.L1);
 for(const [lx,s] of[[14,1],[98,-1]]){k.lens(lx,38.5,16,29,brk,{bowls:[[lx+8,46,5.2]],ribs:true});
  x.save();rrp(x,lx,38.5,16,29,2.6);x.clip();M(lx,58,16,10,"#d98a18");k.bowl(lx+8,62.6,4,0,"amber");M(s>0?lx+10:lx,38.5,6,7.5,"#d8dce6");k.bowl(s>0?lx+13:lx+3,42.2,2.6,0,"clear");for(let y=58.5;y<68;y+=1.2)M(lx,y,16,.3,"rgba(80,40,0,.25)");M(lx,57.4,16,.7,"#2a0a0c");x.restore();
  if(brk)k.bloom(B,lx+8,47,16)}
 k.emblem(64,46.4,5,"#e0b030","C","#15151b");k.chrome("16S",90,51.6,5.6,"center",LG(0,47,0,52,[[0,"#fff2b0"],[.5,"#c8a030"],[1,"#f0d070"]]));k.chrome("CYCLONE",38,51.2,3.4);
 RR(46,54,36,11.5,1.6,LG(0,54,0,65.5,[[0,k.D4],[.4,k.D3],[1,k.D2]]));M(52,54.6,6,.9,"#dde1e8");M(70,54.6,6,.9,"#dde1e8");k.plate(64,56.3,"CW-016-RS");
 const BP=[[11,70],[117,70],[120,73],[120,84],[117,86.4],[11,86.4],[8,84],[8,73]];M(10,69,108,1.2,"rgba(0,0,0,.55)");k.bumper(BP,71);
 x.save();k.path(BP);x.clip();k.strip(0,75,128,4.4);k.refl(10,75.8,10,2.8);k.refl(108,75.8,10,2.8);M(0,83.5,128,3,"rgba(0,0,0,.25)");x.restore();
},2,CXS)}

/* ---- Furia Turbo : moteur central, ailes très larges, prises d'air, petite lunette ---- */
function r5XL(brk,col){const c=col||"#d71920";return mkXL(64,46,x=>{const k=ckit(x,c),{M,P,E,LG,RR}=k;
 k.under(20,70,88,6);k.exhaust(74,71,9,5);for(const tx of[2,104])k.tyre(tx,60,22,31);
 const B=[[27,6],[101,6],[106,8],[110,14],[110,28],[121,31.4],[125.4,36],[126,40],[126,74],[2,74],[2,40],[2.6,36],[7,31.4],[18,28],[18,14],[22,8]];k.paint(B,33);
 /* custodes noires + petite lunette */M(18,14,6,15,k.D3);M(104,14,6,15,k.D3);
 k.glass([[33.5,9.3],[94.5,9.3],[100.8,17.6],[100.8,26.8],[27.2,26.8],[27.2,17.6]],[[36,11.4],[92,11.4],[97.6,18.6],[97.6,25.2],[30.4,25.2],[30.4,18.6]],()=>{k.rest(78,17.5,.6);k.hero(52,16.8,.62)},{shelf:false,def:false,mir:false});
 /* grille moteur à lames (profondeur) */RR(44.5,27.5,39,13.5,1.2,"#120406");for(let i=0;i<6;i++){M(46,28.6+i*2.1,36,1.3,LG(0,28.6+i*2.1,0,29.9+i*2.1,[[0,sh(c,-.15)],[1,k.D4]]));M(46,28.6+i*2.1,36,.35,k.L1)}
 /* prises d'air sur les ailes */for(const sx of[6,104]){RR(sx,36,18,16,2,"#08080c");for(let i=0;i<5;i++){M(sx+1,37.6+i*2.8,16,1.4,"#24242c");M(sx+1,37.6+i*2.8,16,.4,"#3e3e48")}M(sx,35,18,1,k.L);M(sx,51.6,18,.6,k.D3)}
 M(4,54,120,.6,k.D3);M(4,55,120,.5,k.L1);
 for(const [lx,s] of[[30,1],[84,-1]]){k.lens(lx,41,14,9,brk,{ribs:true,r:1.2});x.save();rrp(x,lx,41,14,9,1.2);x.clip();M(s>0?lx+9:lx,41,5,9,"#d98a18");for(let y=41.6;y<50;y+=1.1)M(s>0?lx+9:lx,y,5,.3,"rgba(80,40,0,.3)");x.restore();if(brk)k.bloom(B,lx+5,45.5,11)}
 /* bandes TURBO */x.font="italic bold 7.4px Arial Black,Arial,Helvetica,sans-serif";x.textAlign="center";x.fillStyle="#15151b";x.fillText("TURBO",64.6,50.2,26);x.fillStyle=LG(0,44,0,50,[[0,"#ffffff"],[1,"#d8dce4"]]);x.fillText("TURBO",64,49.6,26);
 k.plate(64,52.3,"RT-005-TB",30);
 RR(2,61.5,124,11,2,LG(0,61.5,0,72.5,[[0,"#2a2a32"],[.15,"#1a1a20"],[1,"#0a0a0e"]]));M(4,61.8,120,.6,"#4a4a56");for(let i=4;i<124;i+=1.5)M(i,63,.3,8,"rgba(255,255,255,.03)");k.refl(8,64.4,9,2.6);k.refl(111,64.4,9,2.6);RR(60,68.5,8,3,.5,"#2c2c34");
},2,CXS)}

/* ---- Lynx GT Break : break sportif, barre LED pleine largeur, gros échappements ovales ---- */
function lynxXL(brk,col){const c=col||"#5a6068";return mkXL(66,50,x=>{const k=ckit(x,c),{M,P,E,LG,RR}=k;
 k.under(8,80,116,8);for(const tx of[4,102])k.tyre(tx,64,26,34);
 /* barres de toit */for(const fx of[24,102]){RR(fx,0,6,6,1,LG(0,0,0,6,[[0,"#3a3a44"],[1,"#101014"]]))}RR(24,.2,84,2.2,1,LG(0,.2,0,2.4,[[0,"#c8ccd4"],[.5,"#7a7e88"],[1,"#3a3e48"]]));
 k.mirror(0,26,1);k.mirror(122,26,-1);
 const B=[[30,4],[102,4],[107,6],[110,12],[116,33],[121,36.6],[128,40],[128,78],[4,78],[4,40],[11,36.6],[16,33],[22,12],[25,6]];k.paint(B,38);
 x.fillStyle=LG(0,3.4,0,8.6,[[0,"#2a2a32"],[1,"#0a0a0e"]]);x.beginPath();x.moveTo(30,3.6);x.lineTo(102,3.6);x.lineTo(104.5,8.4);x.lineTo(27.5,8.4);x.closePath();x.fill();k.led(54,4.6,24,1.6,brk,"#4a0c12");
 k.glass([[27.4,9.4],[104.6,9.4],[112.8,34.6],[19.2,34.6]],[[30,11.6],[102,11.6],[109.6,32.4],[22.4,32.4]],()=>{k.rest(86,20,.9);k.hero(48,19.5,.92)},{wiper:[66,32.6,44,29.4]});
 M(6,36,120,.5,k.D3);M(6,36.8,120,.5,k.L1);
 /* feux : blocs fumés + barre LED traversante */
 RR(8,38,116,10.4,2,"#0b0505");x.save();rrp(x,8,38,116,10.4,2);x.clip();x.fillStyle=LG(0,38,0,48.4,[[0,"#24100f"],[1,"#0c0505"]]);x.fillRect(8,38,116,10.4);x.restore();
 k.led(30,41.4,72,1.6,brk);
 for(const [lx,s] of[[8,1],[100,-1]]){x.save();rrp(x,lx,38,24,12,2);x.clip();x.fillStyle=brk?LG(0,38,0,50,[[0,"#ff3a26"],[1,"#b40c10"]]):LG(0,38,0,50,[[0,"#3a0c10"],[1,"#160508"]]);x.fillRect(lx,38,24,12);
  for(let i=0;i<4;i++){const vx=s>0?lx+3+i*5:lx+3+i*5;RR(vx,40,1.6,8,.6,brk?"#ffe0d8":"#ff4a3a");if(brk){x.fillStyle="rgba(255,90,60,.4)";x.fillRect(vx-1,39,3.6,10)}}
  M(s>0?lx+19:lx+1,40,4,8,"#2a2a34");k.bowl(s>0?lx+21:lx+3,44,1.6,0,"clear");x.fillStyle="rgba(255,255,255,.2)";x.fillRect(lx,38,24,1);x.restore();RR(lx-.6,37.4,25.2,13.2,2.4,"rgba(0,0,0,0)");if(brk)k.bloom(B,lx+12,44,15)}
 k.chrome("LYNX",28,56,4.2);k.chrome("LX",104,56.2,5.2);
 RR(46,55.6,40,12,1.6,LG(0,55.6,0,67.6,[[0,k.D4],[.4,k.D3],[1,k.D2]]));k.plate(66,58,"LX-600-GT");
 const BP=[[5,68],[127,68],[128,70],[128,82],[4,82],[4,70]];M(4,67,124,1.2,"rgba(0,0,0,.5)");k.bumper(BP,69);
 x.save();k.path(BP);x.clip();RR(29,73.4,74,10,1.5,"#121216");for(let i=0;i<8;i++){M(31.5+i*9,74,2,9,LG(0,74,0,83,[[0,"#3a3a46"],[1,"#15151b"]]));M(31.5+i*9,74,.5,9,"#5a5a66")}M(0,80,128,3,"rgba(0,0,0,.3)");x.restore();
 k.exhaust(18,80,16,8.4,1);k.exhaust(114,80,16,8.4,1)
},2,CXS)}

/* ---- Vortex hypercar : aileron carbone, LED, grille carbone, diffuseur, sortie centrale titane ---- */
function hyperXL(brk,col){const c=col||"#c81414";return mkXL(70,42,x=>{const k=ckit(x,c),{M,P,E,LG,RR}=k;
 for(const tx of[2,112])k.tyre(tx,52,26,32);
 const carbon=(a,b,w,h)=>{M(a,b,w,h,"#121218");for(let yy=b;yy<b+h;yy+=1)for(let xx=a+((yy-b)%2);xx<a+w;xx+=2)M(xx,yy,1,1,"#24242e");x.fillStyle=LG(0,b,0,b+h,[[0,"rgba(255,255,255,.14)"],[.4,"rgba(255,255,255,0)"],[1,"rgba(0,0,0,.25)"]]);x.fillRect(a,b,w,h)};
 /* aileron */for(const ux of[41,95])RR(ux,7,4.4,13,1,LG(ux,0,ux+4.4,0,[[0,"#30303a"],[1,"#0c0c10"]]));carbon(10,1.6,120,7.2);M(10,1.6,120,.6,"#5a5a66");M(10,8.2,120,.6,k.D2);M(8,.8,3,9,"#15151b");M(129,.8,3,9,"#15151b");
 const B=[[48,16],[92,16],[100,19],[104,24],[132,33.4],[136,38],[138,44],[138,64],[2,64],[2,44],[4,38],[8,33.4],[36,24],[40,19]];k.paint(B,34);
 k.glass([[51,19.4],[89,19.4],[95,30.6],[45,30.6]],[[53.4,21],[86.6,21],[91.4,29.2],[48.6,29.2]],()=>{k.hero(62,23.6,.5);k.rest(78,23.6,.42)},{shelf:false,def:false,mir:false,spk:false});
 /* écopes */for(const sx of[6,112]){RR(sx,37.4,22,13,2,"#07070a");for(let i=0;i<4;i++){M(sx+1,39+i*2.9,20,1.5,"#26262e");M(sx+1,39+i*2.9,20,.4,"#44444e")}M(sx,36.6,22,.8,k.L)}
 /* feux : fines barres LED */for(const lx of[24,86]){k.led(lx,34.6,30,3.4,brk);if(brk)k.bloom(B,lx+15,36,14)}
 carbon(28,42,84,14.4);x.fillStyle="rgba(255,120,40,.18)";x.fillRect(40,46,60,6);for(let i=0;i<7;i++)M(30+i*12,42,.6,14.4,"#050507");
 k.plate(70,44.4,"VX-120-HY",28,"78");
 /* diffuseur + sortie centrale titane */M(8,63.6,124,10.4,"#0a0a0e");for(let i=0;i<8;i++){P([[17+i*15,64],[19+i*15,64],[20+i*15,74],[16+i*15,74]],"#3a3a46");M(17+i*15,64,.5,10,"#5a5a66")}k.exhaust(70,66,15,8.6,1,1);
 M(2,63,136,1,"rgba(0,0,0,.5)");
},2,CXS)}

/* ---- Éclair EV : électrique, bandeau lumineux, vitrage panoramique, pas d'échappement ---- */
function evXL(brk,col){const c=col||"#e8e8ec";return mkXL(66,46,x=>{const k=ckit(x,c),{M,P,E,LG,RR}=k;
 k.under(10,68,112,7);for(const tx of[4,104])k.tyre(tx,60,24,31);
 k.mirror(2,24,1);k.mirror(120,24,-1);
 const B=[[34,8],[98,8],[104,10],[110,16],[118,30],[123,34],[128,38],[128,70],[4,70],[4,38],[9,34],[14,30],[22,16],[28,10]];k.paint(B,34);
 k.glass([[29.4,9.2],[102.6,9.2],[113,32.8],[19,32.8]],[[31.6,11.2],[100.4,11.2],[110,30.8],[22,30.8]],()=>{k.rest(86,19.5,.9);k.hero(48,19,.92)},{def:false});
 M(6,34,120,.5,k.D3);M(6,34.8,120,.5,k.L1);
 RR(8,36,116,6.4,2,"#0a0505");k.led(10,37.4,112,2.6,brk);for(const lx of[8,104]){RR(lx,36,20,8.4,2,brk?"#ff3a2a":"#9c1018");M(lx+1.5,37.2,17,1.4,brk?"#ffe2d8":"#ff6050");x.fillStyle="rgba(255,255,255,.18)";x.fillRect(lx+1,36.2,18,.8)}if(brk)k.bloom(B,66,40,40);
 x.font="bold 4.4px Arial,Helvetica,sans-serif";x.textAlign="center";x.fillStyle="#2a2a32";const t="É C L A I R";x.fillText(t,66,50.6);
 RR(47,51.6,38,11.6,1.6,LG(0,51.6,0,63.2,[[0,k.D3],[1,k.D1]]));k.plate(66,53.6,"EC-480-EV");x.fillStyle="#2ab0ff";x.beginPath();x.moveTo(100,47);x.lineTo(97,52);x.lineTo(99.4,52);x.lineTo(97.6,56.6);x.lineTo(102,50.6);x.lineTo(99.6,50.6);x.lineTo(101.4,47);x.closePath();x.fill();
 const BP=[[5,62],[127,62],[128,64],[128,74],[4,74],[4,64]];M(4,61,124,1.2,"rgba(0,0,0,.5)");k.bumper(BP,63.4);
 x.save();k.path(BP);x.clip();RR(23,69.4,86,6,1.4,"#141418");M(56,69.6,20,1.6,"#2ab0ff");M(56,69.6,20,.5,"#a8e4ff");x.restore();
},2,CXS)}

/* ---- Atlas SUV : haut, barres de toit alu, feux en L, sabot alu, deux occupants ---- */
function suvXL(brk,col){const c=col||"#2a3a4a";return mkXL(68,56,x=>{const k=ckit(x,c),{M,P,E,LG,RR}=k;
 k.under(8,90,120,8);for(const tx of[4,106])k.tyre(tx,74,26,37);
 for(const fx of[22,110])RR(fx,0,4,6.4,1,LG(0,0,0,6,[[0,"#c8ccd4"],[1,"#5a5e68"]]));RR(22,.2,92,2.2,1,LG(0,.2,0,2.4,[[0,"#eef0f4"],[.5,"#9aa0aa"],[1,"#5a5e68"]]));
 k.mirror(0,30,1);k.mirror(126,30,-1);
 const B=[[24,6],[112,6],[117,8],[120,14],[124,39],[128,42.6],[132,46],[132,88],[4,88],[4,46],[8,42.6],[12,39],[16,14],[19,8]];k.paint(B,44);
 RR(46,6.6,44,3.4,1,"#15151b");k.led(52,7.4,32,1.6,brk,"#4a0c12");
 k.glass([[21.4,13.4],[114.6,13.4],[120.8,38.6],[15.2,38.6]],[[24,15.6],[112,15.6],[117.6,36.4],[18.4,36.4]],()=>{k.person(90,24,.92,"#7a4a2a");k.hero(46,23.6,.94)},{wiper:[68,36.6,46,33.4]});
 M(6,40,124,.5,k.D3);M(6,40.8,124,.5,k.L1);
 for(const [lx,s] of[[8,1],[106,-1]]){RR(lx-.8,41.2,23.6,17.6,2,"#030304");x.save();rrp(x,lx,42,22,16,1.8);x.clip();M(lx,42,22,16,"#16161c");
  const red=brk?"#ff3a2a":"#a8121c";M(lx,42,22,4.6,red);M(s>0?lx:lx+16,42,6,16,red);for(let y=42.6;y<58;y+=1.2){M(lx,y,22,.3,"rgba(0,0,0,.25)")}
  M(s>0?lx+7.4:lx+1,47.6,13.6,9,"#22222a");k.bowl(s>0?lx+11:lx+5,52,3.4,0,"amber");k.bowl(s>0?lx+17.6:lx+11.4,52,2.6,0,"clear");
  if(brk){M(lx+1,42.6,20,1.2,"#ffe0d4");M(s>0?lx+1.2:lx+17.2,43,1.2,14,"#ffe0d4")}x.fillStyle="rgba(255,255,255,.2)";x.fillRect(lx,42,22,.8);x.restore();if(brk)k.bloom(B,lx+11,50,16)}
 RR(30,45.6,76,3.4,1.4,LG(0,45.6,0,49,[[0,"#ffffff"],[.5,"#a4a8b2"],[1,"#e6eaf0"]]));k.chrome("ATLAS",68,57.6,5);
 RR(48,59.4,40,12.2,1.6,LG(0,59.4,0,71.6,[[0,k.D4],[.4,k.D3],[1,k.D2]]));k.plate(68,62,"AT-225-SV");
 const BP=[[5,76],[131,76],[132,78],[132,92],[4,92],[4,78]];M(4,75,128,1.2,"rgba(0,0,0,.5)");k.bumper(BP,77.4);
 x.save();k.path(BP);x.clip();k.strip(0,82,136,6);k.refl(8,83.2,10,3);k.refl(118,83.2,10,3);RR(34,86,68,8,1.4,LG(0,86,0,94,[[0,"#f0f2f6"],[.4,"#a8acb6"],[1,"#5a5e68"]]));for(let i=0;i<5;i++)M(40+i*12,88,6,.8,"#5a5e68");x.restore();
 k.exhaust(22,90.4,12,5.4);k.exhaust(114,90.4,12,5.4)
},2,CXS)}

/* ---- Raptor 1100R (moto) : pilote en cuir, casque laqué, coque arrière, silencieux ---- */
function motoXL(brk,col){const c=col||"#1f4fb4";return mkXL(34,58,x=>{const k=ckit(x,c),{M,P,E,LG,RG,RR,LN}=k,m=34;
 k.tyre(m-10,78,20,35,1);
 /* bras oscillant, chaîne, silencieux */RR(m-17,75,34,6,2,LG(0,75,0,81,[[0,"#4a4e58"],[1,"#15151b"]]));for(let i=0;i<9;i++)M(m-16+i*1.6,76,.9,1.4,"#8a8e98");
 RR(m+11,60,13,25,5,LG(m+11,0,m+24,0,[[0,"#5a5e68"],[.3,"#f0f2f6"],[.6,"#a8acb6"],[1,"#3a3e48"]]));RR(m+13,82,9,4,1.5,"#1a1a20");E(m+17.5,83.6,3,1.6,"#09090b");M(m+11,64,13,.6,"rgba(0,0,0,.4)");M(m+11,78,13,.6,"rgba(0,0,0,.4)");
 /* coque arrière + feu LED + plaque + clignotants */
 const BT=[[m-18,52],[m+18,52],[m+14.6,73.6],[m-14.6,73.6]];k.paint(BT,57);
 RR(m-12.6,59.6,25.2,6.6,1.8,"#140608");k.led(m-11,60.8,22,3.8,brk);M(m-11,61.2,22,.5,"rgba(255,255,255,.4)");
 RR(m-7,67.4,14,7.4,.8,"#111114");RR(m-6.4,68,12.8,6.2,.6,"#f6f6f2");M(m-6.4,68,2,6.2,"#1e48b0");x.font="bold 2.6px Arial,Helvetica,sans-serif";x.textAlign="center";x.fillStyle="#111";x.fillText("RP-11",m+1,71,10);x.fillText("00R",m+1,73.6,10);
 for(const s of[-1,1]){LN([[m+s*12,64],[m+s*17,64]],1.2,"#15151b");RR(m+s*19-3,62,6,4,1.4,"#d98a18");k.bowl(m+s*19,64,1.4,0,"amber")}
 if(brk)k.bloom(BT,m,63,14);
 /* jambes, genouillères, bottes */for(const s of[-1,1]){const lx=s<0?m-22:m+12;RR(lx,47,10,21,3,LG(lx,0,lx+10,0,[[0,"#0c0c10"],[.4,"#2a2a32"],[1,"#0c0c10"]]));RR(lx+(s<0?-.5:4.5),55,6,6,2,"#c8ccd4");RR(lx-2,65,14,7.4,2,"#09090c");M(lx-1,65.6,12,.6,"#3a3a44")}
 /* dos en cuir, bosse aéro, bandes couleur */
 const R=[[m-16,16],[m+16,16],[m+20,48],[m-20,48]];k.path(R);x.fillStyle="#18181e";x.fill();x.save();k.path(R);x.clip();
 x.fillStyle=LG(m-20,0,m+20,0,[[0,"rgba(0,0,0,.5)"],[.3,"rgba(255,255,255,.08)"],[.5,"rgba(255,255,255,.14)"],[.7,"rgba(255,255,255,.06)"],[1,"rgba(0,0,0,.5)"]]);x.fillRect(m-20,16,40,32);
 M(m-20,24,40,4.4,c);M(m-20,24,40,.8,sh(c,.4));M(m-20,40,40,2.2,c);RR(m-4.5,17,9,26,4.5,LG(m-4.5,0,m+4.5,0,[[0,"#0e0e12"],[.5,"#3a3a44"],[1,"#0e0e12"]]));
 x.strokeStyle="rgba(255,255,255,.12)";x.lineWidth=.3;x.setLineDash([.8,.6]);x.beginPath();x.moveTo(m-12,18);x.lineTo(m-15,46);x.moveTo(m+12,18);x.lineTo(m+15,46);x.stroke();x.setLineDash([]);x.restore();
 /* bras, gants, rétros */for(const s of[-1,1]){const ax=s<0?m-27:m+17;P(s<0?[[m-16,22],[m-17,30],[m-27,36],[m-27,27]]:[[m+16,22],[m+17,30],[m+27,36],[m+27,27]],"#1c1c22");RR(s<0?m-31:m+22,31,9,8.4,2.6,"#0c0c10");M(s<0?m-30:m+23,32,7,.6,"#3a3a44");RR(s<0?m-35:m+26,25,9,4.4,1.4,"#15151b");M(s<0?m-34:m+27,25.4,7,.6,"#4a4a56")}
 /* casque laqué */E(m,11,12.6,12.6,"#101014");x.fillStyle=RG(m-4,6,.5,13,[[0,sh(c,.45)],[.45,c],[1,sh(c,-.55)]]);x.beginPath();x.arc(m,10.2,11.3,0,7);x.fill();
 M(m-10.6,12,21.2,2.6,"#f4f4f0");M(m-10.6,14.6,21.2,.6,"rgba(0,0,0,.3)");E(m-4,4.4,4,2.2,"rgba(255,255,255,.55)");E(m+5,6,1.4,.8,"rgba(255,255,255,.35)");M(m-6,20,12,2.4,"#0a0a0e");
},2,CXS)}

/* ---- Interceptor Police : livrée bleue, gyrophares, deux policiers ---- */
function policeXL(f,brk,S){const c="#f2f2ee";return mkXL(64,50,x=>{const k=ckit(x,c),{M,P,E,LG,RG,RR}=k;
 k.under(14,82,100,8);for(const tx of[8,102])k.tyre(tx,68,18,32);
 /* rampe de gyrophares */RR(36,0,56,8.4,2,"#15151b");for(const [lx,on] of[[38,f],[66,!f]]){RR(lx,1.2,24,5.4,1.6,on?"#6aa8ff":"#14306e");if(on){M(lx+2,2,20,1.6,"#e8f2ff");x.fillStyle="rgba(120,180,255,.45)";x.fillRect(lx-1,.4,26,7)}else for(let i=0;i<5;i++)M(lx+2+i*4.4,2,2,3.6,"#1d3a8a")}M(62.6,1.2,2.8,5.4,"#c81818");
 const B=[[32,8],[96,8],[102,10],[106,14],[112,35],[115,38.6],[116,42],[116,76],[12,76],[12,42],[13,38.6],[16,35],[22,14],[26,10]];k.paint(B,42);
 k.glass([[27.6,15.4],[100.4,15.4],[108.6,24],[110.4,36.6],[17.6,36.6],[19.4,24]],[[29.6,17.2],[98.4,17.2],[106.4,24.6],[108,34.6],[20,34.6],[21.6,24.6]],()=>{k.person(84,25,.86,"#3a2418","kepi");k.hero(44,24.6,.88)},{wiper:[64,34.8,44,31.6]});
 for(const [lx,s] of[[12,1],[98,-1]]){k.lens(lx,38,18,19.6,brk,{bowls:[[lx+9,44,4.6]]});x.save();rrp(x,lx,38,18,19.6,3);x.clip();M(lx,51.4,18,6.4,"#d8dce6");k.bowl(lx+9,54.6,2.4,0,"clear");x.restore();if(brk)k.bloom(B,lx+9,46,15)}
 /* bandeau POLICE (sérigraphie) */M(12,45.6,104,9,"#1d3a8a");M(12,45.6,104,.6,"#5a7ad0");M(12,54.6,104,.8,"#f2f2ee");M(12,55.4,104,1.5,"#d01818");
 x.font="bold 6.2px Arial,Helvetica,sans-serif";x.textAlign="center";x.fillStyle="#f4f4f0";x.fillText("POLICE",64,52.6);
 RR(46,57.6,36,11.6,1.6,LG(0,57.6,0,69.2,[[0,"#8a8e98"],[1,"#c8ccd4"]]));k.plate(64,59.6,"DS-817-PN");
 const BP=[[13,70],[115,70],[117,73],[117,84],[114,86.4],[14,86.4],[11,84],[11,73]];M(12,69,104,1.2,"rgba(0,0,0,.5)");k.bumper(BP,71.4);
 x.save();k.path(BP);x.clip();k.strip(0,76,128,4.4);k.refl(13,76.8,9,2.8);k.refl(106,76.8,9,2.8);x.restore();
},2,S||CXS)}


/* ===== Façades niveau 2 : immeubles haussmanniens, immeubles de faubourg, palais (rendu 2x, détails au demi-pixel) ===== */
var FQ=(UHDQ>=6?2:1);
const SHOPN=[["BOULANGERIE","#5a2a14","#e8c870"],["CAFÉ","#7a1e1e","#f4e6b0"],["BRASSERIE","#1f3a2a","#e8c870"],["PHARMACIE","#f4f4f0","#1f8a3a"],["TABAC","#1a1a20","#e8c870"],["FLEURISTE","#2a5a3a","#f4f0e0"],["LIBRAIRIE","#1e3a6a","#e8c870"],["FROMAGERIE","#e8dcb0","#6a3a14"],["BISTROT","#141418","#d8b860"],["POINT PIZZA","#c81e1e","#ffffff"],["BOUCHERIE","#8a1e1e","#f4f0e0"],["CRÊPERIE","#2a4a7a","#f4e6b0"],["OPTICIEN","#f4f4f0","#20304e"],["PÂTISSERIE","#e8b4c0","#5a1e3a"],["CAVE À VINS","#4a1a2a","#e8c870"],["PRESSING","#1e6a8a","#ffffff"]];
function fxRect(x,a,b,w,h,k){x.fillStyle=k;x.fillRect(a,b,w,h)}
function fxMold(x,a,b,w,h,base){fxRect(x,a,b,w,h,base);fxRect(x,a,b,w,Math.min(.8,h*.3),"rgba(255,255,255,.35)");fxRect(x,a,b+h-.7,w,.7,"rgba(0,0,0,.28)");fxRect(x,a,b+h,w,1.2,"rgba(0,0,0,.14)")}
function fxPanes(x,a,b,w,h,cols,rows,frame){const g_=x.createLinearGradient(0,b,0,b+h);g_.addColorStop(0,"rgba(200,220,245,.42)");g_.addColorStop(.45,"rgba(120,150,190,.12)");g_.addColorStop(1,"rgba(10,14,24,.2)");x.fillStyle=g_;x.fillRect(a,b,w,h);
 x.fillStyle="rgba(230,240,255,.18)";x.beginPath();x.moveTo(a+w*.15,b);x.lineTo(a+w*.42,b);x.lineTo(a+w*.1,b+h);x.lineTo(a-w*.15,b+h);x.closePath();x.save();x.beginPath();x.rect(a,b,w,h);x.clip();x.fill();x.restore();
 const fc=frame||"#e8e2d2";for(let i=1;i<cols;i++)fxRect(x,a+w*i/cols-.45,b,.9,h,fc);for(let j=1;j<rows;j++)fxRect(x,a,b+h*j/rows-.4,w,.8,fc);fxRect(x,a,b,w,.7,fc);fxRect(x,a,b,.7,h,fc);fxRect(x,a+w-.7,b,.7,h,fc);fxRect(x,a,b+h-.7,w,.7,fc)}
function fxRail(x,a,b,w,h,ornate){const k="#17171b";fxRect(x,a,b,w,1.1,k);fxRect(x,a,b+h-1,w,1,k);fxRect(x,a,b+h*.62,w,.6,k);for(let i=a+1.4;i<a+w-.5;i+=2.2)fxRect(x,i,b+1,.55,h-1.6,k);
 if(ornate){x.strokeStyle=k;x.lineWidth=.55;for(let i=a+3;i<a+w-3;i+=6.6){x.beginPath();x.arc(i+1.1,b+h*.36,1.8,0,7);x.stroke();x.beginPath();x.moveTo(i-1.6,b+h*.62);x.quadraticCurveTo(i+1.1,b+h*.85,i+3.8,b+h*.62);x.stroke()}}
 fxRect(x,a,b,w,.35,"rgba(255,255,255,.18)")}
function fxGeran(x,a,b,w,R,i0){fxRect(x,a,b,w,2.6,"#7a4a2a");fxRect(x,a,b,w,.6,"#9a6a3a");for(let i=0;i<w/1.6;i++){const px=a+.6+i*1.6+R(i0+i)*.6,py=b-1.2-R(i0+i+40)*2.2;x.fillStyle=R(i0+i+80)<.55?"#2f7a2a":"#3e9a38";x.beginPath();x.arc(px,py+1,1.3,0,7);x.fill();if(R(i0+i+120)<.6){x.fillStyle=R(i0+i+160)<.75?"#e0222a":"#f06aa0";x.beginPath();x.arc(px+.3,py,.9,0,7);x.fill()}}}
function fxShop(x,sx,sw,sy,R,b,n){const s=SHOPN[(R(300+b*7)*SHOPN.length)|0],H_=TH-sy;
 fxRect(x,sx-1,sy-1,sw+2,H_+1,s[1]==="#f4f4f0"?"#d8d8d0":sh(s[1],-.25));fxRect(x,sx,sy,sw,13.5,s[1]);fxRect(x,sx,sy,sw,.8,"rgba(255,255,255,.3)");fxRect(x,sx,sy+12.8,sw,.8,"rgba(0,0,0,.35)");
 x.font="bold 6.4px Georgia,'Times New Roman',serif";x.textAlign="center";x.textBaseline="middle";x.fillStyle="rgba(0,0,0,.35)";x.fillText(s[0],sx+sw/2+.4,sy+7.4,sw-6);x.fillStyle=s[2];x.fillText(s[0],sx+sw/2,sy+7,sw-6);x.textBaseline="alphabetic";
 if(s[0]=="PHARMACIE"){fxRect(x,sx+sw-9,sy-12,8,8,"#1f8a3a");fxRect(x,sx+sw-6.4,sy-11,2.8,6,"#7cff9a");fxRect(x,sx+sw-8,sy-9.4,6,2.8,"#7cff9a")}
 if(s[0]=="TABAC"){x.fillStyle="#c81e1e";x.beginPath();x.moveTo(sx+sw-5,sy-14);x.lineTo(sx+sw-1.5,sy-8);x.lineTo(sx+sw-5,sy-2);x.lineTo(sx+sw-8.5,sy-8);x.closePath();x.fill();x.fillStyle="#fff";x.font="bold 2.2px Arial";x.fillText("TABAC",sx+sw-5,sy-7.3)}
 const gy=sy+14,gh=TH-gy-3;win(x,sx+1.5,gy,sw-3,gh,"#1b2230");
 /* intérieur : étagères et marchandises */const ic=["#c89040","#e8d0a0","#7a3a2a","#3a6a3a","#d8c8a0"];for(let r=0;r<3;r++){const yy=gy+gh*(.3+r*.22);fxRect(x,sx+3,yy,sw-6,.8,"rgba(60,40,20,.6)");for(let i=sx+4;i<sx+sw-5;i+=2.4){if(R(400+b*31+r*7+(i|0))<.6){x.fillStyle=ic[(R(500+(i|0)+r)*5)|0];x.globalAlpha=.55;x.fillRect(i,yy-2.6,1.6,2.6);x.globalAlpha=1}}}
 fxPanes(x,sx+1.5,gy,sw-3,gh,2,1,s[1]==="#f4f4f0"?"#c8ccd4":sh(s[1],-.15));
 fxRect(x,sx,TH-3,sw,3,sh(s[1],-.35));
 if(R(320+b)<.42&&s[0]!="PHARMACIE"){const ac=["#a01818","#1d5a34","#20304e","#6a1a1a","#c87a14"][R(51+b)*5|0];x.fillStyle=ac;x.beginPath();x.moveTo(sx-2,gy);x.lineTo(sx+sw+2,gy);x.lineTo(sx+sw+5,gy+24);x.lineTo(sx-5,gy+24);x.closePath();x.fill();
  x.fillStyle="rgba(255,255,255,.28)";for(let k=sx;k<sx+sw;k+=8){x.beginPath();x.moveTo(k,gy);x.lineTo(k+4,gy);x.lineTo(k+4.6,gy+24);x.lineTo(k+.6,gy+24);x.closePath();x.fill()}
  const sg=x.createLinearGradient(0,gy,0,gy+24);sg.addColorStop(0,"rgba(0,0,0,.25)");sg.addColorStop(.3,"rgba(0,0,0,0)");x.fillStyle=sg;x.fillRect(sx-5,gy,sw+10,24);
  x.fillStyle=ac;for(let k=sx-5;k<sx+sw+5;k+=5){x.beginPath();x.arc(k+2.5,gy+24,2.5,0,Math.PI);x.fill()}x.font="bold 3.4px Georgia,serif";x.fillStyle="#fff";x.textAlign="center";x.fillText(s[0],sx+sw/2,gy+21,sw)}}
function haussXL(x,X,w,n,kind){const R=k=>hs(n*131+k*17+7);
 const stone=["#e8dcbe","#ddd0ae","#eee4ca","#d9caa7","#e4d6b6"][R(1)*5|0],sd2=sh(stone,-.12),sd3=sh(stone,-.28),sl=sh(stone,.25),sl2=sh(stone,.12);
 const rdc=kind=="a"?4.6:4.2,ent=kind=="a"||R(2)<.55?2.3:0,fl=[3.1,3.3,2.9,2.8,2.7].slice(0,R(3)<.18?4:5),FHt=rdc+ent+fl.reduce((a,b)=>a+b,0)+.45,mh=3.6;
 const yT=TH-Math.round(FHt*PM),nb=Math.max(3,Math.round(w/(2.9*PM))),bw=w/nb,yG=TH-Math.round((rdc+ent)*PM);
 fxRect(x,X,yT,w,TH-yT,stone);
 /* appareil de pierre : assises, joints décalés, nuances par bloc */
 for(let yy=yT+6,r=0;yy<yG;yy+=9,r++){for(let xx=X+(r%2)*12-12;xx<X+w;xx+=24){const t=R(600+r*53+((xx-X)/24|0));x.fillStyle=t<.5?"rgba(0,0,0,"+(t*.07)+")":"rgba(255,255,255,"+((t-.5)*.1)+")";x.fillRect(Math.max(X,xx),yy,24,9);fxRect(x,xx,yy,.5,9,"rgba(110,90,60,.14)")}
  fxRect(x,X,yy,w,.6,"rgba(110,90,60,.2)");fxRect(x,X,yy+.6,w,.4,"rgba(255,255,255,.1)")}
 /* coulures sous les appuis et la corniche */for(let i=0;i<nb*2;i++){const sx=X+R(700+i)*w,len=20+R(720+i)*60,g_=x.createLinearGradient(0,yT+10,0,yT+10+len);g_.addColorStop(0,"rgba(60,50,35,.12)");g_.addColorStop(1,"rgba(60,50,35,0)");x.fillStyle=g_;x.fillRect(sx,yT+10,1.5+R(740+i)*3,len)}
 /* soubassement à bossages */fxRect(x,X,yG,w,TH-yG,sl2);for(let yy=yG+2,r=0;yy<TH;yy+=10,r++){fxRect(x,X,yy,w,1.2,"rgba(70,55,35,.3)");fxRect(x,X,yy+1.2,w,.5,"rgba(255,255,255,.18)");for(let xx=X+(r%2)*14;xx<X+w;xx+=28)fxRect(x,xx,yy,1,10,"rgba(70,55,35,.22)")}
 fxRect(x,X,yT,2,TH-yT,"rgba(0,0,0,.18)");fxRect(x,X+w-2,yT,2,TH-yT,"rgba(255,255,255,.12)");
 let yb=yG;
 /* rez-de-chaussée */
 if(kind=="a"){for(let b=0;b<nb;b++){const ax=X+b*bw,aw=bw*.78,ox=ax+(bw-aw)/2,top=yb+Math.round(.25*PM),r=aw/2;
   x.fillStyle="#1a1917";x.beginPath();x.moveTo(ox,TH);x.lineTo(ox,top+r);x.arc(ox+r,top+r,r,Math.PI,0);x.lineTo(ox+aw,TH);x.closePath();x.fill();
   const ag=x.createLinearGradient(0,top,0,TH);ag.addColorStop(0,"rgba(0,0,0,.4)");ag.addColorStop(1,"rgba(255,220,160,.06)");x.fillStyle=ag;x.fill();
   fxRect(x,ox+6,TH-Math.round(2.6*PM),aw-12,Math.round(2.6*PM),"#3a3326");win(x,ox+8,TH-Math.round(2.4*PM),aw-16,Math.round(1.6*PM),["#4a5a6a","#5a4a32","#3a4a3a"][(b+n)%3]);fxPanes(x,ox+8,TH-Math.round(2.4*PM),aw-16,Math.round(1.6*PM),3,1,"#2a2418");
   fxRect(x,ox+r-2,top+r+6,4,10,"#2a2418");x.fillStyle="#ffd27a";x.beginPath();x.arc(ox+r,top+r+18,3.6,0,7);x.fill();fxRect(x,ox+r-1,top+r+14.6,2,1.4,"#2a2418");
   for(let v=0;v<9;v++){const a0=Math.PI+v*Math.PI/9,a1=a0+Math.PI/9;x.fillStyle=v%2?sl:sd2;x.beginPath();x.arc(ox+r,top+r,r+4.5,a0,a1);x.arc(ox+r,top+r,r+.5,a1,a0,true);x.closePath();x.fill()}
   fxRect(x,ox+r-2.6,top-5,5.2,6,sl);fxRect(x,ox+r-2.6,top+.6,5.2,.5,"rgba(0,0,0,.3)")}}
 else{const door=Math.floor(R(4)*nb);for(let b=0;b<nb;b++){const sx=X+b*bw+3,sw=bw-6,sy=TH-Math.round(rdc*PM)+6;
  if(b==door){const dw=sw*.8,dx=sx+(sw-dw)/2,r=dw/2;
   /* porte cochère : arc à claveaux + clé, vantaux moulurés, numéro bleu */
   for(let v=0;v<9;v++){const a0=Math.PI+v*Math.PI/9,a1=a0+Math.PI/9;x.fillStyle=v%2?sl:sd2;x.beginPath();x.arc(dx+r,sy+r,r+5,a0,a1);x.arc(dx+r,sy+r,r,a1,a0,true);x.closePath();x.fill()}
   fxRect(x,dx-5,sy+r,5,TH-sy-r,sd2);fxRect(x,dx+dw,sy+r,5,TH-sy-r,sd2);fxRect(x,dx+r-3,sy-6,6,7,sl);fxRect(x,dx+r-3,sy+.6,6,.6,"rgba(0,0,0,.3)");
   const dc=["#22402c","#243556","#3a2418","#1a1a1e","#5a1a1a"][R(5)*5|0];x.fillStyle=dc;x.beginPath();x.moveTo(dx,TH);x.lineTo(dx,sy+r);x.arc(dx+r,sy+r,r,Math.PI,0);x.lineTo(dx+dw,TH);x.closePath();x.fill();
   fxRect(x,dx+dw/2-.6,sy+r,1.2,TH-sy-r,"rgba(0,0,0,.45)");for(const hx of[dx+2.5,dx+dw/2+2]){for(let k=0;k<3;k++){const py=sy+r+6+k*((TH-sy-r-10)/3);fxRect(x,hx,py,dw/2-4.5,(TH-sy-r-10)/3-3,sh(dc,.12));fxRect(x,hx,py,dw/2-4.5,.6,"rgba(255,255,255,.18)");fxRect(x,hx,py+(TH-sy-r-10)/3-3.6,dw/2-4.5,.6,"rgba(0,0,0,.35)")}}
   x.fillStyle="rgba(255,255,255,.08)";x.beginPath();x.arc(dx+r,sy+r,r-2,Math.PI,0);x.fill();fxRect(x,dx+dw/2-5,TH-Math.round(1.2*PM),2.4,2.4,"#d8b860");fxRect(x,dx+dw/2+2.6,TH-Math.round(1.2*PM),2.4,2.4,"#d8b860");
   fxRect(x,dx+dw+6.5,sy+r-2,7,5,"#1e48b0");fxRect(x,dx+dw+6.5,sy+r-2,7,5,"rgba(0,0,0,0)");x.strokeStyle="#2a8a4a";x.lineWidth=.5;x.strokeRect(dx+dw+6.75,sy+r-1.75,6.5,4.5);x.font="bold 3.4px Arial";x.textAlign="center";x.fillStyle="#fff";x.fillText(String(1+((n*7+b)%140)),dx+dw+10,sy+r+1.6);continue}
  fxShop(x,sx,sw,sy,R,b,n)}}
 fxMold(x,X,TH-Math.round(rdc*PM)-4.5,w,4.5,sl);
 if(ent){const ey=TH-Math.round((rdc+ent)*PM);for(let b=0;b<nb;b++){const ww=bw*.36,wx=X+b*bw+(bw-ww)/2,eh=Math.round(ent*PM*.6);fxRect(x,wx-2.5,ey+7.5,ww+5,eh+5,sd2);fxRect(x,wx-2.5,ey+7.5,ww+5,.6,"rgba(255,255,255,.3)");win(x,wx,ey+10,ww,eh,"#26304a");fxPanes(x,wx,ey+10,ww,eh,2,2);fxRect(x,wx-3,ey+10+eh+.5,ww+6,1.6,sl)}}
 /* étages */
 for(let f=0;f<fl.length;f++){const fh=Math.round(fl[f]*PM),ft=yb-fh;fxMold(x,X,ft,w,3,sl);
  const cont=f==1||f==4;
  for(let b=0;b<nb;b++){const ww=Math.round(bw*.44),wh=Math.round(fh*.64),wx=Math.round(X+b*bw+(bw-ww)/2),wy=ft+Math.round(fh*.2);
   /* chambranle mouluré */fxRect(x,wx-3.6,wy-3.6,ww+7.2,wh+5.6,sd2);fxRect(x,wx-3.6,wy-3.6,ww+7.2,.8,sl);fxRect(x,wx-3.6,wy-3.6,.8,wh+5.6,sl);fxRect(x,wx+ww+2.8,wy-3.6,.8,wh+5.6,sd3);fxRect(x,wx-1.2,wy-1.2,ww+2.4,wh+1.2,sd3);
   win(x,wx,wy,ww,wh,"#26304a");x.fillStyle="#141a2a";x.fillRect(wx,wy+wh*.5,ww,wh*.5);
   /* rideaux */const cr=R(60+b*5+f);if(cr<.45){const cc=cr<.3?"#ece4d4":"#c8a888";fxRect(x,wx+1,wy+1,ww*.28,wh-2,cc);fxRect(x,wx+ww*.72-1,wy+1,ww*.28,wh-2,cc);x.fillStyle="rgba(0,0,0,.12)";for(let i=0;i<4;i++){x.fillRect(wx+1.6+i*ww*.07,wy+1,.4,wh-2);x.fillRect(wx+ww*.72+i*ww*.07,wy+1,.4,wh-2)}}
   else if(cr<.6)fxRect(x,wx+1,wy+1,ww-2,wh*.4,"rgba(236,228,212,.75)");
   if(R(70+b*3+f)<.1){fxRect(x,wx,wy,ww,wh,"#e8c878");fxRect(x,wx+2,wy+2,ww-4,wh-4,"#f4dc90")}
   fxPanes(x,wx,wy,ww,wh,2,3);
   /* appui */fxRect(x,wx-4.5,wy+wh+1.6,ww+9,2,sl);fxRect(x,wx-4.5,wy+wh+3.6,ww+9,.8,"rgba(0,0,0,.22)");
   if(f==1){x.fillStyle=sl;x.beginPath();if((b+n)%2){x.moveTo(wx-6,wy-5);x.lineTo(wx+ww+6,wy-5);x.lineTo(wx+ww/2,wy-15);x.closePath()}else{x.arc(wx+ww/2,wy-5,ww/2+5,Math.PI,0);x.closePath()}x.fill();fxRect(x,wx-6,wy-5,ww+12,1.6,sd3);for(const cx_ of[wx-5,wx+ww+3])fxRect(x,cx_,wy-4,2,3.6,sd2)}
   else{fxRect(x,wx+ww/2-2.4,wy-6,4.8,4.6,sl);fxRect(x,wx+ww/2-2.4,wy-1.6,4.8,.5,"rgba(0,0,0,.25)")}
   if(!cont){fxRail(x,wx-1,wy+wh-11,ww+2,11,(b+f)%2==0)}}
  if(cont){const by=yb-1;fxMold(x,X+1,by-4.6,w-2,4.6,sl);for(let b=0;b<nb;b++)for(const cx_ of[X+b*bw+bw*.12,X+b*bw+bw*.82]){x.fillStyle=sd2;x.beginPath();x.moveTo(cx_,by);x.lineTo(cx_+4,by);x.lineTo(cx_+3,by+5);x.quadraticCurveTo(cx_+1.5,by+6.5,cx_+1,by+3);x.closePath();x.fill()}
   fxRail(x,X+2,by-23.6,w-4,19,true);if(R(90+f)<.6)for(let b=0;b<nb;b++)if(R(95+b+f*11)<.45)fxGeran(x,X+b*bw+bw*.24,by-7.4,bw*.52,R,1000+b*40+f*400)}
  yb=ft}
 /* corniche à denticules */fxMold(x,X,yb-11,w,7,sl);for(let k=X+1;k<X+w-2;k+=3.2)fxRect(x,k,yb-4,1.8,2.6,sl2);fxRect(x,X,yb-4,w,.5,"rgba(0,0,0,.25)");fxRect(x,X,yb-1.4,w,1.4,sd3);fxRect(x,X,yb-11.6,w,.8,"#f8f2e0");
 /* toit mansardé en zinc : brisis + terrasson, joints debout, lucarnes, souches */
 const mt=yb-11,mH=Math.round(mh*PM),inset=10,zg=x.createLinearGradient(0,mt-mH,0,mt);zg.addColorStop(0,"#8a94a2");zg.addColorStop(1,"#5e6876");
 x.fillStyle=zg;x.beginPath();x.moveTo(X,mt);x.lineTo(X+w,mt);x.lineTo(X+w-inset,mt-mH);x.lineTo(X+inset,mt-mH);x.closePath();x.fill();
 for(let k=X+3;k<X+w-3;k+=5){fxRect(x,k,mt-mH+3,.6,mH-3,"rgba(255,255,255,.22)");fxRect(x,k+.6,mt-mH+3,.5,mH-3,"rgba(0,0,0,.18)")}
 fxRect(x,X+inset,mt-mH,w-inset*2,3,"#4e5762");fxRect(x,X+inset,mt-mH,w-inset*2,.6,"#a8b0bc");fxRect(x,X,mt-1.6,w,1.6,"#7a8492");
 for(let b=0;b<nb;b++){const dw=Math.round(bw*.34),dx=Math.round(X+b*bw+(bw-dw)/2),dy=mt-Math.round(mH*.82),dh=Math.round(mH*.66);
  fxRect(x,dx-3.6,dy-3,dw+7.2,dh+3,"#e6e0d0");fxRect(x,dx-3.6,dy-3,.8,dh+3,"#f8f4ea");fxRect(x,dx+dw+2.8,dy-3,.8,dh+3,"#b8b0a0");
  x.fillStyle="#e6e0d0";x.beginPath();if((b+n)%3){x.arc(dx+dw/2,dy-2,dw/2+3.6,Math.PI,0)}else{x.moveTo(dx-4.6,dy-2);x.lineTo(dx+dw+4.6,dy-2);x.lineTo(dx+dw/2,dy-10)}x.closePath();x.fill();fxRect(x,dx-4.6,dy-2.6,dw+9.2,1,"#b8b0a0");
  win(x,dx,dy,dw,dh-2,"#26304a");fxPanes(x,dx,dy,dw,dh-2,2,2);fxRect(x,dx-3.6,dy+dh-2,dw+7.2,2,"#b8b0a0")}
 const nc=1+(R(80)*3|0);for(let c=0;c<nc;c++){const cx=Math.round(X+w*(.15+.7*R(81+c))),ch=16+R(85+c)*10|0,cc=["#b8a88c","#a85a40","#c8bca0"][R(90+c)*3|0];
  fxRect(x,cx,mt-mH-ch,18,ch+4,cc);for(let yy=mt-mH-ch+3;yy<mt-mH+4;yy+=3)fxRect(x,cx,yy,18,.5,"rgba(0,0,0,.15)");fxRect(x,cx,mt-mH-ch,1.4,ch+4,"rgba(255,255,255,.2)");fxRect(x,cx+16,mt-mH-ch,2,ch+4,"rgba(0,0,0,.2)");
  fxRect(x,cx-2,mt-mH-ch,22,3,sh(cc,-.2));for(let p=0;p<3;p++){fxRect(x,cx+1+p*6,mt-mH-ch-6,4,6,"#c0603a");fxRect(x,cx+1+p*6,mt-mH-ch-6,1,6,"#e08a5a");fxRect(x,cx+.6+p*6,mt-mH-ch-6.6,4.8,1,"#8a3a20")}
  if(R(92+c)<.4){x.strokeStyle="#2a2a30";x.lineWidth=.6;const ax=cx+9;x.beginPath();x.moveTo(ax,mt-mH-ch-6);x.lineTo(ax,mt-mH-ch-26);for(let i=0;i<4;i++){x.moveTo(ax-7+i*1.2,mt-mH-ch-24+i*3);x.lineTo(ax+7-i*1.2,mt-mH-ch-24+i*3)}x.stroke()}}}
function cityXL(x,X,w,n){const R=k=>hs(n*71+k*13+3);const col=["#b45a40","#c9c4b8","#d8d0c0","#a8a49a","#c08a6a","#e0d8c8"][R(1)*6|0],sd3=sh(col,-.3),brick=col=="#b45a40"||col=="#c08a6a",fl=4+(R(2)*4|0),fh=Math.round(2.8*PM),yT=TH-fl*fh-Math.round(4*PM);
 fxRect(x,X,yT,w,TH-yT,col);fxRect(x,X,yT,2,TH-yT,"rgba(0,0,0,.2)");
 if(brick){for(let yy=yT,r=0;yy<TH;yy+=3.2,r++){fxRect(x,X,yy,w,.5,"rgba(60,30,20,.22)");for(let xx=X+(r%2)*4;xx<X+w;xx+=8){fxRect(x,xx,yy,.5,3.2,"rgba(60,30,20,.18)");const t=R(900+r*31+((xx-X)/8|0));if(t<.3){x.fillStyle="rgba(0,0,0,"+(t*.25)+")";x.fillRect(xx+.5,yy+.5,7.5,2.7)}}}}
 else{for(let i=0;i<60;i++){const px=X+R(950+i)*w,py=yT+R(960+i)*(TH-yT);x.fillStyle="rgba(80,70,50,.06)";x.beginPath();x.ellipse(px,py,4+R(970+i)*12,2+R(980+i)*6,0,0,7);x.fill()}}
 const nb=Math.max(3,Math.round(w/(3.2*PM))),bw=w/nb;
 for(let f=0;f<fl;f++){const ft=yT+f*fh;for(let b=0;b<nb;b++){const ww=bw*.5,wx=X+b*bw+(bw-ww)/2,wy=ft+fh*.25,wh=fh*.55;
  fxRect(x,wx-2,wy-2,ww+4,wh+4,"#f0ece4");fxRect(x,wx-2,wy+wh+1,ww+4,1.4,"rgba(0,0,0,.2)");win(x,wx,wy,ww,wh,"#2a3348");fxPanes(x,wx,wy,ww,wh,2,1,"#f4f2ec");
  const sh_=R(10+f*9+b)*wh*.8;fxRect(x,wx,wy,ww,sh_,"#cdbf9f");for(let k=wy+1.5;k<wy+sh_;k+=1.6)fxRect(x,wx,k,ww,.5,"#b8aa8a");fxRect(x,wx,wy+sh_-1,ww,1,"#9a8c6c");fxRect(x,wx-1,wy-1.6,ww+2,1.6,"#d8d2c4");
  if(R(40+f*7+b)<.3){fxRect(x,wx-6,wy+wh-2,ww+12,4,"#d8d4cc");fxRect(x,wx-6,wy+wh+2,ww+12,.8,"rgba(0,0,0,.3)");fxRail(x,wx-6,wy+wh-14,ww+12,12,false)}
  else if(R(45+f*7+b)<.12){fxRect(x,wx+ww+3,wy+wh-8,9,7,"#d8dce0");for(let i=0;i<4;i++)fxRect(x,wx+ww+4,wy+wh-7+i*1.6,7,.6,"#8a8e96");x.strokeStyle="#5a5e66";x.lineWidth=.4;x.beginPath();x.arc(wx+ww+7.5,wy+wh-4.5,2.2,0,7);x.stroke()}
  else if(R(48+f*7+b)<.06){x.fillStyle="#e8e8ea";x.beginPath();x.ellipse(wx-5,wy+4,3.4,4.2,-.4,0,7);x.fill();fxRect(x,wx-5.4,wy+4,.6,6,"#5a5e66")}}
  fxRect(x,X,ft+fh-2,w,2,sd3);fxRect(x,X,ft+fh-2,w,.5,"rgba(255,255,255,.15)")}
 fxMold(x,X,yT-8,w,8,sh(col,-.15));fxRect(x,X,yT-10,w,2,"#5a5e66");
 const gy=TH-Math.round(4*PM);for(let b=0;b<nb;b++){const sx=X+b*bw+4,sw=bw-8;if(R(60+b)<.5){fxShop(x,sx,sw,gy+8,R,b+40,n)}else{
  fxRect(x,sx,gy+12,sw,TH-gy-12,"#8a8e96");for(let k=gy+14;k<TH;k+=2.6){fxRect(x,sx,k,sw,.7,"#6a6e76");fxRect(x,sx,k+.7,sw,.4,"#a8acb4")}fxRect(x,sx,gy+12,sw,2.4,"#4a4e56");
  if(R(70+b)<.55){const gc=["#e0322a","#2ab0ff","#f2c230","#3ad06a","#f06aa0","#ffffff"];x.font="bold "+(9+R(71+b)*6)+"px Impact,'Arial Black',sans-serif";x.textAlign="center";x.lineJoin="round";const t=["ZEK","OZ","PRS","KOA","RAP","LUV","MOZ","BOB"][(R(72+b)*8)|0],cx_=sx+sw/2,cy_=gy+12+(TH-gy-12)*.62;x.lineWidth=2.4;x.strokeStyle="#15151b";x.strokeText(t,cx_,cy_,sw-4);x.fillStyle=gc[(R(73+b)*6)|0];x.fillText(t,cx_,cy_,sw-4)}}}}
function palaceXL(x,X,w,n){const stone="#e2d5b6",sd2=sh(stone,-.14),sd3=sh(stone,-.3),sl=sh(stone,.22),H=Math.round(17*PM),yT=TH-H-Math.round(1*PM);fxRect(x,X,yT,w,TH-yT,stone);
 for(let yy=yT,r=0;yy<TH;yy+=10,r++){fxRect(x,X,yy,w,.6,"rgba(110,90,60,.18)");fxRect(x,X,yy+.6,w,.4,"rgba(255,255,255,.12)");for(let xx=X+(r%2)*15;xx<X+w;xx+=30)fxRect(x,xx,yy,.5,10,"rgba(110,90,60,.12)")}
 const nb=Math.round(w/(4.2*PM)),bw=w/nb,yA=TH-Math.round(7*PM);
 for(let yy=yA+4;yy<TH;yy+=8){fxRect(x,X,yy,w,1.2,"rgba(70,55,35,.28)");fxRect(x,X,yy+1.2,w,.5,"rgba(255,255,255,.2)")}
 for(let b=0;b<nb;b++){const bx=X+b*bw;
  /* pilastres à chapiteaux */for(const px of[bx+2]){fxRect(x,px,yT+30,7,yA-yT-30,sl);fxRect(x,px+6,yT+30,1,yA-yT-30,sd3);for(let k=0;k<3;k++)fxRect(x,px+1.6+k*1.8,yT+34,.5,yA-yT-38,"rgba(0,0,0,.12)");fxRect(x,px-1.5,yT+28,10,3,sl);fxRect(x,px-1.5,yT+26,10,1.2,sd2);x.fillStyle=sl;x.beginPath();x.arc(px+.5,yT+31,1.6,0,7);x.arc(px+6.5,yT+31,1.6,0,7);x.fill();fxRect(x,px-1,yA-3,9,3,sd2)}
  const aw=bw*.5,ax=bx+(bw-aw)/2,ay=TH-Math.round(5.6*PM);win(x,ax,ay+aw/2,aw,TH-ay-aw/2,"#25303f");x.fillStyle="#25303f";x.beginPath();x.arc(ax+aw/2,ay+aw/2,aw/2,Math.PI,0);x.fill();fxPanes(x,ax,ay+aw/2,aw,TH-ay-aw/2,2,4,"#d7d0bf");
  for(let v=0;v<11;v++){const a0=Math.PI+v*Math.PI/11,a1=a0+Math.PI/11;x.fillStyle=v%2?sl:sd2;x.beginPath();x.arc(ax+aw/2,ay+aw/2,aw/2+5,a0,a1);x.arc(ax+aw/2,ay+aw/2,aw/2,a1,a0,true);x.closePath();x.fill()}fxRect(x,ax+aw/2-3,ay-5,6,7,sl);
  const ww=bw*.42,wx=bx+(bw-ww)/2,wy=TH-Math.round(13*PM),wh=Math.round(5.2*PM);fxRect(x,wx-4.6,wy-4.6,ww+9.2,wh+6.6,sd2);fxRect(x,wx-4.6,wy-4.6,ww+9.2,.8,sl);fxRect(x,wx-1.4,wy-1.4,ww+2.8,wh+1.4,sd3);
  win(x,wx,wy,ww,wh,"#26304a");x.fillStyle="#141a2a";x.fillRect(wx,wy+wh*.5,ww,wh*.5);fxPanes(x,wx,wy,ww,wh,2,4,"#d7d0bf");fxRail(x,wx-3,wy+wh-12,ww+6,12,true);
  x.fillStyle=sl;x.beginPath();if(b%2){x.moveTo(wx-8,wy-6);x.lineTo(wx+ww+8,wy-6);x.lineTo(wx+ww/2,wy-22)}else{x.arc(wx+ww/2,wy-6,ww/2+8,Math.PI,0)}x.closePath();x.fill();fxRect(x,wx-8,wy-6,ww+16,1.6,sd3);
  x.fillStyle=sd2;x.beginPath();x.arc(wx+ww/2,wy-12,3,0,7);x.fill();
  const sy=TH-Math.round(16.4*PM);fxRect(x,wx-2,sy-2,ww+4,Math.round(1.8*PM)+4,sd2);win(x,wx,sy,ww,Math.round(1.8*PM),"#26304a");fxPanes(x,wx,sy,ww,Math.round(1.8*PM),3,1,"#d7d0bf")}
 fxMold(x,X,yA-1,w,6,sl);fxMold(x,X,yT,w,8,sl);fxRect(x,X,yT+8,w,4,sd3);for(let k=X+1;k<X+w-2;k+=3.6)fxRect(x,k,yT+8,2,2.4,sl);
 /* balustrade + statues */fxRect(x,X,yT-14,w,3,sl);fxRect(x,X,yT-2.6,w,2.6,sd2);for(let k=X+2;k<X+w-2;k+=5){x.fillStyle=sl;x.beginPath();x.moveTo(k,yT-11);x.quadraticCurveTo(k+2.6,yT-7,k+1.4,yT-2.6);x.lineTo(k+.2,yT-2.6);x.quadraticCurveTo(k-1.2,yT-7,k,yT-11);x.fill();fxRect(x,k+1,yT-11,.5,8.4,"rgba(0,0,0,.15)")}
 for(let b=0;b<nb;b++){const sx=X+b*bw+5.5;fxRect(x,sx-3,yT-18,7,4,sl);x.fillStyle=sd2;x.beginPath();x.ellipse(sx+.5,yT-28,2,2.2,0,0,7);x.fill();x.beginPath();x.moveTo(sx-2.4,yT-18);x.lineTo(sx-1.6,yT-26);x.lineTo(sx+2.6,yT-26);x.lineTo(sx+3.4,yT-18);x.closePath();x.fill();fxRect(x,sx+2.4,yT-25,1,6,sd2)}
 const rH=Math.round(4.2*PM),zg=x.createLinearGradient(0,yT-14-rH,0,yT-14);zg.addColorStop(0,"#6a7480");zg.addColorStop(1,"#4c5460");x.fillStyle=zg;x.beginPath();x.moveTo(X,yT-14);x.lineTo(X+w,yT-14);x.lineTo(X+w-20,yT-14-rH);x.lineTo(X+20,yT-14-rH);x.closePath();x.fill();
 for(let k=X+4;k<X+w-4;k+=5){fxRect(x,k,yT-14-rH+2,.6,rH-2,"rgba(255,255,255,.18)")}
 for(let b=0;b<nb;b++){const cx=X+b*bw+bw/2,cy=yT-14-rH*.45;x.fillStyle=sd2;x.beginPath();x.arc(cx,cy,10.5,0,7);x.fill();x.fillStyle="#e6e0d0";x.beginPath();x.arc(cx,cy,9,0,7);x.fill();x.fillStyle="#26304a";x.beginPath();x.arc(cx,cy,6,0,7);x.fill();x.fillStyle="rgba(200,220,245,.35)";x.beginPath();x.arc(cx-1.5,cy-1.5,3,0,7);x.fill();fxRect(x,cx-1,cy-12,2,3,"#e6e0d0")}}
/* fenêtres éclairées la nuit (texN) : dégradé chaud + croisillons + rideaux */
function nightWin(x,a,b,w,h,shop,i,k){const gr=x.createLinearGradient(0,b,0,b+h);gr.addColorStop(0,shop?"#fff3cf":(hs(i*3+1)<.25?"#cfe0ff":"#ffd890"));gr.addColorStop(1,shop?"#e8b860":"#d89838");x.fillStyle=gr;x.fillRect(a,b,w,h);
 if(shop){x.fillStyle="rgba(90,50,20,.45)";for(let r=0;r<3;r++)x.fillRect(a+2,b+h*(.3+r*.22),w-4,.8);x.fillStyle="rgba(60,40,20,.55)";x.fillRect(a+w/2-.5,b,1,h)}
 else{if(hs(i*5+2)<.5){x.fillStyle="rgba(200,120,60,.45)";x.fillRect(a+.5,b+.5,w*.26,h-1);x.fillRect(a+w*.74-.5,b+.5,w*.26,h-1)}x.fillStyle="rgba(60,40,20,.6)";x.fillRect(a+w/2-.5,b,1,h);x.fillRect(a,b+h*.33-.4,w,.8);x.fillRect(a,b+h*.66-.4,w,.8);x.fillRect(a,b,w,.7);x.fillRect(a,b+h-.7,w,.7)}}


/* --- Arc de Triomphe (50 m × 45 m) : attique à boucliers, frise, arche à caissons ajourée, hauts-reliefs, drapeau, flamme --- */
function arcXL(night){return mkM(64,56,8,x=>{const {M,P,E,LG,RG}=xlKit(x),st=night?"#f4d9a2":"#ddd1b0",sl=sh(st,.14),sd=sh(st,-.17),sk=sh(st,-.32),ln=sh(st,-.45);
 x.fillStyle=LG(3,0,61,0,[[0,sl],[.45,st],[1,sd]]);x.fillRect(3,9,58,44);
 x.globalAlpha=.16;for(let y=17;y<51;y+=1.7)M(3,y,58,.18,ln);for(let y=17,r=0;y<51;y+=1.7,r++)for(let k=3+(r%2)*2.2;k<61;k+=4.4)M(k,y,.16,1.7,ln);x.globalAlpha=1;
 M(3,9,1.1,44,sl);M(59.9,9,1.1,44,sk);M(22.6,16,1.1,37,sk);M(40.3,16,1.1,37,sl);
 x.fillStyle=LG(2,0,62,0,[[0,sl],[.55,st],[1,sd]]);x.fillRect(2,1.4,60,8.6);M(1.3,0,61.4,1.6,sl);M(1.3,1.6,61.4,.45,ln);M(2,9.4,60,.6,sk);
 for(let i=0;i<15;i++){const cx=5.2+i*3.83;E(cx,5.8,1.25,1.55,sd);E(cx-.28,5.5,.72,.92,sl);E(cx,5.8,.28,.32,sk)}
 M(1.5,10,61,1.5,sl);M(1.5,11.5,61,.45,ln);M(3,12,58,3.6,sk);for(let i=0;i<57;i+=1.45){E(3.9+i,13.9,.5,1.25,sh(st,-.04));E(3.9+i,12.9,.3,.32,sh(st,-.04))}M(2.6,15.6,58.8,.8,sl);M(2.6,16.4,58.8,.3,ln);
 for(const bx of[5.2,44.8]){M(bx,18.2,14,7.2,sk);M(bx+.5,18.7,13,6.2,sh(st,-.1));for(let k=0;k<6;k++){E(bx+1.6+k*2.15,22.6,.72,2.3,sl);E(bx+1.6+k*2.15,20.1,.48,.5,sl)}M(bx-.4,25.6,14.8,.6,sl)}
 M(3,29.2,20.6,1.4,sl);M(3,30.6,20.6,.4,ln);M(40.4,29.2,20.6,1.4,sh(st,.05));M(40.4,30.6,20.6,.4,ln);
 for(const s of[-1,1]){const cx=32+s*7.4;x.fillStyle=sh(st,.06);x.beginPath();x.ellipse(cx,24.6,2.6,1.4,s*.5,0,7);x.fill();E(cx+s*.8,24.4,1.4,.7,sl);P([[cx-s*1.6,23.6],[cx-s*3.4,21.4],[cx-s*.6,23.2]],sl)}
 for(const bx of[5.4,44.6]){const c=bx+7;M(bx-.4,46.6,14.8,1.6,sl);M(bx-.4,48.2,14.8,.4,ln);x.fillStyle=RG(c,40,1,8.5,[[0,sh(st,-.2)],[1,sh(st,-.06)]]);x.fillRect(bx,32,14,14.6);
  P([[c-1,33.6],[c-5.4,32.2],[c-2.4,35.8]],sl);P([[c+1,33.6],[c+5.4,32.2],[c+2.4,35.8]],sl);E(c,35,1.15,2.2,sl);E(c,32.9,.6,.65,sl);
  for(const [dx,yy,hh] of[[-4.6,41.8,4.4],[-2,41,5.2],[.8,41.6,4.6],[3.6,42.2,4],[5.6,43.4,2.8]]){E(c+dx,yy,1.05,hh*.5,sl);E(c+dx+.35,yy+.6,.5,hh*.38,sh(st,-.12));E(c+dx,yy-hh*.5-.55,.55,.6,sl)}
  x.strokeStyle=sl;x.lineWidth=.35;x.beginPath();x.moveTo(c-3.4,40.2);x.lineTo(c-6.4,36.2);x.moveTo(c+2.6,39.6);x.lineTo(c+4.4,35.6);x.stroke()}
 x.save();x.globalCompositeOperation="destination-out";x.beginPath();x.moveTo(24,53);x.lineTo(24,30.6);x.arc(32,30.6,8,Math.PI,0);x.lineTo(40,53);x.closePath();x.fill();x.restore();
 x.lineWidth=1.3;x.strokeStyle=sl;x.beginPath();x.arc(32,30.6,8.75,Math.PI,0);x.stroke();x.lineWidth=.35;x.strokeStyle=ln;x.beginPath();x.arc(32,30.6,9.5,Math.PI,0);x.stroke();
 x.save();x.beginPath();x.arc(32,30.6,8,Math.PI,0);x.lineTo(40,33);x.arc(32,33.4,6.8,0,Math.PI,true);x.closePath();x.fillStyle=night?"#7a5a30":"#4a4438";x.fill();x.clip();x.strokeStyle=night?"#c49650":"#7a7060";x.lineWidth=.3;for(let a=0;a<=12;a++){const t=Math.PI+a/12*Math.PI;x.beginPath();x.moveTo(32+Math.cos(t)*6.8,33.4+Math.sin(t)*6.8);x.lineTo(32+Math.cos(t)*8,30.6+Math.sin(t)*8);x.stroke()}x.beginPath();x.arc(32,32,7.4,Math.PI,0);x.stroke();x.restore();
 M(1.2,52.8,61.6,1.5,sh(st,-.1));M(.4,54.3,63.2,1.7,sd);M(.4,54.3,63.2,.3,sl);M(24,30.6,1.1,22.4,night?"#8a6a3a":"#5a5446");M(38.9,30.6,1.1,22.4,night?"#6a4a24":"#3e3a30");
 x.fillStyle=night?"#c49a5a":"#8a826e";x.fillRect(31.8,23.2,.4,2.2);const fl=(a,b,k)=>{x.fillStyle=k;x.beginPath();x.moveTo(a,25.2);x.quadraticCurveTo(a+.3,32,a-.2,40.6);x.lineTo(b-.2,40.2);x.quadraticCurveTo(b+.3,32,b,25.2);x.closePath();x.fill()};fl(29,30.7,"#1f3f9a");fl(30.7,33.3,"#f4f4f4");fl(33.3,35,"#d42a32");
 x.fillStyle=RG(32,51.6,.2,3.4,[[0,"rgba(255,230,140,.95)"],[.4,"rgba(255,140,40,.6)"],[1,"rgba(255,90,20,0)"]]);x.fillRect(28,48,8,5);M(30.4,52.2,3.2,.8,sk);
 if(night){x.save();x.globalCompositeOperation="source-atop";x.fillStyle=LG(0,56,0,0,[[0,"rgba(255,190,90,.35)"],[.5,"rgba(255,170,70,.08)"],[1,"rgba(40,20,0,.1)"]]);x.fillRect(0,0,64,56);x.restore()}},8)}

/* ===== Monuments de Paris : silhouettes à l'horizon placées à leur vraie position, monuments au bord des parcours ===== */
function mkM(w,h,S,fn){return mkXL(w,h,fn,1,S)}
/* --- Tour Eiffel (330 m) : quatre piliers, arches, plateformes, treillis --- */
function eiffelXL(night){return mkM(60,134,5,x=>{const {M,P,E,LG,LN}=xlKit(x),c=night?"#f0b448":"#6e5a48",cl=night?"#ffe2a0":"#9a8470",cd=night?"#a86a1a":"#4a3c30";
 const Lx=y=>{/* profil gauche */if(y>=110)return 5+(133-y)/23*11;if(y>=86)return 16+(110-y)/24*5;return 21+(86-y)/62*8.4};const sil=(y)=>[Lx(y),60-Lx(y)];
 /* arêtes des piliers */x.lineCap="round";const edge=(sg,col,w)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();for(let y=133;y>=23;y-=1){const [l,r]=sil(y),xx=sg<0?l:r;y==133?x.moveTo(xx,y):x.lineTo(xx,y)}x.stroke()};edge(-1,cl,1.6);edge(1,c,1.6);
 /* piliers intérieurs (bas) */for(const s of[-1,1]){x.strokeStyle=c;x.lineWidth=1.3;x.beginPath();x.moveTo(30+s*12,133);x.quadraticCurveTo(30+s*9,120,30+s*10,110);x.stroke()}
 /* treillis en croix */x.save();x.beginPath();for(let y=133;y>=23;y--){const [l]=sil(y);y==133?x.moveTo(l,y):x.lineTo(l,y)}for(let y=23;y<=133;y++){const [,r]=sil(y);x.lineTo(r,y)}x.closePath();x.clip();
 x.strokeStyle=cd;x.lineWidth=.35;x.beginPath();for(let k=-140;k<200;k+=2.6){x.moveTo(k,0);x.lineTo(k+140,140);x.moveTo(k+140,0);x.lineTo(k,140)}x.stroke();
 x.strokeStyle=c;x.lineWidth=.5;for(let y=30;y<108;y+=6){const [l,r]=sil(y);x.beginPath();x.moveTo(l,y);x.lineTo(r,y);x.stroke()}
 x.fillStyle=night?"rgba(255,200,90,.18)":"rgba(0,0,0,0)";x.fillRect(0,0,60,134);x.restore();
 /* grande arche entre les piliers */x.fillStyle=c;x.beginPath();x.moveTo(8,133);x.quadraticCurveTo(30,100,52,133);x.lineTo(50,133);x.quadraticCurveTo(30,104,10,133);x.closePath();x.fill();x.save();x.globalCompositeOperation="destination-out";x.beginPath();x.moveTo(12,134);x.quadraticCurveTo(30,106,48,134);x.closePath();x.fill();x.restore();
 /* plateformes */for(const [y,w,h] of[[108,34,3.4],[84.6,22,2.6],[22.4,8,2.6]]){M(30-w/2,y,w,h,c);M(30-w/2,y,w,.6,cl);for(let i=30-w/2+1;i<30+w/2;i+=1.3)M(i,y-1.4,.3,1.4,c)}
 /* sommet + antenne */P([[27,22.6],[33,22.6],[31.4,12],[28.6,12]],c);M(28.4,8,3.2,4,cl);M(29.6,.6,.8,8,c);E(30,9.6,1.6,1.2,night?"#fff2c0":"#c8c0b0")},1)}
/* --- Tour Montparnasse (210 m) --- */
function montXL(night){return mkM(26,90,6,x=>{const {M,P,LG}=xlKit(x);P([[3,8],[23,8],[24,89],[2,89]],night?"#14161c":"#2c3038");x.fillStyle=LG(2,0,24,0,[[0,"rgba(255,255,255,.18)"],[.3,"rgba(255,255,255,.05)"],[1,"rgba(0,0,0,.3)"]]);x.fillRect(2,8,22,81);
 for(let y=10;y<88;y+=1.2)M(2.5,y,21,.3,night?"rgba(0,0,0,.4)":"rgba(160,180,210,.22)");if(night)for(let i=0;i<180;i++){const px=3+hs(i*3+1)*19,py=10+hs(i*3+2)*76;M(px,py,1,.6,hs(i*3+3)<.6?"#ffd890":"#cfe0ff")}
 M(3,5,20,3,night?"#1a1c22":"#3a3e46");M(6,2,14,3,night?"#1a1c22":"#4a4e56");M(12.6,0,.8,2.4,"#5a5e66");M(12,0,2,1,night?"#ff3020":"#c81818")},1)}
/* --- Butte Montmartre + Sacré-Cœur --- */
function sacreXL(night){return mkM(90,64,5,x=>{const {M,P,E,LG}=xlKit(x),w=night?"#fff4dc":"#f2eee4",wd=night?"#e0c890":"#c8c2b4";
 x.fillStyle=night?"#141a20":"#5a7a4a";x.beginPath();x.moveTo(0,64);x.quadraticCurveTo(20,40,45,36);x.quadraticCurveTo(70,40,90,64);x.closePath();x.fill();
 for(let i=0;i<40;i++){const px=6+hs(i*5+1)*78,py=46+hs(i*5+2)*16;if(py>64-(1-Math.abs(px-45)/45)*26){M(px,py,3+hs(i)*3,2.6,night?"#2a2a30":"#d8d0c0");if(night&&hs(i*5+3)<.5)M(px+1,py+.8,1,.8,"#ffd890")}}

 /* basilique */M(30,30,30,8,w);M(30,30,30,.6,"#ffffff");M(30,37,30,1,wd);for(let i=31;i<60;i+=3)M(i,32,1.2,4,wd);
 const dome=(cx,cy,r,h)=>{M(cx-r,cy,2*r,h,w);x.fillStyle=w;x.beginPath();x.ellipse(cx,cy,r,r*1.15,0,Math.PI,0);x.fill();x.fillStyle=LG(cx-r,0,cx+r,0,[[0,"rgba(0,0,0,0)"],[.6,"rgba(0,0,0,0)"],[1,"rgba(0,0,0,.18)"]]);x.beginPath();x.ellipse(cx,cy,r,r*1.15,0,Math.PI,0);x.fill();M(cx-.6,cy-r*1.15-3,1.2,3,w);E(cx,cy-r*1.15-3.2,.9,.9,w)};
 dome(36,30,3,1);dome(54,30,3,1);dome(45,22,6.4,8);M(41,24,8,6,w);for(let i=41.6;i<49;i+=1.6)M(i,24.5,.6,4.5,wd);
 M(60,14,4,24,w);M(60,14,.6,24,"#ffffff");P([[59.4,14],[64.6,14],[62,8]],w);M(61.6,5,.8,3,w)},1)}
/* --- Dôme des Invalides (doré) --- */
function invalXL(night){return mkM(30,46,6,x=>{const {M,P,E,LG}=xlKit(x),st=night?"#d8ccb0":"#d8d0bc",gd=night?"#ffd060":"#d8a838";
 M(2,36,26,10,st);for(let i=3;i<28;i+=2.4)M(i,38,1,7,sh(st,-.2));M(7,26,16,10,st);for(let i=8;i<23;i+=1.8)M(i,27,.8,8,sh(st,-.25));M(6.4,25,17.2,1.4,"#efe8d8");
 x.fillStyle=LG(7,0,23,0,[[0,sh(gd,.3)],[.45,gd],[1,sh(gd,-.4)]]);x.beginPath();x.ellipse(15,25,8,9.6,0,Math.PI,0);x.fill();x.strokeStyle=sh(gd,-.35);x.lineWidth=.3;for(let i=-3;i<=3;i++){x.beginPath();x.moveTo(15+i*2.3,25);x.quadraticCurveTo(15+i*1.2,17,15,15.4);x.stroke()}
 M(13.4,11,3.2,4.6,st);P([[13.6,11],[16.4,11],[15,4]],gd);M(14.7,.4,.6,4,gd);E(15,4.2,.8,.8,gd)},1)}
/* --- Panthéon --- */
function panthXL(night){return mkM(48,36,6,x=>{const {M,P,E,LG}=xlKit(x),st=night?"#e4d8bc":"#e4dcc8",ld=night?"#7a869a":"#8a96a6";
 M(2,26,44,10,st);M(2,26,44,.8,"#f4ece0");P([[8,26],[40,26],[24,21]],st);for(let i=10;i<39;i+=2.6)M(i,27.4,1,8,sh(st,-.2));
 M(15,13,18,9,st);for(let i=15.6;i<33;i+=1.6)M(i,14,.7,7.4,sh(st,-.25));M(14.4,12,19.2,1.2,"#f4ece0");M(16,9.4,16,3,st);
 x.fillStyle=LG(16,0,32,0,[[0,sh(ld,.25)],[.5,ld],[1,sh(ld,-.35)]]);x.beginPath();x.ellipse(24,9.6,8,7.4,0,Math.PI,0);x.fill();M(22.6,0,2.8,2.6,st);E(24,.6,1.6,.8,ld)},1)}
/* --- Notre-Dame (tours + flèche) --- */
function notreXL(night){return mkM(60,40,6,x=>{const {M,P,E}=xlKit(x),st=night?"#e8d8b0":"#cfc4ac",sd=sh(st,-.22),rf=night?"#3a4250":"#5a6270";
 M(4,8,9,32,st);M(17,8,9,32,st);M(13,17,4,23,st);M(13,17,4,1,sh(st,.15));for(let i=13.4;i<17;i+=1)M(i,15.6,.5,1.4,st);for(const tx of[4,17]){for(let i=0;i<3;i++)M(tx+1.4+i*2.6,12,1.2,9,sd);M(tx,9,9,1.2,sh(st,.15))}
 x.fillStyle=sd;x.beginPath();x.arc(15,28,3.4,0,7);x.fill();M(4,22,22,.8,sh(st,.15));
 P([[26,24],[58,24],[58,40],[26,40]],st);P([[26,24],[58,24],[55,17],[29,17]],rf);for(let i=28;i<58;i+=3)P([[i,24],[i+1,24],[i+.6,30],[i+.4,30]],sd);
 P([[41.5,17],[44.5,17],[43,1]],rf);M(42.2,13,1.6,4,rf);E(43,1,.6,.6,"#d8b860")},1)}
/* --- La Défense : tours + Grande Arche --- */
function defenseXL(night){return mkM(160,95,4,x=>{const {M,P,LG}=xlKit(x);const T=[[6,38,16,"#6a7e94"],[24,22,14,"#4a5e74"],[40,8,18,"#7a90a8"],[60,30,12,"#5a6a7e"],[74,14,16,"#8aa0b8"],[92,26,14,"#4e6278"],[140,34,14,"#6a7e94"],[148,46,10,"#5a6e84"]];
 for(const [tx,ty,tw,c] of T){const col=night?"#1a1e28":c;M(tx,ty,tw,95-ty,col);x.fillStyle=LG(tx,0,tx+tw,0,[[0,"rgba(255,255,255,.22)"],[.4,"rgba(255,255,255,.04)"],[1,"rgba(0,0,0,.28)"]]);x.fillRect(tx,ty,tw,95-ty);
  for(let y=ty+1.5;y<95;y+=1.4)M(tx+.5,y,tw-1,.3,night?"rgba(0,0,0,.3)":"rgba(220,235,255,.18)");if(night)for(let i=0;i<tw*(95-ty)/7;i++){const px=tx+1+hs(i*7+tx)*(tw-2),py=ty+2+hs(i*7+tx+1)*(93-ty);M(px,py,.8,.5,hs(i*7+tx+2)<.6?"#ffd890":"#cfe0ff")}
  M(tx+tw/2-.3,ty-3,.6,3,"#5a5e66");if(night)M(tx+tw/2-.5,ty-3.6,1,.8,"#ff3020")}
 /* Grande Arche */const ac=night?"#d8dce4":"#eef0f4";M(108,50,30,45,ac);x.save();x.globalCompositeOperation="destination-out";M(113,56,20,39,"#000");x.restore();M(108,50,30,1,"#ffffff");for(let i=109;i<137;i+=2)M(i,51,.4,4,"rgba(0,0,0,.12)");M(113,56,20,1.4,"rgba(0,0,0,.25)");
 M(116,62,14,3,night?"#c8ccd4":"#f4f6f8")},1)}
/* --- Tours Duo (13e) --- */
function duoXL(night){return mkM(50,74,5,x=>{const {M,P,LG}=xlKit(x),a=night?"#1a1e28":"#7a8ea6",b=night?"#161a22":"#6a7e96";
 P([[4,10],[22,4],[24,74],[6,74]],a);P([[28,30],[44,34],[46,74],[30,74]],b);
 for(const [x0,x1,y0] of[[4,24,8],[28,46,32]])for(let y=y0;y<74;y+=1.3)M(x0+1,y,x1-x0-2,.3,night?"rgba(0,0,0,.3)":"rgba(230,240,255,.25)");
 x.fillStyle="rgba(255,255,255,.12)";x.fillRect(5,10,6,64);if(night)for(let i=0;i<160;i++){const px=6+hs(i*5+1)*38,py=12+hs(i*5+2)*60;if((px<23&&py>8)||(px>30&&py>34))M(px,py,.8,.5,"#ffd890")}},1)}
/* --- Tribunal de Paris (Batignolles) --- */
function tribXL(night){return mkM(44,66,5,x=>{const {M}=xlKit(x),c=night?"#1c2028":"#c8d4e0";
 for(const [x0,y0,w,h] of[[2,34,40,32],[6,16,32,18],[10,2,24,14]]){M(x0,y0,w,h,c);for(let y=y0+1;y<y0+h;y+=1.2)M(x0+.5,y,w-1,.3,night?"rgba(255,216,140,.25)":"rgba(80,100,120,.25)");M(x0,y0-1.6,w,1.6,night?"#1a3a1a":"#4a8a3a")}},1)}
/* --- Tours Mercuriales (Bagnolet) --- */
function mercXL(night){return mkM(40,52,5,x=>{const {M}=xlKit(x);for(const tx of[3,25]){M(tx,2,12,50,night?"#16181e":"#3a404a");for(let y=3;y<52;y+=1.4)M(tx,y,12,.4,night?"rgba(255,216,140,.18)":"#e8ecf0");for(let i=tx+3;i<tx+12;i+=3)M(i,2,.4,50,night?"rgba(0,0,0,.4)":"#e8ecf0")}},1)}
const MON=[{k:"eiffel",x:-4226,y:152,h:330},{k:"mont",x:-2170,y:-1748,h:210},{k:"sacre",x:-578,y:3450,h:170},{k:"inval",x:-2875,y:-245,h:107},{k:"panth",x:-330,y:-1270,h:83},{k:"notre",x:-68,y:-478,h:96},{k:"defense",x:-8611,y:4126,h:230},{k:"duo",x:2305,y:-3334,h:180},{k:"trib",x:-2688,y:4371,h:160},{k:"merc",x:4970,y:921,h:123}];
const MONF={arc:arcXL,eiffel:eiffelXL,mont:montXL,sacre:sacreXL,inval:invalXL,panth:panthXL,notre:notreXL,defense:defenseXL,duo:duoXL,trib:tribXL,merc:mercXL},MONI={};
function monuImg(k){const key=k+(NIGHT?"n":"");if(MONI[key])return MONI[key];const lit=k=="arc"||k=="eiffel"||k=="sacre"||k=="mont"||k=="defense"||k=="duo"||k=="trib"||k=="merc";let im=MONF[k](NIGHT&&lit?1:0);if(NIGHT&&!lit){im=NI(im,.5);im._xl=1}return MONI[key]=im}
function angW(a){while(a>Math.PI)a-=2*Math.PI;while(a<-Math.PI)a+=2*Math.PI;return a}
function polyAt(P,f){let L=0;const sl=[];for(let i=1;i<P.length;i++){const d=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);sl.push(d);L+=d}let t=Math.max(0,Math.min(1,f))*L;for(let i=1;i<P.length;i++){if(t<=sl[i-1]||i==P.length-1){const u=Math.min(1,t/Math.max(1,sl[i-1])),a=P[i-1],b=P[i];return[a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u,Math.atan2(b[0]-a[0],b[1]-a[1])]}t-=sl[i-1]}return null}
function ringTab(D){if(D._pt)return D._pt;return D._pt=D.ex.filter(e=>PERI.portes[e[1]]).map(e=>[e[0],PERI.portes[e[1]][0],PERI.portes[e[1]][1]]).sort((a,b)=>a[0]-b[0])}
function monuPose(){const i=Math.floor((pl.pos+PZ)/SL),m=MIS[MI]||{};
 if(MODE==1&&MS.r&&!MS.hwy){const D=MS.r.D,N=D.N,gi=(MS.r.a+i)%N,T_=ringTab(D);if(T_.length<2)return null;let k=T_.findIndex(e=>e[0]>gi);if(k<0)k=0;const b=T_[k],a=T_[(k-1+T_.length)%T_.length],span=((b[0]-a[0])+N)%N||N,u=(((gi-a[0])+N)%N)/span;return[a[1]+(b[1]-a[1])*u,a[2]+(b[2]-a[2])*u,Math.atan2(b[1]-a[1],b[2]-a[2])]}
 if(MODE==1&&MS.hwy){const P=HWYP[MS.pre?m.pre:m.next];return P?polyAt(P,i/Math.max(1,FIN)):null}
 if(MODE==2){const A=PERI.portes[m.to],B=DESTC[m.dest];return A&&B?polyAt([A,B],i/Math.max(1,FIN)):null}
 if(MODE==0)return polyAt(CENTREP,i/Math.max(1,FIN));return null}
let MLS=null,MHS=0,MBS=0;
function monuDraw(){if(!pl||!segs.length||state=="menu")return;let P=null;try{P=monuPose()}catch(e){}if(!P)return;
 if(MS!==MLS){MLS=MS;MHS=P[2];MBS=bgX}MHS+=angW(P[2]-MHS)*.02;MBS+=(bgX-MBS)*.004;
 const L=[];for(const m of MON){const dx=m.x-P[0],dy=m.y-P[1],d=Math.hypot(dx,dy);if(d<450)continue;const dl=angW(Math.atan2(dx,dy)-MHS);if(Math.abs(dl)>1.25)continue;const hp=Math.min(210,m.h/d*VF*3.3);if(hp<5)continue;L.push([d,m,dl,hp])}
 L.sort((a,b)=>b[0]-a[0]);const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=false;
 for(const [d,m,dl,hp] of L){const im=monuImg(m.k),w=hp*im.width/im.height,cx=W/2+dl*700+(bgX-MBS),y=HZ+8;if(cx+w/2<0||cx-w/2>W)continue;
  g.globalAlpha=NIGHT?.95:Math.max(.42,Math.min(.95,1.08-d/13000));g.drawImage(xlLvl(im,w),Math.round(cx-w/2),Math.round(y-hp),Math.round(w),Math.round(hp));g.globalAlpha=1;
  if(NIGHT&&m.k=="eiffel"){g.save();g.globalCompositeOperation="lighter";const tx=cx,ty=y-hp*.93;glow(tx,ty,hp*.12,"255,240,200",.6);const a=T*1.2;for(const s of[0,Math.PI]){const ex=tx+Math.cos(a+s)*hp*2.2,ey=ty+Math.sin(a+s)*hp*.12;const gr=g.createLinearGradient(tx,ty,ex,ey);gr.addColorStop(0,"rgba(255,245,210,.35)");gr.addColorStop(1,"rgba(255,245,210,0)");g.strokeStyle=gr;g.lineWidth=Math.max(2,hp*.035);g.beginPath();g.moveTo(tx,ty);g.lineTo(ex,ey);g.stroke()}
   if(new Date().getMinutes()<5||(T%60)<8){for(let i=0;i<Math.min(60,hp*.6);i++){if(hs(i*13+Math.floor(T*14))<.55)continue;const yy=y-hp*(.05+.85*hs(i*7+1)),half=w*.45*(1-(y-yy)/hp*.85),xx=cx+(hs(i*7+2)-.5)*2*half;g.fillStyle="rgba(255,255,255,.9)";g.fillRect(xx,yy,1.6,1.6)}}g.restore()}}
 g.imageSmoothingEnabled=sm}

/* ---------- Monuments au bord des parcours ---------- */
function tsjXL(){return mkXL(16,80,x=>{const {M,P,E,LG}=xlKit(x),st="#d8ccb0",sd=sh(st,-.25),sl=sh(st,.15);
 M(2,70,12,10,"#9a9488");M(3,20,10,52,st);x.fillStyle=LG(3,0,13,0,[[0,"rgba(255,255,255,.18)"],[1,"rgba(0,0,0,.2)"]]);x.fillRect(3,20,10,52);
 for(const bx of[3,12.2])M(bx,18,1,54,sd);for(let y=26;y<70;y+=10){M(5,y,2,7,"#3a3e48");M(9,y,2,7,"#3a3e48");x.fillStyle=sd;x.beginPath();x.moveTo(4.6,y);x.lineTo(6,y-2);x.lineTo(7.4,y);x.fill();x.beginPath();x.moveTo(8.6,y);x.lineTo(10,y-2);x.lineTo(11.4,y);x.fill();M(3,y+8,10,.6,sl)}
 M(2,16,12,4,st);for(let i=2;i<14;i+=1.4)M(i,13.6,.6,2.6,st);for(const [px,h] of[[2.4,8],[12.6,8],[7.4,5]]){P([[px-.8,16],[px+.8,16],[px,16-h]],st)}
 E(7.5,8.6,1.6,2.4,"#c8bca0");M(7,6,1,3,"#c8bca0")},1)}
function roueXL(){return mkXL(70,80,x=>{const {M,E,LN}=xlKit(x),cx=35,cy=36,r=32;
 LN([[cx,cy],[cx-18,78]],1.4,"#c8ccd4");LN([[cx,cy],[cx+18,78]],1.4,"#c8ccd4");LN([[cx-12,62],[cx+12,62]],.8,"#a8acb4");M(cx-24,77,48,3,"#8a8e96");
 x.strokeStyle="#e8ecf0";x.lineWidth=1.1;x.beginPath();x.arc(cx,cy,r,0,7);x.stroke();x.lineWidth=.5;x.beginPath();x.arc(cx,cy,r-2.4,0,7);x.stroke();
 x.strokeStyle="#c8ccd4";x.lineWidth=.3;for(let i=0;i<36;i++){const a=i*Math.PI/18;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);x.stroke()}E(cx,cy,2.4,2.4,"#a8acb4");
 const gc=["#e8e8f0","#d01818","#1d4a8a","#f2c230"];for(let i=0;i<24;i++){const a=i*Math.PI/12,gx=cx+Math.cos(a)*r,gy=cy+Math.sin(a)*r;M(gx-.3,gy,.6,1.6,"#5a5e66");x.fillStyle=gc[i%4];x.beginPath();x.roundRect?x.roundRect(gx-1.8,gy+1.4,3.6,3,1):x.rect(gx-1.8,gy+1.4,3.6,3);x.fill();M(gx-1.4,gy+1.9,2.8,1,"rgba(120,160,220,.8)")}},1,5)}
function fontXL(){return mkXL(40,30,x=>{const {M,P,E,LG}=xlKit(x),bz="#2a4a3a",gd="#c8a040";
 E(20,26,19,3.6,"#5a5e66");E(20,25.4,18,3,"#7ab0d8");E(20,25,15,2.2,"#a8d4f0");M(17,10,6,15,bz);E(20,15,9,1.8,bz);E(20,14.6,8,1.4,"#a8d4f0");E(20,8,5,1.2,bz);M(18.6,4,2.8,4,gd);E(20,3.6,1.6,1.6,gd);
 for(const s of[-1,1]){P([[20+s*4,24],[20+s*8,24],[20+s*7,19],[20+s*5,19]],bz);E(20+s*6,18,1.2,1.4,gd)}
 x.strokeStyle="rgba(220,240,255,.85)";x.lineWidth=.5;for(const s of[-1,1]){x.beginPath();x.moveTo(20+s*1,4);x.quadraticCurveTo(20+s*6,1,20+s*8,14);x.stroke();x.beginPath();x.moveTo(20+s*8,15);x.quadraticCurveTo(20+s*13,13,20+s*15,24);x.stroke()}
 x.fillStyle="rgba(255,255,255,.6)";for(let i=0;i<14;i++)M(4+hs(i)*32,23+hs(i+9)*3,.6,.4,"#ffffff")},1,6)}
function pyrXL(){return mkXL(60,36,x=>{const {M,P,LG}=xlKit(x);P([[30,1],[58,34],[2,34]],"#6a8aa8");x.fillStyle=LG(2,0,58,0,[[0,"rgba(255,255,255,.35)"],[.5,"rgba(200,220,240,.1)"],[1,"rgba(0,20,40,.3)"]]);x.beginPath();x.moveTo(30,1);x.lineTo(58,34);x.lineTo(2,34);x.closePath();x.fill();
 x.save();x.beginPath();x.moveTo(30,1);x.lineTo(58,34);x.lineTo(2,34);x.closePath();x.clip();x.strokeStyle="rgba(30,40,50,.55)";x.lineWidth=.25;for(let k=-40;k<100;k+=2.2){x.beginPath();x.moveTo(k,40);x.lineTo(k+34,0);x.stroke();x.beginPath();x.moveTo(k,0);x.lineTo(k+34,40);x.stroke()}
 x.fillStyle="rgba(255,240,200,.18)";x.beginPath();x.moveTo(30,1);x.lineTo(40,34);x.lineTo(30,34);x.closePath();x.fill();x.restore();M(0,33.4,60,2.6,"#c8bca0")},1,5)}
function mairieXL(){return mkXL(120,70,x=>{const {M,P,E,LG}=xlKit(x),st="#e8dcc0",sd=sh(st,-.22),sl=sh(st,.18);
 M(4,30,112,40,st);M(40,14,40,56,st);for(let y=32;y<70;y+=3.4)M(4,y,112,.3,"rgba(110,90,60,.2)");
 for(let i=0;i<10;i++){const wx=8+i*11;if(wx>36&&wx<80)continue;for(const wy of[34,48]){M(wx,wy,6,10,sd);M(wx+.6,wy+.6,4.8,8.8,"#26304a");M(wx+3,wy+.6,.4,8.8,"#d8d0bc");M(wx-1,wy+10,8,1,sl)}M(wx,60,6,10,"#26304a")}
 for(let i=0;i<3;i++){M(46+i*10,52,8,18,"#2a2418");x.fillStyle="#2a2418";x.beginPath();x.arc(50+i*10,52,4,Math.PI,0);x.fill()}M(42,28,36,2,sl);
 x.font="bold 5px Georgia,serif";x.textAlign="center";x.fillStyle="#2a2a30";x.fillText("MAIRIE",60,40);x.font="bold 2.4px Georgia,serif";x.fillText("LIBERTÉ · ÉGALITÉ · FRATERNITÉ",60,45);
 P([[40,14],[80,14],[60,6]],sl);E(60,20,4,4,"#f4f0e0");E(60,20,3.2,3.2,"#ffffff");x.strokeStyle="#2a2a30";x.lineWidth=.3;x.beginPath();x.moveTo(60,20);x.lineTo(60,17.6);x.moveTo(60,20);x.lineTo(61.8,20.6);x.stroke();
 M(4,28,112,2,sl);x.fillStyle="#5a6270";x.beginPath();x.moveTo(4,28);x.lineTo(116,28);x.lineTo(110,22);x.lineTo(10,22);x.closePath();x.fill();
 for(const fx of[52,68]){M(fx,8,.5,20,"#3a3a40");M(fx+.5,8,3,5,"#1e48b0");M(fx+3.5,8,3,5,"#ffffff");M(fx+6.5,8,3,5,"#d01818")}},1,4)}
function donjonXL(){return mkXL(50,70,x=>{const {M,P,E}=xlKit(x),st="#d8ccb0",sd=sh(st,-.22);
 M(0,52,50,18,st);for(let i=0;i<50;i+=4)M(i,50,2.4,2.4,st);M(12,10,26,44,st);for(const tx of[10,36])M(tx,8,4,46,sd);for(let i=12;i<38;i+=3)M(i,7,1.8,3,st);
 for(const [tx] of[[10],[36]]){M(tx-1,4,6,4,st);P([[tx-1.4,4],[tx+5.4,4],[tx+2,-1]],"#5a6270")}
 for(let y=16;y<48;y+=9)for(const wx of[17,23,29])M(wx,y,2.4,4,"#2a2e38");M(22,58,6,12,"#2a2418")},1,5)}
function geodeXL(){return mkXL(50,46,x=>{const {M,E,LG}=xlKit(x);M(0,40,50,6,"#5a8ab0");M(0,40,50,1,"#a8d4f0");M(22,34,6,6,"#8a8e96");
 x.fillStyle=x.createRadialGradient(18,12,2,25,20,19);x.fillStyle.addColorStop(0,"#ffffff");x.fillStyle.addColorStop(.35,"#b8c8dc");x.fillStyle.addColorStop(.75,"#5a7a9a");x.fillStyle.addColorStop(1,"#2a3a4a");x.beginPath();x.arc(25,20,18,0,7);x.fill();
 x.save();x.beginPath();x.arc(25,20,18,0,7);x.clip();x.strokeStyle="rgba(255,255,255,.18)";x.lineWidth=.2;for(let k=-20;k<60;k+=1.6){x.beginPath();x.moveTo(k,0);x.lineTo(k+20,40);x.stroke();x.beginPath();x.moveTo(k+20,0);x.lineTo(k,40);x.stroke()}
 x.fillStyle="rgba(90,140,90,.35)";x.fillRect(0,26,50,14);x.restore();E(25,40,12,1.4,"rgba(255,255,255,.4)")},1,5)}
let MONR=null;function monuR(){return MONR||(MONR={tsj:tsjXL(),roue:roueXL(),font:fontXL(),pyr:pyrXL(),mairie:mairieXL(),donjon:donjonXL(),geode:geodeXL()})}
function monuCentre(){const R_=monuR();const put=(i,o)=>{if(segs[i])segs[i].spr.push(o)};
 put(1468,{c:R_.tsj,o:-3.2,w:1500,sg:1});put(2257,{c:R_.pyr,o:-4.4,w:5200,sg:1});put(3040,{c:R_.roue,o:-5.6,w:9000,sg:1});put(3172,{c:R_.font,o:3.4,w:2600,sg:1});put(3232,{c:R_.font,o:-3.7,w:2600,sg:1})}
function monuDest(mi){if(typeof cityHills=="function")cityHills(mi);const d=(MIS[mi]||{}).dest||"",R_=monuR(),s=segs[Math.min(segs.length-1,FIN+38)];if(!s)return;if(typeof newDest=="function")newDest(mi,d,s);
 if(d=="Arc de Triomphe")s.spr.push({c:monuImg("arc"),o:0,w:7500,sg:1});else if(/^Mairie|Gambetta/.test(d))s.spr.push({c:R_.mairie,o:0,w:9000,sg:1});else if(d=="Château de Vincennes")s.spr.push({c:R_.donjon,o:0,w:7000,sg:1});else if(d=="Cité des Sciences")s.spr.push({c:R_.geode,o:0,w:6000,sg:1});else if(d=="Stade de France")s.spr.push({c:STADE,o:0,w:26000,sg:1})}


/* ===== Circulation niveau 2 : toutes les voitures, utilitaires, bus, motos, scooters (arrière, freinage, face) ===== */
var NPS=(UHDQ>=6?5:3);
const NPP={hatch:{W:64,H:50,rt:.06,rw:.56,sw:.9,sy:.4,by:.8,g0:.12,g1:.38,li:"v",ly:.4,lh:.27,pl:.57,b:[.7,.86],tw:.15,ty:.68,my:.38,bd:"NOVA"},
 sedan:{W:64,H:48,rt:.06,rw:.48,sw:.9,sy:.42,by:.8,g0:.1,g1:.29,trunk:1,li:"h",ly:.42,lh:.15,pl:.6,b:[.71,.86],tw:.15,ty:.7,my:.36,bd:"LUMEN"},
 taxi:{W:64,H:48,rt:.08,rw:.48,sw:.9,sy:.42,by:.8,g0:.12,g1:.3,trunk:1,li:"h",ly:.42,lh:.15,pl:.6,b:[.71,.86],tw:.15,ty:.7,my:.36,bd:"LUMEN",taxi:1},
 city:{W:58,H:50,rt:.05,rw:.62,sw:.88,sy:.42,by:.8,g0:.1,g1:.38,li:"v",ly:.42,lh:.24,pl:.58,b:[.7,.86],tw:.16,ty:.68,my:.38,bd:"PICCO"},
 suv:{W:66,H:60,rt:.05,rw:.64,sw:.92,sy:.4,by:.8,g0:.1,g1:.36,li:"l",ly:.4,lh:.2,pl:.58,b:[.7,.86],tw:.17,ty:.7,my:.36,bd:"TERRA",rails:1,skid:1},
 mpv:{W:64,H:56,rt:.05,rw:.68,sw:.9,sy:.44,by:.8,g0:.08,g1:.42,li:"v",ly:.44,lh:.24,pl:.6,b:[.72,.86],tw:.15,ty:.7,my:.38,bd:"FAMILIA"},
 estate:{W:64,H:50,rt:.07,rw:.62,sw:.9,sy:.4,by:.8,g0:.12,g1:.37,li:"h",ly:.4,lh:.16,pl:.58,b:[.7,.86],tw:.15,ty:.68,my:.36,bd:"BREAK",rails:1},
 coupe:{W:64,H:42,rt:.14,rw:.42,sw:.95,sy:.44,by:.8,g0:.2,g1:.4,li:"bar",ly:.46,lh:.1,pl:.6,b:[.72,.88],tw:.19,ty:.68,my:.4,bd:"GT",spoil:1,quad:1}};
function npPlate(col){const L="ABCDEFGHJKLMNPRSTVWXYZ",h=k=>Math.floor(hs(col.charCodeAt(1)*7+col.charCodeAt(3)*3+k)*1e6);return L[h(1)%22]+L[h(2)%22]+"-"+String(100+h(3)%900)+"-"+L[h(4)%22]+L[h(5)%22]}
function npDept(col){return["75","92","93","94","78","91","95","77"][Math.floor(hs(col.charCodeAt(2)*5)*8)]}
function npcCar(o,brk,P,S){const c=o.col,W=P.W,H=P.H;return mkXL(W,H,x=>{const k=ckit(x,c),{M,P:Pg,E,LG,RR}=k,w=W*2,h=H*2,cx=w/2,sw=P.sw*w,rw=P.rw*w;
 k.under(w*.1,h*(P.b[1]-.02),w*.8,h*.08);for(const tx of[w*.05,w*.95-w*P.tw])k.tyre(tx,h*P.ty,w*P.tw,h*(1-P.ty)-1);
 if(P.rails){for(const fx of[cx-rw*.42,cx+rw*.42-3])RR(fx,h*P.rt-3,3,4,1,"#2a2a30");RR(cx-rw*.44,h*P.rt-3.4,rw*.88,1.6,.8,LG(0,0,0,2,[[0,"#c8ccd4"],[1,"#5a5e68"]]))}
 k.mirror(w*.015,h*P.my,1);k.mirror(w*.985-10,h*P.my,-1);
 const B=[[cx-rw/2,h*P.rt],[cx+rw/2,h*P.rt],[cx+rw/2+w*.035,h*(P.rt+.035)],[cx+sw/2-w*.03,h*P.sy],[cx+sw/2,h*(P.sy+.06)],[cx+sw/2,h*P.by],[cx-sw/2,h*P.by],[cx-sw/2,h*(P.sy+.06)],[cx-sw/2+w*.03,h*P.sy],[cx-rw/2-w*.035,h*(P.rt+.035)]];k.paint(B,h*(P.sy+.02));
 if(P.taxi){RR(cx-13,h*P.rt-6.5,26,6.6,1.6,"#16161c");x.font="bold 2.3px Arial,Helvetica,sans-serif";x.textAlign="center";x.fillStyle="#ffffff";x.fillText("TAXI PARISIEN",cx,h*P.rt-2.6,22);for(let i=0;i<3;i++)E(cx-5+i*5,h*P.rt-1.1,.9,.7,i==1?"#40ff60":"#2a3a2a")}
 if(P.spoil){RR(cx-sw*.44,h*P.rt-1.5,sw*.88,3,1,LG(0,0,0,3,[[0,"#3a3a44"],[1,"#0a0a0e"]]))}
 const g0=h*P.g0,g1=h*P.g1,gt=rw*.86,gb=Math.min(sw*.84,rw*1.16),gh=g1-g0,os=Math.max(.55,gh/30);
 k.glass([[cx-gt/2-1.6,g0-1.6],[cx+gt/2+1.6,g0-1.6],[cx+gb/2+1.8,g1+1.6],[cx-gb/2-1.8,g1+1.6]],[[cx-gt/2,g0],[cx+gt/2,g0],[cx+gb/2,g1],[cx-gb/2,g1]],()=>{if(o.h2)k.person(cx+gb*.22,g0+gh*.45,os,o.h2);else k.rest(cx+gb*.22,g0+gh*.45,os*.92);k.person(cx-gb*.22,g0+gh*.45,os,o.h1||"#3a2418")},{wiper:P.trunk||P.spoil?null:[cx,g1-.4,cx-gb*.18,g1-gh*.12],def:!P.trunk});
 if(P.trunk){M(cx-sw*.46,g1+2,sw*.92,.5,k.D3);M(cx-sw*.46,g1+2.6,sw*.92,.5,k.L1)}
 M(cx-sw*.47,h*(P.sy+.02),sw*.94,.5,k.D3);M(cx-sw*.47,h*(P.sy+.02)+.6,sw*.94,.5,k.L1);
 const ly=h*P.ly,lh=h*P.lh;
 for(const s of[-1,1]){const lw=P.li=="v"?w*.12:P.li=="bar"?w*.2:w*.2,lx=s<0?cx-sw/2+1.5:cx+sw/2-1.5-lw;
  if(P.li=="l"){k.lens(lx,ly,lw,lh*.42,brk,{r:1});k.lens(s<0?lx:lx+lw*.62,ly,lw*.38,lh,brk,{r:1});x.save();rrp(x,s<0?lx+lw*.42:lx,ly+lh*.5,lw*.56,lh*.5,1);x.clip();M(lx,ly,lw,lh,"#22222a");k.bowl(s<0?lx+lw*.6:lx+lw*.25,ly+lh*.75,lh*.18,0,"amber");x.restore()}
  else if(P.li=="bar"){k.led(lx,ly,lw,lh*.8,brk)}
  else{k.lens(lx,ly,lw,lh,brk,{bowls:[[lx+lw/2,ly+lh*(P.li=="v"?.3:.5),Math.min(lw,lh)*(P.li=="v"?.36:.38)]]});x.save();rrp(x,lx,ly,lw,lh,Math.min(lw,lh)*.18);x.clip();if(P.li=="v"){M(lx,ly+lh*.7,lw,lh*.3,"#d98a18");k.bowl(lx+lw/2,ly+lh*.85,lw*.22,0,"amber")}else{M(s<0?lx+lw*.7:lx,ly,lw*.3,lh,"#d8dce6");k.bowl(s<0?lx+lw*.85:lx+lw*.15,ly+lh/2,lh*.25,0,"clear")}x.restore()}
  if(brk)k.bloom(B,lx+lw/2,ly+lh/2,lw*.8)}
 if(P.li=="bar")k.led(cx-sw*.25,ly+lh*.2,sw*.5,lh*.4,brk,"#6a0a10");
 const py=h*P.pl;RR(cx-21,py-2,42,13,1.6,LG(0,py-2,0,py+11,[[0,k.D4],[.4,k.D3],[1,k.D2]]));k.plate(cx,py,npPlate(c),34,npDept(c));k.chrome(P.bd,cx+sw*.3,py-3,3.6);
 const b0=h*P.b[0],b1=h*P.b[1],BP=[[cx-sw/2,b0],[cx+sw/2,b0],[cx+sw/2+1,b0+2],[cx+sw/2+1,b1],[cx-sw/2-1,b1],[cx-sw/2-1,b0+2]];M(cx-sw/2,b0-1,sw,1.2,"rgba(0,0,0,.5)");k.bumper(BP,b0+1.4);
 x.save();k.path(BP);x.clip();k.strip(0,b0+(b1-b0)*.35,w,(b1-b0)*.28);k.refl(cx-sw/2+3,b0+(b1-b0)*.4,8,2.4);k.refl(cx+sw/2-11,b0+(b1-b0)*.4,8,2.4);M(0,b1-2.4,w,2.4,"rgba(0,0,0,.25)");x.restore();
 if(P.skid)RR(cx-sw*.25,b1-4,sw*.5,5,1.2,LG(0,b1-4,0,b1+1,[[0,"#f0f2f6"],[1,"#5a5e68"]]));
 if(P.quad){for(const ex of[cx-sw*.38,cx-sw*.3,cx+sw*.3,cx+sw*.38])k.exhaust(ex,b1+.4,5,3.6,1)}else k.exhaust(cx-sw*.3,b1+.6,6.5,4)
},2,S)}
function npcDeuche(o,brk,S){const c=o.col;return mkXL(56,50,x=>{const k=ckit(x,c),{M,P,E,LG,RR}=k,cx=56;
 k.under(26,84,60,6);for(const tx of[10,88])k.tyre(tx,72,14,27);
 const B=[[cx-16,8],[cx+16,8],[cx+24,14],[cx+32,40],[cx+34,78],[cx-34,78],[cx-32,40],[cx-24,14]];k.path(B);x.fillStyle=c;x.fill();k.paint(B,36);
 RR(cx-17,4,34,7,3.4,LG(0,4,0,11,[[0,"#4a4a52"],[1,"#1a1a20"]]));for(let i=0;i<5;i++)M(cx-15+i*7,5,.4,5,"rgba(255,255,255,.12)");
 k.glass([[cx-13.6,12],[cx+13.6,12],[cx+15.6,30],[cx-15.6,30]],[[cx-12,13.4],[cx+12,13.4],[cx+14,28.6],[cx-14,28.6]],()=>{k.person(cx-6,20,.6,o.h1||"#3a2418");if(o.h2)k.person(cx+6,20,.6,o.h2)},{shelf:false,def:false,mir:false});
 for(let i=0;i<6;i++){M(cx-15+i*6,36,1,24,k.L1);M(cx-14+i*6,36,1,24,k.D2)}RR(cx-4,52,8,3,1,"#c8ccd4");
 for(const s of[-1,1]){const fx=cx+s*36;x.fillStyle=c;x.beginPath();x.ellipse(fx,72,14,14,0,Math.PI,0);x.fill();x.save();x.beginPath();x.ellipse(fx,72,14,14,0,Math.PI,0);x.clip();x.fillStyle=LG(fx-14,0,fx+14,0,[[0,"rgba(255,255,255,.25)"],[1,"rgba(0,0,0,.35)"]]);x.fillRect(fx-14,58,28,14);x.restore();
  E(fx,64,4.6,4.6,"#09090b");k.bowl(fx,64,4,brk,"red");M(fx-4,68.6,8,2.4,"#d98a18")}
 k.plate(cx,62,npPlate(c),28,npDept(c));RR(cx-40,78,80,2.6,1.3,LG(0,78,0,80.6,[[0,"#ffffff"],[.5,"#a8acb6"],[1,"#5a5e68"]]));k.exhaust(cx+20,84,4,3)
},2,S)}
function npcVan(o,brk,S){const c=o.col;return mkXL(68,60,x=>{const k=ckit(x,c),{M,P,E,LG,RR}=k,cx=68,R=k_=>hs(c.charCodeAt(1)*31+k_);
 k.under(16,104,104,8);for(const tx of[14,98])k.tyre(tx,90,24,29);
 const B=[[10,6],[126,6],[130,10],[131,94],[5,94],[6,10]];k.paint(B,40);M(cx-.4,10,.8,82,"#15151b");M(cx+.4,10,.4,82,"rgba(255,255,255,.3)");
 for(const s of[-1,1]){const wx=s<0?18:cx+6;k.glass([[wx-1.2,12],[wx+45.2,12],[wx+45.2,34],[wx-1.2,34]],[[wx,13.2],[wx+44,13.2],[wx+44,32.8],[wx,32.8]],null,{shelf:false,def:false,mir:false});RR(s<0?cx-8:cx+3,52,5,2,1,"#2a2a30")}
 const logos=[["LIVRAISON EXPRESS","#c81e1e"],["PLOMBERIE 75","#1e48b0"],["BOULANGERIE DU MARCHÉ","#8a4a14"],["POINT PIZZA","#c81e1e"],["DÉMÉNAGEMENTS","#2a6a3a"],["ÉLECTRICITÉ GÉNÉRALE","#e0a020"]],lg=logos[(R(3)*logos.length)|0];
 M(14,40,108,10,lg[1]);M(14,40,108,.6,"rgba(255,255,255,.35)");x.font="bold 5.4px Arial,Helvetica,sans-serif";x.textAlign="center";x.fillStyle="#fff";x.fillText(lg[0],cx,47.6,100);
 for(const s of[-1,1]){const lx=s<0?7:118;k.lens(lx,52,11,22,brk,{bowls:[[lx+5.5,58,3.6]]});x.save();rrp(x,lx,52,11,22,2);x.clip();M(lx,68,11,6,"#d98a18");x.restore();if(brk)k.bloom(B,lx+5.5,60,12)}
 RR(48,62,40,13,1.6,"#16161c");k.plate(cx,64,npPlate(c),34,npDept(c));
 const BP=[[6,84],[130,84],[131,86],[131,98],[5,98],[5,86]];k.bumper(BP,85);x.save();k.path(BP);x.clip();k.strip(0,88,136,5);RR(cx-14,93,28,5,1,"#2a2a30");x.restore();k.exhaust(26,100,7,4)
},2,S)}
function npcTruck(o,brk,S){const c=o.col||"#ecece6";return mkXL(84,88,x=>{const k=ckit(x,c),{M,P,E,LG,RR}=k,cx=84,R=k_=>hs(c.charCodeAt(2)*17+k_);
 for(const tx of[14,30,124,140])k.tyre(tx,146,14,29);M(10,138,148,8,"#141418");
 const B=[[4,4],[164,4],[166,8],[166,138],[2,138],[2,8]];k.paint(B,30);
 for(let y=12;y<134;y+=4.2){M(10,y,148,.7,"rgba(0,0,0,.18)");M(10,y+.7,148,.5,"rgba(255,255,255,.25)")}M(8,8,2,128,"#9a9ea8");M(158,8,2,128,"#9a9ea8");RR(cx-8,126,16,5,1.4,"#3a3a44");
 const co=[["TRANSPORTS MARTIN","#1e48b0"],["FRAIS & BIO","#2a8a3a"],["LIVRAISONS 78","#c81e1e"],["MEUBLES DUBOIS","#8a4a14"]][(R(1)*4)|0];M(10,30,148,22,co[1]);M(10,30,148,1,"rgba(255,255,255,.4)");x.font="bold 9px Arial Black,Arial,sans-serif";x.textAlign="center";x.fillStyle="#fff";x.fillText(co[0],cx,45,140);
 M(4,140,160,6,"#15151b");for(let i=0;i<8;i++)M(10+i*19,141,9.5,4,i%2?"#f2f2ee":"#d01818");
 for(const s of[-1,1]){const lx=s<0?10:144;k.lens(lx,148,14,8,brk,{bowls:[[lx+4,152,3]],r:1.4});x.save();rrp(x,lx,148,14,8,1.4);x.clip();M(s<0?lx+9:lx,148,5,8,"#d98a18");x.restore();RR(s<0?2:150,150,16,20,1,"#0c0c10")}
 k.plate(cx,152,npPlate(c),34,npDept(c))
},2,S)}
function npcBus(brk,S){const c="#f2f2ee";return mkXL(80,72,x=>{const k=ckit(x,c),{M,P,E,LG,RR}=k,cx=80;
 k.under(18,128,124,8);for(const tx of[14,122])k.tyre(tx,116,24,27);
 const B=[[6,6],[154,6],[158,12],[158,118],[2,118],[2,12]];k.paint(B,50);M(2,86,156,32,"#1f8a56");M(2,86,156,1,"#5ac08a");M(2,92,156,2,"#1d3a8a");
 k.glass([[14,12],[146,12],[148,46],[12,46]],[[16,14],[144,14],[146,44.4],[14,44.4]],()=>{for(let i=0;i<6;i++)k.person(30+i*20,30,.7,["#3a2418","#d8b060","#222","#7a5030","#8a5a2a","#c8c8c8"][i])},{shelf:false,def:false,mir:false});
 RR(54,6.6,52,6,1,"#0a0a0e");x.font="bold 4.6px monospace";x.textAlign="center";x.fillStyle="#ffb020";x.fillText("72 HÔTEL DE VILLE",cx,11.4,48);
 /* pub Point Pizza au dos du bus */RR(24,50,112,32,2,"#141418");RR(26,52,108,28,1.6,"#2a0e08");ppLogo(x,40,53,.95);ppTxt(x,"1 PIZZA ACHETÉE",92,62,"#ffffff",6.2);ppTxt(x,"1 PIZZA OFFERTE",92,71,"#ff3a2a",6.6);ppTxt(x,"POINTPIZZA78.FR",92,78,"#f2d27a",3.6);
 for(const s of[-1,1]){const lx=s<0?6:140;k.lens(lx,90,14,22,brk,{bowls:[[lx+7,96,4]]});x.save();rrp(x,lx,90,14,22,2);x.clip();M(lx,106,14,6,"#d98a18");x.restore();if(brk)k.bloom(B,lx+7,98,14)}
 for(let i=0;i<9;i++)M(58+i*5,94.6,3,11.4,"#15151b");k.plate(cx,107.6,"FZ-072-RP",34,"75");RR(4,118,152,8,2,"#1a1a20");M(4,118,152,.8,"#3a3a44")
},2,S)}
function npcMoto(o,brk,S){const c=o.col;return mkXL(28,46,x=>{const k=ckit(x,c),{M,P,E,LG,RG,RR}=k,m=28;
 k.tyre(m-8,62,16,29,1);RR(m-14,60,28,5,2,"#2a2a32");RR(m+9,48,10,20,4,LG(m+9,0,m+19,0,[[0,"#5a5e68"],[.4,"#e8ecf0"],[1,"#3a3e48"]]));
 const BT=[[m-14,42],[m+14,42],[m+11,58],[m-11,58]];k.paint(BT,46);k.led(m-9,48,18,3,brk);RR(m-5,53.4,10,5.4,.6,"#f6f6f2");M(m-5,53.4,1.6,5.4,"#1e48b0");if(brk)k.bloom(BT,m,49.6,10);
 for(const s of[-1,1]){RR(s<0?m-18:m+10,38,8,16,2.6,"#16161c");RR(s<0?m-20:m+10,51,10,6,1.6,"#09090c")}
 const R=[[m-13,14],[m+13,14],[m+16,40],[m-16,40]];k.path(R);x.fillStyle=o.st||"#1a1a20";x.fill();x.save();k.path(R);x.clip();x.fillStyle=LG(m-16,0,m+16,0,[[0,"rgba(0,0,0,.5)"],[.5,"rgba(255,255,255,.14)"],[1,"rgba(0,0,0,.5)"]]);x.fillRect(m-16,14,32,26);M(m-16,22,32,3,c);x.restore();
 for(const s of[-1,1]){P(s<0?[[m-13,18],[m-14,25],[m-22,30],[m-22,22]]:[[m+13,18],[m+14,25],[m+22,30],[m+22,22]],"#1c1c22");RR(s<0?m-26:m+18,26,8,6,2,"#0c0c10")}
 E(m,9.4,10.4,10.4,"#101014");x.fillStyle=RG(m-3,5,.5,11,[[0,sh(c,.45)],[.5,c],[1,sh(c,-.55)]]);x.beginPath();x.arc(m,8.8,9.4,0,7);x.fill();M(m-8.6,10,17.2,2,"#f4f4f0");E(m-3.4,4,3.2,1.8,"rgba(255,255,255,.5)")
},2,S)}
function npcScoot(brk,S){const c="#c8ccd4";return mkXL(26,40,x=>{const k=ckit(x,c),{M,P,E,LG,RG,RR}=k,m=26;
 k.tyre(m-5,56,10,23,1);const BT=[[m-11,40],[m+11,40],[m+8,58],[m-8,58]];k.paint(BT,44);k.led(m-6,46,12,2.6,brk);RR(m-4,50.6,8,4.6,.5,"#f6f6f2");if(brk)k.bloom(BT,m,47,8);
 /* top-case de livreur */RR(m-11,20,22,17,2,"#c81e1e");M(m-11,20,22,.8,"#ff6a5a");x.font="bold 3px Arial,Helvetica,sans-serif";x.textAlign="center";x.fillStyle="#fff";x.fillText("POINT",m,27);x.fillText("PIZZA",m,31);
 const R=[[m-10,8],[m+10,8],[m+12,22],[m-12,22]];k.path(R);x.fillStyle="#2a3a5a";x.fill();for(const s of[-1,1])RR(s<0?m-17:m+11,14,6,4,1.4,"#2a2a30");
 E(m,6,8,8,"#101014");x.fillStyle=RG(m-2,3,.4,8.5,[[0,"#ffffff"],[.5,"#d8dce4"],[1,"#7a7e88"]]);x.beginPath();x.arc(m,5.6,7.2,0,7);x.fill();M(m-6.6,7,13.2,1.6,"#1e48b0")
},2,S)}
/* ---- vues de face (circulation en sens inverse) ---- */
function npFace(k,cx,cy,s,hair,skin){const {E,RR,M}=k;RR(cx-8*s,cy+5*s,16*s,10*s,3*s,"#2a2a34");E(cx,cy,4.6*s,5.4*s,skin||"#d8a888");E(cx,cy-3.4*s,4.8*s,2.6*s,hair);M(cx-2.2*s,cy-.4*s,1*s,.9*s,"#141418");M(cx+1.2*s,cy-.4*s,1*s,.9*s,"#141418");M(cx-1.2*s,cy+2.6*s,2.4*s,.6*s,"#8a3a3a")}
function npcFront(t,o,S){const big=t=="bus"||t=="truck"||t=="van",c=o.col,W=big?80:64,H=big?72:50;return mkXL(W,H,x=>{const k=ckit(x,c),{M,P,E,LG,RR}=k,w=W*2,h=H*2,cx=w/2;
 if(big){k.tyre(14,h-26,22,25);k.tyre(w-36,h-26,22,25);const B=[[8,8],[w-8,8],[w-4,14],[w-4,h-22],[4,h-22],[4,14]];k.paint(B,h*.45);
  k.glass([[12,14],[w-12,14],[w-10,h*.52],[10,h*.52]],[[14,16],[w-14,16],[w-12,h*.5],[12,h*.5]],()=>{npFace(k,w*.68,h*.32,1.2,"#222");if(t=="bus")npFace(k,w*.3,h*.34,1,"#d8b060")},{shelf:false,def:false,mir:false});
  if(t=="bus"){RR(cx-34,6,68,7,1,"#0a0a0e");x.font="bold 5.4px monospace";x.textAlign="center";x.fillStyle="#ffb020";x.fillText("72 HÔTEL DE VILLE",cx,11.6,64);M(4,h*.72,w-8,h*.16,"#1f8a56")}
  for(const s of[-1,1]){const lx=s<0?10:w-34;RR(lx,h*.6,24,10,2,"#16161c");RR(lx+1.4,h*.6+1.4,21,7,1.6,LG(0,0,0,7,[[0,"#ffffff"],[1,"#fff2c8"]]));M(lx+2,h*.6+8.6,20,1,"#e8f4ff")}
  RR(cx-22,h*.6,44,14,2,"#1a1a20");for(let i=0;i<5;i++)M(cx-20,h*.6+2+i*2.4,40,1.2,"#3a3a44");k.plate(cx,h-30,npPlate(c),34,npDept(c));M(4,h-22,w-8,4,"#15151b");return}
 k.tyre(10,h*.72,20,h*.28-1);k.tyre(w-30,h*.72,20,h*.28-1);
 const B=[[cx-36,h*.08],[cx+36,h*.08],[cx+46,h*.16],[w-6,h*.44],[w-6,h*.8],[6,h*.8],[6,h*.44],[cx-46,h*.16]];k.paint(B,h*.46);
 if(o.pol){RR(cx-16,h*.08-7,32,7,1.8,"#15151b");for(const [lx,on] of[[cx-15,o.f],[cx+1,!o.f]]){RR(lx,h*.08-6,14,5,1.4,on?"#6aa8ff":"#14306e");if(on){x.fillStyle="rgba(120,180,255,.5)";x.fillRect(lx-1,h*.08-7,16,7)}}M(6,h*.58,w-12,4,"#1d3a8a");M(6,h*.62,w-12,1,"#d01818");x.font="bold 3.4px Arial";x.textAlign="center";x.fillStyle="#fff";x.fillText("POLICE",cx,h*.605)}
 if(o.taxi){RR(cx-13,h*.08-6.4,26,6.4,1.6,"#16161c");x.font="bold 2.3px Arial";x.textAlign="center";x.fillStyle="#fff";x.fillText("TAXI PARISIEN",cx,h*.08-2.4,22);E(cx,h*.08-1,.9,.7,"#40ff60")}
 k.glass([[cx-34,h*.12],[cx+34,h*.12],[cx+44,h*.42],[cx-44,h*.42]],[[cx-32,h*.14],[cx+32,h*.14],[cx+41.6,h*.4],[cx-41.6,h*.4]],()=>{npFace(k,cx+17,h*.27,.95,o.h1||"#3a2418");if(o.h2)npFace(k,cx-17,h*.27,.95,o.h2,"#e0b090")},{shelf:false,def:false,mir:false});
 x.strokeStyle="#0a0a0e";x.lineWidth=.8;x.beginPath();x.moveTo(cx-6,h*.41);x.lineTo(cx-30,h*.37);x.moveTo(cx+30,h*.41);x.lineTo(cx+6,h*.37);x.stroke();
 for(const s of[-1,1]){const lx=s<0?10:w-36;RR(lx,h*.48,26,9,2.4,"#15151b");RR(lx+1.4,h*.48+1.4,23,6.2,2,LG(0,h*.48,0,h*.48+8,[[0,"#ffffff"],[1,"#e0e8f4"]]));E(s<0?lx+7:lx+19,h*.48+4.5,2.6,2.6,"#fffbe8");M(lx+2,h*.48+7.6,22,1,"#bfe4ff")}
 RR(cx-20,h*.5,40,9,2,"#141418");for(let i=0;i<4;i++)M(cx-18,h*.5+1.6+i*1.9,36,1,"#30303a");k.emblem(cx,h*.54,2.6,"#1a1a20");
 const BP=[[8,h*.62],[w-8,h*.62],[w-6,h*.66],[w-6,h*.8],[6,h*.8],[6,h*.66]];k.bumper(BP,h*.63);k.plate(cx,h*.66,npPlate(c),34,npDept(c));for(const s of[-1,1])E(s<0?18:w-18,h*.72,3,2.2,"#e8eef8");M(8,h*.8,w-16,2,"#08080c")
},2,S)}
function npcXL(t,o,brk,S){if(NPP[t])return npcCar({...o,col:t=="taxi"?"#f2f2ee":o.col},brk,NPP[t],S);if(t=="deuche")return npcDeuche(o,brk,S);if(t=="van")return npcVan(o,brk,S);if(t=="truck")return npcTruck(o,brk,S);if(t=="bus")return npcBus(brk,S);if(t=="moto")return npcMoto(o,brk,S);if(t=="scoot")return npcScoot(brk,S);return npcCar(o,brk,NPP.hatch,S)}
function aiSprXL(t,col){const k=t+col;if(AS[k])return AS[k];const hh=["#3a2418","#d8b060","#7a5030","#222","#8a5a2a"],H1=hh[(col.charCodeAt(1)+col.charCodeAt(3))%5],H2=(col.charCodeAt(2)%3==0)?hh[(col.charCodeAt(4)+1)%5]:null,S=NPS;
 const oc=t=="taxi"?"#f2f2ee":t=="bus"?"#1f8a56":col,ob={col:t=="taxi"?"#f2f2ee":col,h1:H1,h2:H2,taxi:t=="taxi",st:["#c0392b","#1f5aa8","#2d8a4f","#e0a020"][col.charCodeAt(2)%4]},mk_=b=>npcXL(t,ob,b,S);
 const o={c:mk_(0),u:U*3/S,t,col:oc,d:VEH[t]?VEH[t].d:.15,L:{}};let cb=null,fr=null;
 Object.defineProperty(o,"cb",{get(){return cb||(cb=mk_(1))}});Object.defineProperty(o,"fr",{get(){return fr||(fr=t=="moto"||t=="scoot"?o.c:npcFront(t,{col:oc,h1:H1,h2:H2,taxi:t=="taxi"},S))}});
 return AS[k]=o}

/* ---------- Textures de chaussée, trottoirs, béton ---------- */
var TXB={},TXM={},TXN=130,TXW=50,TXSM=false,TXHS=3;
function vnoise(R,GW,GH){const v=new Float32Array(GW*GH);for(let i=0;i<v.length;i++)v[i]=R();return(u,w)=>{const i0=Math.floor(u),j0=Math.floor(w),fu=u-i0,fw=w-j0,su=fu*fu*(3-2*fu),sw=fw*fw*(3-2*fw),I0=((i0%GW)+GW)%GW,I1=(I0+1)%GW,J0=((j0%GH)+GH)%GH,J1=(J0+1)%GH,a=v[J0*GW+I0],b=v[J0*GW+I1],c=v[J1*GW+I0],d=v[J1*GW+I1];return a+(b-a)*su+(c-a)*sw+(a-b-c+d)*su*sw}}
function txGrain(x,TW,TH,R,amp,extra){const d=x.createImageData(TW,TH),a=d.data,N1=vnoise(R,8,Math.max(2,TH/64|0)),N2=vnoise(R,32,Math.max(4,TH/16|0)),g1=8/TW,g2=32/TW,h1=Math.max(2,TH/64|0)/TH,h2=Math.max(4,TH/16|0)/TH;
 for(let j=0;j<TH;j++)for(let i=0;i<TW;i++){const n1=N1(i*g1,j*h1),n2=N2(i*g2,j*h2),r=R();let v=(n1-.5)*.16*amp+(n2-.5)*.1*amp;
  if(r<.04)v+=.08+R()*.05;else if(r<.09)v-=.07+R()*.05;else v+=(R()-.5)*.06;if(extra)v+=extra(i,j,n1,n2);
  const k=(j*TW+i)*4;if(v<0){a[k]=a[k+1]=a[k+2]=0;a[k+3]=Math.min(150,-v*255)}else{a[k]=a[k+1]=a[k+2]=255;a[k+3]=Math.min(105,v*255)}}
 x.putImageData(d,0,0)}
function txWrap(x,TW,TH,f){for(const ox of[-TW,0,TW])for(const oy of[-TH,0,TH]){x.save();x.translate(ox,oy);f();x.restore()}}
function txAsph(kind){const TW=512,TH=1024,c=document.createElement("canvas");c.width=TW;c.height=TH;const x=c.getContext("2d"),R=rng(kind=="p"?91:57),UX=1000/TW,tr=kind=="p"?[143,357,643,857]:[],ln=kind=="p"?[250,750]:[];
 txGrain(x,TW,TH,R,.55,(i,j,n1,n2)=>{const u=i*UX;let v=0;for(const t of tr){const dd=u-t;if(dd*dd<4900)v-=.1*Math.exp(-dd*dd/900)*(.6+.8*n1)}for(const t of ln){const dd=u-t;if(dd*dd<3600)v-=.06*Math.exp(-dd*dd/1200)*(.4+n2)}return v});
 x.lineCap="round";x.lineJoin="round";
 for(let n=0;n<(kind=="p"?7:9);n++){let px=R()*TW,py=R()*TH;const pts=[[px,py]],lg=R()<.6;let ang=lg?Math.PI/2+(R()-.5)*.6:(R()-.5)*.8;const ns=14+R()*16;for(let s=0;s<ns;s++){ang+=(R()-.5)*.9;px+=Math.cos(ang)*6;py+=Math.sin(ang)*6*(lg?2.2:1);pts.push([px,py])}
  txWrap(x,TW,TH,()=>{x.strokeStyle="rgba(0,0,0,.42)";x.lineWidth=1.3;x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(const p of pts)x.lineTo(p[0],p[1]);x.stroke();x.strokeStyle="rgba(255,255,255,.07)";x.lineWidth=.8;x.beginPath();x.moveTo(pts[0][0]+1.2,pts[0][1]);for(const p of pts)x.lineTo(p[0]+1.2,p[1]);x.stroke()})}
 if(kind=="p")for(const jx of[4,260])txWrap(x,TW,TH,()=>{x.fillStyle="rgba(0,0,0,.15)";x.fillRect(jx,0,1.4,TH)});
 if(kind=="c")for(let n=0;n<2;n++){const px=R()*TW,py=R()*TH;txWrap(x,TW,TH,()=>{x.fillStyle="rgba(22,22,26,.55)";x.beginPath();x.ellipse(px,py,22,28,0,0,7);x.fill();x.strokeStyle="rgba(215,215,215,.24)";x.lineWidth=2;x.stroke();x.strokeStyle="rgba(0,0,0,.35)";x.lineWidth=1;for(let q=-15;q<=15;q+=5){x.beginPath();x.moveTo(px+q,py-21);x.lineTo(px+q,py+21);x.stroke()}})}
 return c}
function txWalk(){const TW=512,TH=512,c=document.createElement("canvas");c.width=TW;c.height=TH;const x=c.getContext("2d"),R=rng(1789);txGrain(x,TW,TH,R,.7);
 for(let r=0;r<TH/64;r++){const j=r*64,off=(r%2)*32;for(let i=-64;i<TW+64;i+=64){const t=R();x.fillStyle=t<.5?"rgba(0,0,0,"+(t*.08)+")":"rgba(255,255,255,"+((t-.5)*.1)+")";x.fillRect(i+off,j,64,64)}
  x.fillStyle="rgba(0,0,0,.22)";x.fillRect(0,j,TW,1.6);x.fillStyle="rgba(255,255,255,.12)";x.fillRect(0,j+1.6,TW,1);
  for(let i=off;i<TW+64;i+=64){x.fillStyle="rgba(0,0,0,.2)";x.fillRect(i%TW,j,1.5,64);x.fillStyle="rgba(255,255,255,.1)";x.fillRect(i%TW+1.5,j,1,64)}}
 for(let n=0;n<26;n++){const px=R()*TW,py=R()*TH;x.fillStyle="rgba(0,0,0,.22)";x.beginPath();x.ellipse(px,py,1.5+R()*2,2+R()*2,0,0,7);x.fill()}
 return c}
function txConc(){const TW=256,TH=256,c=document.createElement("canvas");c.width=TW;c.height=TH;const x=c.getContext("2d"),R=rng(4242);txGrain(x,TW,TH,R,1.2);
 for(let n=0;n<16;n++){const px=R()*TW,w=1.5+R()*4,len=40+R()*170;txWrap(x,TW,TH,()=>{const gr=x.createLinearGradient(0,0,0,len);gr.addColorStop(0,"rgba(30,26,20,.32)");gr.addColorStop(1,"rgba(30,26,20,0)");x.fillStyle=gr;x.fillRect(px,0,w,len)})}
 for(let i=0;i<TW;i+=64){x.fillStyle="rgba(0,0,0,.2)";x.fillRect(i,0,1.4,TH);x.fillStyle="rgba(255,255,255,.1)";x.fillRect(i+1.4,0,1,TH)}
 for(let n=0;n<5;n++){const px=R()*TW,py=40+R()*(TH-60);txWrap(x,TW,TH,()=>{x.fillStyle="rgba(60,70,50,.1)";x.beginPath();x.ellipse(px,py,10+R()*20,6+R()*12,0,0,7);x.fill()})}
 return c}
const TXU={p:1000/512,c:1000/512,walk:1000/512},TXV={p:1600/1024,c:1600/1024,walk:800/512},TXP={p:1600,c:1600,walk:800,conc:800};
function txPat(name,hL,vL){const k=name+hL+"_"+vL;if(TXM[k])return TXM[k];const b=TXB[name]||(TXB[name]=name=="walk"?txWalk():name=="conc"?txConc():txAsph(name));let cur=b,ch=0,cv=0;
 while(ch<hL||cv<vL){const nh=ch<hL&&cur.width>4?1:0,nv=cv<vL&&cur.height>4?1:0;if(!nh&&!nv)break;const n=document.createElement("canvas");n.width=cur.width>>nh;n.height=cur.height>>nv;const y=n.getContext("2d");y.imageSmoothingEnabled=true;y.imageSmoothingQuality="high";y.drawImage(cur,0,0,n.width,n.height);cur=n;ch+=nh;cv+=nv}
 const p=g.createPattern(cur,"repeat");p._sx=b.width/cur.width;p._sy=b.height/cur.height;return TXM[k]=p}
function txWarm(){try{for(const k_ of(MODE==1?["b","h2"]:["h1","h2","b","a","l","v"]))texOf(k_);for(const n of["p","c","walk","conc"])txPat(n,0,0);for(const n of["p","c"])for(let v=1;v<6;v++)txPat(n,0,v)}catch(e){}}
const L2_=Math.log2||(v=>Math.log(v)/Math.LN2);
function txRoad(s,name,ea,eb,al){const y1=s.Y1,y2=s.Y2,hh=y1-y2;if(!(hh>.7)||eb<=ea)return;al*=Math.min(1,(hh-.7)/2.5);if(al<=.02)return;
 const UX=TXU[name],VZ=TXV[name],scm=(s.sc1+s.sc2)/2,wppx=1/(scm*FX*QQ),wppz=SL/(hh*QQ),hL=Math.max(0,Math.min(4,Math.round(L2_(wppx/UX)))),vL=Math.max(0,Math.min(7,Math.round(L2_(wppz/VZ)))),p=txPat(name,hL,vL),ux=UX*p._sx,vz=VZ*p._sy,
  ns=hh<10?1:Math.min(20,Math.ceil(hh/TXHS)),i1=1/s.sc1,i2=1/s.sc2,z1=(s.i*SL)%TXP[name];
 g.globalAlpha=al;g.fillStyle=p;
 for(let j=0;j<ns;j++){const ta=j/ns,tb=(j+1)/ns,ya=y1-hh*ta,yb=y1-hh*tb,sa=s.sc1+(s.sc2-s.sc1)*ta,sb=s.sc1+(s.sc2-s.sc1)*tb,fa=ns==1?0:(1/sa-i1)/(i2-i1),fb=ns==1?1:(1/sb-i1)/(i2-i1),za=z1+SL*fa,zb=z1+SL*fb,ca=s.cx1+(s.cx2-s.cx1)*fa,cb=s.cx1+(s.cx2-s.cx1)*fb,aa=sa*FX,ab=sb*FX,am=(aa+ab)/2,cm=(ca+cb)/2,dz=zb-za;if(!(dz>0))continue;const kz=(yb-ya)/dz;
  p.setTransform(new DOMMatrix([am*ux,0,0,kz*vz,W/2-am*cm,ya-za*kz]));
  g.beginPath();g.moveTo(W/2+aa*(ea*RW-ca),ya);g.lineTo(W/2+aa*(eb*RW-ca),ya);g.lineTo(W/2+ab*(eb*RW-cb),yb);g.lineTo(W/2+ab*(ea*RW-cb),yb);g.closePath();g.fill()}
 g.globalAlpha=1}
function periTex(s,k){if(s.lod||s.n>TXN)return;const al=(NIGHT?.5:1)*Math.max(0,1-k/14);if(al<=0)return;const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=TXSM;
 const L=s.tun||s.n>50?-1.12:-3.16,Rr=s.rr!==undefined?s.rr:1;if(s.gb&&s.rl!==undefined){txRoad(s,"p",L,1,al);txRoad(s,"p",s.rl,Rr,al)}else txRoad(s,"p",L,Rr,al);g.imageSmoothingEnabled=sm}
function cityTex(s,k){if(s.lod||s.n>TXN)return;const al=(NIGHT?.5:1)*Math.max(0,1-k/14);if(al<=0)return;const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=TXSM;
 if(s.g)txRoad(s,"c",-4,4,al*.9);else{const wl=s.stl?(s.stl.t=="c"?3:1.75):2.6,wr=s.str?(s.str.t=="c"?3:1.75):2.6;txRoad(s,"c",-1,1,al*.9);txRoad(s,"walk",-wl,-1.045,al*.85);txRoad(s,"walk",1.045,wr,al*.85)}g.imageSmoothingEnabled=sm}
function qTex(s,e,h0,h1,k,e2,al){if(s.lod||s.n>TXW||s.tun)return;if(e2===undefined)e2=e;const xa=W/2+s.sc1*(e*RW-s.cx1)*FX,xb=W/2+s.sc2*(e2*RW-s.cx2)*FX,A0=s.Y1-s.sc1*h0*VF,A1=s.Y1-s.sc1*h1*VF,B0=s.Y2-s.sc2*h0*VF,B1=s.Y2-s.sc2*h1*VF,dxs=Math.abs(xb-xa);
 if(dxs<.4&&Math.abs(A0-A1)<1)return;al=al*(NIGHT?.5:1)*Math.max(0,1-k/12);if(al<=.02)return;
 const UZ=3.125,UH=3.125,scm=(s.sc1+s.sc2)/2,wz=SL/(Math.max(.25,dxs)*QQ),wh=1/(scm*VF*QQ),hL=Math.max(0,Math.min(6,Math.round(L2_(wz/UZ)))),vL=Math.max(0,Math.min(5,Math.round(L2_(wh/UH)))),p=txPat("conc",hL,vL),uz=UZ*p._sx,uh=UH*p._sy,z1=(s.i*SL)%800,t=(xb-xa)/SL,ty=(B1-A1)/SL;
 p.setTransform(new DOMMatrix([t*uz,ty*uz,0,uh*scm*VF,xa-t*z1,A1-ty*z1]));
 const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=TXSM;g.globalAlpha=al;g.fillStyle=p;g.beginPath();g.moveTo(xa,A0);g.lineTo(xa,A1);g.lineTo(xb,B1);g.lineTo(xb,B0);g.closePath();g.fill();g.globalAlpha=1;g.imageSmoothingEnabled=sm}

/* ---------- Platanes parisiens (écorce marbrée, grille d'arbre en fonte) ---------- */
function treeXL(p){return mkXL(40,56,x=>{const {M,E,LG}=xlKit(x),R=rng(p?311:977),gc=p?["#1d5222","#2c742f","#3b9238","#57ad4a","#8ccb6c"]:["#284e1e","#376a29","#488634","#6c9f48","#98c06a"];
 E(80,216,40,7,"#1a1a1e");x.strokeStyle="#3c3c44";x.lineWidth=1.2;for(let a=0;a<16;a++){const ca=Math.cos(a*Math.PI/8),sa=Math.sin(a*Math.PI/8);x.beginPath();x.moveTo(80+ca*13,216+sa*2.3);x.lineTo(80+ca*38,216+sa*6.5);x.stroke()}x.beginPath();x.ellipse(80,216,25,4.4,0,0,7);x.stroke();
 x.fillStyle=LG(68,0,94,0,[[0,"#4a4636"],[.35,"#8a826a"],[1,"#3a3628"]]);x.beginPath();x.moveTo(72,118);x.lineTo(88,118);x.lineTo(90,204);x.quadraticCurveTo(95,212,100,214);x.lineTo(60,214);x.quadraticCurveTo(65,212,70,204);x.closePath();x.fill();
 for(let i=0;i<16;i++){x.fillStyle=["#c9c09a","#a69c78","#6c6a52","#d8d0ae"][i%4];x.beginPath();x.ellipse(73+R()*14,128+R()*78,1.6+R()*2.4,2.4+R()*4,0,0,7);x.fill()}
 x.fillStyle="rgba(0,0,0,.25)";x.fillRect(84,118,6,90);
 x.strokeStyle="#5a523e";for(const [x1,y1,x2,y2,w] of[[80,128,50,92,5],[80,128,112,90,5],[80,124,80,66,6],[62,106,38,72,3],[100,104,124,72,3]]){x.lineWidth=w;x.beginPath();x.moveTo(x1,y1);x.quadraticCurveTo((x1+x2)/2+(R()-.5)*12,(y1+y2)/2,x2,y2);x.stroke()}
 const B=[[80,64,56],[48,96,40],[112,96,40],[80,112,36],[40,64,32],[120,64,32]],inC=(px,py)=>B.some(([cx,cy,r])=>(px-cx)*(px-cx)+(py-cy)*(py-cy)<r*r*.98);
 for(const [cx,cy,r] of B){E(cx,cy,r*.9,r*.9,gc[0])}
 const LS=[];for(let n=0;n<1300;n++){const px=6+R()*148,py=6+R()*146;if(!inC(px,py))continue;let best=B[0],bd=1e9;for(const b of B){const d=((px-b[0])*(px-b[0])+(py-b[1])*(py-b[1]))/(b[2]*b[2]);if(d<bd){bd=d;best=b}}
  const nx=(px-best[0])/best[2],ny=(py-best[1])/best[2],sv=nx*-.55+ny*-.75,v=sv*.95+(R()-.5)*.75+(py<60?.12:0)-(py>120?.25:0),ci=Math.max(0,Math.min(4,Math.floor((v+1)*2.5)));LS.push([ci,px,py,1.8+R()*3.4])}
 LS.sort((a,b)=>a[0]-b[0]);for(const [ci,px,py,r] of LS){E(px,py,r,r*.86,gc[ci]);if(ci>=3&&r>3)E(px-r*.3,py-r*.35,r*.35,r*.25,gc[4])}
 for(let n=0;n<10;n++){const px=30+R()*100,py=50+R()*70;if(inC(px,py))E(px,py,1.6+R()*2.4,1.4+R()*2,"rgba(10,30,12,.55)")}
},4)}
/* ---------- Lampadaires ---------- */
function lampXL(){return mkXL(10,44,x=>{const {M,E,LG,RR}=xlKit(x),G="#23382d",GD="#122019";
 x.fillStyle=LG(12,0,28,0,[[0,GD],[.35,"#4a6a58"],[1,GD]]);x.beginPath();x.moveTo(13,176);x.lineTo(27,176);x.lineTo(26,160);x.lineTo(23.6,150);x.lineTo(16.4,150);x.lineTo(14,160);x.closePath();x.fill();M(11,172,18,4,"#16241c");M(11,172,18,.9,"#4a6a58");M(17.4,158,5,9,"rgba(0,0,0,.35)");
 x.fillStyle=LG(16,0,24,0,[[0,GD],[.3,"#4e6e5c"],[.55,G],[1,GD]]);x.beginPath();x.moveTo(16.8,22);x.lineTo(23.2,22);x.lineTo(24,150);x.lineTo(16,150);x.closePath();x.fill();
 for(const y of[48,96,140]){M(15.6,y,8.8,2.2,G);M(15.6,y,8.8,.7,"#5a7a68")}
 x.fillStyle=LG(0,4,0,22,[[0,"#3a5446"],[.5,G],[1,GD]]);x.beginPath();x.moveTo(8,14);x.lineTo(32,14);x.lineTo(28,22);x.lineTo(12,22);x.closePath();x.fill();
 RR(3,7,34,8,3,LG(0,7,0,15,[[0,"#4a6a58"],[1,GD]]));M(18,1,4,6,G);E(20,1.6,2.2,1.4,"#3a5446");
 E(20,15.4,15,2.6,"#fff4c8");E(20,15.2,9,1.5,"#ffffff");M(5,14,30,.8,"rgba(0,0,0,.4)")
},4)}
function plampXL(){return mkXL(18,74,x=>{const {M,P,E,LG,RR}=xlKit(x),G="#1c2420",GH="#4a5c52",GD="#0e1310";
 /* socle mouluré cannelé */
 x.fillStyle=LG(14,0,58,0,[[0,GD],[.3,GH],[.55,G],[1,GD]]);x.fillRect(14,282,44,14);x.fillRect(18,276,36,7);M(14,282,44,1,"#6a7c72");
 x.beginPath();x.moveTo(20,276);x.quadraticCurveTo(16,262,24,250);x.lineTo(48,250);x.quadraticCurveTo(56,262,52,276);x.closePath();x.fill();
 for(let i=24;i<50;i+=4)M(i,254,1,20,"rgba(0,0,0,.35)");M(20,247,32,4,G);M(20,247,32,1,"#6a7c72");E(36,240,9,6,G);E(33,238,3,2,"rgba(255,255,255,.12)");
 /* fût effilé, cannelures, bagues */
 x.fillStyle=LG(28,0,44,0,[[0,GD],[.3,GH],[.6,G],[1,GD]]);x.beginPath();x.moveTo(29,236);x.lineTo(43,236);x.lineTo(41.5,58);x.lineTo(30.5,58);x.closePath();x.fill();
 for(let i=0;i<4;i++)M(31.6+i*2.6,62,.6,170,"rgba(0,0,0,.28)");for(const y of[120,180]){M(27,y,18,4,G);M(27,y,18,1,"#6a7c72");M(27,y+3.4,18,.8,GD)}
 /* chapiteau + console */
 M(24,52,24,6,G);M(24,52,24,1.2,"#6a7c72");P([[22,52],[50,52],[46,46],[26,46]],GD);
 /* lanterne : armature, vitres éclairées, toit, épi */
 P([[20,46],[52,46],[56,12],[16,12]],GD);
 x.fillStyle=LG(0,12,0,46,[[0,"#fff7d6"],[.5,"#ffe08a"],[1,"#f2b04a"]]);x.beginPath();x.moveTo(22,44);x.lineTo(50,44);x.lineTo(53.5,14);x.lineTo(18.5,14);x.closePath();x.fill();
 E(36,28,8,10,"rgba(255,255,255,.55)");M(31,14,1.6,30,GD);M(40.6,14,1.6,30,GD);M(19,30,34,1.4,GD);
 P([[12,13],[60,13],[50,5],[22,5]],G);M(12,12,48,1.4,GH);E(36,5,8,2.6,G);M(34.6,0,2.8,5,G);E(36,.9,2,1.2,GH);
},4)}

/* ---------- Pubs Point Pizza niveau 2 ---------- */
function pizzaHD(x,cx,cy,r,R){const {E}=xlKit(x);x.save();
 E(cx+r*.07,cy+r*.1,r*1.02,r*1.0,"rgba(0,0,0,.45)");
 let gr=x.createRadialGradient(cx-r*.2,cy-r*.25,r*.2,cx,cy,r);gr.addColorStop(0,"#f2c46a");gr.addColorStop(.74,"#d99840");gr.addColorStop(.92,"#b06a22");gr.addColorStop(1,"#6e3a10");x.fillStyle=gr;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
 for(let i=0;i<30;i++){const a=R()*7,d=r*(.86+R()*.11);x.fillStyle=R()<.5?"rgba(60,28,8,.75)":"rgba(95,46,14,.6)";x.beginPath();x.ellipse(cx+Math.cos(a)*d,cy+Math.sin(a)*d,r*(.02+R()*.03),r*(.014+R()*.02),a,0,7);x.fill()}
 gr=x.createRadialGradient(cx,cy,r*.1,cx,cy,r*.84);gr.addColorStop(0,"#cc381a");gr.addColorStop(1,"#861a0c");x.fillStyle=gr;x.beginPath();x.arc(cx,cy,r*.82,0,7);x.fill();
 for(let i=0;i<50;i++){const a=R()*7,d=Math.sqrt(R())*r*.72,rr=r*(.07+R()*.12);x.fillStyle=["#f8ecbc","#f3dc90","#fbf3d4","#eccd78"][i%4];x.beginPath();x.arc(cx+Math.cos(a)*d,cy+Math.sin(a)*d,rr,0,7);x.fill()}
 for(let i=0;i<34;i++){const a=R()*7,d=Math.sqrt(R())*r*.74;x.fillStyle="rgba(190,120,40,.55)";x.beginPath();x.arc(cx+Math.cos(a)*d,cy+Math.sin(a)*d,r*(.015+R()*.03),0,7);x.fill()}
 for(let i=0;i<8;i++){const a=i*.785+R()*.4,d=r*(i%2?.52:.28)+R()*r*.07,px=cx+Math.cos(a)*d,py=cy+Math.sin(a)*d,pr=r*.14;E(px,py,pr,pr,"#5e0e08");
  gr=x.createRadialGradient(px-pr*.3,py-pr*.3,pr*.1,px,py,pr*.92);gr.addColorStop(0,"#e2523a");gr.addColorStop(1,"#9a1a10");x.fillStyle=gr;x.beginPath();x.arc(px,py,pr*.86,0,7);x.fill();
  for(let q=0;q<3;q++)E(px+(R()-.5)*pr,py+(R()-.5)*pr,pr*.12,pr*.12,"rgba(80,8,4,.6)");x.fillStyle="rgba(255,255,255,.75)";x.beginPath();x.ellipse(px-pr*.35,py-pr*.4,pr*.24,pr*.1,-.6,0,7);x.fill()}
 for(let i=0;i<4;i++){const a=R()*7,d=r*(.2+R()*.45),px=cx+Math.cos(a)*d,py=cy+Math.sin(a)*d;x.fillStyle="#2e7a2a";x.beginPath();x.ellipse(px,py,r*.11,r*.055,a,0,7);x.fill();x.strokeStyle="#7cc060";x.lineWidth=r*.012;x.beginPath();x.moveTo(px-Math.cos(a)*r*.09,py-Math.sin(a)*r*.09);x.lineTo(px+Math.cos(a)*r*.09,py+Math.sin(a)*r*.09);x.stroke()}
 for(let i=0;i<5;i++){const a=R()*7,d=r*(.15+R()*.55),px=cx+Math.cos(a)*d,py=cy+Math.sin(a)*d;E(px,py,r*.06,r*.06,"#15120e");E(px,py,r*.025,r*.025,"#3a2a1a")}
 x.strokeStyle="rgba(90,40,10,.35)";x.lineWidth=r*.02;for(let i=0;i<4;i++){const a=i*Math.PI/4+.2;x.beginPath();x.moveTo(cx-Math.cos(a)*r*.95,cy-Math.sin(a)*r*.95);x.lineTo(cx+Math.cos(a)*r*.95,cy+Math.sin(a)*r*.95);x.stroke()}
 gr=x.createRadialGradient(cx-r*.35,cy-r*.4,0,cx-r*.35,cy-r*.4,r*.75);gr.addColorStop(0,"rgba(255,255,255,.22)");gr.addColorStop(1,"rgba(255,255,255,0)");x.fillStyle=gr;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.restore()}
function ppTxt(x,t,cx,y,col,sz,sc){x.font="bold "+sz+"px Arial Black,Arial,Helvetica,sans-serif";x.textAlign="center";x.textBaseline="alphabetic";x.lineJoin="round";if(sc){x.strokeStyle=sc;x.lineWidth=sz*.22;x.strokeText(t,cx,y)}x.fillStyle=col;x.fillText(t,cx,y)}
function ppLogo(x,cx,y,s){const {P}=xlKit(x);P([[cx-15*s,y-1*s],[cx+15*s,y-1*s],[cx,y+26*s]],"#ffffff");P([[cx-14*s,y],[cx+14*s,y],[cx,y+24*s]],"#c81e1e");P([[cx-14*s,y],[cx+14*s,y],[cx+12.6*s,y+2.6*s],[cx-12.6*s,y+2.6*s]],"#e8b45a");
 for(const [dx,dy] of[[-1.6,18.4],[1.8,19.8]]){x.fillStyle="#f6f0dc";x.beginPath();x.arc(cx+dx*s,y+dy*s,1.1*s,0,7);x.fill()}
 ppTxt(x,"POINT",cx,y+8.6*s,"#ffffff",4.4*s);x.fillStyle="#ffffff";x.fillRect(cx-8*s,y+10.6*s,16*s,5*s);ppTxt(x,"PIZZA",cx,y+14.6*s,"#c81e1e",3.8*s)}
function pizzaBoardXL(){return mkXL(130,86,x=>{const {M,E,LG,RG,RR}=xlKit(x),R=rng(78);
 for(const px of[60,192]){x.fillStyle=LG(px,0,px+10,0,[[0,"#626670"],[.4,"#3c4049"],[1,"#1c1e26"]]);x.fillRect(px,108,10,60);M(px-4,165,18,7,"#2a2c34");M(px-4,165,18,1,"#70747e")}
 M(18,116,224,2.6,"#2a2c34");for(const lx of[44,130,216]){M(lx-1,113,2,5,"#2a2c34");RR(lx-10,118,20,7,2,"#1a1c22");M(lx-8,118,16,2,"#eef3fb")}
 x.fillStyle=LG(0,4,0,114,[[0,"#e6eaf0"],[.5,"#b8bcc6"],[1,"#888c96"]]);x.fillRect(4,4,252,110);M(4,4,252,1.2,"#ffffff");M(8.4,8.4,243.2,101.2,"#55595f");
 x.save();x.beginPath();x.rect(10,10,240,98);x.clip();
 x.fillStyle=RG(186,58,8,175,[[0,"#6a2410"],[.45,"#2c0e08"],[1,"#100707"]]);x.fillRect(10,10,240,98);
 x.globalAlpha=.08;for(let i=0;i<9;i++){x.fillStyle="#ffb070";x.beginPath();x.moveTo(214,62);x.lineTo(10+i*30,10);x.lineTo(24+i*30,10);x.closePath();x.fill()}x.globalAlpha=1;
 pizzaHD(x,222,62,36,R);
 ppLogo(x,38,15,1.75);
 ppTxt(x,"1 PIZZA ACHETÉE",126,42,"#ffffff",11.6,"#000000");ppTxt(x,"1 PIZZA OFFERTE",126,62,"#ff3a2a",12.4,"#ffffff");ppTxt(x,"1 PIZZA OFFERTE",126,62,"#ff3a2a",12.4);
 ppTxt(x,"SUR PLACE & À EMPORTER",126,77,"#f2d27a",6.2);
 x.fillStyle=LG(0,88,0,108,[[0,"#e01e1e"],[1,"#900c0c"]]);x.fillRect(10,88,240,20);M(10,88,240,1,"rgba(255,255,255,.35)");ppTxt(x,"POINTPIZZA78.FR",104,102.4,"#ffffff",10.4);
 x.fillStyle="rgba(0,0,0,.22)";x.fillRect(90,10,.7,98);x.fillRect(170,10,.7,98);x.fillStyle="rgba(255,255,255,.08)";x.fillRect(90.7,10,.6,98);x.fillRect(170.7,10,.6,98);
 x.fillStyle="rgba(255,255,255,.06)";x.beginPath();x.moveTo(10,10);x.lineTo(90,10);x.lineTo(40,108);x.lineTo(10,108);x.closePath();x.fill();
 x.fillStyle=LG(0,108,0,58,[[0,"rgba(255,248,225,.18)"],[1,"rgba(255,248,225,0)"]]);x.fillRect(10,58,240,50);
 x.restore();
},2)}
function pizzaShelterXL(){return mkXL(44,70,x=>{const {M,LG,RR}=xlKit(x),R=rng(7);
 RR(4,8,80,124,3,"#2a2e36");x.fillStyle=LG(0,12,0,128,[[0,"#e0e4ea"],[1,"#8c9098"]]);x.fillRect(8,12,72,116);
 x.save();x.beginPath();x.rect(12,16,64,108);x.clip();
 x.fillStyle=LG(0,16,0,124,[[0,"#fffaf0"],[.55,"#f6e2c0"],[1,"#e8c48c"]]);x.fillRect(12,16,64,108);
 ppLogo(x,44,19,1.3);pizzaHD(x,44,83,15,R);
 ppTxt(x,"1 ACHETÉE",44,63,"#1a1a1e",7.2);ppTxt(x,"1 OFFERTE",44,107,"#d01818",8,"#ffffff");ppTxt(x,"1 OFFERTE",44,107,"#d01818",8);
 x.fillStyle=LG(0,110,0,124,[[0,"#e01e1e"],[1,"#900c0c"]]);x.fillRect(12,110,64,14);ppTxt(x,"POINTPIZZA78.FR",44,120,"#ffffff",5.2);
 x.fillStyle="rgba(255,255,255,.18)";x.beginPath();x.moveTo(12,16);x.lineTo(44,16);x.lineTo(20,124);x.lineTo(12,124);x.closePath();x.fill();x.restore();
 M(36,132,16,6,"#1e2228");M(0,136,88,4,"#2a2e36");M(0,136,88,1,"#5a5e68")
},2)}

/* ---------- Portiques : structure treillis détaillée ---------- */
function gStrXL(wp,hp){return x=>{
 const tube=(a,b,w,h,c0)=>{fr(x,a,b,w,h,c0);if(w<h){fr(x,a,b,w*.3,h,"#c4c8d0");fr(x,a+w*.72,b,w*.28,h,"#5e626c")}else{fr(x,a,b,w,h*.3,"#c4c8d0");fr(x,a,b+h*.72,w,h*.28,"#5e626c")}};
 const leg=px=>{fr(x,px-2.4,hp-5,11.8,5,"#aaa69c");fr(x,px-2.4,hp-5,11.8,1,"#d0ccc2");fr(x,px-2.4,hp-1,11.8,1,"#78746c");
  for(const tx of[px,px+5])tube(tx,3.4,2,hp-8.6,"#8a8e98");
  x.strokeStyle="#767a84";x.lineWidth=.55;x.beginPath();for(let y=8;y<hp-12;y+=6){x.moveTo(px+2,y);x.lineTo(px+5,y);x.moveTo(px+2,y);x.lineTo(px+5,y+6)}x.stroke();
  fr(x,px-1.2,hp-6.4,9.4,1.4,"#50545c");for(const bx of[px-.7,px+2.6,px+5.9])fr(x,bx,hp-7,.9,.7,"#d0d4dc");
  fr(x,px,hp-17,7,3.4,"#f2c230");for(let i=0;i<3;i++)fr(x,px+.4+i*2.4,hp-17,1.1,3.4,"#15151b");
  fr(x,px-1.2,1,9.4,2.4,"#5e626c");fr(x,px-1.2,1,9.4,.6,"#a8acb6")};
 leg(1);leg(wp-8);
 tube(0,2,wp,2.6,"#9ea2ad");tube(0,10.8,wp,2.6,"#8a8e98");
 for(let i=3;i<wp-4;i+=6){fr(x,i,4.6,.8,6.2,"#7a7e88");x.strokeStyle="#8a8e98";x.lineWidth=.9;x.beginPath();x.moveTo(i+.4,4.8);x.lineTo(i+3.4,10.8);x.lineTo(i+6.4,4.8);x.stroke();x.strokeStyle="#c4c8d0";x.lineWidth=.3;x.beginPath();x.moveTo(i+.2,4.9);x.lineTo(i+3.2,10.8);x.stroke()}
 for(let i=24;i<wp-24;i+=44){fr(x,i,1.4,1.5,12.4,"#62666f");for(const by of[2.3,4,11.3,12.8])fr(x,i+.3,by,.9,.6,"#d8dce4")}
 fr(x,0,13.4,wp,.7,"#3e4048")}}
function signSheen(x,R){for(const [a,b,w,h] of R){const gr=x.createLinearGradient(a,b,a+w,b+h);gr.addColorStop(0,"rgba(255,255,255,.16)");gr.addColorStop(.35,"rgba(255,255,255,.03)");gr.addColorStop(.6,"rgba(0,0,0,0)");gr.addColorStop(1,"rgba(0,0,0,.12)");x.fillStyle=gr;x.fillRect(a,b,w,h);
 x.fillStyle="rgba(255,255,255,.35)";x.fillRect(a,b,w,.35);x.fillStyle="rgba(0,0,0,.3)";x.fillRect(a,b+h-.35,w,.35);for(const [px,py] of[[a+1.2,b+1.2],[a+w-1.8,b+1.2],[a+1.2,b+h-1.8],[a+w-1.8,b+h-1.8]]){x.fillStyle="#8a8e98";x.fillRect(px,py,.6,.6);x.fillStyle="#e8ecf2";x.fillRect(px,py,.3,.3)}}}
function hs(n){n=Math.imul(n^61,2654435761);n^=n>>>15;n=Math.imul(n,0x2c1b3c6d);return((n^n>>>12)>>>0)%1000/1000}function win(x,a,b,w,h,c){fr(x,a,b,w,h,c);if(WREC)WREC.push([a,b,w,h,c])}
function NI(img,f){if(!NIGHT||!img)return img;f=f||.42;const key="_n"+f;if(img[key])return img[key];const c=document.createElement("canvas");c.width=img.width;c.height=img.height;const x=c.getContext("2d");x.drawImage(img,0,0);x.globalCompositeOperation="multiply";x.fillStyle="rgb("+(f*255|0)+","+Math.min(255,f*270|0)+","+Math.min(255,f*390|0)+")";x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation="destination-in";x.drawImage(img,0,0);return img[key]=c}
function glow(x,y,r,rgb,a){if(!(r>=1))return;const gr=g.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,"rgba("+rgb+","+a+")");gr.addColorStop(1,"rgba("+rgb+",0)");g.fillStyle=gr;g.fillRect(x-r,y-r,r*2,r*2)}
const TEXN={};function texN(k){if(TEXN[k])return TEXN[k];const d=texDay(k),c=document.createElement("canvas");c.width=d.width;c.height=d.height;const x=c.getContext("2d");x.drawImage(d,0,0);x.globalCompositeOperation="multiply";x.fillStyle="rgb(58,66,104)";x.fillRect(0,0,c.width,c.height);x.globalCompositeOperation="destination-in";x.drawImage(d,0,0);x.globalCompositeOperation="source-over";
const L=d._w||[];x.save();x.scale(d._q||1,d._q||1);for(let i=0;i<L.length;i++){const [a,b,w,h,col]=L[i],shop=col=="#1b2230"||col=="#1d2330"||col=="#25303f";if(hs(i*7+k.charCodeAt(0)*13+(a|0))>(shop?.85:.4))continue;const gr=x.createLinearGradient(0,b,0,b+h);gr.addColorStop(0,shop?"#fff3cf":(hs(i*3+1)<.25?"#cfe0ff":"#ffd890"));gr.addColorStop(1,shop?"#e8b860":"#d89838");nightWin(x,a,b,w,h,shop,i,k)}x.restore();
return TEXN[k]=c}
const STARS=Array.from({length:140},(_,i)=>[hs(i*3+1)*960,hs(i*3+2)*300,hs(i*3+3)]);
let SKYNC=null;function skyN(){if(SKYNC)return SKYNC;const c=document.createElement("canvas");c.width=SKY.width;c.height=SKY.height;const x=c.getContext("2d");x.drawImage(NI(SKY,.2),0,0);const d=SKY.getContext("2d").getImageData(0,0,SKY.width,SKY.height).data;
for(let i=0;i<900;i++){const px=Math.floor(hs(i*5+2)*SKY.width),py=Math.floor(hs(i*5+3)*SKY.height);if(d[(py*SKY.width+px)*4+3]>0){x.fillStyle=hs(i)<.7?"#ffd27a":"#e8eeff";x.fillRect(px,py,2,2)}}return SKYNC=c}
function tile(im){const tw=im.width;let x0=((Math.round(bgX)%tw)+tw)%tw-tw;for(;x0<W;x0+=tw)g.drawImage(im,x0,HZ-102)}
function drawSky(bx){const hz=HZ+2;
if(NIGHT){const gr=g.createLinearGradient(0,0,0,hz);gr.addColorStop(0,"#03050c");gr.addColorStop(1,"#1a2348");g.fillStyle=gr;g.fillRect(0,0,W,hz);
for(const s of STARS){if(s[1]>hz-20)continue;g.fillStyle=s[2]>.85?"#ffffff":"#9aa8d0";const z=s[2]>.92?3:2;g.fillRect((s[0]-bx*.05+W*2)%W,s[1],z,z)}
g.globalCompositeOperation="lighter";glow(W*.82,Math.max(30,hz*.3),46,"200,210,255",.25);g.globalCompositeOperation="source-over";g.fillStyle="#f0f0e0";g.beginPath();g.arc(W*.82,Math.max(30,hz*.3),15,0,7);g.fill();g.fillStyle="#d8d8c8";g.beginPath();g.arc(W*.82+5,Math.max(30,hz*.3)-3,4,0,7);g.fill();
g.globalAlpha=.5;g.drawImage(NI(CLOUDS,.2),((bgX*.3)%1920+1920)%1920-1920,4);g.drawImage(NI(CLOUDS,.2),((bgX*.3)%1920+1920)%1920,4);g.globalAlpha=1;
const sk=skyN();tile(sk);monuDraw()}
else{skyDay(hz,bx);g.drawImage(CLOUDS,((bgX*.3)%1920+1920)%1920-1920,4);g.drawImage(CLOUDS,((bgX*.3)%1920+1920)%1920,4);tile(SKY);monuDraw()}}
function beam(x0,y0,w0,yF,wF,a){g.save();g.globalCompositeOperation="lighter";const gr=g.createLinearGradient(0,y0,0,yF);gr.addColorStop(0,"rgba(255,240,200,"+a+")");gr.addColorStop(.55,"rgba(255,235,190,"+(a*.45)+")");gr.addColorStop(1,"rgba(255,235,190,0)");g.fillStyle=gr;g.beginPath();g.moveTo(x0-w0/2,y0);g.lineTo(x0+w0/2,y0);g.lineTo(x0+wF/2,yF);g.lineTo(x0-wF/2,yF);g.closePath();g.fill();g.restore()}

/* ===== Sprites pixel-art ===== */
function mk(w,h,fn){const S=MKX,c=document.createElement("canvas");c.width=w*S;c.height=h*S;const x=c.getContext("2d");x.scale(S,S);fn(x);if(S>=8)return xlOut(c,S);let o=outline(c);if(S>=6)o=outline(o);o._s=S;return o}
function outline(c){const x=c.getContext("2d"),w=c.width,h=c.height,d=x.getImageData(0,0,w,h),a=d.data;for(let k=3;k<a.length;k+=4)a[k]=a[k]>=110?255:0;const o=new Uint8ClampedArray(a);for(let y=0;y<h;y++)for(let i=0;i<w;i++){const k=(y*w+i)*4;if(a[k+3]>0)continue;for(const [u,v] of [[i-1,y],[i+1,y],[i,y-1],[i,y+1]]){if(u<0||v<0||u>=w||v>=h)continue;if(a[(v*w+u)*4+3]>0){o[k]=11;o[k+1]=11;o[k+2]=20;o[k+3]=255;break}}}x.putImageData(new ImageData(o,w,h),0,0);return c}
const fr=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h)};
const sh=(h,f)=>{const a=parseInt(h.slice(1),16);let r=a>>16,g2=a>>8&255,b=a&255;if(f>=0){r+=(255-r)*f;g2+=(255-g2)*f;b+=(255-b)*f}else{r*=1+f;g2*=1+f;b*=1+f}return"rgb("+(r|0)+","+(g2|0)+","+(b|0)+")"};
const po=(x,p,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)x.lineTo(p[i][0],p[i][1]);x.closePath();x.fill()};
function bodyP(x,p,c,y0,y1){x.save();x.beginPath();x.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)x.lineTo(p[i][0],p[i][1]);x.closePath();x.clip();x.fillStyle=c;x.fillRect(0,0,100,100);
x.fillStyle="rgba(255,255,255,.32)";x.fillRect(0,y0,100,2);x.fillStyle="rgba(255,255,255,.14)";for(let y=y0+2;y<y0+6;y++)for(let i=y&1;i<100;i+=2)x.fillRect(i,y,1,1);
x.fillStyle="rgba(0,0,0,.24)";x.fillRect(0,y1-3,100,3);x.fillStyle="rgba(0,0,0,.16)";for(let y=y1-7;y<y1-3;y++)for(let i=y&1;i<100;i+=2)x.fillRect(i,y,1,1);
const gr=x.createLinearGradient(0,0,100,0);gr.addColorStop(0,"rgba(0,0,0,.32)");gr.addColorStop(.09,"rgba(0,0,0,0)");gr.addColorStop(.72,"rgba(0,0,0,0)");gr.addColorStop(1,"rgba(0,0,0,.32)");x.fillStyle=gr;x.fillRect(0,0,100,100);x.restore()}
function tyre(x,x0,y0,w,h,rim){fr(x,x0,y0,w,h,"#15151b");fr(x,x0,y0,1,h,"#3a3a46");fr(x,x0+w-1,y0,1,h,"#0a0a0e");fr(x,x0+1,y0,w-2,1,"#2c2c36");for(let i=3;i<h-3;i+=3)fr(x,x0+1,y0+i,w-2,1,"#1e1e26");fr(x,x0+2,y0+h-3,w-4,2,rim);fr(x,x0+2,y0+h-3,w-4,1,sh(rim,.55));fr(x,x0+w-3,y0+h-3,1,2,sh(rim,-.4))}
function tail(x,x0,y0,w,h,brk,side){fr(x,x0-1,y0-1,w+2,h+2,"#2a0b0d");fr(x,x0,y0,w,h,brk?"#ff5040":"#b8141c");const ih=Math.max(2,Math.round(h*.3));fr(x,x0,y0+h-ih,w,ih,brk?"#f0a828":"#d98a18");const rw=Math.max(2,Math.round(w*.3));fr(x,side>0?x0+w-rw:x0,y0+h-ih,rw,ih,"#e8e8f0");fr(x,x0,y0,w,1,"rgba(255,210,200,.75)");fr(x,x0,y0,1,h-ih,"rgba(255,255,255,.3)");fr(x,x0+1,y0+1,2,1,"rgba(255,255,255,.6)");
if(brk){x.fillStyle="rgba(255,70,50,.4)";x.fillRect(x0-2,y0-2,w+4,1);x.fillRect(x0-2,y0+h+1,w+4,1);x.fillRect(x0-2,y0-1,1,h+2);x.fillRect(x0+w+1,y0-1,1,h+2)}}
function plate(x,cx,y,txt){const w=txt?23:18,h=txt?7:5,x0=Math.round(cx-w/2);fr(x,x0,y,w,h,"#f4f4f0");fr(x,x0,y,2,h,"#2b4aa8");fr(x,x0,y+h-1,w,1,"#c4c4bc");if(txt){const F={Z:"111001010100111",A:"010101111101101",I:"111010010010111"};for(let i=0;i<txt.length;i++){const gl=F[txt[i]];for(let k=0;k<15;k++)if(gl[k]=="1")fr(x,x0+3+i*4+(k%3),y+1+Math.floor(k/3),1,1,"#18181f")}}else for(let i=0;i<4;i++)fr(x,x0+3+i*4,y+1,2,h-2,"#2a2a32")}
function glass(x,p,q){po(x,p,"#0e0e14");po(x,q,"#1a2a4c");po(x,[[q[0][0],q[0][1]],[q[1][0],q[1][1]],[q[1][0],q[1][1]+1],[q[0][0],q[0][1]+1]],"#3a5888")}
function head(x,hx,hy,hair){fr(x,hx-2,hy-1,5,1,hair);fr(x,hx-3,hy,7,5,hair);fr(x,hx-3,hy,7,1,sh(hair,.35));fr(x,hx-2,hy+5,5,1,"#b88a6a");fr(x,hx-4,hy+6,9,2,"#15151b")}
function head2(x,hx,hy,hair){fr(x,hx-2,hy,5,3,hair);fr(x,hx-2,hy,5,1,sh(hair,.35));fr(x,hx-3,hy+3,7,1,"#15151b")}
function gtail(x,x0,y0,brk){fr(x,x0-1,y0-1,11,11,"#1a0a0c");fr(x,x0,y0,9,4,"#d98a18");fr(x,x0,y0+4,9,5,brk?"#ff5040":"#b8141c");fr(x,x0,y0,9,1,"rgba(255,230,190,.7)");fr(x,x0,y0+3,9,1,"rgba(0,0,0,.35)");fr(x,x0,y0+4,1,4,"rgba(255,255,255,.28)");fr(x,x0+1,y0+5,2,1,"rgba(255,255,255,.55)");if(brk){x.fillStyle="rgba(255,70,50,.42)";x.fillRect(x0-2,y0+4,13,6)}}
function golf(brk,col){return mk(64,54,x=>{const c=col||"#1d4a35";tyre(x,4,38,10,13,"#d0d4dc");tyre(x,50,38,10,13,"#d0d4dc");fr(x,2,11,5,4,sh(c,-.15));fr(x,57,11,5,4,sh(c,-.15));fr(x,2,11,5,1,sh(c,.35));fr(x,57,11,5,1,sh(c,.35));
bodyP(x,[[13,3],[51,3],[55,6],[58,18],[59,22],[59,42],[5,42],[5,22],[6,18],[9,6]],c,3,42);
glass(x,[[12,7],[52,7],[55,19],[9,19]],[[13,8],[51,8],[54,18],[10,18]]);head(x,24,10,"#3a2418");head(x,40,10,"#d8b060");
po(x,[[16,9],[25,9],[19,17],[12,17]],"rgba(160,200,250,.30)");po(x,[[29,9],[33,9],[27,17],[23,17]],"rgba(160,200,250,.20)");fr(x,14,8,36,1,"#3a5888");
fr(x,28,9,8,1,brk?"#ff4a3a":"#5a1018");fr(x,22,15,22,1,"#0a0a0e");fr(x,33,13,1,3,"#0a0a0e");
gtail(x,6,21,brk);gtail(x,49,21,brk);fr(x,6,31,52,1,"#0c0c10");
fr(x,19,23,26,9,sh(c,-.4));fr(x,29,20,7,3,"#c8ccd4");fr(x,30,21,5,1,"#8a8e98");
plate(x,32,25,null);fr(x,43,31,10,1,"#c8ccd4");fr(x,43,29,4,1,"#c8ccd4");fr(x,48,29,5,1,"#e0e0ea");
fr(x,5,33,54,9,sh(c,-.05));fr(x,5,33,54,1,sh(c,.3));fr(x,5,33,54,1,"rgba(255,255,255,.34)");fr(x,6,40,52,2,sh(c,-.3));
fr(x,7,42,50,4,"#14141a");fr(x,7,42,50,1,"#2c2c36");for(let i=0;i<24;i++)fr(x,9+i*2,44,1,1,"#2c2c36");
fr(x,14,46,36,3,"#08080c");fr(x,18,45,3,3,"#c8ccd4");fr(x,23,45,3,3,"#c8ccd4");fr(x,19,46,1,1,"#30343c");fr(x,24,46,1,1,"#30343c");fr(x,5,40,12,2,"#0c0c10");fr(x,47,40,12,2,"#0c0c10")})}
function hb(o,brk){return mk(64,50,x=>{const c=o.col,rim=o.rim||"#c8ccd4";tyre(x,5,36,9,13,rim);tyre(x,50,36,9,13,rim);fr(x,3,12,5,4,sh(c,-.15));fr(x,56,12,5,4,sh(c,-.15));fr(x,3,12,5,1,sh(c,.35));fr(x,56,12,5,1,sh(c,.35));
bodyP(x,[[16,3],[48,3],[53,6],[56,17],[58,21],[58,38],[6,38],[6,21],[8,17],[11,6]],c,3,38);
glass(x,[[14,7],[50,7],[54,11],[55,18],[9,18],[10,11]],[[15,8],[49,8],[53,11],[53,17],[11,17],[11,11]]);head(x,24,10,o.h1||"#3a2418");if(o.h2)head(x,40,10,o.h2);
po(x,[[17,9],[25,9],[19,17],[12,17]],"rgba(160,200,250,.30)");po(x,[[29,9],[32,9],[26,17],[23,17]],"rgba(160,200,250,.2)");
fr(x,21,4,22,2,"#101018");if(brk)fr(x,27,4,10,2,"#ff4a3a");fr(x,29,15,10,1,"#0a0a0e");
tail(x,6,18,9,16,brk,1);tail(x,49,18,9,16,brk,-1);fr(x,6,30,52,1,sh(c,-.4));
if(o.wil){fr(x,29,20,7,3,"#c8ccd4");fr(x,25,26,14,2,"#e0b030")}
fr(x,6,34,52,6,"#14141a");fr(x,6,34,52,1,"#34343e");plate(x,32,29,null);fr(x,44,40,5,3,"#c8ccd4");fr(x,15,40,34,3,"#08080c")})}
function sd(o,brk){return mk(64,48,x=>{const c=o.col;tyre(x,4,34,9,13,"#b4b8c2");tyre(x,51,34,9,13,"#b4b8c2");
bodyP(x,[[18,3],[46,3],[50,7],[52,14],[58,16],[59,19],[59,38],[5,38],[5,19],[6,16],[12,14],[14,7]],c,3,38);
glass(x,[[17,6],[47,6],[50,12],[14,12]],[[18,7],[46,7],[49,11],[15,11]]);head2(x,25,7,o.h1||"#3a2418");if(o.h2)head2(x,40,7,o.h2);po(x,[[20,8],[28,8],[23,11],[17,11]],"rgba(160,200,250,.3)");
fr(x,14,13,36,1,sh(c,-.3));fr(x,6,15,52,1,sh(c,.3));tail(x,6,18,14,7,brk,1);tail(x,44,18,14,7,brk,-1);fr(x,20,19,24,1,sh(c,-.3));fr(x,6,27,52,1,sh(c,-.4));
fr(x,29,22,6,4,"#c8ccd4");fr(x,5,29,54,9,"#14141a");fr(x,5,29,54,1,"#34343e");fr(x,5,29,54,2,sh(c,-.15));plate(x,32,31,null);fr(x,44,38,6,2,"#c8ccd4");fr(x,14,38,36,3,"#08080c");
if(o.taxi){fr(x,25,0,14,4,"#ffe27a");fr(x,25,3,14,1,"#b08a20");fr(x,27,1,2,2,"#7a5a10");fr(x,31,1,2,2,"#7a5a10");fr(x,35,1,2,2,"#7a5a10")}})}
function r5(brk,col){return mk(64,46,x=>{const c=col||"#d71920";tyre(x,1,33,11,12,"#d0d4dc");tyre(x,52,33,11,12,"#d0d4dc");
bodyP(x,[[13,3],[51,3],[55,7],[55,14],[61,16],[63,20],[63,36],[1,36],[1,20],[3,16],[9,14],[9,7]],c,3,36);
glass(x,[[18,6],[46,6],[49,9],[49,13],[15,13],[15,9]],[[19,7],[45,7],[48,10],[48,12],[16,12],[16,10]]);head2(x,28,8,"#d8b060");po(x,[[21,8],[28,8],[24,12],[17,12]],"rgba(160,200,250,.3)");
if(brk)fr(x,28,4,8,1,"#ff4a3a");
for(const sx of[4,51]){fr(x,sx,19,9,7,"#0d0d14");for(let i=0;i<3;i++)fr(x,sx+1,20+i*2,7,1,"#2c2c36");fr(x,sx,18,9,1,sh(c,.35))}
tail(x,15,15,7,10,brk,1);tail(x,42,15,7,10,brk,-1);fr(x,2,27,60,1,sh(c,-.4));for(let i=0;i<4;i++)fr(x,24,14+i*2,16,1,"#2a0a0c");
fr(x,26,20,12,3,"#e8e8f0");fr(x,27,21,10,1,"#c0161e");
fr(x,2,31,60,7,"#14141a");fr(x,2,31,60,1,"#34343e");plate(x,32,25,null);fr(x,41,38,6,3,"#c8ccd4");fr(x,43,39,2,1,"#40444c");fr(x,12,38,40,3,"#08080c")})}
function vn(col,brk){return mk(68,60,x=>{tyre(x,8,46,11,13,"#b4b8c2");tyre(x,49,46,11,13,"#b4b8c2");bodyP(x,[[6,3],[62,3],[64,5],[65,46],[3,46],[4,5]],col,3,46);
fr(x,33,5,2,38,sh(col,-.35));glass(x,[[9,8],[30,8],[30,22],[9,22]],[[10,9],[29,9],[29,21],[10,21]]);glass(x,[[38,8],[59,8],[59,22],[38,22]],[[39,9],[58,9],[58,21],[39,21]]);po(x,[[12,10],[18,10],[13,20],[10,20]],"rgba(160,200,250,.3)");po(x,[[41,10],[47,10],[42,20],[39,20]],"rgba(160,200,250,.3)");
fr(x,29,28,2,4,"#9a9ea8");fr(x,37,28,2,4,"#9a9ea8");fr(x,4,36,60,3,"#2a6fb0");tail(x,4,26,6,16,brk,1);tail(x,58,26,6,16,brk,-1);
fr(x,3,45,62,6,"#14141a");fr(x,3,45,62,1,"#34343e");plate(x,34,46,null);fr(x,18,51,32,3,"#08080c")})}
function bs(brk){return mk(80,72,x=>{tyre(x,7,58,13,13,"#b4b8c2");tyre(x,60,58,13,13,"#b4b8c2");bodyP(x,[[4,4],[76,4],[78,8],[78,58],[2,58],[2,8]],"#1f8a56",4,58);
fr(x,4,2,72,3,"#e8e8e8");fr(x,28,6,24,4,"#1a1208");fr(x,30,7,20,2,"#ffb020");glass(x,[[8,12],[72,12],[72,34],[8,34]],[[9,13],[71,13],[71,33],[9,33]]);
for(let i=0;i<6;i++)if(hs(i+7)<.75)head2(x,14+i*10,26,["#3a2418","#d8b060","#7a5030","#222"][i&3]);fr(x,39,13,2,20,"#0e0e14");po(x,[[12,14],[24,14],[16,32],[9,32]],"rgba(160,200,250,.28)");po(x,[[46,14],[56,14],[50,32],[43,32]],"rgba(160,200,250,.2)");
fr(x,2,38,76,5,"#f4f4f0");fr(x,18,44,44,10,"#101016");for(let i=0;i<4;i++)fr(x,20,45+i*2,40,1,"#2c2c36");tail(x,3,36,8,16,brk,1);tail(x,69,36,8,16,brk,-1);fr(x,2,56,76,6,"#14141a");fr(x,2,56,76,1,"#34343e");plate(x,40,57,null);fr(x,22,62,36,3,"#08080c")})}
function sc(brk){return mk(26,40,x=>{fr(x,10,30,6,10,"#15151b");fr(x,11,31,1,8,"#3a3a46");fr(x,10,33,6,1,"#1e1e26");fr(x,6,22,14,10,"#c8ccd4");fr(x,6,22,14,2,"#f0f2f6");fr(x,6,30,14,2,"#9a9ea8");fr(x,8,19,10,5,"#1a1a22");fr(x,8,19,10,1,"#3a3a46");fr(x,10,26,6,2,brk?"#ff5040":"#b8141c");po(x,[[6,10],[20,10],[22,19],[4,19]],"#1f2a44");po(x,[[8,10],[13,10],[11,19],[6,19]],"rgba(255,255,255,.12)");fr(x,3,11,3,8,"#1f2a44");fr(x,20,11,3,8,"#1f2a44");fr(x,9,3,8,7,"#c02020");fr(x,9,3,8,1,"#e86060");fr(x,10,4,6,2,"rgba(255,255,255,.5)");fr(x,11,9,4,2,"#e0b090");fr(x,11,29,5,3,"#f4f4f0")})}
/* ===== Véhicules supplémentaires (pixel HD : dessinés à 2x) ===== */
function under(x,a,b,w){fr(x,a,b,w,3,"#08080c")}
function bumper(x,a,b,w,h,c){fr(x,a,b,w,h,c||"#24242c");fr(x,a,b,w,1,"#3c3c48")}
function city(o,brk){return mk(58,50,x=>{const c=o.col;tyre(x,4,36,9,13,"#b4b8c2");tyre(x,45,36,9,13,"#b4b8c2");
bodyP(x,[[15,2],[43,2],[48,5],[52,16],[54,20],[54,38],[4,38],[4,20],[6,16],[10,5]],c,2,38);
glass(x,[[13,6],[45,6],[49,17],[9,17]],[[14,7],[44,7],[48,16],[10,16]]);head(x,22,9,o.h1||"#3a2418");po(x,[[16,8],[23,8],[18,15],[12,15]],"rgba(160,200,250,.28)");
fr(x,19,3,20,2,"#101018");if(brk)fr(x,24,3,10,2,"#ff4a3a");
tail(x,5,17,7,15,brk,1);tail(x,46,17,7,15,brk,-1);fr(x,4,31,50,1,sh(c,-.4));
bumper(x,4,32,50,6);plate(x,29,25,null);under(x,14,38,30)})}
function suv(o,brk){return mk(66,60,x=>{const c=o.col;tyre(x,4,44,11,15,"#c8ccd4");tyre(x,51,44,11,15,"#c8ccd4");
fr(x,10,1,4,3,"#1a1a20");fr(x,52,1,4,3,"#1a1a20");fr(x,10,1,46,1,"#1a1a20");
bodyP(x,[[12,4],[54,4],[58,7],[61,20],[62,24],[62,46],[4,46],[4,24],[5,20],[8,7]],c,4,46);
glass(x,[[11,8],[55,8],[58,22],[8,22]],[[12,9],[54,9],[57,21],[9,21]]);head(x,24,12,o.h1||"#3a2418");if(o.h2)head(x,42,12,o.h2);po(x,[[15,10],[24,10],[18,20],[11,20]],"rgba(160,200,250,.28)");
tail(x,5,24,8,12,brk,1);tail(x,53,24,8,12,brk,-1);
fr(x,23,25,20,15,"#121218");fr(x,24,26,18,13,"#1c1c24");fr(x,29,30,8,5,"#9a9ea8");fr(x,30,31,6,3,"#5a5e68");fr(x,24,26,18,1,"#30303a");
fr(x,4,39,58,1,sh(c,-.4));bumper(x,4,40,58,6,"#1c1c22");plate(x,33,41,null);under(x,14,46,38)})}
function mpv(o,brk){return mk(64,56,x=>{const c=o.col;tyre(x,5,42,10,13,"#b4b8c2");tyre(x,49,42,10,13,"#b4b8c2");
bodyP(x,[[14,3],[50,3],[56,8],[59,22],[60,44],[4,44],[5,22],[8,8]],c,3,44);
glass(x,[[12,6],[52,6],[57,26],[7,26]],[[13,7],[51,7],[56,25],[8,25]]);head(x,22,14,o.h1||"#3a2418");head(x,42,14,o.h2||"#d8b060");head2(x,32,10,"#7a5030");
po(x,[[15,8],[24,8],[16,24],[9,24]],"rgba(160,200,250,.25)");
tail(x,5,20,6,18,brk,1);tail(x,53,20,6,18,brk,-1);fr(x,8,37,48,1,sh(c,-.4));
bumper(x,4,38,56,6);plate(x,32,31,null);under(x,14,44,36)})}
function truck(o,brk){return mk(84,88,x=>{const c=o.col||"#ecece6";tyre(x,7,72,11,15,"#9a9ea8");tyre(x,19,72,8,15,"#9a9ea8");tyre(x,57,72,8,15,"#9a9ea8");tyre(x,66,72,11,15,"#9a9ea8");
bodyP(x,[[3,2],[81,2],[81,64],[3,64]],c,2,64);
for(let y=8;y<58;y+=4)fr(x,8,y,68,1,sh(c,-.12));fr(x,7,6,1,54,sh(c,-.3));fr(x,76,6,1,54,sh(c,-.3));fr(x,40,40,4,3,"#5a5e68");
fr(x,3,10,78,5,o.st||"#c0392b");fr(x,3,15,78,1,sh(o.st||"#c0392b",-.3));
fr(x,6,64,72,8,"#22222a");for(let i=0;i<9;i++)fr(x,6+i*8,70,8,3,i%2?"#d01818":"#f4f4f4");
tail(x,6,62,9,6,brk,1);tail(x,69,62,9,6,brk,-1);plate(x,42,64,null);under(x,10,86,64)})}
function moto(o,brk){return mk(28,46,x=>{fr(x,11,32,6,13,"#15151b");fr(x,12,33,1,11,"#3a3a46");fr(x,9,28,10,5,"#2a2a32");fr(x,10,28,8,1,"#4a4a56");
fr(x,11,30,6,2,brk?"#ff5040":"#b8141c");fr(x,12,33,4,2,"#f4f4f0");fr(x,18,30,4,3,"#c8ccd4");
po(x,[[8,10],[20,10],[22,24],[6,24]],o.col||"#1f2a44");po(x,[[9,10],[13,10],[10,24],[7,24]],"rgba(255,255,255,.14)");
fr(x,3,13,4,9,o.col||"#1f2a44");fr(x,21,13,4,9,o.col||"#1f2a44");fr(x,1,20,4,3,"#15151b");fr(x,23,20,4,3,"#15151b");
fr(x,8,24,12,5,"#1a1a24");fr(x,9,1,10,10,o.hl||"#d0d0d8");fr(x,9,1,10,1,"#ffffff");fr(x,9,6,10,3,"#151515");fr(x,10,6,3,1,"#5a7ab8")})}
function estate(o,brk){return mk(64,50,x=>{const c=o.col;tyre(x,4,36,9,13,"#b4b8c2");tyre(x,51,36,9,13,"#b4b8c2");
fr(x,12,1,4,2,"#1a1a20");fr(x,48,1,4,2,"#1a1a20");fr(x,12,1,40,1,"#1a1a20");
bodyP(x,[[14,3],[50,3],[54,6],[57,18],[59,21],[59,38],[5,38],[5,21],[7,18],[10,6]],c,3,38);
glass(x,[[13,6],[51,6],[54,17],[10,17]],[[14,7],[50,7],[53,16],[11,16]]);head(x,24,9,o.h1||"#3a2418");if(o.h2)head(x,40,9,o.h2);po(x,[[16,8],[25,8],[19,15],[12,15]],"rgba(160,200,250,.28)");
tail(x,5,19,12,8,brk,1);tail(x,47,19,12,8,brk,-1);fr(x,20,20,24,1,sh(c,-.3));fr(x,6,29,52,1,sh(c,-.4));
bumper(x,5,30,54,7);plate(x,32,31,null);under(x,14,38,36)})}
function coupe(o,brk){return mk(64,42,x=>{const c=o.col;tyre(x,1,29,12,12,"#d0d4dc");tyre(x,51,29,12,12,"#d0d4dc");
bodyP(x,[[16,6],[48,6],[54,10],[62,16],[63,20],[63,32],[1,32],[1,20],[2,16],[10,10]],c,6,32);
glass(x,[[17,8],[47,8],[51,13],[13,13]],[[18,9],[46,9],[50,12],[14,12]]);head2(x,26,8,o.h1||"#3a2418");
fr(x,8,14,48,2,sh(c,-.35));fr(x,8,14,48,1,sh(c,.3));
for(const lx of[5,11,49,55]){fr(x,lx-1,18,6,6,"#2a0b0d");fr(x,lx,19,4,4,brk?"#ff5040":"#c8141c");fr(x,lx,19,2,1,"rgba(255,220,210,.8)")}
fr(x,20,19,24,3,"#14141a");plate(x,32,23,null);bumper(x,2,27,60,5,"#18181e");fr(x,8,32,5,2,"#c8ccd4");fr(x,51,32,5,2,"#c8ccd4");under(x,12,32,40)})}
function deuche(o,brk){return mk(56,50,x=>{const c=o.col;tyre(x,5,37,7,12,"#b4b8c2");tyre(x,44,37,7,12,"#b4b8c2");
fr(x,2,24,10,14,sh(c,-.18));fr(x,44,24,10,14,sh(c,-.18));fr(x,2,24,10,1,sh(c,.3));fr(x,44,24,10,1,sh(c,.3));
bodyP(x,[[18,3],[38,3],[44,8],[48,20],[49,30],[50,37],[6,37],[7,30],[8,20],[12,8]],c,3,37);
fr(x,17,3,22,4,"#4a4a52");fr(x,17,3,22,1,"#6a6a74");
glass(x,[[19,8],[37,8],[39,15],[17,15]],[[20,9],[36,9],[38,14],[18,14]]);head2(x,27,9,o.h1||"#7a5030");
for(const lx of[4,47]){fr(x,lx-1,26,7,6,"#2a0b0d");fr(x,lx,27,5,4,brk?"#ff5040":"#c8141c")}
plate(x,28,28,null);fr(x,5,35,46,2,"#c8ccd4");fr(x,5,35,46,1,"#f0f2f6");under(x,12,38,32)})}
function police(f,brk){return mk(64,50,x=>{const c="#f2f2ee";tyre(x,4,36,9,13,"#b4b8c2");tyre(x,51,36,9,13,"#b4b8c2");
bodyP(x,[[16,4],[48,4],[53,7],[56,18],[58,21],[58,38],[6,38],[6,21],[8,18],[11,7]],c,4,38);
fr(x,18,0,28,4,"#1a1a22");fr(x,19,1,12,2,f?"#6aa8ff":"#1a3a8a");fr(x,33,1,12,2,f?"#1a3a8a":"#6aa8ff");
glass(x,[[14,8],[50,8],[54,12],[55,18],[9,18],[10,12]],[[15,9],[49,9],[53,12],[53,17],[11,17],[11,12]]);head(x,24,11,"#222");head(x,40,11,"#3a2418");
tail(x,6,19,9,10,brk,1);tail(x,49,19,9,10,brk,-1);
fr(x,6,25,52,3,"#1d3a8a");fr(x,6,28,52,1,"#d01818");x.fillStyle="#1d3a8a";x.font="bold 5px monospace";x.textAlign="center";x.fillText("POLICE",32,23);
bumper(x,6,32,52,6);plate(x,32,33,null);under(x,15,38,34)})}
/* faces avant (circulation d'en face, rétroviseur) */
function front(o){return mk(64,50,x=>{const c=o.col;tyre(x,5,38,9,11,"#3a3a46");tyre(x,50,38,9,11,"#3a3a46");
bodyP(x,[[14,4],[50,4],[55,8],[58,22],[59,26],[59,40],[5,40],[5,26],[6,22],[9,8]],c,4,40);
if(o.pol){fr(x,18,0,28,4,"#1a1a22");fr(x,19,1,12,2,o.f?"#6aa8ff":"#1a3a8a");fr(x,33,1,12,2,o.f?"#1a3a8a":"#6aa8ff")}
po(x,[[12,7],[52,7],[56,21],[8,21]],"#0e0e14");po(x,[[13,8],[51,8],[55,20],[9,20]],"#20304e");head2(x,24,12,o.h1||"#3a2418");if(o.h2)head2(x,40,12,o.h2);
po(x,[[38,8],[46,8],[41,20],[33,20]],"rgba(170,210,255,.35)");fr(x,13,8,38,1,"#4a6898");
fr(x,7,26,13,6,"#2a2a32");fr(x,8,27,11,4,"#fff6d8");fr(x,8,27,4,2,"#ffffff");fr(x,44,26,13,6,"#2a2a32");fr(x,45,27,11,4,"#fff6d8");fr(x,52,27,4,2,"#ffffff");
fr(x,22,27,20,5,"#15151b");for(let i=0;i<4;i++)fr(x,23+i*5,28,3,3,"#2c2c36");
if(o.pol){fr(x,5,24,54,1,"#1d3a8a")}
bumper(x,5,33,54,6,"#22222a");plate(x,32,34,null);fr(x,8,40,48,2,"#08080c")})}
function frontBig(o){return mk(80,72,x=>{const c=o.col;tyre(x,7,60,12,12,"#3a3a46");tyre(x,61,60,12,12,"#3a3a46");
bodyP(x,[[4,4],[76,4],[78,8],[78,60],[2,60],[2,8]],c,4,60);
fr(x,4,2,72,3,"#e8e8e8");if(o.bus){fr(x,22,6,36,5,"#1a1208");fr(x,24,7,32,3,"#ffb020")}
po(x,[[6,12],[74,12],[74,36],[6,36]],"#0e0e14");po(x,[[7,13],[73,13],[73,35],[7,35]],"#20304e");head2(x,22,24,"#3a2418");po(x,[[50,14],[60,14],[52,34],[42,34]],"rgba(170,210,255,.3)");
fr(x,6,42,14,7,"#fff6d8");fr(x,60,42,14,7,"#fff6d8");fr(x,26,42,28,8,"#15151b");for(let i=0;i<5;i++)fr(x,27,43+i*1.5|0,26,1,"#2c2c36");
bumper(x,2,52,76,7,"#22222a");plate(x,40,53,null)})}
/* vue 3/4 : on voit le flanc du côté opposé au virage */
function lean(src,dir,col,dep){const w=src.width,h=src.height,pad=Math.round(w*dep),c=document.createElement("canvas");c.width=w+pad;c.height=h;const x=c.getContext("2d");x.imageSmoothingEnabled=false;
const sd_=src.getContext("2d").getImageData(0,Math.floor(h*.5),w,1).data;let L0=0,R0=w-1;while(L0<w&&sd_[L0*4+3]==0)L0++;while(R0>0&&sd_[R0*4+3]==0)R0--;
const fx=dir>0?pad:0,near=dir>0?pad+L0+3:R0-3,sg=dir>0?-1:1,P=(u,v)=>[near+sg*(1-u)*pad,(v-.18*(1-u))*h];
const poly=(pts,f)=>{x.fillStyle=f;x.beginPath();pts.forEach((p,i)=>{const q=P(p[0],p[1]);i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1])});x.closePath();x.fill()};
poly([[0,.22],[1.04,.1],[1.04,.86],[0,.84]],"#0b0b14");poly([[.04,.24],[1.04,.12],[1.04,.84],[.04,.82]],sh(col,-.22));
poly([[.08,.27],[1.02,.16],[1.02,.37],[.08,.44]],"#0e0e14");poly([[.12,.29],[.98,.18],[.98,.35],[.12,.42]],"#22324f");poly([[.5,.24],[.62,.22],[.56,.38],[.44,.4]],"rgba(170,210,255,.35)");
poly([[.04,.5],[1.04,.47],[1.04,.5],[.04,.53]],sh(col,.25));poly([[.04,.75],[1.04,.74],[1.04,.84],[.04,.82]],sh(col,-.45));
poly([[.56,.68],[.98,.68],[.98,1],[.56,1]],"#15151b");poly([[.64,.74],[.9,.74],[.9,.94],[.64,.94]],"#9a9ea8");
poly([[.06,.66],[.34,.66],[.34,.92],[.06,.92]],"#15151b");poly([[.11,.71],[.29,.71],[.29,.87],[.11,.87]],"#8a8e98");
for(let y=0;y<h;y++){const s=Math.round(dir*pad*.22*(1-y/h)*(y<h*.6?1:.35));x.drawImage(src,0,y,w,1,fx+s,y,w,1)}
return c}
const VEH={hatch:{f:hb,cols:["#e9e9e9","#7a8590","#b23a3a","#2d6a4f","#33425b","#a3a8b0","#1f3a6e"],d:.15},sedan:{f:sd,cols:["#7a8590","#1a1a20","#555b63","#8d6e63","#e9e9e9","#2b3f5a"],d:.17},
taxi:{f:o=>0,cols:["#f2f2ee"],d:.17},city:{f:city,cols:["#e0a526","#b23a3a","#4a8ad0","#e9e9e9","#5aa05a","#d06aa0"],d:.14},suv:{f:suv,cols:["#1a1a20","#e9e9e9","#555b63","#2d4a3a","#7a8590"],d:.18},
mpv:{f:mpv,cols:["#7a8590","#2b3f5a","#8a2a2a","#c8c8c0"],d:.18},estate:{f:estate,cols:["#555b63","#e9e9e9","#1f3a6e","#6a5a4a"],d:.17},coupe:{f:coupe,cols:["#c01818","#1a1a20","#e0b030","#e9e9e9"],d:.16},
deuche:{f:deuche,cols:["#9aa0a8","#3a5a8a","#c8b070","#8a2a2a"],d:.13},van:{f:vn,cols:["#f4f4f4","#e9e9e9","#d8d8d0"],d:.22},truck:{f:truck,cols:["#ecece6","#f4f4f0","#e0e4ea"],d:.24},
bus:{f:bs,cols:["#1f8a56"],d:.24},moto:{f:moto,cols:["#1f2a44","#1a1a20","#5a1a1a"],d:0},scoot:{f:sc,cols:["#c8ccd4"],d:0}};
const TYPES=Object.keys(VEH),U=1.7733,AS={};
function aiSpr(t,col){return aiSprXL(t,col)}
function aiSpr0(t,col){const k=t+col;if(AS[k])return AS[k];const hh=["#3a2418","#d8b060","#7a5030","#222","#8a5a2a"],H1=hh[(col.charCodeAt(1)+col.charCodeAt(3))%5],H2=(col.charCodeAt(2)%3==0)?hh[(col.charCodeAt(4)+1)%5]:null;
let f;if(t=="hatch"||t=="sedan")f=b=>(t=="hatch"?hb:sd)({col,h1:H1,h2:H2},b);else if(t=="taxi")f=b=>sd({col:"#f2f2ee",taxi:1,h1:"#222",h2:"#d8b060"},b);else if(t=="van")f=b=>vn(col,b);else if(t=="bus")f=b=>bs(b);else if(t=="scoot")f=b=>sc(b);else f=b=>VEH[t].f({col,h1:H1,h2:H2,st:["#c0392b","#1f5aa8","#2d8a4f","#e0a020"][col.charCodeAt(2)%4]},b);
const big=t=="bus"||t=="truck"||t=="van",o={c:f(0),cb:f(1),u:U,t,col:t=="taxi"?"#f2f2ee":t=="bus"?"#1f8a56":col,d:VEH[t].d,L:{}};
o.fr=big?frontBig({col:o.col,bus:t=="bus"}):t=="moto"||t=="scoot"?o.c:front({col:o.col,h1:H1,h2:H2});return AS[k]=o}
function leanOf(o,dir,brk){if(!o.d||!dir)return brk?o.cb:o.c;const k=dir+(brk?"b":"");return o.L[k]||(o.L[k]=lean(brk?o.cb:o.c,dir,o.col,o.d))}
MKX=3;const POLR=[policeXL(0,0,NPS),policeXL(1,0,NPS)],POLF=[npcFront("car",{col:"#f2f2ee",pol:1,f:0,h1:"#222",h2:"#3a2418"},NPS),npcFront("car",{col:"#f2f2ee",pol:1,f:1,h1:"#222",h2:"#3a2418"},NPS)];MKX=UHDQ;
const RADAR=mk(18,44,x=>{fr(x,8,14,3,30,"#6a6e78");fr(x,8,14,1,30,"#9a9ea8");fr(x,1,1,16,15,"#8f959e");fr(x,1,1,16,2,"#c8ccd4");fr(x,3,4,12,8,"#1a1a22");fr(x,4,5,5,5,"#2a3a6a");fr(x,5,6,2,2,"#8ab0ff");fr(x,10,5,4,5,"#2a2a32");fr(x,1,14,16,2,"#5a5e68")});
const RSIGN=mk(28,52,x=>{fr(x,13,22,3,30,"#6a6e78");fr(x,1,1,26,22,"#1d3a8a");fr(x,2,2,24,20,"#f4f4f0");fr(x,7,7,12,8,"#15151b");fr(x,19,9,3,4,"#15151b");fr(x,10,9,5,4,"#f4f4f0");fr(x,11,10,3,2,"#15151b");x.fillStyle="#15151b";x.font="bold 5px monospace";x.textAlign="center";x.fillText("RADAR",14,21)});
const LIM=mk(24,48,x=>{fr(x,11,20,3,28,"#6a6e78");x.fillStyle="#d01818";x.beginPath();x.arc(12,11,11,0,7);x.fill();x.fillStyle="#f4f4f0";x.beginPath();x.arc(12,11,8,0,7);x.fill();x.fillStyle="#15151b";x.font="bold 8px monospace";x.textAlign="center";x.fillText("50",12,14)});

function tree(p){return treeXL(p);const gc=p?["#2f7d32","#3e9a3a","#58b04c"]:["#3a6e2a","#4b8a36","#6fa34a"];return mk(40,56,x=>{fr(x,18,34,4,20,"#5a3d28");fr(x,20,34,2,20,"#3b2a1c");[[20,16,14],[12,24,10],[28,24,10],[20,28,9],[10,16,8],[30,16,8]].forEach(([cx,cy,r])=>{for(let y=-r;y<=r;y++)for(let i=-r;i<=r;i++)if(i*i+y*y<=r*r){fr(x,cx+i,cy+y,1,1,gc[(i+y>r/2)?0:(i+y<-r/2)?2:1])}})})}
const SP={tree:[tree(1),tree(0)],lamp:mk(10,44,x=>{fr(x,4,6,2,38,"#23382d");fr(x,2,4,6,3,"#23382d");fr(x,1,2,8,3,"#ffe8a0");fr(x,3,41,4,3,"#23382d")}),
morris:mk(16,30,x=>{fr(x,2,6,12,22,"#1f4a36");fr(x,1,4,14,3,"#16352a");fr(x,4,2,8,3,"#16352a");fr(x,4,9,8,10,"#e8d8a0");fr(x,5,11,6,2,"#c0392b");fr(x,5,15,6,2,"#2b4aa8");fr(x,1,27,14,3,"#16352a")}),
obel:mk(14,110,x=>{for(let y=0;y<100;y++){const w=3+Math.floor(y*.09);fr(x,7-w/2|0,8+y,w+1,1,y%2?"#d8c8a0":"#cdbd94")}fr(x,6,0,2,8,"#e8c040");fr(x,2,104,10,6,"#bfb08a")}),
arc:mk(120,96,x=>{fr(x,4,6,112,90,"#d8c8a0");fr(x,0,0,120,10,"#cdbd94");fr(x,0,10,120,4,"#e4d7b4");fr(x,4,14,112,6,"#c4b48c");for(let i=0;i<5;i++){fr(x,10+i*21,22,14,12,"#bfae84");fr(x,12+i*21,24,10,8,"#d8c8a0")}fr(x,34,40,52,56,"#14141c");for(let y=0;y<14;y++)fr(x,34+y,40+(14-y>>0)*0,52-2*y,1,"#14141c");fr(x,40,46,40,50,"#2a2a36");fr(x,4,40,24,56,"#c9b98f");fr(x,92,40,24,56,"#c9b98f");fr(x,8,44,16,20,"#b4a47c");fr(x,96,44,16,20,"#b4a47c");fr(x,4,6,112,2,"#efe6c8")}),
gate:mk(100,44,x=>{fr(x,0,0,100,14,"#202028");for(let i=0;i<25;i++)for(let j=0;j<3;j++)fr(x,i*4,1+j*4,4,4,(i+j)%2?"#f4f4f4":"#14141c");fr(x,1,14,5,30,"#8a8aa0");fr(x,94,14,5,30,"#8a8aa0");fr(x,1,14,2,30,"#b8b8cc");fr(x,94,14,2,30,"#b8b8cc")})};
const SKY=mk(320,34,x=>{x.fillStyle="#8f99ae";for(let i=0;i<320;i+=8){const h=10+Math.floor(hs(i)*12);x.fillRect(i,34-h,8,h);x.fillStyle=hs(i+5)<.2?"#7a8498":"#8f99ae";if(hs(i+2)<.25)x.fillRect(i+2,34-h-4,2,4);if(hs(i+7)<.06){x.fillStyle="#9aa6bc";x.fillRect(i,34-h-8,8,8)}x.fillStyle="#8f99ae"}});
/* ===== Rues de Paris : façades texturées (pixel ultra HD) ===== */
const PM=20,TH=540,TW=1800,FH=TH/PM*167;
function cvs(w,h){const c=document.createElement("canvas");c.width=w;c.height=h;return c}
function haussB(x,X,w,n,kind){const R=k=>hs(n*131+k*17+7);
const stone=["#e8dcbe","#ddd0ae","#eee4ca","#d9caa7","#e4d6b6"][R(1)*5|0],sd2=sh(stone,-.12),sd3=sh(stone,-.28),sl=sh(stone,.25);
const rdc=kind=="a"?4.6:4.2,ent=kind=="a"||R(2)<.55?2.3:0,fl=[3.1,3.3,2.9,2.8,2.7].slice(0,R(3)<.18?4:5),FHt=rdc+ent+fl.reduce((a,b)=>a+b,0)+.45,mh=3.6;
const yT=TH-Math.round(FHt*PM),nb=Math.max(3,Math.round(w/(2.9*PM))),bw=w/nb;
fr(x,X,yT,w,TH-yT,stone);
x.fillStyle="rgba(110,90,60,.16)";for(let yy=yT+6;yy<TH;yy+=9)x.fillRect(X,yy,w,1);
x.fillStyle="rgba(110,90,60,.22)";for(let yy=TH-Math.round((rdc+ent)*PM);yy<TH;yy+=10)for(let xx=X+((yy/10|0)%2)*14;xx<X+w;xx+=28)x.fillRect(xx,yy,1,10);
fr(x,X,yT,2,TH-yT,"rgba(0,0,0,.18)");fr(x,X+w-2,yT,2,TH-yT,"rgba(255,255,255,.12)");
let yb=TH-Math.round((rdc+ent)*PM);
/* rez-de-chaussée */
if(kind=="a"){for(let b=0;b<nb;b++){const ax=X+b*bw,aw=bw*.78,ox=ax+(bw-aw)/2,top=yb+Math.round(.25*PM),r=aw/2;fr(x,ox,top+r,aw,TH-top-r,"#1e1d1b");x.fillStyle="#1e1d1b";x.beginPath();x.arc(ox+r,top+r,r,Math.PI,0);x.fill();
fr(x,ox+6,TH-Math.round(2.6*PM),aw-12,Math.round(2.6*PM),"#3a3326");fr(x,ox+8,TH-Math.round(2.4*PM),aw-16,Math.round(1.6*PM),["#4a5a6a","#5a4a32","#3a4a3a"][(b+n)%3]);fr(x,ox+r-2,top+r+6,4,10,"#2a2418");fr(x,ox+r-4,top+r+16,8,8,"#ffd27a");
x.strokeStyle=sd3;x.lineWidth=2;x.beginPath();x.arc(ox+r,top+r,r+2,Math.PI,0);x.stroke()}}
else{const door=Math.floor(R(4)*nb);for(let b=0;b<nb;b++){const sx=X+b*bw+3,sw=bw-6,sy=TH-Math.round(rdc*PM)+6;
if(b==door){const dw=sw*.8,dx=sx+(sw-dw)/2,r=dw/2;fr(x,dx-3,sy+r-3,dw+6,TH-sy-r+3,sd3);x.fillStyle=sd3;x.beginPath();x.arc(dx+r,sy+r,r+3,Math.PI,0);x.fill();const dc=["#22402c","#243556","#3a2418","#1a1a1e"][R(5)*4|0];fr(x,dx,sy+r,dw,TH-sy-r,dc);x.fillStyle=dc;x.beginPath();x.arc(dx+r,sy+r,r,Math.PI,0);x.fill();fr(x,dx+dw/2-1,sy+r,2,TH-sy-r,"rgba(0,0,0,.4)");for(let k=0;k<3;k++)fr(x,dx+4,sy+r+12+k*22,dw-8,2,"rgba(255,255,255,.12)");fr(x,dx+dw/2-6,TH-Math.round(1.2*PM),3,3,"#d8b860");continue}
const sc=["#7a1e1e","#1e3a6a","#1f4a32","#141418","#9a7a30","#6a2a4a","#2a2a2a"][R(10+b)*7|0];fr(x,sx,sy,sw,14,sc);x.fillStyle=R(20+b)<.5?"#f4f0e0":"#e8c870";for(let k=0,lx=sx+6;k<6&&lx<sx+sw-10;k++){const lw=4+R(30+b*7+k)*8|0;x.fillRect(lx,sy+5,lw,4);lx+=lw+3}
win(x,sx,sy+14,sw,TH-sy-14,"#1b2230");x.fillStyle="rgba(170,200,230,.22)";for(let k=0;k<4;k++)x.fillRect(sx+6+k*9,sy+20+k*6,3,TH-sy-30-k*8);fr(x,sx+sw/2-1,sy+14,2,TH-sy-14,"#555a63");
if(R(40+b)<.35){x.fillStyle="#f0e0b0";for(let k=0;k<5;k++)x.fillRect(sx+6+k*(sw-12)/5,TH-26,(sw-12)/5-3,12)}
if(R(50+b)<.4){const ac=["#a01818","#1d5a34","#20304e","#6a1a1a"][R(51+b)*4|0];x.fillStyle=ac;x.beginPath();x.moveTo(sx-2,sy+14);x.lineTo(sx+sw+2,sy+14);x.lineTo(sx+sw+6,sy+40);x.lineTo(sx-6,sy+40);x.fill();x.fillStyle="rgba(255,255,255,.25)";for(let k=sx;k<sx+sw;k+=12)x.fillRect(k,sy+14,5,26);x.fillStyle=ac;for(let k=sx-6;k<sx+sw+6;k+=8){x.beginPath();x.arc(k+4,sy+40,4,0,Math.PI);x.fill()}}}}
fr(x,X,TH-Math.round(rdc*PM)-4,w,4,sl);fr(x,X,TH-Math.round(rdc*PM),w,3,"rgba(0,0,0,.25)");
if(ent){const ey=TH-Math.round((rdc+ent)*PM);for(let b=0;b<nb;b++){const ww=bw*.36,wx=X+b*bw+(bw-ww)/2;fr(x,wx-2,ey+8,ww+4,Math.round(ent*PM*.6)+4,sd3);win(x,wx,ey+10,ww,Math.round(ent*PM*.6),"#26304a");fr(x,wx+2,ey+12,3,8,"rgba(190,215,240,.3)")}}
/* étages */
for(let f=0;f<fl.length;f++){const fh=Math.round(fl[f]*PM),ft=yb-fh;fr(x,X,ft,w,3,sl);fr(x,X,ft+3,w,2,"rgba(0,0,0,.18)");
for(let b=0;b<nb;b++){const ww=Math.round(bw*.44),wh=Math.round(fh*.64),wx=Math.round(X+b*bw+(bw-ww)/2),wy=ft+Math.round(fh*.2);
fr(x,wx-3,wy-3,ww+6,wh+5,sd2);fr(x,wx-3,wy-3,ww+6,1,sl);win(x,wx,wy,ww,wh,"#26304a");
x.fillStyle="#3b4a68";x.fillRect(wx,wy,ww,Math.round(wh*.35));x.fillStyle="rgba(200,225,250,.35)";for(let k=0;k<3;k++)x.fillRect(wx+3+k*4,wy+3+k*3,2,wh-10-k*5);
if(R(60+b*5+f)<.35){fr(x,wx+2,wy+2,ww/2-3,wh*.55,"#d8cbb0");fr(x,wx+ww/2+1,wy+2,ww/2-3,wh*.55,"#cdbf9f")}
if(R(70+b*3+f)<.12){fr(x,wx,wy,ww,wh,"#e8c878");fr(x,wx+2,wy+2,ww-4,wh-4,"#f4dc90")}
fr(x,wx+ww/2-1,wy,2,wh,"#d7d0bf");fr(x,wx,wy+Math.round(wh*.68),ww,2,"#d7d0bf");
if(f==1){x.fillStyle=sl;x.beginPath();if((b+n)%2){x.moveTo(wx-5,wy-5);x.lineTo(wx+ww+5,wy-5);x.lineTo(wx+ww/2,wy-15);x.fill()}else{x.arc(wx+ww/2,wy-4,ww/2+4,Math.PI,0);x.fill()}fr(x,wx-5,wy-5,ww+10,2,sd3)}
if(f!=1&&f!=4){const gy=wy+wh-12;fr(x,wx-2,gy,ww+4,2,"#16161a");for(let k=wx;k<wx+ww;k+=3)fr(x,k,gy,1,12,"#16161a");for(let k=wx+2;k<wx+ww-2;k+=6)fr(x,k,gy+5,2,2,"#16161a")}}
if(f==1||f==4){const by=yb-1;fr(x,X+2,by-4,w-4,5,sl);fr(x,X+2,by+1,w-4,3,"rgba(0,0,0,.3)");fr(x,X+2,by-22,w-4,2,"#16161a");for(let k=X+3;k<X+w-3;k+=3)fr(x,k,by-22,1,18,"#16161a");for(let k=X+4;k<X+w-4;k+=8){fr(x,k,by-15,3,3,"#16161a");fr(x,k+1,by-14,1,1,stone)}}
yb=ft}
/* corniche + toit mansardé */
fr(x,X,yb-9,w,6,sl);fr(x,X,yb-3,w,3,sd3);fr(x,X,yb-10,w,1,"#f8f2e0");
const mt=yb-9,mH=Math.round(mh*PM),inset=10;x.fillStyle="#6c7682";x.beginPath();x.moveTo(X,mt);x.lineTo(X+w,mt);x.lineTo(X+w-inset,mt-mH);x.lineTo(X+inset,mt-mH);x.fill();
x.fillStyle="#7d8793";for(let k=X+4;k<X+w-4;k+=6)x.fillRect(k,mt-mH+4,1,mH-4);fr(x,X+inset,mt-mH,w-inset*2,3,"#4e5762");
for(let b=0;b<nb;b++){const dw=Math.round(bw*.34),dx=Math.round(X+b*bw+(bw-dw)/2),dy=mt-Math.round(mH*.82),dh=Math.round(mH*.66);fr(x,dx-3,dy-4,dw+6,dh+4,"#e6e0d0");x.fillStyle="#e6e0d0";x.beginPath();x.arc(dx+dw/2,dy-3,dw/2+3,Math.PI,0);x.fill();win(x,dx,dy,dw,dh-2,"#26304a");fr(x,dx+2,dy+2,2,dh-8,"rgba(200,225,250,.3)");fr(x,dx+dw/2-1,dy,2,dh-2,"#d7d0bf")}
const nc=1+(R(80)*3|0);for(let c=0;c<nc;c++){const cx=Math.round(X+w*(.15+.7*R(81+c))),ch=16+R(85+c)*10|0;fr(x,cx,mt-mH-ch,18,ch+4,["#b8a88c","#a85a40","#c8bca0"][R(90+c)*3|0]);fr(x,cx-2,mt-mH-ch,22,3,sh("#b8a88c",-.2));for(let p=0;p<3;p++)fr(x,cx+1+p*6,mt-mH-ch-6,4,6,"#c0603a")}}
function palaceB(x,X,w,n){const stone="#e2d5b6",sd3=sh(stone,-.3),sl=sh(stone,.22),H=Math.round(17*PM),yT=TH-H-Math.round(1*PM);fr(x,X,yT,w,TH-yT,stone);x.fillStyle="rgba(110,90,60,.15)";for(let yy=yT;yy<TH;yy+=10)x.fillRect(X,yy,w,1);
const nb=Math.round(w/(4.2*PM)),bw=w/nb;
for(let b=0;b<nb;b++){const bx=X+b*bw;fr(x,bx+2,yT+30,6,TH-yT-30,sl);fr(x,bx+8,yT+30,1,TH-yT-30,sd3);
const aw=bw*.5,ax=bx+(bw-aw)/2,ay=TH-Math.round(5.6*PM);win(x,ax,ay+aw/2,aw,TH-ay-aw/2,"#25303f");x.fillStyle="#25303f";x.beginPath();x.arc(ax+aw/2,ay+aw/2,aw/2,Math.PI,0);x.fill();fr(x,ax+aw/2-1,ay,2,TH-ay,"#d7d0bf");
const ww=bw*.42,wx=bx+(bw-ww)/2,wy=TH-Math.round(13*PM),wh=Math.round(5.2*PM);fr(x,wx-4,wy-4,ww+8,wh+6,sd3);win(x,wx,wy,ww,wh,"#26304a");fr(x,wx+ww/2-1,wy,2,wh,"#d7d0bf");x.fillStyle="rgba(200,225,250,.3)";x.fillRect(wx+3,wy+3,2,wh-8);
x.fillStyle=sl;x.beginPath();if(b%2){x.moveTo(wx-8,wy-6);x.lineTo(wx+ww+8,wy-6);x.lineTo(wx+ww/2,wy-22);x.fill()}else{x.arc(wx+ww/2,wy-6,ww/2+8,Math.PI,0);x.fill()}
const sy=TH-Math.round(16.4*PM);win(x,wx,sy,ww,Math.round(1.8*PM),"#26304a")}
fr(x,X,TH-Math.round(7*PM),w,6,sl);fr(x,X,TH-Math.round(7*PM)+6,w,3,sd3);fr(x,X,yT,w,8,sl);fr(x,X,yT+8,w,4,sd3);
for(let k=X;k<X+w;k+=10)fr(x,k,yT-12,6,12,sl);
const rH=Math.round(4.2*PM);x.fillStyle="#58606c";x.beginPath();x.moveTo(X,yT-12);x.lineTo(X+w,yT-12);x.lineTo(X+w-20,yT-12-rH);x.lineTo(X+20,yT-12-rH);x.fill();
for(let b=0;b<nb;b++){const cx=X+b*bw+bw/2;x.fillStyle="#e6e0d0";x.beginPath();x.arc(cx,yT-12-rH*.45,9,0,7);x.fill();x.fillStyle="#26304a";x.beginPath();x.arc(cx,yT-12-rH*.45,6,0,7);x.fill()}}
function cityB(x,X,w,n){const R=k=>hs(n*71+k*13+3);const col=["#b45a40","#c9c4b8","#d8d0c0","#a8a49a","#c08a6a","#e0d8c8"][R(1)*6|0],sd3=sh(col,-.3),fl=4+(R(2)*4|0),fh=Math.round(2.8*PM),yT=TH-fl*fh-Math.round(4*PM);
fr(x,X,yT,w,TH-yT,col);fr(x,X,yT,2,TH-yT,"rgba(0,0,0,.2)");if(col=="#b45a40"||col=="#c08a6a"){x.fillStyle="rgba(0,0,0,.08)";for(let yy=yT;yy<TH;yy+=4)x.fillRect(X,yy,w,1)}
const nb=Math.max(3,Math.round(w/(3.2*PM))),bw=w/nb;
for(let f=0;f<fl;f++){const ft=yT+f*fh;for(let b=0;b<nb;b++){const ww=bw*.5,wx=X+b*bw+(bw-ww)/2,wy=ft+fh*.25,wh=fh*.55;fr(x,wx-2,wy-2,ww+4,wh+4,"#f0ece4");win(x,wx,wy,ww,wh,"#2a3348");const sh_=R(10+f*9+b)*wh*.8;fr(x,wx,wy,ww,sh_,"#cdbf9f");for(let k=wy+2;k<wy+sh_;k+=3)fr(x,wx,k,ww,1,"#b8aa8a");
if(R(40+f*7+b)<.3){fr(x,wx-6,wy+wh-2,ww+12,4,"#d8d4cc");fr(x,wx-6,wy+wh-14,ww+12,2,"#3a3a40");for(let k=wx-6;k<wx+ww+6;k+=4)fr(x,k,wy+wh-14,1,12,"#3a3a40")}}
fr(x,X,ft+fh-2,w,2,sd3)}
fr(x,X,yT-8,w,8,sh(col,-.15));fr(x,X,yT-10,w,2,"#5a5e66");
const gy=TH-Math.round(4*PM);for(let b=0;b<nb;b++){const sx=X+b*bw+4,sw=bw-8;if(R(60+b)<.5){fr(x,sx,gy+8,sw,14,["#1e3a6a","#7a1e1e","#2a5a3a","#c8a040"][R(61+b)*4|0]);win(x,sx,gy+22,sw,TH-gy-22,"#1d2330");x.fillStyle="rgba(170,200,230,.2)";x.fillRect(sx+5,gy+26,3,TH-gy-34)}else{fr(x,sx,gy+12,sw,TH-gy-12,"#8a8e96");for(let k=gy+14;k<TH;k+=5)fr(x,sx,k,sw,1,"#6a6e76")}}}
function fenceT(){const c=cvs(200,TH),x=c.getContext("2d"),h=Math.round(2.4*PM),b0=TH-Math.round(.6*PM);fr(x,0,b0,200,TH-b0,"#c9bfa4");fr(x,0,b0,200,3,"#e0d8c0");
fr(x,0,TH-h,200,3,"#14181a");fr(x,0,TH-h+14,200,2,"#14181a");for(let k=0;k<200;k+=5){fr(x,k,TH-h-4,2,h-Math.round(.6*PM)+4,"#14181a");fr(x,k-1,TH-h-8,4,5,"#d8b040")}for(let k=0;k<200;k+=50)fr(x,k,TH-h-16,8,h,"#c9bfa4");return c}
const TEX={};function texOf(k){return NIGHT?texN(k):texDay(k)}
function texDay(k){if(TEX[k])return TEX[k];WREC=[];const r_=texDay0(k);r_._w=WREC;WREC=null;return TEX[k]=r_}
function texDay0(k){if(k=="g")return TEX[k]=fenceT();const c=cvs(TW*FQ,TH*FQ),x=c.getContext("2d");x.scale(FQ,FQ);c._q=FQ;let bx=0,n=k.charCodeAt(0)*7+(k.length>1?k.charCodeAt(1)*3:0);
if(k=="l"||k=="v"){palaceXL(x,0,TW,n);return TEX[k]=c}
while(bx<TW){let bw=Math.round((k=="b"?(22+hs(n)*14):(13+hs(n)*9))*PM);if(bx+bw>TW-10*PM)bw=TW-bx;if(k=="b")cityXL(x,bx,bw,n);else haussXL(x,bx,bw,n,k[0]);bx+=bw;n++}return TEX[k]=c}
function mips(t){if(t._m)return t._m;const m=[t];let c=t;for(let l=1;l<4;l++){const n=cvs(Math.max(1,c.width>>1),Math.max(1,c.height>>1)),x=n.getContext("2d");x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";x.drawImage(c,0,0,n.width,n.height);m.push(n);c=n}return t._m=m}
function texFace(s,e,sd,tex,k,ht,h0){h0=h0||0;const a=s.sc1*FX,b=s.sc2*FX,xN=W/2+a*(e*RW-s.cx1),xF=W/2+b*(e*RW-s.cx2),wd=Math.abs(xF-xN);if(wd<.35)return;if((xN<0&&xF<0)||(xN>W&&xF>W))return;
const H_=ht||FH,yNt=s.Y1-s.sc1*(H_+h0)*VF,yNb=s.Y1-s.sc1*h0*VF+1,yFt=s.Y2-s.sc2*(H_+h0)*VF,yFb=s.Y2-s.sc2*h0*VF+1,th0=tex.height,tq=tex._q||1,su=PM*tq/167*(sd<0?1:-1),uN=s.z1*su+(sd<0?0:613*tq),uF=s.z2*su+(sd<0?0:613*tq);
const fh=(yNb-yNt)*QQ,lv=fh>th0*.7?0:fh>th0*.35?1:fh>th0*.17?2:3,M=mips(tex)[lv],f=1/(1<<lv),tw=M.width,th=M.height;
const n=Math.max(1,Math.ceil(wd/(wd>200?7:4)));
for(let j=0;j<n;j++){const t0=j/n,t1=(j+1)/n,tm=(t0+t1)/2,d0=xN+(xF-xN)*t0,d1=xN+(xF-xN)*t1;if(Math.max(d0,d1)<0||Math.min(d0,d1)>W)continue;const u0=(uN+(uF-uN)*t0)*f,u1=(uN+(uF-uN)*t1)*f;let sx=Math.min(u0,u1),sw=Math.max(.5,Math.abs(u1-u0));sx=((sx%tw)+tw)%tw;if(sx+sw>tw)sx=tw-sw;
const yt=yNt+(yFt-yNt)*tm,yb=yNb+(yFb-yNb)*tm,tp=Math.max(yt,0),bt=Math.min(yb,H);if(bt<=tp||yb-yt<.5)continue;g.drawImage(M,sx,(tp-yt)/(yb-yt)*th,sw,Math.max(.5,(bt-tp)/(yb-yt)*th),Math.min(d0,d1),tp,Math.abs(d1-d0)+.8,bt-tp)}
if(k>0){g.globalAlpha=Math.min(.82,k/18);P4(xN,yNt,xF,yFt,xF,yFb,xN,yNb,NIGHT?"rgb(10,14,30)":"rgb(168,200,232)")}g.globalAlpha=1}
/* marquages au sol */
function decal(w,h,fn){const c=cvs(w,h);fn(c.getContext("2d"));return c}
const DBUS=decal(60,150,x=>{x.fillStyle="#f2f2ee";x.font="bold 46px monospace";x.textAlign="center";x.save();x.scale(1,2.6);x.fillText("BUS",30,54);x.restore()}),
DBIKE=decal(60,90,x=>{x.strokeStyle="#f2f2ee";x.lineWidth=5;x.beginPath();x.arc(15,62,11,0,7);x.stroke();x.beginPath();x.arc(45,62,11,0,7);x.stroke();x.beginPath();x.moveTo(15,62);x.lineTo(26,38);x.lineTo(45,62);x.moveTo(26,38);x.lineTo(40,38);x.lineTo(45,62);x.moveTo(24,30);x.lineTo(30,30);x.stroke()}),
DARR=decal(40,140,x=>{x.fillStyle="#f2f2ee";x.fillRect(16,40,8,100);x.beginPath();x.moveTo(4,44);x.lineTo(20,0);x.lineTo(36,44);x.fill()});
function drawDec(s,d,k){const a=s.sc1*FX,b=s.sc2*FX,xa1=W/2+a*(d.xa*RW-s.cx1),xb1=W/2+a*(d.xb*RW-s.cx1),xa2=W/2+b*(d.xa*RW-s.cx2),xb2=W/2+b*(d.xb*RW-s.cx2),y1=s.Y1,y2=s.Y2;if(y1-y2<.3)return;
const ih=d.im.height,r0=d.r0*ih,r1=d.r1*ih;g.globalAlpha=Math.max(0,.9-k/16);g.drawImage(NI(d.im,.45),0,r0,d.im.width,Math.max(.5,r1-r0),(xa1+xa2)/2,y2,((xb1-xa1)+(xb2-xa2))/2,y1-y2+.6);g.globalAlpha=1}
function putDec(i0,len,im,xa,xb){for(let j=0;j<len;j++){const s=segs[i0+j];if(!s||s.cw||s.g)continue;const f=j/len;(s.dec=s.dec||[]).push({im,xa,xb,r0:1-(f+1/len),r1:1-f})}}
/* mobilier parisien */
const PLAMP=plampXL(),
BOLL=mk(5,14,x=>{fr(x,1,2,3,12,"#4a3a2c");fr(x,0,1,5,2,"#4a3a2c");fr(x,1,6,3,1,"#c8a860");fr(x,1,2,1,12,"#6a5440")}),
BARR=mk(36,14,x=>{fr(x,0,0,2,14,"#8a9098");fr(x,34,0,2,14,"#8a9098");fr(x,0,1,36,2,"#a8aeb6");fr(x,0,9,36,2,"#a8aeb6");for(let k=4;k<34;k+=4)fr(x,k,3,1,6,"#8a9098")}),
KIOSK=mk(40,60,x=>{fr(x,4,18,32,40,"#2a5a3e");fr(x,6,22,28,26,"#e8e0c8");for(let k=0;k<4;k++){fr(x,7+k*7,24,6,9,["#c03030","#3060b0","#e0b030","#30a050"][k]);fr(x,7+k*7,35,6,9,["#e0e0e0","#c06030","#5040a0","#c03060"][k])}
po(x,[[2,18],[38,18],[32,8],[8,8]],"#2a5a3e");x.fillStyle="#2a5a3e";x.beginPath();x.arc(20,8,8,Math.PI,0);x.fill();fr(x,19,0,2,2,"#d8b040");fr(x,4,16,32,2,"#d8b040");fr(x,4,56,32,4,"#1e4630")}),
SHELT=mk(64,40,x=>{fr(x,0,0,64,3,"#4a4e56");fr(x,1,3,2,37,"#5a5e66");fr(x,61,3,2,37,"#5a5e66");x.fillStyle="rgba(190,215,235,.45)";x.fillRect(3,3,40,30);fr(x,44,4,16,32,"#f4f0e0");fr(x,46,6,12,28,"#3a78c0");fr(x,47,8,10,10,"#e8c060");fr(x,47,22,10,3,"#fff");fr(x,6,28,34,3,"#5a5e66");fr(x,6,31,2,9,"#5a5e66");fr(x,38,31,2,9,"#5a5e66")}),
CLOUDS=(()=>{const c=cvs(960*2,160),x=c.getContext("2d");for(let i=0;i<14;i++){const cx=hs(i*7+1)*1920,cy=30+hs(i*7+2)*90,r=20+hs(i*7+3)*40;for(let k=0;k<7;k++){const px=cx+(hs(i*13+k)-.5)*r*3,py=cy+(hs(i*17+k)-.5)*r*.6,pr=r*(.5+hs(i*19+k)*.6);x.fillStyle="rgba(255,255,255,.85)";x.beginPath();x.arc(px,py,pr,0,7);x.fill();x.fillStyle="rgba(210,225,240,.7)";x.beginPath();x.arc(px,py+pr*.45,pr*.8,0,Math.PI);x.fill()}}return c})();

/* ===== Voitures jouables ===== */
const CARS=[
{n:"Fennec GTi V6",nm:"FENNEC V6",sub:"2.8 V6 • 174 ch • 1 250 kg",vmax:228,acc:17,grip:6.4,steer:1,dmg:.8,turbo:0,s:[5,3,3,5],u:1.7733,col:"#1d4a35",o:{col:"#1d4a35",bw:44,cw:36,wh:8,tl:[10,6,14],amb:1,badge:"vw",vr6:1,exh:1,rim:"#b8bcc4"}},
{n:"Cyclone 16S",nm:"CYCLONE 16S",sub:"2.0 16V • 150 ch • 980 kg",vmax:212,acc:16.5,grip:7.6,steer:1.12,dmg:1,turbo:0,s:[4,3,5,3],u:1.7733,col:"#1f4fb4",o:{col:"#1f4fb4",bw:42,cw:34,wh:7,tl:[6,10,14],rim:"#d9a640",badge:"wil"}},
{n:"Furia Turbo",nm:"FURIA TURBO",sub:"1.4 turbo • 160 ch • moteur central",vmax:200,acc:19,grip:5,steer:1,dmg:1.15,turbo:1,s:[3,5,2,2],u:1.7733,col:"#d71920",o:{col:"#d71920",bw:42,cw:30,wh:5,tl:[5,4,16],flare:1,tw:7,scoop:1,bump:"#15151d"}},
{n:"Super-break Lynx GT",nm:"LYNX GT BREAK",sub:"4.0 V8 biturbo • 600 ch • 4 roues motrices",vmax:280,acc:22,grip:7.8,steer:.95,dmg:.85,turbo:0,s:[5,4,5,4],u:1.7733,col:"#5a6068"},
{n:"Hypercar Vortex",nm:"VORTEX HYPERCAR",sub:"V6 hybride • 1 200 ch • carbone",vmax:330,acc:27,grip:8.2,steer:1.05,dmg:1.3,turbo:0,s:[5,5,5,1],u:1.7733,col:"#c81414"}];
CARS[0].mk=(b,c)=>MKX>=6?golfHD(b,c):golf(b,c);CARS[1].mk=(b,c)=>hb({col:c||"#1f4fb4",rim:"#e0b040",wil:1,h1:"#3a2418",h2:"#d8b060"},b);CARS[2].mk=r5;CARS[3].mk=wagon;CARS[4].mk=hyper;
/* ===== Nouvelles voitures : électrique, SUV, 4x4 (sprites, compteurs, moteur) ===== */
function evcar(brk,col){return mk(66,46,x=>{const c=col||"#e8e8ec";tyre(x,2,32,11,13,"#9aa0aa");tyre(x,53,32,11,13,"#9aa0aa");
 bodyP(x,[[17,4],[49,4],[55,8],[59,15],[64,19],[64,34],[2,34],[2,19],[7,15],[11,8]],c,4,34);
 glass(x,[[16,6],[50,6],[56,15],[10,15]],[[17,7],[49,7],[55,14],[11,14]]);fr(x,14,4,38,2,"#101016");head(x,25,9,"#3a2418");po(x,[[18,8],[27,8],[21,13],[14,13]],"rgba(160,200,250,.3)");
 fr(x,4,17,58,4,"#1a0a0c");fr(x,5,18,56,2,brk?"#ff5040":"#c81414");fr(x,5,18,56,1,"rgba(255,200,190,.8)");if(brk){x.fillStyle="rgba(255,70,50,.4)";x.fillRect(3,16,60,7)}
 fr(x,29,22,8,3,"#c8ccd4");fr(x,31,23,4,1,"#2ab0ff");plate(x,33,25,null);fr(x,2,30,62,1,sh(c,-.35));bumper(x,3,31,60,4,sh(c,-.15));fr(x,16,35,34,3,"#0c0c10");for(let i=0;i<6;i++)fr(x,18+i*5,35,1,3,"#2a2a32")})}
function suvcar(brk,col){return mk(68,56,x=>{const c=col||"#2a3a4a";tyre(x,2,40,13,15,"#b4b8c2");tyre(x,53,40,13,15,"#b4b8c2");
 fr(x,12,1,2,4,"#2a2a30");fr(x,54,1,2,4,"#2a2a30");fr(x,12,1,44,1,"#3a3a42");
 bodyP(x,[[13,4],[55,4],[59,8],[62,20],[66,24],[66,44],[2,44],[2,24],[6,20],[9,8]],c,4,44);
 glass(x,[[12,8],[56,8],[59,19],[9,19]],[[13,9],[55,9],[58,18],[10,18]]);head(x,26,11,"#2a1a10");head(x,42,11,"#7a4a2a");po(x,[[15,10],[24,10],[18,17],[12,17]],"rgba(160,200,250,.3)");fr(x,30,9,8,1,brk?"#ff4a3a":"#5a1018");
 tail(x,4,22,12,8,brk,1);tail(x,52,22,12,8,brk,-1);fr(x,16,24,36,2,sh(c,-.3));fr(x,30,27,8,3,"#c8ccd4");plate(x,34,31,null);
 fr(x,2,37,64,1,sh(c,-.4));bumper(x,3,38,62,6,"#1a1a20");fr(x,14,42,40,3,"#8a8e98");fr(x,14,42,40,1,"#c8ccd4");for(const e of[8,56])fr(x,e,44,4,2,"#b8bcc4")})}
function offroad(brk,col){return mk(70,62,x=>{const c=col||"#3a4a32";tyre(x,1,44,15,17,"#2a2a30");tyre(x,54,44,15,17,"#2a2a30");for(const e of[2,55])for(let i=0;i<5;i++)fr(x,e,46+i*3,13,1,"#0a0a0e");
 fr(x,8,0,54,2,"#1a1a20");for(let i=0;i<6;i++)fr(x,10+i*10,0,2,4,"#1a1a20");
 bodyP(x,[[8,4],[62,4],[64,7],[64,48],[6,48],[6,7]],c,4,48);
 glass(x,[[11,8],[59,8],[59,21],[11,21]],[[12,9],[58,9],[58,20],[12,20]]);head(x,26,12,"#15110e");head(x,44,12,"#3a2418");po(x,[[14,10],[22,10],[17,19],[12,19]],"rgba(160,200,250,.3)");
 x.fillStyle="#15151b";x.beginPath();x.arc(35,33,10,0,7);x.fill();x.fillStyle="#2a2a32";x.beginPath();x.arc(35,33,8,0,7);x.fill();x.fillStyle="#9aa0aa";x.beginPath();x.arc(35,33,4,0,7);x.fill();fr(x,25,32,20,2,sh(c,-.3));x.fillStyle=sh(c,-.1);x.beginPath();x.arc(35,33,6,0,7);x.fill();fr(x,33,31,4,4,"#c8ccd4");
 tail(x,8,24,6,14,brk,1);tail(x,56,24,6,14,brk,-1);fr(x,6,40,58,1,sh(c,-.4));plate(x,35,44,null);
 fr(x,4,47,62,6,"#2a2a30");fr(x,4,47,62,1,"#5a5e68");fr(x,32,51,6,3,"#9aa0aa");for(const e of[8,58])fr(x,e,48,4,3,"#ff8a20")})}
CARS.push(
 {n:"Éclair EV",nm:"ÉCLAIR EV",sub:"Électrique • 2 moteurs • 480 ch",vmax:225,acc:26,grip:7.4,steer:1.05,dmg:.95,turbo:0,s:[4,5,4,3],u:1.7733,col:"#e8e8ec"},
 {n:"Atlas SUV",nm:"ATLAS SUV",sub:"2.0 hybride • 225 ch • 7 places",vmax:205,acc:15,grip:6.2,steer:.92,dmg:.7,turbo:1,s:[3,3,3,5],u:1.7733,col:"#2a3a4a"},
 {n:"Raptor 1100R",nm:"RAPTOR 1100R",sub:"4 cyl. 1100 cm³ • 155 ch • 230 kg",vmax:255,acc:31,grip:6.1,steer:1.3,dmg:1.6,turbo:0,moto:1,s:[5,5,3,1],u:1.7733,col:"#1f4fb4"});
CARS[5].mk=evcar;CARS[6].mk=suvcar;CARS[7].mk=motoRear;{const HDM={1:clioXL,2:r5XL,3:lynxXL,4:hyperXL,5:evXL,6:suvXL,7:motoXL};for(const k in HDM){const lo=CARS[k].mk,hi=HDM[k];CARS[k].mk=(b,c)=>{const o_=MKX;MKX=CXS;try{return hi(b,c)}finally{MKX=o_}}}CARS[0].mk=(b,c)=>{const o_=MKX;MKX=6;try{return golfXL(b,c)}finally{MKX=o_}}}
const POLP=[[policeXL(0,0),policeXL(0,1)],[policeXL(1,0),policeXL(1,1)]];
CARS.push({n:"Interceptor Police",nm:"POLICE",sub:"Véhicule d’intervention",vmax:250,acc:24,grip:7.8,steer:1.08,dmg:.45,turbo:0,s:[5,5,5,5],u:1.7733,col:"#f2f2ee",hid:1});
CARS[CARS.length-1].mk=(b)=>policeXL(0,b);
const PCI=CARS.length-1;CARS.push({n:"Bison V8",nm:"BISON V8",sub:"5.7 V8 • 450 ch • propulsion",vmax:262,acc:23.5,grip:5.7,steer:.96,dmg:.75,turbo:0,s:[5,4,2,4],u:1.7733,col:"#e86a10",mk:(b,c)=>CARS[3].mk(b,c)},{n:"Katana RS",nm:"KATANA RS",sub:"2.6 biturbo • 320 ch • 4 roues motrices",vmax:252,acc:22.5,grip:8,steer:1.1,dmg:1,turbo:1,s:[4,4,5,3],u:1.7733,col:"#9aa0a8",mk:(b,c)=>CARS[1].mk(b,c)},{n:"Frelon 560",nm:"FRELON 560",sub:"Maxi-scooter • 47 ch • se faufile partout",vmax:178,acc:25,grip:6.4,steer:1.35,dmg:1.5,turbo:0,moto:1,s:[2,4,4,1],u:1.7733,col:"#111116",mk:(b,c)=>CARS[7].mk(b,c)});


function wagon(brk,col){return mk(66,50,x=>{const c=col||"#5a6068";tyre(x,2,35,12,14,"#3a3a42");tyre(x,52,35,12,14,"#3a3a42");
fr(x,12,1,4,2,"#15151b");fr(x,50,1,4,2,"#15151b");fr(x,12,1,42,1,"#15151b");
bodyP(x,[[15,3],[51,3],[55,6],[58,17],[64,21],[64,38],[2,38],[2,21],[8,17],[11,6]],c,3,38);fr(x,14,3,38,2,"#15151b");
glass(x,[[14,6],[52,6],[55,17],[11,17]],[[15,7],[51,7],[54,16],[12,16]]);head(x,25,9,"#3a2418");po(x,[[17,8],[26,8],[20,15],[13,15]],"rgba(160,200,250,.28)");
fr(x,4,19,58,4,"#2a0b0d");fr(x,5,20,56,2,brk?"#ff5040":"#9a0e18");fr(x,5,20,56,1,"rgba(255,200,190,.7)");tail(x,4,18,13,7,brk,1);tail(x,49,18,13,7,brk,-1);
fr(x,29,24,8,2,"#c8ccd4");plate(x,33,27,null);fr(x,2,31,62,1,sh(c,-.4));bumper(x,3,32,60,6,"#18181e");
fr(x,16,38,34,4,"#0c0c10");for(let i=0;i<8;i++)fr(x,18+i*4,39,2,2,"#2a2a32");for(const e of[6,52]){fr(x,e,35,8,4,"#0c0c10");fr(x,e+1,36,6,2,"#b8bcc4");fr(x,e+2,36,4,2,"#2a2a30")}})}
function hyper(brk,col){return mk(70,42,x=>{const c=col||"#c81414";tyre(x,1,28,13,13,"#3a3a42");tyre(x,56,28,13,13,"#3a3a42");
fr(x,22,4,2,6,"#1a1a20");fr(x,46,4,2,6,"#1a1a20");fr(x,6,1,58,4,"#15151b");fr(x,6,1,58,1,"#3a3a46");fr(x,6,4,58,1,sh(c,-.2));
bodyP(x,[[24,8],[46,8],[52,12],[66,17],[69,22],[69,32],[1,32],[1,22],[4,17],[18,12]],c,8,32);
glass(x,[[26,10],[44,10],[47,15],[23,15]],[[27,11],[43,11],[46,14],[24,14]]);head2(x,35,10,"#222");
fr(x,3,19,10,6,"#0c0c10");fr(x,57,19,10,6,"#0c0c10");for(let i=0;i<3;i++){fr(x,4,20+i*2,8,1,"#2c2c36");fr(x,58,20+i*2,8,1,"#2c2c36")}
for(const lx of[12,44]){fr(x,lx-1,17,16,4,"#2a0b0d");fr(x,lx,18,14,2,brk?"#ff5040":"#d01818");fr(x,lx,18,14,1,"#ffb0a0")}
fr(x,14,21,42,7,"#101016");for(let yy=22;yy<27;yy+=2)for(let xx=15;xx<55;xx+=2)fr(x,xx+((yy>>1)&1),yy,1,1,"#2c2c36");
fr(x,31,23,8,4,"#2a2a30");fr(x,32,24,6,2,"#b8bcc4");plate(x,35,28,null);fr(x,8,32,54,4,"#0c0c10");for(let i=0;i<7;i++)fr(x,12+i*7,32,1,4,"#3a3a46")})}
const PAL=["#111116","#f2f2ee","#9aa0a8","#5a6068","#c81414","#1f4fb4","#1d4a35","#e0b020","#e86a10","#6a2a8a"];
CARS.forEach(c=>{c.cols=[c.col].concat(PAL.filter(k=>k!=c.col)).slice(0,10)});
const PCOL=CARS.map((c,i)=>{try{const v=localStorage.getItem("prCol"+i);if(v&&c.cols.includes(v))return v}catch(e){}return c.col});
const PSP=CARS.map((c,i)=>[c.mk(0,PCOL[i]),c.mk(1,PCOL[i])]);

/* ===== Moto sportive (type GSX-R 1100, nom inventé) : sprite arrière, vue de face, cockpit ===== */
function motoRear(brk,col){return mk(34,58,x=>{const c=col||"#1f4fb4",m=17;
 /* pneu arrière */fr(x,m-5,40,10,16,"#15151b");fr(x,m-5,40,1,16,"#3a3a46");for(let i=42;i<54;i+=3)fr(x,m-4,i,8,1,"#24242c");fr(x,m-4,54,8,2,"#08080c");
 /* bras oscillant + silencieux */fr(x,m-8,38,16,3,"#2a2a32");fr(x,m+6,32,6,10,"#8a8e98");fr(x,m+6,32,6,2,"#c8ccd4");fr(x,m+7,40,4,2,"#2a2a32");
 /* coque arrière + feu */bodyP(x,[[m-9,26],[m+9,26],[m+7,36],[m-7,36]],c,26,36);fr(x,m-6,30,12,3,"#2a0b0d");fr(x,m-5,30.6,10,1.8,brk?"#ff5040":"#c81414");if(brk){x.fillStyle="rgba(255,70,50,.45)";x.fillRect(m-8,28,16,7)}
 fr(x,m-3,34,6,3,"#f4f4f0");fr(x,m-3,34,1,3,"#2b4aa8");fr(x,m-11,31,3,2,"#e0a020");fr(x,m+8,31,3,2,"#e0a020");
 /* pilote : jambes, dos, bras, casque */fr(x,m-11,24,5,10,"#1a1a20");fr(x,m+6,24,5,10,"#1a1a20");fr(x,m-12,33,5,3,"#0c0c10");fr(x,m+7,33,5,3,"#0c0c10");
 bodyP(x,[[m-8,8],[m+8,8],[m+10,24],[m-10,24]],"#1c1c22",8,24);fr(x,m-8,12,16,2,c);fr(x,m-1,9,2,14,"#2a2a32");
 fr(x,m-13,12,5,6,"#1c1c22");fr(x,m+8,12,5,6,"#1c1c22");fr(x,m-15,16,4,4,"#0c0c10");fr(x,m+11,16,4,4,"#0c0c10");
 x.fillStyle="#15151b";x.beginPath();x.ellipse(m,5.5,6,6,0,0,7);x.fill();x.fillStyle=c;x.beginPath();x.ellipse(m,5,5.2,5.2,0,0,7);x.fill();fr(x,m-5,6,10,1.2,"#f4f4f0");fr(x,m-2,1,4,1,"rgba(255,255,255,.5)");
 /* rétros */fr(x,m-17,13,4,2,"#15151b");fr(x,m+13,13,4,2,"#15151b")})}
function motoFront(i,col,cl){const c=col||CARS[i].col;return mk(40,60,x=>{const m=20;
 fr(x,m-4,44,8,15,"#15151b");fr(x,m-3,45,1,13,"#3a3a46");fr(x,m-6,40,2,10,"#c8ccd4");fr(x,m+4,40,2,10,"#c8ccd4");fr(x,m-7,38,14,3,c);
 bodyP(x,[[m-10,22],[m+10,22],[m+12,36],[m+5,42],[m-5,42],[m-12,36]],c,22,42);fr(x,m-7,31,5,4,"#fff6d8");fr(x,m+2,31,5,4,"#fff6d8");fr(x,m-7,31,5,1,"#fff");fr(x,m-1,30,2,6,"#15151b");
 fr(x,m-6,20,12,4,"rgba(60,80,110,.7)");fr(x,m-18,22,8,3,"#15151b");fr(x,m+10,22,8,3,"#15151b");fr(x,m-19,21,4,3,"#0c0c10");fr(x,m+15,21,4,3,"#0c0c10");
 if(cl){x.fillStyle="#2a2a32";x.beginPath();x.ellipse(m+6,6,4.6,4.6,0,0,7);x.fill();fr(x,m+3,5,6,3,"#3a5a8a")}
 bodyP(x,[[m-7,10],[m+7,10],[m+9,22],[m-9,22]],"#1c1c22",10,22);fr(x,m-7,12,14,2,c);
 x.fillStyle="#15151b";x.beginPath();x.ellipse(m,5.5,6.2,6.2,0,0,7);x.fill();x.fillStyle=c;x.beginPath();x.ellipse(m,5,5.4,5.4,0,0,7);x.fill();
 fr(x,m-4,3.6,8,5.6,"#e2b48e");fr(x,m-4,6.4,8,3,"#16110d");fr(x,m-3,4,2,1,"#111");fr(x,m+1,4,2,1,"#111");fr(x,m-4,2.4,8,1.2,"#15151b");
 fr(x,m-6,46,12,5,"#f4f4f0");fr(x,m-6,46,1.6,5,"#2b4aa8");pf(x,"RX-1100",m+.8,50,"#111",3)})}
const GS={};function pf(x,t,cx,y,col,sz,al){x.font=sz+"px 'Press Start 2P',monospace";x.textAlign=al||"center";x.fillStyle=col;x.fillText(t,cx,y)}
function gantry(sign,d){const k=sign.join("|")+d;return GS[k]||(GS[k]=mk(196,100,x=>{
fr(x,3,10,6,90,"#868a95");fr(x,3,10,2,90,"#a8acb7");fr(x,187,10,6,90,"#868a95");fr(x,187,10,2,90,"#a8acb7");
fr(x,0,7,196,5,"#9ea2ad");fr(x,0,7,196,1,"#c8ccd4");fr(x,0,11,196,1,"#6a6e79");
const V=[["VITESSE","50 KM/H"],["BON","TRAJET"],["TRAFIC","FLUIDE"],["RADARS","FREQUENTS"],["DISTANCES","DE SECURITE"]][Math.floor(hs(k.length*7+d.length)*5)];
fr(x,10,13,58,26,"#2a2a32");fr(x,11,14,56,24,"#08080c");pf(x,V[0],39,25,"#ffa726",Math.min(8,Math.floor(54/V[0].length)));pf(x,V[1],39,35,"#ffa726",Math.min(8,Math.floor(54/V[1].length)));
const refs=sign.filter(t=>/^[AND] ?\d/.test(t)).map(t=>t.replace(/ /,"")),dests=sign.filter(t=>!/^[AND] ?\d/.test(t)).map(NORM).slice(0,3),major=refs.some(r=>/^[AN]/.test(r));
const X0=72,PW=118;let y=13;
fr(x,X0+PW-34,y,34,10,"#4a4e59");fr(x,X0+PW-33,y+1,32,8,"#f4f4f0");pf(x,d.toLowerCase().replace(" ",""),X0+PW-17,y+9,"#15151b",7);
let rx=X0;for(const r of refs.slice(0,2)){const w=r.length*7+6,bg=r[0]=="A"?"#1f4fb4":r[0]=="N"?"#c81e1e":"#f2c230",fg=r[0]=="D"?"#15151b":"#f4f4f0";fr(x,rx,y,w,10,"#2a2a32");fr(x,rx+1,y+1,w-2,8,bg);pf(x,r,rx+w/2,y+9,fg,7);rx+=w+2}
y+=11;for(const t of dests){const isP=/^PTE /.test(t),bg=isP||!major?"#f4f4f0":"#1f7a3a",fg=isP||!major?"#15151b":"#f4f4f0",sz=Math.min(8,Math.floor((PW-6)/t.length));fr(x,X0,y,PW,12,"#4a4e59");fr(x,X0+1,y+1,PW-2,10,bg);pf(x,t,X0+PW/2,y+10,fg,sz);y+=12}signSheen(x,[[X0,13,PW,y-13],[10,13,58,26]])}))}
/* ===== Voies rapides : périphérique et A1 ===== */
/* ===== Portiques autoroute (modèle français : bleu direction, blanc sortie) ===== */
const HG={};
function plane(x,cx,cy,col){x.fillStyle=col;x.fillRect(cx-1,cy-4,2,9);x.fillRect(cx-5,cy-1,10,2);x.fillRect(cx-2,cy+3,4,1);x.fillRect(cx-3,cy-2,6,1)}
function dArrow(x,cx,y,col){x.fillStyle=col;x.fillRect(cx-1,y,3,6);x.beginPath();x.moveTo(cx-4,y+5);x.lineTo(cx+5,y+5);x.lineTo(cx+.5,y+10);x.closePath();x.fill()}
function drArrow(x,cx,y,col){x.save();x.translate(cx,y+5);x.rotate(-.6);dArrow(x,0,-5,col);x.restore()}
function signTxt(x,t,cx,y,col,maxw){const ap=t.startsWith("✈");if(ap)t=t.replace(/^✈\s*/,"");const s=Math.max(4,Math.min(7,Math.floor((maxw-(ap?12:0))/t.length)));if(ap){const tw=t.length*s;plane(x,cx-tw/2-6,y-s/2,col);pf(x,t,cx+5,y,col,s)}else pf(x,t,cx,y,col,s)}
function hg(main,o,d){const k=main.dests.join()+"|"+o.sign.join()+"|"+o.no+"|"+d;if(HG[k])return HG[k];return HG[k]=mk(300,112,x=>{
fr(x,6,10,9,102,"#aaa59a");fr(x,6,10,3,102,"#c8c3b8");fr(x,285,10,9,102,"#aaa59a");fr(x,285,10,3,102,"#c8c3b8");fr(x,0,16,300,6,"#8a8e96");fr(x,0,16,300,1,"#b8bcc4");fr(x,0,21,300,1,"#5a5e66");
/* panneau bleu : direction principale */
const bx=22,bw=150,by=26,bh=62;let cx=bx+bw/2-((main.badges.length*24)/2)+12;
for(const [t,c] of main.badges){fr(x,cx-11,by-11,22,10,"#f4f4f0");fr(x,cx-10,by-10,20,8,c);pf(x,t,cx,by-3,"#f4f4f0",5);cx+=24}
fr(x,bx,by,bw,bh,"#f4f4f0");fr(x,bx+1,by+1,bw-2,bh-2,"#1f4fb4");fr(x,bx+3,by+3,bw-6,bh-6,"#1f4fb4");
main.dests.slice(0,2).forEach((t,i)=>signTxt(x,t,bx+bw/2,by+14+i*12,"#f4f4f0",bw-12));
fr(x,bx+3,by+33,bw-6,1,"#f4f4f0");if(main.sub)signTxt(x,main.sub,bx+bw/2,by+43,"#f4f4f0",bw-12);
const nl=main.lanes||3;for(let i=0;i<nl;i++)dArrow(x,bx+bw*(i+.5)/nl,by+bh-13,"#f4f4f0");
/* panneau blanc : la sortie */
const wx=180,ww=102,wy=by+4,refs=o.sign.filter(t=>/^[AND] ?\d/.test(t)),dests=o.sign.filter(t=>!/^[AND] ?\d/.test(t)).map(NORM).slice(0,2);
for(const r of refs.slice(0,1)){const t=r.replace(" ",""),w=t.length*6+6,c=r[0]=="A"?"#c81e1e":r[0]=="N"?"#c81e1e":"#f2b02a",fc=r[0]=="D"?"#15151b":"#f4f4f0";fr(x,wx+ww-w-2,wy-11,w,10,"#2a2a32");fr(x,wx+ww-w-1,wy-10,w-2,8,c);pf(x,t,wx+ww-w/2-2,wy-3,fc,6)}
const wh=50;fr(x,wx,wy,ww,wh,"#4a4e59");fr(x,wx+1,wy+1,ww-2,wh-2,"#f4f4f0");fr(x,wx+3,wy+3,ww-6,wh-6,"#f4f4f0");
dests.forEach((t,i)=>signTxt(x,t,wx+ww/2,wy+13+i*11,"#15151b",ww-10));
const ny=wy+wh-14;if(o.no){x.strokeStyle="#15151b";x.lineWidth=1.2;x.beginPath();x.roundRect?x.roundRect(wx+8,ny,30,10,5):x.rect(wx+8,ny,30,10);x.stroke();pf(x,"N°"+o.no,wx+23,ny+8,"#15151b",5)}
if(d=="200 M")drArrow(x,wx+ww-18,ny-1,"#15151b");else pf(x,d.toLowerCase().replace(" ",""),wx+ww-24,ny+8,"#15151b",6);signSheen(x,[[bx,by,bw,bh],[wx,wy,ww,wh]])})}
function hgT(main,o,d){const k="T"+main.dests.join()+o.sign.join()+d;if(HG[k])return HG[k];const src=hg(main,o,d),c=document.createElement("canvas");c.width=src.width;c.height=Math.round(src.height*.82);const x=c.getContext("2d");x.imageSmoothingEnabled=false;x.drawImage(src,0,0);x.clearRect(0,0,c.width,src.height*.2*0);return HG[k]=c}
const CUSH=mk(44,26,x=>{fr(x,2,4,40,20,"#15151b");for(let i=0;i<10;i++){po(x,[[2+i*8,4],[6+i*8,4],[-2+i*8,24],[-6+i*8,24]],"#f2c230")}fr(x,0,2,44,3,"#c8ccd4");fr(x,0,22,44,4,"#3a3a42");fr(x,20,0,4,4,"#ff7a20")});
const NSG={};function noseSign(name){const k=name;if(NSG[k])return NSG[k];return NSG[k]=mk(80,58,x=>{fr(x,38,26,4,32,"#868a95");fr(x,4,2,72,26,"#4a4e59");fr(x,5,3,70,24,"#f4f4f0");
const t=NORM(name).slice(0,14);pf(x,t,40,15,"#15151b",Math.min(8,Math.floor(66/t.length)));po(x,[[58,19],[68,19],[68,25]],"#15151b");po(x,[[58,19],[66,25],[62,25]],"#15151b");pf(x,"SORTIE",34,24,"#1f4fb4",6)})}
function gantryT(sign,d){const k="T"+sign.join("|")+d;if(GS[k])return GS[k];const src=gantry(sign,d),c=document.createElement("canvas");c.width=src.width;c.height=Math.round(src.height*.62);const x=c.getContext("2d");x.imageSmoothingEnabled=false;x.drawImage(src,0,0);x.fillStyle="#4a4e59";for(const px of[.3,.7])x.fillRect(Math.round(src.width*px),0,2*(src._s||3),Math.round(src.height*.14));return GS[k]=c}
const LIMS={};function limSign(n){return LIMS[n]||(LIMS[n]=mk(24,48,x=>{fr(x,11,20,3,28,"#6a6e78");x.fillStyle="#d01818";x.beginPath();x.arc(12,11,11,0,7);x.fill();x.fillStyle="#f4f4f0";x.beginPath();x.arc(12,11,8,0,7);x.fill();x.fillStyle="#15151b";x.font="bold "+(n>99?6:8)+"px monospace";x.textAlign="center";x.fillText(String(n),12,14)}))}
const STADE=mk(220,70,x=>{x.fillStyle="#5a6068";x.beginPath();x.ellipse(110,52,108,18,0,0,7);x.fill();for(let i=0;i<22;i++){fr(x,6+i*10,26,3,28,"#c8ccd4")}x.fillStyle="#e8ecf0";x.beginPath();x.ellipse(110,28,108,14,0,0,7);x.fill();x.fillStyle="#9aa0aa";x.beginPath();x.ellipse(110,28,88,9,0,0,7);x.fill();x.fillStyle="#2a6a3a";x.beginPath();x.ellipse(110,29,70,6,0,0,7);x.fill();for(let i=0;i<18;i++)fr(x,12+i*11.5,20,2,10,"#d8dce2")});
const HANGAR=mk(120,46,x=>{x.fillStyle="#8a9098";x.beginPath();x.moveTo(0,46);x.lineTo(0,16);x.quadraticCurveTo(60,-6,120,16);x.lineTo(120,46);x.fill();for(let i=4;i<120;i+=6)fr(x,i,14,1,32,"#7a8088");fr(x,30,24,60,22,"#5a6068");for(let i=0;i<6;i++)fr(x,32+i*10,26,8,20,"#6a7078")});
const WARE=mk(140,40,x=>{fr(x,0,8,140,32,"#c8ccd0");fr(x,0,8,140,3,"#9aa0a8");for(let i=0;i<140;i+=4)fr(x,i,11,1,29,"#b4b8bc");fr(x,10,24,26,16,"#5a6068");fr(x,46,24,26,16,"#5a6068");fr(x,90,16,40,6,"#2a6aaa");fr(x,0,0,140,8,"#a8acb0")});
const TOWER=mk(30,120,x=>{fr(x,11,30,8,90,"#d8dce2");fr(x,13,30,2,90,"#f0f2f4");x.fillStyle="#d8dce2";x.beginPath();x.moveTo(2,30);x.lineTo(28,30);x.lineTo(24,14);x.lineTo(6,14);x.fill();fr(x,6,16,18,8,"#2a3a5a");fr(x,13,4,4,10,"#c8ccd4");fr(x,14,0,2,4,"#d01818")});
const PYLON=mk(40,110,x=>{x.strokeStyle="#7a7e88";x.lineWidth=1.5;x.beginPath();x.moveTo(8,110);x.lineTo(18,10);x.lineTo(22,10);x.lineTo(32,110);x.moveTo(10,90);x.lineTo(30,90);x.moveTo(12,60);x.lineTo(28,60);x.moveTo(14,30);x.lineTo(26,30);x.moveTo(10,90);x.lineTo(28,60);x.moveTo(30,90);x.lineTo(12,60);x.stroke();fr(x,0,18,40,2,"#7a7e88");fr(x,4,28,32,2,"#7a7e88")});
const PLANE=(()=>{const c=document.createElement("canvas");c.width=180;c.height=60;const x=c.getContext("2d");x.fillStyle="#e8ecf2";x.beginPath();x.ellipse(90,30,70,9,0,0,7);x.fill();x.fillStyle="#c8ccd4";x.beginPath();x.moveTo(80,30);x.lineTo(40,58);x.lineTo(56,58);x.lineTo(108,30);x.fill();x.beginPath();x.moveTo(80,28);x.lineTo(46,4);x.lineTo(58,4);x.lineTo(106,28);x.fill();x.beginPath();x.moveTo(150,26);x.lineTo(166,4);x.lineTo(172,4);x.lineTo(166,28);x.fill();x.fillStyle="#2a4a8a";for(let i=0;i<14;i++)x.fillRect(40+i*7,27,3,2);x.fillStyle="#1f4fb4";x.fillRect(150,6,18,6);return c})();

/* ===== Portiques v3 : structure (poteaux + poutre) à la largeur de la chaussée, panneaux à taille fixe ===== */
const GST={},GPN={};
function gStr(span,hw){const wp=Math.max(40,Math.round(span*RW/14)),hp=Math.round(hw/14),k=wp+"x"+hp;return GST[k]||(GST[k]=mk(wp,hp,gStrXL(wp,hp),x=>{
 const post=(px)=>{fr(x,px,4,7,hp-4,"#8a8e98");fr(x,px,4,2,hp-4,"#b4b8c2");fr(x,px+5,4,2,hp-4,"#6a6e78");fr(x,px-2,hp-3,11,3,"#6a6e78")};
 post(1);post(wp-8);fr(x,0,2,wp,4,"#9ea2ad");fr(x,0,2,wp,1,"#c8ccd4");fr(x,0,10,wp,3,"#8a8e98");fr(x,0,12,wp,1,"#5a5e66");
 x.strokeStyle="#7e828c";x.lineWidth=1;x.beginPath();for(let i=4;i<wp-6;i+=8){x.moveTo(i,6);x.lineTo(i+4,10);x.lineTo(i+8,6)}x.stroke()}))}
function crop(src,x0,y0,x1,y1,key){if(GPN[key])return GPN[key];const W0=src.width/ (src._bw||1),c=document.createElement("canvas"),f=src.width/src._lw;c.width=Math.round((x1-x0)*f);c.height=Math.round((y1-y0)*f);const x=c.getContext("2d");x.imageSmoothingEnabled=false;x.drawImage(src,-x0*f,-y0*f);return GPN[key]=c}
function gantryP(sign,d){const s=gantry(sign,d);s._lw=196;return crop(s,9,10.5,192,63,"P"+sign.join("|")+d)}
function hgP(main,o,d){const s=hg(main,o,d);s._lw=300;return crop(s,17,3,285,91,"H"+main.dests.join()+"|"+o.sign.join()+"|"+o.no+"|"+d)}
const GCL=760;
function wxSky(){if(WX==1){g.fillStyle=NIGHT?"rgba(6,8,14,.55)":"rgba(92,100,114,.68)";g.fillRect(0,0,W,HZ)}else if(WX==2){g.fillStyle=NIGHT?"rgba(28,32,44,.85)":"rgba(196,200,206,.82)";g.fillRect(0,0,W,HZ)}}

/* ===== Piétons détaillés (14 x 36), version parapluie sous la pluie ===== */
function pedDraw(x,t,umb){x.translate(0,4);const sk=t.sk,P=(a,b,w,h,c)=>fr(x,a,b,w,h,c),dk=c=>sh(c,-.28),lt=c=>sh(c,.22),y0=t.kid?10:0,s=t.kid?.72:1;
 const Y=v=>y0+v*s;
 /* jambes + chaussures */const lg=t.legs;if(t.skirt){P(4,Y(20),6,Y(27)-Y(20),t.skirt);P(4,Y(20),1,Y(27)-Y(20),dk(t.skirt));P(5,Y(27),1.6,Y(33)-Y(27),sk);P(7.4,Y(27),1.6,Y(33)-Y(27),sk)}else{P(4.5,Y(20),2.2,Y(33)-Y(20),lg);P(7.3,Y(20),2.2,Y(33)-Y(20),lg);P(4.5,Y(20),.7,Y(33)-Y(20),dk(lg));P(9,Y(20),.5,Y(33)-Y(20),lt(lg))}
 P(4,Y(33),3,1.8,t.shoe);P(7,Y(33),3,1.8,t.shoe);
 /* buste */const tp=t.top;P(3.5,Y(10),7,Y(20.5)-Y(10),tp);P(3.5,Y(10),1.3,Y(20.5)-Y(10),dk(tp));P(9.2,Y(10),1.3,Y(20.5)-Y(10),lt(tp));
 if(t.coat){P(3.2,Y(10),7.6,Y(25)-Y(10),t.coat);P(3.2,Y(10),1.3,Y(25)-Y(10),dk(t.coat));P(6.7,Y(11),.6,Y(25)-Y(11),dk(t.coat));P(6,Y(17),2,.8,dk(t.coat))}
 if(t.tie){P(6.5,Y(10),1,Y(17)-Y(10),"#f4f4f0");P(6.7,Y(11),.6,Y(16)-Y(11),t.tie)}
 if(t.stripes)for(let i=0;i<5;i++)P(3.5,Y(11+i*2),7,.7,"#1f3a7a");
 /* bras */const arm=t.coat||tp;P(2,Y(10.5),1.6,Y(19)-Y(10.5),arm);P(10.4,Y(10.5),1.6,Y(19)-Y(10.5),arm);P(2,Y(19),1.6,1.4,sk);P(10.4,Y(19),1.6,1.4,sk);
 /* tête */P(4.6,Y(3),4.8,Y(9.5)-Y(3),sk);P(9,Y(4),.5,Y(9)-Y(4),dk(sk));P(6.6,Y(9.4),.9,1,dk(sk));P(5.6,Y(6),.8,.8,"#15151b");P(8,Y(6),.8,.8,"#15151b");P(6.4,Y(8.2),1.4,.4,"#8a3a2a");
 const hr=t.hair;P(4.4,Y(2),5.2,1.6,hr);P(4.4,Y(2),.9,3.5,hr);if(t.long){P(4,Y(3),1.2,7*s,hr);P(9,Y(3),1.2,7*s,hr)}if(t.bald)P(5,Y(2),4,1,sk);
 if(t.hat=="beret"){P(4,Y(1),6,1.8,"#15151b");P(6.6,Y(0),1,1,"#15151b")}if(t.hat=="cap"){P(4.2,Y(1.2),5.6,1.8,t.hatc);P(8.8,Y(2.4),2.4,.8,t.hatc)}if(t.hat=="hat"){P(4.2,Y(.4),5.6,2,t.hatc);P(3.2,Y(2.2),7.6,.8,t.hatc)}if(t.hat=="band")P(4.4,Y(3.2),5.2,.8,"#ffd23f");
 if(t.glasses){P(5.2,Y(5.8),1.6,1,"#15151b");P(7.6,Y(5.8),1.6,1,"#15151b")}
 /* accessoires */const a=t.acc;
 if(a=="bag")P(.6,Y(16),2.2,3.6,"#5a3a22");if(a=="brief"){P(11,Y(19),3,3.2,"#2a1a10");P(11.8,Y(18.4),1.4,.6,"#2a1a10")}if(a=="hbag"){P(10.6,Y(14),2.4,3.2,"#a8203a");P(11,Y(12),.5,2,"#a8203a")}
 if(a=="cam"){P(5.5,Y(12),3,2,"#15151b");P(6.4,Y(12.5),1.2,1.2,"#4a8ad0")}if(a=="pack"){P(1,Y(11),2.4,7,"#2a6a3a")}if(a=="baguette"){P(10,Y(8),1.4,11,"#d8a050");P(10.2,Y(8.5),1,.6,"#b07a30")}
 if(a=="cane"){x.strokeStyle="#5a3a22";x.lineWidth=.8;x.beginPath();x.moveTo(12,Y(19.5));x.lineTo(13,35);x.stroke()}if(a=="box"){P(9.5,Y(14),4.5,4,"#c8a070");P(9.5,Y(15.6),4.5,.5,"#8a6a40")}
 if(a=="phone"){P(9.6,Y(6),1.2,2.4,"#15151b");P(10.4,Y(10.5),1.4,5,t.coat||tp)}if(a=="balloon"){x.strokeStyle="#666";x.lineWidth=.3;x.beginPath();x.moveTo(11,Y(19));x.lineTo(12.5,1);x.stroke();x.fillStyle="#e83a6a";x.beginPath();x.ellipse(12.5,0+2.5,1.8,2.3,0,0,7);x.fill()}
 if(a=="dog"){P(10,32,4,2,"#8a5a2a");P(13,31,1.4,1.6,"#8a5a2a");P(10,34,.6,1.4,"#5a3a22");P(13,34,.6,1.4,"#5a3a22");x.strokeStyle="#c01818";x.lineWidth=.3;x.beginPath();x.moveTo(11.4,Y(19.6));x.lineTo(13.4,31);x.stroke()}
 if(umb){x.strokeStyle="#2a2a30";x.lineWidth=.5;x.beginPath();x.moveTo(11,Y(19));x.lineTo(7,-1.5);x.stroke();x.fillStyle=umb;x.beginPath();x.moveTo(-.5,1.2);x.quadraticCurveTo(7,-4.5,14.5,1.2);x.lineTo(-.5,1.2);x.fill();x.fillStyle=dk(umb);for(let i=0;i<4;i++){x.beginPath();x.moveTo(-.5+i*3.75,1.2);x.quadraticCurveTo(1.4+i*3.75,-.2,3.25+i*3.75,1.2);x.fill()}}}
const PTYPES=[
 {sk:"#f0c8a0",hair:"#2a1a10",top:"#f4f4f0",coat:"#23263a",legs:"#23263a",shoe:"#0c0c0e",tie:"#a81818",acc:"brief"},
 {sk:"#e8b890",hair:"#7a4a2a",long:1,top:"#d8d0c0",coat:"#c8a878",legs:"#2a2a32",shoe:"#5a1a1a",acc:"hbag",skirt:"#2a2a32"},
 {sk:"#f4d0b0",hair:"#e8c070",top:"#e0b030",legs:"#c8a070",shoe:"#f4f4f0",hat:"cap",hatc:"#c01818",acc:"cam",glasses:1},
 {sk:"#a86a48",hair:"#15151b",top:"#2ab0ff",legs:"#15151b",shoe:"#f4f4f0",hat:"band"},
 {sk:"#f0c8a8",hair:"#d8d8e0",top:"#6a6a72",coat:"#5a5a62",legs:"#3a3a42",shoe:"#15151b",hat:"hat",hatc:"#3a3a42",acc:"cane",glasses:1},
 {sk:"#c89068",hair:"#1a1410",top:"#e83a6a",legs:"#3a5a8a",shoe:"#f4f4f0",kid:1,acc:"balloon"},
 {sk:"#f0c8a0",hair:"#3a2418",long:1,top:"#2d8a4f",legs:"#1f3a7a",shoe:"#15151b",acc:"dog"},
 {sk:"#8a5a3a",hair:"#15151b",top:"#ffd23f",legs:"#2a2a32",shoe:"#15151b",hat:"cap",hatc:"#15151b",acc:"box"},
 {sk:"#e8c0a0",hair:"#c87a3a",top:"#7a3b8a",legs:"#3a5a8a",shoe:"#f4f4f0",acc:"phone"},
 {sk:"#f0c8a8",hair:"#2a1a10",top:"#f4f4f0",stripes:1,legs:"#2a2a32",shoe:"#15151b",hat:"beret",acc:"baguette"},
 {sk:"#e8b890",hair:"#15151b",long:1,top:"#15151b",coat:"#8a1a2a",legs:"#15151b",shoe:"#15151b",acc:"bag",skirt:"#15151b"},
 {sk:"#d8a070",hair:"#5a3a22",top:"#3a6a9a",legs:"#c8c0a8",shoe:"#5a3a22",acc:"pack",glasses:1}];
const UMB=["#c01818","#1f3a7a","#15151b","#e0b030","#2d8a4f","#7a3b8a"];
const PIETONS2=PTYPES.map(t=>mk(15,40,x=>pedDraw(x,t,null))),PIETONS2R=PTYPES.map((t,i)=>mk(15,40,x=>pedDraw(x,t,UMB[i%UMB.length])));

/* ===== Vie parisienne : piétons, terrasses, Vélib', kiosques ; places mieux bâties ===== */
const PIETC=[["#2a3a5a","#1a1a20","#3a2418"],["#c0392b","#2a2a32","#1a1410"],["#e0b030","#3a5a8a","#7a4a2a"],["#f4f4f0","#2a3a5a","#d8b060"],["#2d8a4f","#4a4a52","#1a1410"],["#7a3b8a","#1a1a20","#c87a3a"],["#1a1a20","#1a1a20","#e8e8ee"],["#e86a10","#2a3a5a","#2a1a10"]],
PSKIN=["#f0c8a0","#c89068","#8a5a3a","#e8b890","#a86a48"];
const PIETONS=PIETC.map((c,i)=>mk(10,26,x=>{const sk=PSKIN[i%PSKIN.length];fr(x,3,1,4,4,c[2]);fr(x,3,3,4,5,sk);fr(x,2,8,6,9,c[0]);fr(x,1,9,1,7,c[0]);fr(x,8,9,1,7,c[0]);fr(x,1,15,1,2,sk);fr(x,8,15,1,2,sk);if(i%3==0)fr(x,8,14,2,5,"#5a3a22");fr(x,3,17,2,8,c[1]);fr(x,5,17,2,8,c[1]);fr(x,2,24,3,2,"#15151b");fr(x,5,24,3,2,"#15151b")}));
const TERRA=mk(40,30,x=>{for(const tx of [6,24]){fr(x,tx+2,3,2,24,"#6a6e78");x.fillStyle=tx<10?"#c0392b":"#1f4e8c";x.beginPath();x.moveTo(tx-6,8);x.lineTo(tx+3,1);x.lineTo(tx+12,8);x.fill();fr(x,tx-3,19,12,2,"#d8d0c0");fr(x,tx-1,21,1,7,"#3a3a42");fr(x,tx+7,21,1,7,"#3a3a42");fr(x,tx-6,21,3,1,"#8a5a2a");fr(x,tx-6,21,1,7,"#8a5a2a");fr(x,tx+10,21,3,1,"#8a5a2a");fr(x,tx+12,21,1,7,"#8a5a2a")}});
const VELIBS=mk(60,22,x=>{fr(x,0,18,60,3,"#6a6e78");for(let i=0;i<5;i++){const bx=4+i*11;x.strokeStyle="#3a3a42";x.lineWidth=1.2;x.beginPath();x.arc(bx+2,15,3,0,7);x.arc(bx+8,15,3,0,7);x.stroke();fr(x,bx+2,10,6,1.6,i%2?"#7ab648":"#8ac0e8");fr(x,bx+4,8,1.4,6,"#7ab648");fr(x,bx+7,7,1.4,3,"#3a3a42");fr(x,bx+3,7,3,1.2,"#1a1a20");fr(x,bx+9,4,2,14,"#5a6a5a")}});
const KIOSQ=mk(30,40,x=>{fr(x,3,10,24,28,"#2a5a3a");fr(x,5,14,20,12,"#e8e0c8");for(let i=0;i<4;i++)fr(x,6+i*5,16,4,8,["#c0392b","#1f4e8c","#e0b030","#f4f4f0"][i]);x.fillStyle="#2a5a3a";x.beginPath();x.moveTo(1,11);x.lineTo(15,1);x.lineTo(29,11);x.fill();fr(x,13,0,4,3,"#c8a040");fr(x,5,28,20,3,"#1a3a2a")});
const TOURSJ=mk(40,150,x=>{fr(x,8,30,24,120,"#c8bea4");fr(x,8,30,3,120,"#ddd4bc");for(let r=0;r<6;r++){fr(x,13,40+r*18,5,10,"#4a4a52");fr(x,22,40+r*18,5,10,"#4a4a52")}fr(x,6,22,28,10,"#bfb59a");for(let i=0;i<5;i++)fr(x,6+i*6,12,3,10,"#bfb59a");fr(x,18,0,4,14,"#a89e84")});
const FONTP=mk(40,60,x=>{fr(x,4,50,32,10,"#a8a090");fr(x,0,56,40,4,"#6a8ab0");fr(x,16,10,8,42,"#c8b070");for(let i=0;i<4;i++)fr(x,15,16+i*9,10,2,"#9a8250");fr(x,14,4,12,8,"#d8b848");fr(x,19,0,2,5,"#d8b848")});
const ROSTR=mk(14,70,x=>{fr(x,4,62,6,8,"#d8d0bc");fr(x,3,60,8,3,"#c8c0aa");fr(x,5,18,4,42,"#2f6a52");fr(x,5,18,1,42,"#3f8a6a");for(let i=0;i<4;i++)fr(x,3,24+i*9,8,2,"#c8a040");fr(x,4,14,6,4,"#c8a040");for(const sx of [0,10]){fr(x,sx,8,4,6,"#f0e6c0");fr(x,sx+1,6,2,2,"#2f6a52")}fr(x,5,4,4,8,"#f0e6c0");fr(x,6,1,2,3,"#2f6a52")});
const FONTC=mk(60,40,x=>{fr(x,0,32,60,8,"#c8c0aa");fr(x,2,30,56,3,"#7aa0c8");fr(x,14,20,32,10,"#2f6a52");fr(x,14,20,32,2,"#c8a040");fr(x,24,8,12,12,"#2f6a52");fr(x,22,8,16,2,"#c8a040");fr(x,28,0,4,8,"#2f6a52");for(let i=0;i<6;i++)fr(x,6+i*9,26,3,4,"#d8eaf8")});

addCarsData();
const PLATES=["FN-606-GT","CW-016-RS","RT-005-TB","LX-600-GT","VX-120-HY","EC-480-EV","AT-225-SV","RC-008-XX"];

/* ===== Publicité Point Pizza (panneaux 4x3, abribus) ===== */
function pizzaArt(x,cx,cy,r,ribbon){x.fillStyle="#d89a4a";x.beginPath();x.arc(cx,cy,r,0,7);x.fill();x.fillStyle="#f2d27a";x.beginPath();x.arc(cx,cy,r*.82,0,7);x.fill();
 for(let i=0;i<7;i++){const a=i*2.4,d=r*.5*((i%3)/3+.3);x.fillStyle=i%2?"#b8202a":"#f6f0dc";x.beginPath();x.arc(cx+Math.cos(a)*d,cy+Math.sin(a)*d,r*.16,0,7);x.fill()}
 if(ribbon){x.fillStyle="#d01818";x.fillRect(cx-r,cy-1,2*r,2.4);x.fillRect(cx-1.2,cy-r,2.4,2*r);x.beginPath();x.ellipse(cx-3,cy-2,3.4,2,-.5,0,7);x.ellipse(cx+3,cy-2,3.4,2,.5,0,7);x.fill()}}
function pizzaLogo(x,cx,y,s){x.fillStyle="#c81e1e";x.beginPath();x.moveTo(cx-14*s,y);x.lineTo(cx+14*s,y);x.lineTo(cx,y+24*s);x.closePath();x.fill();pf(x,"POINT",cx,y+9*s,"#ffffff",Math.round(7*s));x.fillStyle="#ffffff";x.fillRect(cx-8*s,y+11*s,16*s,5*s);pf(x,"PIZZA",cx,y+15.4*s,"#c81e1e",Math.max(3,Math.round(3.6*s)))}
const PIZZAD_0=0&&mk(130,86,x=>{for(const px of[30,96]){fr(x,px,52,5,34,"#3a3e48");fr(x,px,52,1,34,"#6a6e78")}fr(x,2,2,126,56,"#c8ccd4");const gr=x.createLinearGradient(0,4,0,56);gr.addColorStop(0,"#262830");gr.addColorStop(1,"#121318");x.fillStyle=gr;x.fillRect(4,4,122,52);
 x.fillStyle="#2f7a2f";x.beginPath();x.ellipse(8,8,9,4,-.6,0,7);x.ellipse(122,8,9,4,.6,0,7);x.fill();
 pizzaLogo(x,20,8,1.15);pf(x,"1 PIZZA ACHETÉE",78,16,"#ffffff",6);pf(x,"1 PIZZA OFFERTE",78,26,"#ff3a3a",6);pf(x,"SUR PLACE & À EMPORTER",78,35,"#f2d27a",3);
 pizzaArt(x,52,48,9,1);pizzaArt(x,104,48,9,0);fr(x,4,52,122,4,"#0c0c10");pf(x,"POINTPIZZA78.FR",78,56,"#ffffff",4);fr(x,2,56,126,3,"#9aa0aa")});
const PIZZAB_0=0&&mk(44,70,x=>{fr(x,2,4,40,62,"#3a3e48");fr(x,4,6,36,58,"#c8ccd4");const gr=x.createLinearGradient(0,8,0,60);gr.addColorStop(0,"#262830");gr.addColorStop(1,"#121318");x.fillStyle=gr;x.fillRect(6,8,32,54);
 pizzaLogo(x,22,10,.9);pf(x,"1 ACHETÉE",22,40,"#ffffff",3);pf(x,"1 OFFERTE",22,45,"#ff3a3a",3);pizzaArt(x,22,54,6,1);pf(x,"POINTPIZZA78.FR",22,63,"#ffffff",2);fr(x,0,66,44,4,"#2a2e36")});
const PIZZAD=pizzaBoardXL(),PIZZAB=pizzaShelterXL();
/* ===== Vues de face de chaque voiture (conducteur + passager de la mission) pour les photos radar ===== */
const FSHAPE=["hatch","hatch","hatch","wagon","hyper","ev","suv","moto","pol"];
function fhead(x,cx,cy,lk,hero){const L=LOOK[lk]||LOOK.driver,P=(a,b,w,h,c)=>fr(x,cx+a,cy+b,w,h,c);
 P(-4,-1,8,10,"#15151b");P(-3.5,0,7,8.5,L.skin);P(-3.5,-.5,7,2.6,L.hair);if(L.long){P(-4,1,1.4,8,L.hair);P(2.6,1,1.4,8,L.hair)}
 P(-2.2,3.2,1.3,1.1,"#111");P(.9,3.2,1.3,1.1,"#111");
 if(hero){P(-3.6,5,7.2,4.4,L.hair);P(-3.8,2,1,4,L.hair);P(2.8,2,1,4,L.hair);P(-2.4,2.3,1.9,.7,L.hair);P(.5,2.3,1.9,.7,L.hair);P(-1,6.6,2,.7,"#5a2020")}
 else P(-1,6.4,2,.6,"#7a2a2a");
 if(L.acc=="glasses"||L.acc=="shades"){P(-2.8,2.8,2.4,1.8,"#111");P(.4,2.8,2.4,1.8,"#111")}
 if(L.acc=="chef"){P(-3.5,-4,7,3.6,"#f4f4f0")}if(L.acc=="cap"){P(-3.8,-1.6,7.6,2.2,L.top)}if(L.acc=="tophat"){P(-3,-6,6,5.4,"#111")}if(L.acc=="stetson"){P(-5,-1.2,10,1.4,"#c8a070");P(-3,-4,6,3,"#c8a070")}if(L.acc=="beret"){P(-4,-1.6,8,2,"#1a1a20")}if(L.acc=="kepi")P(-3.6,-2.4,7.2,2.6,"#1f2a5a");if(L.acc=="calot")P(-3,-1.4,6,1.8,"#1f3a7a");
 P(-5,9.4,10,6,L.top);if(L.acc=="tie")P(-.5,9.4,1,5,"#c01818")}
function frontPlayer(i,col,cl){if(FSHAPE[i]=="moto")return motoFront(i,col,cl);const sp=FSHAPE[i]||"hatch",c=col||CARS[i].col,lk=cl||"usa",W_=sp=="suv"||sp=="suv4"?70:sp=="hyper"?72:66,H_=sp=="hyper"?44:sp=="suv4"?62:54;
 return mk(W_,H_,x=>{const m=W_/2,base=H_-4;
  const tw=sp=="hyper"?13:sp.startsWith("suv")?13:10;tyre(x,2,base-13,tw,13,"#3a3a46");tyre(x,W_-2-tw,base-13,tw,13,"#3a3a46");
  let roof,belt,wsT,wsB;
  if(sp=="hyper"){roof=10;belt=22;bodyP(x,[[m-12,roof],[m+12,roof],[m+20,belt-6],[W_-2,belt],[W_-1,base-6],[1,base-6],[1,belt],[m-20,belt-6]],c,roof,base-6);wsT=roof+1;wsB=belt-5}
  else if(sp=="suv4"){roof=3;belt=26;bodyP(x,[[6,roof],[W_-6,roof],[W_-4,belt],[W_-3,base-6],[3,base-6],[4,belt]],c,roof,base-6);wsT=roof+3;wsB=belt-3}
  else{roof=sp=="suv"?4:sp=="ev"?6:5;belt=sp=="suv"?25:23;bodyP(x,[[m-19,roof],[m+19,roof],[m+24,roof+4],[W_-5,belt],[W_-3,belt+3],[W_-3,base-6],[3,base-6],[3,belt+3],[5,belt],[m-24,roof+4]],c,roof,base-6);wsT=roof+3;wsB=belt-2}
  /* pare-brise + occupants : conducteur à gauche du véhicule = à droite sur la photo */
  const wl=sp=="suv4"?8:m-21,wr=sp=="suv4"?W_-8:m+21;po(x,[[wl+2,wsT],[wr-2,wsT],[wr+1,wsB],[wl-1,wsB]],"#0e0e14");po(x,[[wl+3,wsT+1],[wr-3,wsT+1],[wr,wsB-1],[wl,wsB-1]],"#2a3a5a");
  x.save();x.beginPath();x.moveTo(wl+3,wsT+1);x.lineTo(wr-3,wsT+1);x.lineTo(wr,wsB-1);x.lineTo(wl,wsB-1);x.closePath();x.clip();
  const hy=wsT+(sp=="hyper"?3:4);fhead(x,m+8,hy,"driver",1);if(cl&&sp!="hyper")fhead(x,m-8,hy,lk,0);else if(cl&&sp=="hyper")fhead(x,m-7,hy+1,lk,0);
  fr(x,m+3,wsB-5,10,1.4,"#111");x.fillStyle="rgba(200,220,255,.18)";x.beginPath();x.moveTo(wl+6,wsT+1);x.lineTo(wl+14,wsT+1);x.lineTo(wl+6,wsB-1);x.lineTo(wl-2,wsB-1);x.fill();x.restore();
  if(sp=="pol"){fr(x,m-14,0,28,4,"#1a1a22");fr(x,m-13,1,12,2,"#6aa8ff");fr(x,m+1,1,12,2,"#1a3a8a")}
  if(sp=="suv4"){fr(x,5,belt-1,W_-10,2,sh(c,-.3));for(let k=0;k<6;k++)fr(x,m-12+k*4,belt+4,2,7,"#15151b")}
  /* phares, calandre, bouclier, plaque */
  const ly=sp=="hyper"?belt-2:belt+3,lw=sp=="ev"?14:sp=="hyper"?14:11;
  if(sp=="ev"||sp=="hyper"){fr(x,4,ly,lw,2,"#2a2a32");fr(x,5,ly,lw-2,1.4,"#e8f4ff");fr(x,W_-4-lw,ly,lw,2,"#2a2a32");fr(x,W_-3-lw,ly,lw-2,1.4,"#e8f4ff");if(sp=="ev")fr(x,lw+4,ly+.4,W_-2*lw-8,.8,"#cfe8ff")}
  else if(sp=="suv4"){for(const cx of[10,W_-10]){x.fillStyle="#2a2a32";x.beginPath();x.arc(cx,ly+3,4.4,0,7);x.fill();x.fillStyle="#fff6d8";x.beginPath();x.arc(cx,ly+3,3.4,0,7);x.fill()}}
  else{fr(x,5,ly,lw,6,"#2a2a32");fr(x,6,ly+1,lw-2,4,"#fff6d8");fr(x,6,ly+1,3,2,"#fff");fr(x,W_-5-lw,ly,lw,6,"#2a2a32");fr(x,W_-4-lw,ly+1,lw-2,4,"#fff6d8");fr(x,W_-7,ly+1,3,2,"#fff");if(i==2){fr(x,4,ly+7,6,4,"#ffd23f");fr(x,W_-10,ly+7,6,4,"#ffd23f")}}
  if(sp!="ev"&&sp!="suv4"){fr(x,m-10,ly+1,20,sp=="hyper"?8:5,"#15151b");for(let k=0;k<5;k++)fr(x,m-9+k*4,ly+2,2,sp=="hyper"?6:3,"#2c2c36")}
  if(i==0)fr(x,m-10,ly-1,20,1,"#c81818");if(i==1)fr(x,m-1,ly+1,2,4,"#e0b030");
  bumper(x,3,base-11,W_-6,6,sp=="suv4"?"#3a3a42":"#22222a");
  const pw=24,px0=m-pw/2,py0=base-10;fr(x,px0,py0,pw,6,"#f4f4f0");fr(x,px0,py0,2.4,6,"#2b4aa8");fr(x,px0+pw-2.4,py0,2.4,6,"#2b4aa8");pf(x,PLATES[i]||"AA-000-AA",m+.5,py0+5,"#111",4);
  fr(x,6,base-5,W_-12,2,"#08080c")})}
const FPC={};function frontOf(i){const S_=STORY[MI],cl=(typeof POLICE!="undefined"&&POLICE)?"cop":S_&&S_.ride?(S_.rider||(CL[MI]||CL[0]).lk):null,k=i+"|"+PCOL[i]+"|"+cl;return FPC[k]||(FPC[k]=frontPlayer(i,PCOL[i],cl))}

{const _st=g.setTransform.bind(g);g.setTransform=function(a,b,c,d,e,f){const q=window.QQ||1;return _st(a*q,b*q,c*q,d*q,e*q,f*q)}}
/* ===== Fennec V6 redessinée en haute définition (grille 2x plus fine) ===== */
function golfHD(brk,col){return mk(64,54,x=>{const c=col||"#1d4a35",M=(a,b,w,h,k)=>{x.fillStyle=k;x.fillRect(a/2,b/2,w/2,h/2)},P=(pts,k)=>{x.fillStyle=k;x.beginPath();x.moveTo(pts[0][0]/2,pts[0][1]/2);for(const p of pts.slice(1))x.lineTo(p[0]/2,p[1]/2);x.closePath();x.fill()},
 L=sh(c,.32),L2=sh(c,.16),D1=sh(c,-.22),D2=sh(c,-.42),D3=sh(c,-.6);
 /* ombre au sol */x.fillStyle="rgba(0,0,0,.35)";x.beginPath();x.ellipse(32,52,31,2.2,0,0,7);x.fill();
 /* pneus + jantes type BBS */for(const tx of[6,100]){M(tx,74,22,30,"#121216");M(tx,74,2,30,"#2c2c34");M(tx+20,74,2,30,"#08080a");for(let i=78;i<100;i+=4)M(tx+2,i,18,1,"#1e1e26");M(tx+3,100,16,3,"#24242c");M(tx+3,100,16,1,"#3a3a44")}
 /* passages de roue */M(4,70,26,6,D3);M(98,70,26,6,D3);
 /* rétroviseurs */for(const [mx,s] of[[2,1],[116,-1]]){M(s>0?mx+8:mx-6,27,8,3,D2);P([[mx,24],[mx+10,22],[mx+10,32],[mx,32]],c);M(mx,24,10,2,L);M(mx,31,10,2,D2);M(s>0?mx+8:mx,22,2,10,D1)}
 /* carrosserie : pavillon, montants, hayon, flancs */
 P([[30,4],[98,4],[104,8],[112,36],[118,40],[122,46],[122,86],[6,86],[6,46],[10,40],[16,36],[24,8]],c);
 const gr=x.createLinearGradient(0,2,0,43);gr.addColorStop(0,"rgba(255,255,255,.28)");gr.addColorStop(.18,"rgba(255,255,255,.06)");gr.addColorStop(.55,"rgba(0,0,0,0)");gr.addColorStop(1,"rgba(0,0,0,.28)");x.fillStyle=gr;x.save();x.beginPath();x.moveTo(15,2);x.lineTo(49,2);x.lineTo(61,23);x.lineTo(61,43);x.lineTo(3,43);x.lineTo(3,23);x.closePath();x.clip();x.fillRect(0,0,64,54);
 const sg=x.createLinearGradient(3,0,61,0);sg.addColorStop(0,"rgba(0,0,0,.35)");sg.addColorStop(.12,"rgba(0,0,0,0)");sg.addColorStop(.88,"rgba(0,0,0,0)");sg.addColorStop(1,"rgba(0,0,0,.35)");x.fillStyle=sg;x.fillRect(0,0,64,54);x.restore();
 /* arête du pavillon + becquet + 3e feu stop */M(30,4,68,2,L);P([[32,2],[96,2],[100,6],[28,6]],D3);M(54,3,20,2,brk?"#ff5a48":"#5a1018");if(brk)M(56,3,16,1,"#ffd0c8");
 /* antenne */x.strokeStyle="#15151b";x.lineWidth=.35;x.beginPath();x.moveTo(46.5,2.6);x.lineTo(50,-0.5);x.stroke();
 /* lunette arrière */P([[28,10],[100,10],[106,36],[22,36]],"#0b0e16");P([[30,12],[98,12],[103,34],[25,34]],"#1c2840");
 const gg=x.createLinearGradient(0,6,0,17);gg.addColorStop(0,"rgba(120,150,200,.35)");gg.addColorStop(1,"rgba(20,30,50,0)");x.fillStyle=gg;x.beginPath();x.moveTo(15,6);x.lineTo(49,6);x.lineTo(51.5,17);x.lineTo(12.5,17);x.closePath();x.fill();
 /* appuie-têtes et occupants : pilote à gauche (barbu, cheveux bruns), passager à droite */
 P([[40,18],[52,18],[54,30],[38,30]],"#0a0c12");x.fillStyle="#1a140f";x.beginPath();x.ellipse(23,11.3,3.4,3.9,0,0,7);x.fill();M(41,14,10,2,"#2a1e15");M(38,27,16,8,"#15151b");M(36,30,20,5,"#15151b");
 x.fillStyle="#2c2c36";x.beginPath();x.roundRect?x.roundRect(38,9.2,7,5,1.6):x.rect(38,9.2,7,5);x.fill();M(77,19,12,2,"#3e3e4a");M(80,28,2,4,"#1a1a20");M(84,28,2,4,"#1a1a20");
 /* reflet diagonal + essuie-glace arrière */x.fillStyle="rgba(200,220,255,.20)";x.beginPath();x.moveTo(34/2,12/2);x.lineTo(44/2,12/2);x.lineTo(30/2,34/2);x.lineTo(20/2,34/2);x.fill();x.fillStyle="rgba(200,220,255,.10)";x.beginPath();x.moveTo(48/2,12/2);x.lineTo(52/2,12/2);x.lineTo(38/2,34/2);x.lineTo(34/2,34/2);x.fill();
 x.strokeStyle="#08080a";x.lineWidth=.7;x.beginPath();x.moveTo(64/2,34/2);x.lineTo(38/2,30/2);x.stroke();M(62,33,4,3,"#08080a");
 /* joint de lunette */M(22,36,84,1,D3);
 /* hayon : ligne de caractère + emblème */M(16,38,96,1,L2);M(14,44,100,1,D1);
 x.fillStyle="#c8ccd4";x.beginPath();x.arc(32,21.6,2.6,0,7);x.fill();x.fillStyle="#15151b";x.beginPath();x.arc(32,21.6,2.1,0,7);x.fill();x.fillStyle="#d8dce4";x.font="bold 3px monospace";x.textAlign="center";x.fillText("F",32,22.7);
 /* feux arrière Hella fumés noirs (style VR6) */
 for(const [lx,s] of[[8,1],[86,-1]]){M(lx-1,43,36,24,"#060607");M(lx,44,34,22,"#121216");
  const io=s>0?lx+19:lx+1,oo=s>0?lx+1:lx+15;
  /* partie rouge (extérieure) : réflecteurs rouges visibles sous le fumé */
  M(oo,45,18,20,brk?"#d81e18":"#2a0a0e");for(let r=0;r<4;r++)for(let q=0;q<3;q++){M(oo+1+q*6,46+r*5,5,4,brk?"#ff4a34":"#4a1016");M(oo+1+q*6,46+r*5,5,1,brk?"#ffb0a0":"#6a1a22")}
  /* clignotant + recul (intérieur) : fumé gris anthracite */
  M(io,45,14,10,"#1c1c22");for(let q=0;q<4;q++)M(io+1+q*3.4,46,2.4,8,"#26262e");M(io,55,14,10,"#22222a");M(io+1,56,12,8,brk?"#3a3a44":"#2c2c36");M(io+2,57,10,2,"#4a4a56");
  /* reflet du verre fumé */M(lx,44,34,2,"rgba(255,255,255,.22)");M(s>0?lx+2:lx+29,47,3,2,"rgba(255,255,255,.35)");x.fillStyle="rgba(255,255,255,.07)";x.fillRect(lx/2,44/2,34/2,9/2);
  if(brk){x.fillStyle="rgba(255,50,30,.32)";x.fillRect((oo-3)/2,42/2,24/2,26/2)}}
 /* bandeau noir entre les feux + badge V6 */M(42,48,44,14,"#0e0e12");M(42,48,44,1,"#2c2c34");M(42,61,44,1,"#050506");
 x.fillStyle="#d8dce4";x.font="bold 2.6px monospace";x.textAlign="center";x.fillText("V6",37,29.6);
 /* plaque dans le hayon */M(44,64,40,10,"#0c0c10");M(46,65,36,8,"#f4f4f0");M(46,65,4,8,"#2b4aa8");M(46,72,36,1,"#c4c4bc");x.fillStyle="#18181f";x.font="bold 2.7px monospace";x.textAlign="center";x.fillText("FN-606-GT",33.2,36.1);
 M(52,63,24,1,"#c8ccd4");
 /* pare-chocs couleur caisse + bande noire + catadioptres */
 P([[6,74],[122,74],[124,78],[124,88],[4,88],[4,78]],c);M(4,74,120,2,L2);M(4,79,120,4,"#16161c");M(4,79,120,1,"#34343e");M(4,86,120,2,D2);
 M(8,80,8,2,"#a8121c");M(112,80,8,2,"#a8121c");
 /* dessous + double sortie d'échappement (côté gauche) */M(14,88,100,4,"#08080c");
 for(const ex of[20,30]){M(ex,87,9,6,"#2a2a32");M(ex+1,88,7,4,"#c8ccd4");M(ex+2,89,5,2,"#3a3a42")}
 M(94,88,14,2,"#15151b")})}

/* ===== Bibliothèque HD (grille 2x plus fine) + autres véhicules redessinés ===== */
function HL(x,c){const M=(a,b,w,h,k)=>{x.fillStyle=k;x.fillRect(a/2,b/2,w/2,h/2)},P=(pts,k)=>{x.fillStyle=k;x.beginPath();x.moveTo(pts[0][0]/2,pts[0][1]/2);for(const p of pts.slice(1))x.lineTo(p[0]/2,p[1]/2);x.closePath();x.fill()},
 E=(cx,cy,rx,ry,k)=>{x.fillStyle=k;x.beginPath();x.ellipse(cx/2,cy/2,rx/2,ry/2,0,0,7);x.fill()};
 return {M,P,E,x,c,L:sh(c,.34),L2:sh(c,.16),D1:sh(c,-.2),D2:sh(c,-.4),D3:sh(c,-.6),
  shade(pts){x.save();x.beginPath();x.moveTo(pts[0][0]/2,pts[0][1]/2);for(const p of pts.slice(1))x.lineTo(p[0]/2,p[1]/2);x.closePath();x.clip();let y0=1e9,y1=-1e9,x0=1e9,x1=-1e9;for(const p of pts){y0=Math.min(y0,p[1]);y1=Math.max(y1,p[1]);x0=Math.min(x0,p[0]);x1=Math.max(x1,p[0])}
   const g1=x.createLinearGradient(0,y0/2,0,y1/2);g1.addColorStop(0,"rgba(255,255,255,.3)");g1.addColorStop(.2,"rgba(255,255,255,.06)");g1.addColorStop(.6,"rgba(0,0,0,0)");g1.addColorStop(1,"rgba(0,0,0,.3)");x.fillStyle=g1;x.fillRect(0,0,99,99);
   const g2=x.createLinearGradient(x0/2,0,x1/2,0);g2.addColorStop(0,"rgba(0,0,0,.34)");g2.addColorStop(.13,"rgba(0,0,0,0)");g2.addColorStop(.87,"rgba(0,0,0,0)");g2.addColorStop(1,"rgba(0,0,0,.34)");x.fillStyle=g2;x.fillRect(0,0,99,99);x.restore()},
  tyre(tx,ty,w,h){M(tx,ty,w,h,"#121216");M(tx,ty,2,h,"#2c2c34");M(tx+w-2,ty,2,h,"#08080a");for(let i=ty+4;i<ty+h-4;i+=4)M(tx+2,i,w-4,1,"#1e1e26");M(tx+3,ty+h-4,w-6,3,"#24242c")},
  glass(o,i_,refl){P(o,"#0b0e16");P(i_,"#1c2840");const ys=i_.map(p=>p[1]),ya=Math.min(...ys),yb=Math.max(...ys),gg=x.createLinearGradient(0,ya/2,0,(ya+(yb-ya)*.45)/2);gg.addColorStop(0,"rgba(120,150,200,.35)");gg.addColorStop(1,"rgba(20,30,50,0)");
   x.save();x.beginPath();x.moveTo(i_[0][0]/2,i_[0][1]/2);for(const p of i_.slice(1))x.lineTo(p[0]/2,p[1]/2);x.closePath();x.clip();x.fillStyle=gg;x.fillRect(0,ya/2,99,(yb-ya)/2);
   if(refl!==false){const xs=i_.map(p=>p[0]),xa=Math.min(...xs);x.fillStyle="rgba(200,220,255,.18)";x.beginPath();x.moveTo((xa+10)/2,ya/2);x.lineTo((xa+20)/2,ya/2);x.lineTo((xa+4)/2,yb/2);x.lineTo((xa-6)/2,yb/2);x.fill()}x.restore()},
  head(cx,cy,hair,r){r=r||3.4;x.fillStyle=hair;x.beginPath();x.ellipse(cx/2,cy/2,r,r*1.12,0,0,7);x.fill();M(cx-2*r,cy+2*r-1,4*r,5,"#15151b")},
  rest(cx,cy){x.fillStyle="#2c2c36";x.beginPath();x.roundRect?x.roundRect(cx/2-3.4,cy/2-2.4,6.8,4.8,1.5):x.rect(cx/2-3.4,cy/2-2.4,6.8,4.8);x.fill();M(cx-4,cy+4,2,4,"#1a1a20");M(cx+2,cy+4,2,4,"#1a1a20")},
  plate(cx,y,txt,w){w=w||36;M(cx-w/2-2,y-1,w+4,10,"#0c0c10");M(cx-w/2,y,w,8,"#f4f4f0");M(cx-w/2,y,4,8,"#2b4aa8");M(cx-w/2,y+7,w,1,"#c4c4bc");x.fillStyle="#18181f";x.font="bold 2.7px monospace";x.textAlign="center";x.fillText(txt,(cx+2)/2,(y+6.2)/2)},
  badge(cx,cy,t,col){x.fillStyle=col||"#d8dce4";x.font="bold 2.6px monospace";x.textAlign="center";x.fillText(t,cx/2,cy/2)},
  mirror(mx,my,s){M(s>0?mx+8:mx-6,my+5,8,3,sh(c,-.4));P([[mx,my+2],[mx+10,my],[mx+10,my+10],[mx,my+10]],c);M(mx,my+2,10,2,sh(c,.34));M(mx,my+9,10,2,sh(c,-.4))},
  exhaust(ex,ey,w,h,oval){if(oval){E(ex,ey,w/2+1.5,h/2+1.5,"#1c1c22");E(ex,ey,w/2,h/2,"#c8ccd4");E(ex,ey,w/2-1.5,h/2-1.5,"#2a2a32")}else{M(ex-w/2-1,ey-h/2-1,w+2,h+2,"#2a2a32");M(ex-w/2,ey-h/2,w,h,"#c8ccd4");M(ex-w/2+1,ey-h/2+1,w-2,h-2,"#3a3a42")}},
  glow(gx,gy,gw,gh,brk){if(brk){x.fillStyle="rgba(255,50,30,.3)";x.fillRect((gx-3)/2,(gy-3)/2,(gw+6)/2,(gh+6)/2)}},
  shadow(w){x.fillStyle="rgba(0,0,0,.35)";x.beginPath();x.ellipse(w/2,0,w/2-1,2.2,0,0,7)}}}
/* ---- Cyclone 16S (petite compacte sportive, feux verticaux) ---- */
function clioHD(brk,col){const c=col||"#1f4fb4";return mk(64,50,x=>{const h=HL(x,c),{M,P,E}=h;
 x.fillStyle="rgba(0,0,0,.35)";x.beginPath();x.ellipse(32,48.5,30,2,0,0,7);x.fill();
 for(const tx of[8,98])h.tyre(tx,70,22,28);
 h.mirror(4,22,1);h.mirror(114,22,-1);
 const B=[[32,6],[96,6],[106,12],[112,34],[116,42],[116,80],[12,80],[12,42],[16,34],[22,12]];P(B,c);h.shade(B);M(32,6,64,2,h.L);
 P([[34,4],[94,4],[98,8],[30,8]],h.D3);M(56,5,16,2,brk?"#ff5a48":"#5a1018");
 h.glass([[28,12],[100,12],[108,36],[20,36]],[[30,14],[98,14],[105,34],[23,34]]);h.head(46,22,"#16110d");h.rest(84,22);
 x.strokeStyle="#08080a";x.lineWidth=.7;x.beginPath();x.moveTo(32,17);x.lineTo(19,15);x.stroke();
 M(20,37,88,1,h.D3);M(18,40,92,1,h.L2);
 /* feux verticaux aux coins */for(const [lx,s] of[[14,1],[98,-1]]){M(lx-1,38,18,30,"#140608");M(lx,39,16,28,brk?"#ff3a2a":"#b0141c");M(lx,58,16,9,brk?"#ffb030":"#d98a18");M(s>0?lx+9:lx,39,7,8,"#e8e8f0");for(let i=41;i<58;i+=3)M(lx+1,i,14,1,brk?"rgba(255,190,170,.4)":"rgba(0,0,0,.2)");M(lx,39,16,2,"rgba(255,230,220,.5)");h.glow(lx,39,16,28,brk)}
 /* hayon : logo + badge */E(64,46,5,5,"#c8ccd4");E(64,46,4,4,"#e0b030");h.badge(64,47.4,"C","#1a1a20");h.badge(88,50,"16S","#e0b030");
 h.plate(64,56,"CW-016-RS");
 const BP=[[10,70],[118,70],[120,74],[120,86],[8,86],[8,74]];P(BP,c);M(8,70,112,2,h.L2);M(8,75,112,4,"#16161c");M(8,75,112,1,"#34343e");M(8,84,112,2,h.D2);
 M(12,86,104,4,"#08080c");h.exhaust(28,88,8,5)})}
/* ---- Furia Turbo (compacte à moteur central, ailes larges, prises d'air) ---- */
function r5HD(brk,col){const c=col||"#d71920";return mk(64,46,x=>{const h=HL(x,c),{M,P,E}=h;
 x.fillStyle="rgba(0,0,0,.35)";x.beginPath();x.ellipse(32,44.5,31,2,0,0,7);x.fill();
 for(const tx of[2,104]){h.tyre(tx,64,22,26)}
 const B=[[26,6],[102,6],[110,14],[110,28],[122,32],[126,40],[126,74],[2,74],[2,40],[6,32],[18,28],[18,14]];P(B,c);h.shade(B);M(26,6,76,2,h.L);
 h.glass([[34,10],[94,10],[100,18],[100,26],[28,26],[28,18]],[[36,12],[92,12],[97,19],[97,25],[31,25],[31,19]]);h.head(56,18,"#d8b060",3);
 /* prises d'air latérales */for(const sx of[6,104]){M(sx,38,18,14,"#0d0d14");for(let i=0;i<4;i++)M(sx+1,40+i*3,16,1.4,"#2c2c36");M(sx,36,18,2,h.L)}
 /* grille de capot moteur */M(46,28,36,12,"#2a0a0c");for(let i=0;i<5;i++)M(47,29+i*2.2,34,1,"#4a1418");
 M(4,54,120,1,h.D3);
 for(const [lx,s] of[[30,1],[84,-1]]){M(lx-1,41,16,10,"#140608");M(lx,42,14,8,brk?"#ff3a2a":"#b0141c");M(s>0?lx+9:lx,42,5,8,brk?"#ffb030":"#d98a18");M(lx,42,14,1,"rgba(255,230,220,.5)");h.glow(lx,42,14,8,brk)}
 h.badge(64,49,"TURBO","#f4f4f0");h.plate(64,52,"RT-005-TB",30);
 M(2,62,124,10,"#15151d");M(2,62,124,1,"#34343e");M(20,72,88,4,"#08080c");h.exhaust(74,70,8,4)})}
/* ---- Lynx GT Break (grand break sportif, barre lumineuse) ---- */
function lynxHD(brk,col){const c=col||"#5a6068";return mk(66,50,x=>{const h=HL(x,c),{M,P,E}=h;
 x.fillStyle="rgba(0,0,0,.35)";x.beginPath();x.ellipse(33,48.5,32,2,0,0,7);x.fill();
 for(const tx of[4,102]){h.tyre(tx,68,26,30)}
 M(24,0,6,6,"#15151b");M(102,0,6,6,"#15151b");M(24,0,84,2,"#2a2a32");
 h.mirror(0,26,1);h.mirror(122,26,-1);
 const B=[[30,4],[102,4],[110,12],[116,34],[128,40],[128,78],[4,78],[4,40],[16,34],[22,12]];P(B,c);h.shade(B);M(30,4,72,2,h.L);P([[30,4],[102,4],[104,8],[28,8]],"#15151b");
 h.glass([[28,10],[104,10],[112,34],[20,34]],[[30,12],[102,12],[109,32],[23,32]]);h.head(48,20,"#16110d");h.rest(86,20);
 M(6,36,120,1,h.D3);
 /* barre lumineuse pleine largeur */M(8,38,116,10,"#120607");M(10,40,112,2,brk?"#ff4030":"#c0161e");M(10,40,112,1,brk?"#ffd0c0":"#ff6a5a");
 for(const [lx,s] of[[8,1],[100,-1]]){M(lx,38,24,12,"#160809");M(lx+1,39,22,10,brk?"#ff3a2a":"#a8121c");for(let i=0;i<4;i++)M(s>0?lx+3+i*5:lx+3+i*5,41,1,6,brk?"#ffd0c0":"#ff5a4a");h.glow(lx,38,24,12,brk)}
 h.badge(66,56,"LX","#c8ccd4");h.plate(66,58,"LX-600-GT");
 const BP=[[4,68],[128,68],[128,82],[4,82]];P(BP,c);M(4,68,124,2,h.L2);M(30,74,72,10,"#15151b");for(let i=0;i<8;i++)M(32+i*9,75,2,8,"#2a2a32");
 h.exhaust(18,80,16,8,1);h.exhaust(114,80,16,8,1)})}
/* ---- Vortex Hypercar (très basse et large, aileron, diffuseur) ---- */
function hyperHD(brk,col){const c=col||"#c81414";return mk(70,42,x=>{const h=HL(x,c),{M,P,E}=h;
 x.fillStyle="rgba(0,0,0,.35)";x.beginPath();x.ellipse(35,40.5,34,2,0,0,7);x.fill();
 for(const tx of[2,112]){h.tyre(tx,54,26,28)}
 /* aileron */M(42,8,4,12,"#1a1a20");M(94,8,4,12,"#1a1a20");M(10,2,120,8,"#15151b");M(10,2,120,2,"#3a3a46");M(10,8,120,1,h.D1);
 const B=[[48,16],[92,16],[104,24],[132,34],[138,44],[138,64],[2,64],[2,44],[8,34],[36,24]];P(B,c);h.shade(B);
 h.glass([[52,20],[88,20],[94,30],[46,30]],[[54,21],[86,21],[91,29],[49,29]],false);h.head(62,25,"#16110d",2.6);
 /* prises d'air arrière */for(const sx of[6,112]){M(sx,38,22,12,"#0c0c10");for(let i=0;i<3;i++)M(sx+1,40+i*3.4,20,1.4,"#2c2c36")}
 /* feux : fines barres LED */for(const [lx] of[[24],[86]]){M(lx,34,30,6,"#140607");M(lx+1,35,28,3,brk?"#ff4a34":"#d01818");M(lx+1,35,28,1,"#ffb0a0");h.glow(lx,34,30,6,brk)}
 /* grille moteur centrale en carbone */M(28,42,84,14,"#101016");for(let yy=43;yy<55;yy+=2)for(let xx=29;xx<111;xx+=2)if(((xx+yy)>>1)&1)M(xx,yy,1,1,"#2c2c36");
 h.plate(70,44,"VX-120-HY",28);
 /* diffuseur + échappement central */M(10,64,120,10,"#0c0c10");for(let i=0;i<8;i++)M(18+i*15,64,2,10,"#3a3a46");h.exhaust(70,64,14,8,1)})}
/* ---- Éclair EV (électrique, barre lumineuse, pas d'échappement) ---- */
function evHD(brk,col){const c=col||"#e8e8ec";return mk(66,46,x=>{const h=HL(x,c),{M,P,E}=h;
 x.fillStyle="rgba(0,0,0,.35)";x.beginPath();x.ellipse(33,44.5,32,2,0,0,7);x.fill();
 for(const tx of[4,104]){h.tyre(tx,62,24,28)}
 h.mirror(2,24,1);h.mirror(120,24,-1);
 const B=[[34,8],[98,8],[110,16],[118,30],[128,38],[128,70],[4,70],[4,38],[14,30],[22,16]];P(B,c);h.shade(B);
 P([[30,8],[102,8],[112,32],[20,32]],"#0b0e16");h.glass([[30,10],[102,10],[112,32],[20,32]],[[32,12],[100,12],[109,30],[23,30]]);h.head(48,20,"#16110d");h.rest(86,20);
 M(6,34,120,1,h.D3);
 M(8,36,116,6,"#140607");M(10,37,112,3,brk?"#ff4030":"#c8141c");M(10,37,112,1,brk?"#ffe0d8":"#ff7060");for(const lx of[8,104])M(lx,36,20,8,brk?"#ff3a2a":"#a8121c");h.glow(8,36,116,6,brk);
 h.badge(66,50,"ÉCLAIR","#3a3a44");h.plate(66,52,"EC-480-EV");
 const BP=[[4,62],[128,62],[128,74],[4,74]];P(BP,c);M(4,62,124,2,h.L2);M(24,70,84,6,"#15151b");M(56,70,20,2,"#2ab0ff")})}
/* ---- Atlas SUV (haut, barres de toit, feux en L, sabot) ---- */
function suvHD(brk,col){const c=col||"#2a3a4a";return mk(68,56,x=>{const h=HL(x,c),{M,P,E}=h;
 x.fillStyle="rgba(0,0,0,.35)";x.beginPath();x.ellipse(34,54.5,33,2,0,0,7);x.fill();
 for(const tx of[4,106]){h.tyre(tx,78,26,32)}
 M(22,0,4,6,"#2a2a30");M(110,0,4,6,"#2a2a30");M(22,0,92,2,"#9aa0aa");
 h.mirror(0,30,1);h.mirror(126,30,-1);
 const B=[[24,6],[112,6],[120,14],[124,40],[132,46],[132,88],[4,88],[4,46],[12,40],[16,14]];P(B,c);h.shade(B);M(24,6,88,2,h.L);
 h.glass([[22,14],[114,14],[120,38],[16,38]],[[24,16],[112,16],[117,36],[19,36]]);h.head(46,24,"#16110d");h.head(90,24,"#7a4a2a");
 M(6,40,124,1,h.D3);
 /* feux en L */for(const [lx,s] of[[8,1],[106,-1]]){M(lx,42,22,16,"#140608");M(lx+1,43,20,4,brk?"#ff3a2a":"#b0141c");M(s>0?lx+1:lx+15,43,6,14,brk?"#ff3a2a":"#b0141c");M(s>0?lx+8:lx+1,48,13,8,"#2a2a32");M(s>0?lx+9:lx+2,49,11,3,brk?"#ffb030":"#d98a18");h.glow(lx,42,22,16,brk)}
 M(30,46,76,3,"#c8ccd4");h.badge(68,58,"ATLAS","#c8ccd4");h.plate(68,62,"AT-225-SV");
 const BP=[[4,76],[132,76],[132,92],[4,92]];P(BP,c);M(4,76,128,2,h.L2);M(4,82,128,6,"#1a1a20");M(34,86,68,8,"#9aa0aa");M(34,86,68,2,"#c8ccd4");
 h.exhaust(22,90,12,5);h.exhaust(114,90,12,5)})}
/* ---- Raptor 1100R (moto) ---- */
function motoHD(brk,col){const c=col||"#1f4fb4";return mk(34,58,x=>{const h=HL(x,c),{M,P,E}=h,m=34;
 x.fillStyle="rgba(0,0,0,.35)";x.beginPath();x.ellipse(17,57,10,1.5,0,0,7);x.fill();
 M(m-10,80,20,32,"#121216");M(m-10,80,3,32,"#2c2c34");for(let i=84;i<108;i+=4)M(m-8,i,16,1,"#22222a");
 M(m-16,76,32,6,"#2a2a32");M(m+12,62,12,22,"#8a8e98");M(m+12,62,12,3,"#e0e2e8");M(m+14,80,8,4,"#2a2a32");
 const B=[[m-18,52],[m+18,52],[m+14,74],[m-14,74]];P(B,c);h.shade(B);M(m-12,60,24,6,"#140608");M(m-10,61,20,4,brk?"#ff4a34":"#c81414");M(m-10,61,20,1,"#ffb0a0");h.glow(m-12,60,24,6,brk);
 M(m-6,68,12,6,"#f4f4f0");M(m-6,68,2,6,"#2b4aa8");M(m-22,62,6,4,"#e0a020");M(m+16,62,6,4,"#e0a020");
 M(m-22,48,10,20,"#1a1a20");M(m+12,48,10,20,"#1a1a20");M(m-24,66,10,6,"#0c0c10");M(m+14,66,10,6,"#0c0c10");
 const R=[[m-16,16],[m+16,16],[m+20,48],[m-20,48]];P(R,"#1c1c22");h.shade(R);M(m-16,24,32,4,c);M(m-2,18,4,28,"#2a2a32");
 M(m-26,24,10,12,"#1c1c22");M(m+16,24,10,12,"#1c1c22");M(m-30,32,8,8,"#0c0c10");M(m+22,32,8,8,"#0c0c10");
 E(m,11,12.5,12.5,"#15151b");E(m,10,11,11,c);M(m-10,12,20,2.4,"#f4f4f0");M(m-4,2,8,2,"rgba(255,255,255,.5)");
 M(m-34,26,8,4,"#15151b");M(m+26,26,8,4,"#15151b")})}
function porteBridge(s,k,y){const a=s.sc1*FX,X=e=>W/2+a*(e*RW-s.cx1),Y=h=>s.Y1-s.sc1*h*VF,oh=Math.max(1180,-y+300),th=260,re=Math.max(1.3,(s.rr!==undefined?s.rr+.2:1.3)),LL=-14,RR=14;
 ceil(s,LL,RR,oh,"#5e626c",k);if(s.ov!=2)return;
 const c1=C("#9a9ea8",k),c2=C("#7a7e88",k),c3=C("#c4c8d0",k);
 /* culées (piles) des deux côtés, au-delà des chaussées */P4(X(LL),Y(oh),X(-3.5),Y(oh),X(-3.5),Y(0),X(LL),Y(0),c2);P4(X(re),Y(oh),X(RR),Y(oh),X(RR),Y(0),X(re),Y(0),c2);
 P4(X(-3.5),Y(oh),X(-3.3),Y(oh),X(-3.3),Y(0),X(-3.5),Y(0),c3);P4(X(re),Y(oh),X(re+.2),Y(oh),X(re+.2),Y(0),X(re),Y(0),c3);
 /* tablier */P4(X(LL),Y(oh+th),X(RR),Y(oh+th),X(RR),Y(oh),X(LL),Y(oh),c1);P4(X(LL),Y(oh+th),X(RR),Y(oh+th),X(RR),Y(oh+th-22),X(LL),Y(oh+th-22),c3);P4(X(LL),Y(oh+12),X(RR),Y(oh+12),X(RR),Y(oh),X(LL),Y(oh),C("#5a5e68",k));
 /* garde-corps */const ry=oh+th,rh=110;P4(X(LL),Y(ry+rh),X(RR),Y(ry+rh),X(RR),Y(ry+rh-14),X(LL),Y(ry+rh-14),C("#4a4e58",k));for(let e=LL;e<=RR;e+=.5)P4(X(e),Y(ry+rh),X(e+.05),Y(ry+rh),X(e+.05),Y(ry),X(e),Y(ry),C("#4a4e58",k));
 /* nom de la porte gravé sur le tablier */if(s.ovn&&a>.002){const im=porteName(s.ovn),hh=Y(oh+40)-Y(oh+th-30),ww=hh*im.width/im.height,cx=X(0);if(ww>6){g.globalAlpha=Math.max(.2,1-k/16);g.drawImage(im,Math.round(cx-ww/2),Math.round(Y(oh+th-30)),Math.round(ww),Math.round(hh));g.globalAlpha=1}}}
SP.lamp=lampXL();
/* --- décor spécifique : Point Pizza, panneaux de ville, château de Versailles, palais de l'Élysée --- */
function pizzeriaXL(){return mkXL(80,60,x=>{const {M,P,E,LG,RR}=xlKit(x);M(0,0,80,60,"#e8dcbe");for(let y=4;y<60;y+=4.5)M(0,y,80,.4,"rgba(110,90,60,.2)");
 M(4,20,72,40,"#2a1a12");M(6,24,44,32,"#1b2230");x.fillStyle=LG(0,24,0,56,[[0,"#ffcf7a"],[1,"#c86a2a"]]);x.fillRect(7,25,42,30);E(28,48,8,4,"#3a1a0a");E(28,46,6,3,"#ff8a2a");for(let i=0;i<5;i++)E(14+i*7,34,2.6,1.2,"#f2c46a");
 M(54,24,18,36,"#5a1a1a");M(56,26,14,32,"#2a1a12");M(68,40,1.4,3,"#d8b040");
 M(2,12,76,9,"#c81e1e");M(2,12,76,.8,"#ff6a5a");x.font="bold 6px Arial Black,Arial,sans-serif";x.textAlign="center";x.fillStyle="#fff";x.fillText("POINT PIZZA",40,19);
 x.fillStyle="#c81e1e";x.beginPath();x.moveTo(2,21);x.lineTo(78,21);x.lineTo(80,28);x.lineTo(0,28);x.closePath();x.fill();x.fillStyle="#ffffff";for(let k=2;k<78;k+=8){x.beginPath();x.moveTo(k,21);x.lineTo(k+4,21);x.lineTo(k+4.4,28);x.lineTo(k+.4,28);x.closePath();x.fill()}
 x.font="bold 2.6px Arial";x.fillStyle="#fff";x.fillText("1 PIZZA ACHETÉE = 1 OFFERTE • POINTPIZZA78.FR",40,4.5);M(10,1.4,60,4.4,"rgba(200,30,30,.85)");x.fillStyle="#fff";x.fillText("1 PIZZA ACHETÉE = 1 OFFERTE • POINTPIZZA78.FR",40,4.6)},1,4)}
function villeSign(t,out){return mkXL(40,26,x=>{const {M,RR}=xlKit(x);M(19,14,2,12,"#6a6e78");RR(1,1,38,14,1.2,"#f4f4f0");x.strokeStyle="#d01818";x.lineWidth=1.4;x.strokeRect(2.2,2.2,35.6,11.6);x.font="bold 3.6px Arial,Helvetica,sans-serif";x.textAlign="center";x.fillStyle="#111";x.fillText(t,20,9.8,32);if(out){x.strokeStyle="#d01818";x.lineWidth=1.2;x.beginPath();x.moveTo(4,13);x.lineTo(36,3);x.stroke()}},1,5)}
function versaillesXL(){return mkXL(200,60,x=>{const {M,P,E,LG}=xlKit(x),st="#e8dcc0",sd=sh(st,-.2),gd="#d8a838";
 M(0,22,200,38,st);for(let y=24;y<60;y+=3)M(0,y,200,.3,"rgba(110,90,60,.2)");for(let i=0;i<40;i++){const wx=3+i*5;M(wx,28,2.6,9,"#26304a");M(wx,42,2.6,9,"#26304a");x.fillStyle=st;x.beginPath();x.arc(wx+1.3,28,1.3,Math.PI,0);x.fill()}
 M(0,20,200,2.4,sh(st,.15));for(let k=0;k<200;k+=2)M(k,17,1,3,st);x.fillStyle="#4c5460";x.beginPath();x.moveTo(0,17);x.lineTo(200,17);x.lineTo(196,10);x.lineTo(4,10);x.closePath();x.fill();for(let k=6;k<196;k+=10){E(k,13,1.3,1.6,gd)}
 M(80,6,40,16,st);P([[78,6],[122,6],[100,0]],sd);E(100,3.4,2,2,gd);
 /* grille royale dorée */M(0,52,200,8,"#3a3e30");for(let k=1;k<200;k+=2.4){M(k,44,.6,16,"#2a2a24");E(k+.3,44,.7,1.1,gd)}M(0,48,200,.8,gd);M(0,55,200,.8,gd);M(86,40,28,20,"#2a2a24");for(let k=87;k<113;k+=1.6)M(k,40,.4,20,gd);E(100,40,5,3,gd)},1,3)}
function elyseeXL(){return mkXL(120,70,x=>{const {M,P,E,LG,RR}=xlKit(x),st="#e8dcc0",sd=sh(st,-.22),sl=sh(st,.15),gd="#d8b040";
 M(0,14,120,56,st);for(let y=16;y<70;y+=3.4)M(0,y,120,.3,"rgba(110,90,60,.22)");for(let i=0;i<8;i++){const wx=4+i*15;if(i==3||i==4)continue;M(wx,24,7,12,"#26304a");M(wx+3.3,24,.4,12,"#d8d0bc");M(wx-1,36,9,1,sl)}
 M(0,12,120,3,sl);x.fillStyle="#4c5460";x.beginPath();x.moveTo(0,12);x.lineTo(120,12);x.lineTo(114,4);x.lineTo(6,4);x.closePath();x.fill();
 /* portail monumental */M(38,10,44,60,sl);P([[36,10],[84,10],[60,2]],sd);x.fillStyle="#1a1a20";x.beginPath();x.moveTo(46,70);x.lineTo(46,34);x.arc(60,34,14,Math.PI,0);x.lineTo(74,70);x.closePath();x.fill();
 for(let k=47;k<74;k+=2)M(k,32,.6,38,gd);M(46,46,28,1,gd);M(46,58,28,1,gd);E(60,40,3,3,gd);
 for(let v=0;v<9;v++){const a0=Math.PI+v*Math.PI/9,a1=a0+Math.PI/9;x.fillStyle=v%2?sl:sd;x.beginPath();x.arc(60,34,18,a0,a1);x.arc(60,34,14,a1,a0,true);x.closePath();x.fill()}
 RR(44,14,32,6,1,"#f4f0e0");x.font="bold 2.4px Georgia,serif";x.textAlign="center";x.fillStyle="#1a1a20";x.fillText("PRÉSIDENCE DE LA RÉPUBLIQUE",60,18.2,30);
 M(59.4,-0,.8,10,"#3a3a40");M(60.2,0,4,3,"#1e48b0");M(64.2,0,4,3,"#ffffff");M(68.2,0,4,3,"#d01818");
 /* gardes républicains et guérites */for(const gx of[28,92]){M(gx-5,40,10,30,"#1a2448");P([[gx-6,40],[gx+6,40],[gx,34]],"#d8b040");M(gx-1.6,52,3.2,7,"#e8b890");M(gx-2.4,48,4.8,4.4,"#1a1a2a");M(gx-2,59,4,8,"#1a2448");M(gx-2,67,4,3,"#e8e8ee");M(gx+2,55,.8,12,"#c8ccd4");E(gx,47.6,2.2,1,"#d01818")}},1,4)}

/* ===== Décor dessiné avec Gemini (détouré) : horizon de toits, monuments, platanes, kiosques, colonnes Morris =====
   Les images se chargent en arrière-plan ; tant qu'elles ne sont pas prêtes (ou hors ligne), le jeu garde ses dessins d'origine. */
const GFX={},GFXA=["ad0", "ad1", "ad2", "ad3", "car_n_bus", "car_n_city", "car_n_coupe", "car_n_estate", "car_n_hatch", "car_n_mpv", "car_n_scoot", "car_n_sedan", "car_n_taxi", "car_n_truck", "car_n_van", "car_p0", "car_p1", "car_p10", "car_p11", "car_p2", "car_p3", "car_p4", "car_p5", "car_p6", "car_p7", "car_p9", "car_pol", "car_v_4x4", "car_v_cabrio", "car_v_dump", "car_v_micro", "car_v_old", "car_v_pickup", "cock", "cock1", "cock2", "cock3", "cock4", "cock5", "eiffel", "eiffel_n", "fac_b", "fac_b2", "fac_b2_n", "fac_b_n", "fac_h", "fac_h2", "fac_h2_n", "fac_h3", "fac_h3_n", "fac_h4", "fac_h4_n", "fac_h_n", "graf", "graf_b", "graf_c", "inval", "kiosk", "morris", "notre", "panth", "ped0", "ped1", "ped10", "ped11", "ped2", "ped3", "ped4", "ped5", "ped6", "ped7", "ped8", "ped9", "pedr0", "pedr1", "pedr2", "pedr3", "pedr4", "pedr5", "polf", "sacre", "sacre_n", "shelt", "sky_d", "sky_n", "terra", "tlight", "tree1", "tree2", "velibs", "wallace"];
const MLIT=new Set(["arc","eiffel","sacre","mont","defense","duo","trib","merc"]);
function gfxSwap(c,im){if(!c||!im)return;try{const x=c.getContext("2d");c.width=im.width;c.height=im.height;x.clearRect(0,0,c.width,c.height);x.drawImage(im,0,0);for(const k of Object.keys(c))if(k=="_lv"||k.slice(0,2)=="_n")delete c[k];c._xl=1}catch(e){}}
function gfxReady(k,im){im._xl=1;GFX[k]=im;const b=k.replace(/_n$/,"");
 if(typeof MONF!="undefined"&&MONF[b])for(const q of Object.keys(MONI))if(q==b||q==b+"n"||q=="G"+b||q=="G"+b+"n")delete MONI[q];
 if(k=="tree1")gfxSwap(SP.tree[0],im);if(k=="tree2")gfxSwap(SP.tree[1],im);if(k=="morris")gfxSwap(SP.morris,im);if(k=="kiosk")gfxSwap(KIOSK,im);}
const _monuImg=monuImg;
monuImg=function(k){const G=GFX[k];if(!G)return _monuImg(k);const n=NIGHT;if(n&&!GFX[k+"_n"]&&MLIT.has(k))return _monuImg(k);const key="G"+k+(n?"n":"");if(MONI[key])return MONI[key];let im=n?(GFX[k+"_n"]||NI(G,.5)):G;im._xl=1;return MONI[key]=im};
/* horizon : panorama de toits peint, en parallaxe lente */
const _tile=tile;
tile=function(im){const P=NIGHT?GFX.sky_n:GFX.sky_d;if(!P||(im!==SKY&&!(typeof SKYNC!="undefined"&&im===SKYNC)))return _tile(im);
 const ph=Math.round(H*.13),tw=Math.round(ph*P.width/P.height),src=xlLvl(P,tw),sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=true;
 let x0=((Math.round(bgX*.92)%tw)+tw)%tw-tw;const y=Math.round(HZ-ph+Math.max(3,ph*.06));for(;x0<W;x0+=tw)g.drawImage(src,x0,y,tw,ph);g.imageSmoothingEnabled=sm};
/* façades peintes (de jour) : bandeau 90 m × 27 m à 20 px/m, raccord horizontal ; la nuit garde les façades d'origine (fenêtres allumées) */
const _texDay=texDay,TEXG={};let TXBY=0;
texDay=function(k){if(TXBY)return _texDay(k);const src=GFX["fac_"+k]||((k=="h1"||k=="h2")&&GFX.fac_h);if(!src)return _texDay(k);if(TEXG[k])return TEXG[k];
 const c=cvs(TW*FQ,TH*FQ),x=c.getContext("2d");x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";const w=c.width,off=(k=="h2"&&!GFX.fac_h2)?Math.round(w*.5):0;x.drawImage(src,-off,0,w,c.height);if(off)x.drawImage(src,w-off,0,w,c.height);c._q=FQ;c._w=[];return TEXG[k]=c};
const _texN=texN;texN=function(k){TXBY=1;try{return _texN(k)}finally{TXBY=0}};

/* ===== Rendu v2 : ciel en dégradé + soleil, brume de distance, ombres douces, vignette, traits de vitesse, haies ===== */
let FXON=1;try{FXON=localStorage.getItem("prFx")===null?1:+localStorage.getItem("prFx")}catch(e){}
const SHAD=(function(){const c=document.createElement("canvas");c.width=128;c.height=48;const x=c.getContext("2d"),gr=x.createRadialGradient(64,24,4,64,24,62);gr.addColorStop(0,"rgba(0,0,0,.62)");gr.addColorStop(.55,"rgba(0,0,0,.4)");gr.addColorStop(1,"rgba(0,0,0,0)");x.save();x.scale(1,48/128);x.fillStyle=gr;x.beginPath();x.arc(64,64,64,0,7);x.fill();x.restore();return c})();
function shad(dx,Y,dw,dh){const h=Math.max(2,dh*.3);g.drawImage(SHAD,dx-dw*.1,Y-h*.62,dw*1.2,h)}
function skyDay(hz,bx){const gr=g.createLinearGradient(0,0,0,hz);if(WX==1){gr.addColorStop(0,"#6f7f95");gr.addColorStop(1,"#b9c2cc")}else{gr.addColorStop(0,"#2f7fe0");gr.addColorStop(.45,"#6aaef0");gr.addColorStop(.8,"#b4d9f6");gr.addColorStop(1,"#f3e6cf")}g.fillStyle=gr;g.fillRect(0,0,W,hz+1);
 if(WX==0){const sx=((W*.72-bx*.25)%(W*1.6)+W*1.6)%(W*1.6)-W*.3,sy=Math.max(34,hz*.42);g.globalCompositeOperation="lighter";let r=g.createRadialGradient(sx,sy,0,sx,sy,W*.36);r.addColorStop(0,"rgba(255,244,205,.75)");r.addColorStop(.12,"rgba(255,232,170,.34)");r.addColorStop(.45,"rgba(255,220,160,.1)");r.addColorStop(1,"rgba(255,220,160,0)");g.fillStyle=r;g.fillRect(0,0,W,hz+1);g.globalCompositeOperation="source-over";g.fillStyle="#fffbe6";g.beginPath();g.arc(sx,sy,Math.max(9,W*.014),0,7);g.fill();FXS.x=sx;FXS.y=sy}}
const FXS={x:0,y:0,vg:null,vw:0,vh:0,vn:-1};
function fxVig(){const n=NIGHT?1:0;if(FXS.vg&&FXS.vw==W&&FXS.vh==H&&FXS.vn==n)return FXS.vg;const c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d"),w=c.width,h=c.height,gr=x.createRadialGradient(w/2,h*.52,Math.min(w,h)*.42,w/2,h*.52,Math.max(w,h)*.72);gr.addColorStop(0,"rgba(8,6,20,0)");gr.addColorStop(.7,"rgba(8,6,20,"+(n?.3:.16)+")");gr.addColorStop(1,"rgba(8,6,20,"+(n?.62:.42)+")");x.fillStyle=gr;x.fillRect(0,0,w,h);FXS.vg=c;FXS.vw=W;FXS.vh=H;FXS.vn=n;return c}
function fxPost(){if(!FXON||!pl||state=="menu")return;g.setTransform(1,0,0,1,0,0);const ps=segs[Math.floor((pl.pos+PZ)/SL)],tun=ps&&ps.tun,CK=VIEW==1;
 if(!CK&&!tun){/* brume de distance : fond la route dans le ciel à l'horizon */
  const a=NIGHT?.34:WX==2?.5:.3,c=NIGHT?"20,26,52":WX==1?"170,180,192":"226,232,238",y0=HZ-Math.round(H*.035),y1=HZ+Math.round(H*.11),gr=g.createLinearGradient(0,y0,0,y1);gr.addColorStop(0,"rgba("+c+",0)");gr.addColorStop(.26,"rgba("+c+","+a+")");gr.addColorStop(1,"rgba("+c+",0)");g.fillStyle=gr;g.fillRect(0,y0,W,y1-y0);
  const v=pl.v;if(v>135&&state=="race"){const k=Math.min(1,(v-135)/110);g.strokeStyle="rgba(255,255,255,"+(.05+.13*k)+")";g.lineWidth=Math.max(1,W/640);g.beginPath();const cx=W/2,cy=HZ+H*.04,f=Math.floor(T*30);for(let i=0;i<22;i++){const h1=hs(i*17+f*3),h2=hs(i*31+f*7+5),an=h1*6.283,r0=(.42+h2*.25)*W,r1=r0+(.05+.1*k)*W;if(Math.sin(an)<-.25)continue;g.moveTo(cx+Math.cos(an)*r0,cy+Math.sin(an)*r0*.62);g.lineTo(cx+Math.cos(an)*r1,cy+Math.sin(an)*r1*.62)}g.stroke()}}
 if(!TXSL)g.drawImage(fxVig(),0,0)}

/* ===== Voitures dessinées (Gemini, style BD) : peintes à la couleur voulue, feux stop, mêmes tailles et collisions que les sprites d'origine ===== */
const CARG={0:"p0",1:"p1",2:"p2",3:"p3",4:"p4",5:"p5",6:"p6",7:"p7",8:"pol",9:"p9",10:"p10",11:"p11"},NPG={hatch:"n_hatch",sedan:"n_sedan",city:"n_city",suv:"p6",mpv:"n_mpv",estate:"n_estate",coupe:"n_coupe",taxi:"n_taxi",van:"n_van",truck:"n_truck",bus:"n_bus",moto:"p7",scoot:"n_scoot"},NOTINT={p7:1,p11:1,pol:1,n_taxi:1,n_truck:1,n_bus:1,n_scoot:1};
function hex3(c){c=String(c||"#888").replace("#","");if(c.length==3)c=c[0]+c[0]+c[1]+c[1]+c[2]+c[2];const n=parseInt(c,16);return[(n>>16)&255,(n>>8)&255,n&255]}
function carPaint(key,col,brk,w,h,vest,plate){const im=GFX["car_"+key],c=document.createElement("canvas");c.width=w;c.height=h;const x=c.getContext("2d");x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";
 const s=Math.min(w*.98/im.width,h*.98/im.height),dw=im.width*s,dh=im.height*s;x.drawImage(im,(w-dw)/2,h-dh,dw,dh);
 try{const d=x.getImageData(0,0,w,h),p=d.data,T=col&&!NOTINT[key]?hex3(col):null,lum=T?(T[0]*.3+T[1]*.59+T[2]*.11):0,lift=T?(lum<60?26:lum<120?14:6):0;
  let pb=null;if(plate){const rows=[];for(let y=Math.round(h*.3);y<h*.93;y++){let n=0,x0=w,x1=0;for(let X=Math.round(w*.28);X<w*.72;X++){const i=(y*w+X)*4;if(p[i+3]>200&&p[i]>228&&p[i+1]>228&&p[i+2]>228){n++;if(X<x0)x0=X;if(X>x1)x1=X}}rows.push(n>w*.1?[y,x0,x1]:null)}let best=null,cur=null;for(const r of rows){if(r){cur=cur?[cur[0],r[0],Math.min(cur[2],r[1]),Math.max(cur[3],r[2])]:[r[0],r[0],r[1],r[2]];if(!best||cur[1]-cur[0]>best[1]-best[0])best=cur}else cur=null}if(best&&best[3]-best[2]>(best[1]-best[0])*2.4)pb=best}
  for(let i=0;i<p.length;i+=4){if(!p[i+3])continue;const r=p[i],g=p[i+1],b=p[i+2];if(vest){const y=(i/4/w|0)/h,lum=(r+g+b)/3;if(y>.1&&y<.5){if(vest==1&&lum>20&&lum<82&&Math.abs(r-b)<22){const sh=.5+lum/82*.62;p[i]=Math.min(255,222*sh);p[i+1]=Math.min(255,246*sh);p[i+2]=40*sh;continue}if(vest==2&&r>150&&g>120&&r>b+30&&g>b+10&&r<250){const sh=r/215;p[i]=Math.min(255,255*sh);p[i+1]=Math.min(255,138*sh);p[i+2]=24*sh;continue}}}
   if(T&&b>r+60&&b>g+35){const sh=Math.min(1.1,b/226),hl=Math.max(0,Math.min(1,(g-108)/150))*.5;for(let q=0;q<3;q++){const v=Math.min(255,(T[q]+lift)*sh);p[i+q]=v+(255-v)*hl}}
   else if(r>150&&g<100&&b<100&&r>g*1.9){if(brk){p[i]=255;p[i+1]=Math.min(255,g+75);p[i+2]=Math.min(255,b+55)}else{p[i]=r*.8;p[i+1]=g*.7;p[i+2]=b*.7}}}
  x.putImageData(d,0,0);if(pb){const ph=pb[1]-pb[0]+1,pw=pb[3]-pb[2]+1;x.fillStyle='#f4f4f0';x.fillRect(pb[2],pb[0],pw,ph);x.fillStyle='#1f4fb4';x.fillRect(pb[2],pb[0],pw*.09,ph);x.fillRect(pb[2]+pw*.91,pb[0],pw*.09,ph);x.fillStyle='#15151b';x.font='bold '+Math.round(ph*.78)+'px Arial Narrow,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(plate,pb[2]+pw/2,pb[0]+ph*.56,pw*.78)}}catch(e){return null}c._xl=1;return c}
CARS.forEach((c,i)=>{const k=CARG[i];if(!k)return;const o=c.mk;let dim=null;c.mk=(b,col)=>{if(!GFX["car_"+k])return o(b,col);if(!dim){const t=o(0,col);dim=[t.width,t.height,t._s]}const r=carPaint(k,col||c.col,b,dim[0],dim[1],0,i<8&&typeof PLATES!='undefined'?PLATES[i]:i==8?'PN-017-PP':i==9?'BV-570-US':i==10?'KT-260-RS':null);if(!r)return o(b,col);r._s=dim[2];return r}});
const NPV={hatch:['n_hatch','p0','n_hatch','v_micro'],sedan:['n_sedan','v_old','n_sedan'],city:['n_city','v_micro','p1'],suv:['p6','v_4x4','v_pickup'],coupe:['n_coupe','v_cabrio','p2'],estate:['n_estate','p3'],deuche:['v_old','v_cabrio'],van:['n_van','v_pickup','n_van'],truck:['n_truck','v_dump','n_truck']};
function npKey(o){const v=o&&NPV[o.t];if(!v)return o&&NPG[o.t];let h=0;for(const ch of String(o.col))h=(h*31+ch.charCodeAt(0))>>>0;return v[h%v.length]}
function npApply(o){const k=npKey(o);if(!k||!GFX["car_"+k]||o._g)return;o._g=1;try{const vs=o.t=='moto'?1:o.t=='scoot'?2:0,a=carPaint(k,o.col,0,o.c.width,o.c.height,vs);if(!a)return;gfxSwap(o.c,a);const cb=o.cb;if(cb&&cb!==o.c)gfxSwap(cb,carPaint(k,o.col,1,cb.width,cb.height,vs))}catch(e){}}
const _aiSprXL=aiSprXL;aiSprXL=function(t,col){const o=_aiSprXL(t,col);if((t=='moto'||t=='scoot')&&!o._big){o._big=1;o.u*=1.22}npApply(o);return o};
function carReady(k){try{CARS.forEach((c,i)=>{if(CARG[i]==k)PSP[i]=[c.mk(0,PCOL[i]),c.mk(1,PCOL[i])]});for(const q in AS)if(npKey(AS[q])==k)npApply(AS[q]);
 if(k=="pol"&&typeof POLR!="undefined"){const a=POLR[0],w=a.width,h=a.height;const f=carPaint("pol",null,0,w,h);if(!f)return;gfxSwap(POLR[0],carPaint("pol",null,0,w,h));const x=f.getContext("2d");x.globalCompositeOperation="source-atop";x.fillStyle="rgba(120,190,255,.75)";x.fillRect(0,0,w,h*.2);gfxSwap(POLR[1],f)}
 if(state=="menu"&&document.querySelector(".cards .card img"))CARS.forEach((c,i)=>{const im=document.getElementById("pv"+i);if(im&&CARG[i]==k)im.src=carImg(i)})}catch(e){}}
const _gfxReady=gfxReady;gfxReady=function(k,im){_gfxReady(k,im);if(k.slice(0,4)=="car_")carReady(k.slice(4))};
/* --- phares : faisceau à bords doux --- */
const _beam=beam;beam=function(x0,y0,w0,yF,wF,a){_beam(x0,y0,w0,yF,wF,a*.38);const cy=y0-(y0-yF)*.42,rx=wF*.42,ry=(y0-yF)*.5;g.save();g.globalCompositeOperation='lighter';g.translate(x0,cy);g.scale(1,ry/rx);const gr=g.createRadialGradient(0,0,0,0,0,rx);gr.addColorStop(0,'rgba(255,238,190,'+a*.75+')');gr.addColorStop(1,'rgba(255,238,190,0)');g.fillStyle=gr;g.fillRect(-rx,-rx,rx*2,rx*2);g.restore()};

/* ===== Habillage v2 : façades de nuit peintes, piétons et potelets en trait BD, tags et verdure sur le périph', voiture qui vit ===== */
const TEXGN={},_texN3=texN;
texN=function(k){const src=GFX["fac_"+k+"_n"]||((k=="h1"||k=="h2")&&GFX.fac_h_n);if(!src)return _texN3(k);if(TEXGN[k])return TEXGN[k];
 const c=cvs(TW*FQ,TH*FQ),x=c.getContext("2d");x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";const w=c.width,off=(k=="h2"&&!GFX.fac_h2_n)?Math.round(w*.5):0;x.drawImage(src,-off,0,w,c.height);if(off)x.drawImage(src,w-off,0,w,c.height);c._q=FQ;c._w=[];return TEXGN[k]=c};
function pedXL(t,umb){const c=document.createElement("canvas");c.width=150;c.height=400;const x=c.getContext("2d");x.lineJoin=x.lineCap="round";const K=t.kid?.74:1,O="#16161c";x.translate(75,392);x.scale(K,K);
 const S=(fn,col)=>{x.beginPath();fn();x.strokeStyle=O;x.lineWidth=7;x.stroke();x.fillStyle=col;x.fill()},rr=(a,b,w,h,r)=>x.roundRect?x.roundRect(a,b,w,h,r):x.rect(a,b,w,h),body=t.coat||t.top||"#888",sk=t.sk||"#f0c8a0";
 if(umb){const uc=typeof umb=="string"?umb:"#c0392b";x.strokeStyle=O;x.lineWidth=5;x.beginPath();x.moveTo(40,-356);x.lineTo(40,-190);x.stroke();S(()=>{x.moveTo(-64,-352);x.quadraticCurveTo(0,-424,72,-352);x.closePath()},uc)}
 if(t.skirt){S(()=>rr(-14,-128,11,118,5),sk);S(()=>rr(3,-128,11,118,5),sk)}else{S(()=>rr(-21,-150,19,140,7),t.legs||"#333");S(()=>rr(2,-150,19,140,7),t.legs||"#333")}
 S(()=>rr(-25,-17,25,17,7),t.shoe||"#111");S(()=>rr(0,-17,25,17,7),t.shoe||"#111");
 if(t.skirt)S(()=>{x.moveTo(-25,-190);x.lineTo(25,-190);x.lineTo(33,-112);x.lineTo(-33,-112);x.closePath()},t.skirt);
 S(()=>rr(-45,-262,17,106,8),body);S(()=>rr(28,-262,17,106,8),body);S(()=>x.arc(-36,-150,8.5,0,7),sk);S(()=>x.arc(37,-150,8.5,0,7),sk);
 S(()=>rr(-31,-272,62,t.coat&&!t.skirt?134:108,15),body);x.fillStyle="rgba(255,255,255,.16)";x.fillRect(-27,-266,12,96);
 if(t.coat&&t.top){x.fillStyle=t.top;x.beginPath();x.moveTo(-10,-269);x.lineTo(10,-269);x.lineTo(0,-230);x.closePath();x.fill();if(t.tie){x.fillStyle=t.tie;x.fillRect(-3,-264,6,36)}}
 if(t.acc=="brief")S(()=>rr(30,-146,32,26,3),"#5a3a1c");else if(t.acc=="hbag")S(()=>rr(-56,-188,24,28,6),"#8a2a2a");else if(t.acc=="cam")S(()=>rr(-10,-232,20,15,3),"#22222a");
 S(()=>rr(-8,-288,16,22,4),sk);S(()=>x.ellipse(0,-314,24,28,0,0,7),sk);
 if(t.long)S(()=>{x.moveTo(-27,-318);x.quadraticCurveTo(-34,-270,-22,-262);x.lineTo(-16,-300);x.closePath();x.moveTo(27,-318);x.quadraticCurveTo(34,-270,22,-262);x.lineTo(16,-300);x.closePath()},t.hair);
 S(()=>{x.moveTo(-26,-312);x.quadraticCurveTo(-30,-348,0,-348);x.quadraticCurveTo(30,-348,26,-312);x.quadraticCurveTo(10,-330,-26,-312)},t.hair||"#222");
 x.fillStyle=O;x.beginPath();x.arc(-9,-308,3.2,0,7);x.arc(9,-308,3.2,0,7);x.fill();if(t.glasses){x.strokeStyle=O;x.lineWidth=3;x.strokeRect(-17,-315,13,11);x.strokeRect(4,-315,13,11)}
 if(t.hat=="cap"){S(()=>rr(-27,-350,54,20,9),t.hatc||"#c01818");S(()=>rr(-6,-336,40,8,4),t.hatc||"#c01818")}else if(t.hat)S(()=>rr(-27,-340,54,10,4),t.hatc||"#e8e8ee");
 c._xl=1;return c}
function bollXL(){const c=document.createElement("canvas");c.width=50;c.height=140;const x=c.getContext("2d");x.lineJoin="round";x.strokeStyle="#16161c";x.lineWidth=5;const S=(fn,col)=>{x.beginPath();fn();x.stroke();x.fillStyle=col;x.fill()};
 S(()=>x.roundRect?x.roundRect(14,26,22,110,4):x.rect(14,26,22,110),"#4a3a2c");S(()=>x.arc(25,18,13,0,7),"#4a3a2c");x.fillStyle="#d8b060";x.fillRect(15,50,20,9);x.fillStyle="rgba(255,255,255,.2)";x.fillRect(17,30,5,104);c._xl=1;return c}
function art2Init(){try{PIETONS2.forEach((c,i)=>{if(!GFX['ped'+i])gfxSwap(c,pedXL(PTYPES[i]))});PIETONS2R.forEach((c,i)=>{if(!GFX['pedr'+i%6])gfxSwap(c,pedXL(PTYPES[i],UMB[i%UMB.length]))});gfxSwap(BOLL,bollXL())}catch(e){console.error(e)}}
/* périph' : tags sur le mur de droite, cimes d'arbres par-dessus les murs */
const TAGC=[["#ff4fa0","#ffd23f","#2aa8ff"],["#3cd66a","#f4f4f0","#7a3bd8"],["#ff8a1c","#22c8d8","#f4f4f0"],["#ffd23f","#d6281c","#2ab0ff"],["#b8f04a","#ff4fa0","#f4f4f0"]];
const _sidePa=sideP;sideP=function(s,k){_sidePa(s,k);if(MODE!=1||s.tun||s.lod||s.rr!==undefined||s.gw||s.bg||s.y<-120||s.y>140)return;const z=s.zone;if(z!="peri"&&z!="city")return;
 if(GFX.graf){const zu=s.z1*PM/167,pr=Math.floor((613-zu)/TW),pl_=Math.floor(zu/TW);texFace(s,1.6-.012,1,grafTex(pr*7+1),0,600,30);if(!s.gb)texFace(s,-3.6+.012,-1,grafTex(pl_*5+2),0,600,30);return}
 const i=s.i,G=Math.floor(i/16),j=i-G*16;if(hs(G*17+3)>.45||j<2||j>13)return;const P=TAGC[Math.floor(hs(G*5+1)*TAGC.length)],e=1.6-.012,b=60+hs(G)*50,L=Math.floor((j-2)/3),ph=hs(G+L*7)*6,
  top=u=>b+150+hs(G*3+L)*120+Math.sin((j-2+u)*1.9+ph)*38,t0=top(0),t1=top(1),c=P[L%3],c2=P[(L+1)%3];
 q(s,e,0,1,b-12,t0+12,"#16161c",k,e,t1+12);q(s,e,0,1,b,t0,c,k,e,t1);q(s,e,0,1,b+(t0-b)*.62,b+(t0-b)*.8,"#f4f4f0",k,e,b+(t1-b)*.8);q(s,e,0,1,b,b+(t0-b)*.22,c2,k,e,b+(t1-b)*.22);
 if((j-2)%3==0)q(s,e,0,.1,b-12,t0+12,"#16161c",k,e,t0+12);if(j%4==1)q(s,e,.4,.5,b-60-hs(i)*50,b,c,k)};
function crownOf(im){const c=document.createElement("canvas"),h=Math.round(im.height*.62);c.width=im.width;c.height=h;c.getContext("2d").drawImage(im,0,0);c._xl=1;return c}
function periGreen(){if(MODE!=1)return;const CR=[crownOf(SP.tree[0]),crownOf(SP.tree[1])];for(const s of segs){if(!s||s.tun||s.bg||s.y<-120||s.y>140||s.rr!==undefined||s.gw)continue;const i=s.i,z=s.zone,nb=segs[i+3];if(z!="peri"&&z!="city")continue;if(nb&&(nb.rr!==undefined||nb.bg||nb.y>140||nb.tun))continue;
 if(i%9==2&&hs(i+41)<.8)s.spr.push({c:CR[(i>>1)&1],o:2.25+hs(i+2)*.5,w:1500+hs(i)*700,h:600+hs(i+3)*80});if(i%11==1&&hs(i+77)<.8)s.spr.push({c:CR[i&1],o:-4.3-hs(i+9)*.6,w:1700+hs(i+4)*700,h:600+hs(i+6)*80})}}

/* éléments de rue dessinés (Gemini) : passants, terrasses, vélos, abribus, fresques du périph' */
const GRAFT={};function grafTex(h){const L=["graf","graf_b","graf_c"].filter(k=>GFX[k]),k=L[Math.floor(hs(h*3.7+11)*L.length)%L.length],n=NIGHT?1:0,id=k+n;if(GRAFT[id])return GRAFT[id];const im=GFX[k],c=document.createElement("canvas");c.width=im.width;c.height=im.height;const x=c.getContext("2d");x.drawImage(im,0,0);if(n){x.globalCompositeOperation="source-atop";x.fillStyle="rgba(14,18,44,.62)";x.fillRect(0,0,c.width,c.height)}c._q=im.width/TW;return GRAFT[id]=c}
const _gfxReady2=gfxReady;gfxReady=function(k,im){_gfxReady2(k,im);try{let m;if(m=/^ped(\d+)$/.exec(k)){const c=PIETONS2[+m[1]];if(c)gfxSwap(c,im)}else if(m=/^pedr(\d)$/.exec(k)){PIETONS2R.forEach((c,i)=>{if(i%6==+m[1])gfxSwap(c,im)})}
 else if(k=="terra")gfxSwap(TERRA,im);else if(k=="velibs")gfxSwap(VELIBS,im);else if(k=="shelt"&&typeof SHELT!="undefined")gfxSwap(SHELT,im)}catch(e){}};
/* feux tricolores dessinés */
const _drawLight=drawLight;drawLight=function(s,L){const im=GFX.tlight;if(!im)return _drawLight(s,L);const r=red(L),ht=2000*s.sc1*VF,w=ht*im.width/im.height;if(ht<3)return;const sm=g.imageSmoothingEnabled;g.imageSmoothingEnabled=true;
 for(const sd of[-1,1]){const xc=s.X1c+sd*1.12*RW*s.sc1*FX,x0=xc-w*.6,y0=s.Y1-ht,lx=x0+w*.61,rd=Math.max(1,w*.115);g.drawImage(NI(im,.6),Math.round(x0),Math.round(y0),Math.max(1,Math.round(w)),Math.round(ht));
  const off=(f)=>{g.fillStyle="rgba(12,12,16,.74)";g.beginPath();g.arc(lx,y0+ht*f,rd,0,7);g.fill()};off(.147);off(r?.234:.058);g.globalCompositeOperation="lighter";glow(lx,y0+ht*(r?.058:.234),rd*(NIGHT?5:2.6),r?"255,40,30":"60,255,100",NIGHT?.7:.55);g.globalCompositeOperation="source-over"}g.imageSmoothingEnabled=sm};

/* ===== Habitacle dessiné (Gemini) avec aiguilles, rétroviseur et GPS vivants ; police de face ; affiches ===== */
function fitSwap(c,im){const x=c.getContext("2d"),w=c.width,h=c.height,s=Math.min(w/im.width,h/im.height),dw=im.width*s,dh=im.height*s;x.globalCompositeOperation="source-over";x.clearRect(0,0,w,h);x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";x.drawImage(im,(w-dw)/2,h-dh,dw,dh);for(const k of Object.keys(c))if(k=="_lv"||k.slice(0,2)=="_n")delete c[k]}
const _gfxReady3=gfxReady;gfxReady=function(k,im){_gfxReady3(k,im);try{if(k=="polf"){fitSwap(POLF[0],im);fitSwap(POLF[1],im);const x=POLF[1].getContext("2d");x.globalCompositeOperation="source-atop";x.fillStyle="rgba(120,190,255,.6)";x.fillRect(0,0,POLF[1].width,POLF[1].height*.24)}}catch(e){}};
function adSwap(){try{if(MODE==1)return;for(const s of segs)for(const p of s.spr)if(p.c===PIZZAB){const a=GFX["ad"+((s.i/170|0)%4)];if(a)p.c=a}}catch(e){}}

/* ===== Immeubles v3 : plus de façades (tirage par pâté de maisons), côté soleil / côté ombre, pied de mur assombri ===== */
const FVAR={h1:["fac_h","fac_h3","fac_h4"],h2:["fac_h2","fac_h4","fac_h3"],b:["fac_b","fac_b2"]},FVC={};
function facCv(name){const k=name+(NIGHT?"_n":"");if(FVC[k])return FVC[k];const src=GFX[k];if(!src)return null;const c=cvs(1800,540),x=c.getContext("2d");x.imageSmoothingEnabled=true;x.imageSmoothingQuality="high";x.drawImage(src,0,0,1800,540);c._q=1;return FVC[k]=c}
const _texOfB=texOf;texOf=function(k){const t=_texOfB(k);if(t&&FVAR[k]&&t.width>=1800)t._fk=k;return t};
const _texFaceB=texFace;
texFace=function(s,e,sd,tex,k,ht,h0){const fk=tex&&tex._fk;if(!fk)return _texFaceB(s,e,sd,tex,k,ht,h0);
 const nm=FVAR[fk],V=[tex];for(let i=1;i<nm.length;i++){const c=facCv(nm[i]);if(c)V.push(c)}
 h0=h0||0;const a=s.sc1*FX,b=s.sc2*FX,xN=W/2+a*(e*RW-s.cx1),xF=W/2+b*(e*RW-s.cx2),wd=Math.abs(xF-xN);if(wd<.35)return;if((xN<0&&xF<0)||(xN>W&&xF>W))return;
 const H_=ht||FH,yNt=s.Y1-s.sc1*(H_+h0)*VF,yNb=s.Y1-s.sc1*h0*VF+1,yFt=s.Y2-s.sc2*(H_+h0)*VF,yFb=s.Y2-s.sc2*h0*VF+1,sg=sd<0?1:-1,o0=sd<0?0:613,uN=s.z1*PM/167*sg+o0,uF=s.z2*PM/167*sg+o0,fh=(yNb-yNt)*QQ;
 const n=Math.max(1,Math.ceil(wd/(wd>200?7:4)));
 for(let j=0;j<n;j++){const t0=j/n,t1=(j+1)/n,tm=(t0+t1)/2,d0=xN+(xF-xN)*t0,d1=xN+(xF-xN)*t1;if(Math.max(d0,d1)<0||Math.min(d0,d1)>W)continue;
  const ua=uN+(uF-uN)*t0,ub=uN+(uF-uN)*t1,per=Math.floor((ua+ub)/3600),T_=V.length>1?V[Math.floor(hs(per*13+(sd<0?3:8)+fk.length*5)*V.length)%V.length]:tex,q=T_._q||1,th0=T_.height,lv=fh>th0*.7?0:fh>th0*.35?1:fh>th0*.17?2:3,M=mips(T_)[lv],f=q/(1<<lv),tw=M.width,th=M.height;
  let sx=Math.min(ua,ub)*f,sw=Math.max(.5,Math.abs(ub-ua)*f);sx=((sx%tw)+tw)%tw;if(sx+sw>tw)sx=tw-sw;
  const yt=yNt+(yFt-yNt)*tm,yb=yNb+(yFb-yNb)*tm,tp=Math.max(yt,0),bt=Math.min(yb,H);if(bt<=tp||yb-yt<.5)continue;g.drawImage(M,sx,(tp-yt)/(yb-yt)*th,sw,Math.max(.5,(bt-tp)/(yb-yt)*th),Math.min(d0,d1),tp,Math.abs(d1-d0)+.8,bt-tp)}
 /* lumière : la rive droite de la rue est à l'ombre, la gauche prend le soleil ; pied de mur plus sombre */
 const m=FH/27,yb1=hh=>s.Y1-s.sc1*(h0+hh)*VF,yb2=hh=>s.Y2-s.sc2*(h0+hh)*VF;
 if(!NIGHT){g.globalAlpha=1;if(sd>0)P4(xN,yb1(H_*.86),xF,yb2(H_*.86),xF,yFb,xN,yNb,"rgba(26,36,84,.16)");else P4(xN,yb1(H_*.86),xF,yb2(H_*.86),xF,yFb,xN,yNb,"rgba(255,212,140,.08)")}
 P4(xN,yb1(1.5*m),xF,yb2(1.5*m),xF,yFb,xN,yNb,"rgba(12,12,26,.10)");P4(xN,yb1(.45*m),xF,yb2(.45*m),xF,yFb,xN,yNb,"rgba(12,12,26,.16)");
 if(k>0){g.globalAlpha=Math.min(.82,k/18);P4(xN,yNt,xF,yFt,xF,yFb,xN,yNb,NIGHT?"rgb(10,14,30)":"rgb(168,200,232)")}g.globalAlpha=1};

/* ===== Garage v3 : Bison V8, Katana RS, Frelon 560 ; l'Atlas devient un tank, la Furia une fusée ===== */
(function(){
 GB[9]={red:6200,max:7000,idle:750,cyl:8,tops:[72,118,165,212,262],tank:61,cons:17,mix:[.7,.75,.06],cut:.85,lfo:1};
 GB[10]={red:8000,max:9000,idle:950,cyl:6,tops:[62,102,142,182,218,252],tank:65,cons:14,turbo:1,mix:[.5,.42,.3],cut:1.2};
 GB[11]={red:8000,max:9000,idle:1300,cyl:2,tops:[178],tank:15,cons:5,auto:1,mix:[.35,.3,.5],cut:1.8};
 UNL[9]=8;UNL[10]=16;UNL[11]=3;CVAL[9]={v:54000,km:"34 700"};CVAL[10]={v:72000,km:"121 500"};CVAL[11]={v:12500,km:"9 800"};
 try{INT[9]=INT[0];INT[10]=INT[1];INT[11]=INT[7];DASH[11]=DASH[7]}catch(e){}
 try{CK2[10]=CK2[1];CK2[9]=Object.assign({},CK2[2],{st:"rally"})}catch(e){}
 /* Furia : légère et nerveuse */
 Object.assign(CARS[2],{sub:"1.4 turbo • 185 ch • 870 kg • LA FUSÉE",vmax:232,acc:22.5,grip:6.5,steer:1.08,dmg:1.1,s:[4,5,3,2]});GB[2].tops=[55,95,138,185,232];
 /* Atlas : le tank */
 Object.assign(CARS[6],{sub:"LE TANK • ENCAISSE LES CHOCS ET LA POLICE",vmax:218,acc:17.5,grip:6.4,dmg:.38,off:1,tank:1,s:[3,3,3,5]});GB[6].tops=[48,80,112,145,172,196,210,218];
})();
/* ===== Rendu pseudo-3D vue arrière ===== */
const CC={},BRIGHT={"#ffe9a8":1,"#fff3c8":1,"#ffd27a":1};
const WALLC=["#e6dbbf","#dcd0b0","#eee5cd","#d8cdb3","#e2d6b6"],SHOP=["#c0392b","#2a6f4a","#1f4e8c","#e0a020","#7a3b8a","#222833"],WIN="#2e3d5e",ROOFC="#586072";
function tkey(t,sd){return t=="l"||t=="v"||t=="a"||t=="b"||t=="g"?t:(sd<0?"h1":"h2")}
function wall(s,sd,st,k){const t=st.t;if(t=="g"){texFace(s,sd*1.75,sd,texOf("g"),k);return}texFace(s,(t=="c"?3:1.75)*sd,sd,texOf(tkey(t,sd)),k)}
function drawLight(s,L){const pxw=s.sc1*FX,r=red(L);for(const sd of[-1,1]){const xc=s.X1c+sd*1.12*RW*pxw,ph=1700*s.sc1*VF,pw=Math.max(1,90*pxw),hw=Math.max(2,300*pxw),hh=Math.max(4,720*s.sc1*VF),hx=Math.round(xc-hw/2),hy=Math.round(s.Y1-ph-hh*.4);
g.fillStyle="#1c1c24";g.fillRect(Math.round(xc-pw/2),Math.round(s.Y1-ph),Math.round(pw),Math.round(ph));g.fillStyle="#101018";g.fillRect(hx,hy,Math.round(hw),Math.round(hh));
const lw=Math.max(1,Math.round(hw*.6)),lh=Math.max(1,Math.round(hh*.3));g.fillStyle=r?"#ff3030":"#401010";g.fillRect(Math.round(xc-lw/2),hy+Math.round(hh*.1),lw,lh);g.fillStyle=r?"#103010":"#30ff60";g.fillRect(Math.round(xc-lw/2),hy+Math.round(hh*.58),lw,lh);if(NIGHT){g.globalCompositeOperation="lighter";glow(xc,hy+hh*(r?.25:.73),hw*1.6,r?"255,40,30":"60,255,100",.6);g.globalCompositeOperation="source-over"}}}
const BC=["#b9654a","#d8cfbd","#e2dccd","#8a8f99","#c9a27a"];
function bld(s,e,k,b){texFace(s,e,e<0?-1:1,texOf(hs(Math.floor(s.g0/300)+(e<0?5:9))<.5?"b":"h2"),k,FH,b||0)}
function roadP(s,k){const alt=(s.i>>2)&1,y1=Math.round(s.Y1)+1,y2=Math.round(s.Y2),hw=MS.hwy,z=s.zone,gcol=z=="field"?((s.i>>4)&1?(alt?"#86a258":"#809c52"):(alt?"#76934c":"#708d46")):z=="park"?((s.i>>4)&1?(alt?"#72a452":"#6c9e4c"):(alt?"#629244":"#5c8c3e")):(s.y>140||s.bg)?(alt?"#6a6e77":"#666a73"):(alt?"#8b8f98":"#858992");
P4(0,y1,W,y1,W,y2,0,y2,C(gcol,k));const rc=(s.i/3|0)%2?"#4c4f61":"#4a4d5f";
if(!s.tun){band(s,-3.16,-1.12,rc,k);band(s,-1.12,-1,"#9a9ea8",k);band(s,-3.15,-3.13,"#f0f0f0",k);band(s,-1.15,-1.13,"#f0f0f0",k);if(!alt)[-1.63,-2.13,-2.63].forEach(x=>band(s,x-.012,x+.012,"#f0f0f0",k))}
band(s,-1,1,rc,k);
if(s.rr!==undefined){if(s.gb){band(s,1,s.rl,z=="field"||z=="park"?"#6f8f4a":"#8a8e96",k)}
else if(s.gz){band(s,1,s.rl,rc,k);if(((s.i+(s.ek|0))>>1)&1)band(s,1.02,s.rl-.02,"#e8e8e8",k)}
band(s,s.gb||s.gz?s.rl:1,s.rr,rc,k);band(s,s.rr-.015,s.rr+.005,"#f0f0f0",k);
if(s.dl){if(((s.i>>1)&3)<2)band(s,.985,1.03,"#f0f0f0",k)}else if(s.gz||s.gb){band(s,.975,.995,"#f0f0f0",k);band(s,s.rl-.01,s.rl+.012,"#f0f0f0",k)}else band(s,.975,.995,"#f0f0f0",k)}
if(!alt)[-.5,0,.5].forEach(x=>band(s,x-.012,x+.012,"#f0f0f0",k));band(s,-.99,-.97,"#f0f0f0",k);if(s.rr===undefined)band(s,.97,.99,"#f0f0f0",k)}
function cwall(s,e,h,k,e2){cwall0(s,e,h,k,e2);qTex(s,e,0,h,k,e2,.9)}function cwall0(s,e,h,k,e2){q(s,e,0,1,0,h,"#8f939d",k,e2);if(s.i%4==0)q(s,e,0,.1,0,h,"#7a7e88",k,e2);q(s,e,0,1,h-70,h,"#b8bcc4",k,e2);q(s,e,0,1,h-14,h,"#5a5e68",k,e2)}
function rail(s,e,k,e2){q(s,e,0,1,70,110,"#c8ccd4",k,e2);if(s.i%2==0)q(s,e,0,.1,0,110,"#6a6e78",k,e2);q(s,e,0,1,0,26,"#9aa0a8",k,e2)}
function nwall(s,e,sd,k,e2){nwall0(s,e,sd,k,e2);qTex(s,e,0,740,k,e2,.75)}function nwall0(s,e,sd,k,e2){q(s,e,0,1,0,720,hs(Math.floor(s.g0/40)+sd*7)<.22?"#6f9fbd":"#7b7f8a",k,e2);if(s.i%3==0)q(s,e,0,.14,0,720,"#5e626d",k,e2);q(s,e,0,1,700,740,"#9da1ac",k,e2)}
function abruit(s,e,k,e2){abruit0(s,e,k,e2);qTex(s,e,0,140,k,e2,.8)}function abruit0(s,e,k,e2){q(s,e,0,1,0,620,"#6a8a9a",k,e2);q(s,e,0,1,0,140,"#8a8e96",k,e2);if(s.i%3==0)q(s,e,0,.12,0,640,"#3a4a52",k,e2);q(s,e,0,1,600,640,"#4a5a62",k,e2)}
function eiffel(ex){g.fillStyle=NIGHT?"#c89a48":"#7d879b";for(let r=0;r<132;r++){const hf=3+Math.pow(1-r/131,2.2)*42,y=HZ-1-r;if(r<36){const w=Math.max(6,hf*.4);g.fillRect(Math.round(ex-hf),y,Math.round(w),1);g.fillRect(Math.round(ex+hf-w),y,Math.round(w),1)}else g.fillRect(Math.round(ex-hf),y,Math.round(hf*2),1)}}
const SKYC=["#3d8fe8","#58a4ee","#74b8f2","#93c9f4","#b2daf6","#c6e4f8"];
