/* Paris Rush — moteur : boucle de jeu, physique, IA du trafic, collisions, construction des circuits, rendu de la route, vue cockpit, police.
   Chargé en 3e. */
var UHDQ=(function(){try{const v=localStorage.getItem("prRes");if(v)return v=="2"?6:3}catch(e){}return ("ontouchstart" in window||navigator.maxTouchPoints>0)?3:6})(),MKX=UHDQ;
const HWYP={a1:[[511,4823],[706,7856],[5945,10362],[14797,17785]],a3:[[4203,892],[5795,1270],[9924,5233]],a4:[[2793,-2960],[4444,-4091],[8949,-6655]],a6:[[575,-4385],[-60,-12483],[1081,-15257]]};
const CENTREP=[[1381,-455],[105,-82],[-285,152],[-1111,629],[-2222,991],[-4189,1946]];
const DESTC={"Arc de Triomphe":[-4189,1946],"Place Gambetta":[3581,921],"Mairie de Malakoff":[-3889,-4721],"Mairie de Saint-Ouen":[-1276,6364],"Mairie d'Aubervilliers":[2312,6702],"Mairie d'Issy-les-Moulineaux":[-6066,-3811],"Mairie de Neuilly":[-6141,3205],"Place des Ternes":[-3926,2459],"Château de Vincennes":[6381,-1667],"Cité des Sciences":[2778,4476],"Parc Montsouris":[-961,-4068],"Stade de France":[706,7856]};



const cv=document.getElementById("c"),g=cv.getContext("2d"),ov=document.getElementById("ov");
let W=960,FX=480,VF=432;let KS=1;function WD(){return W}const H=672,SL=200,RW=1000,CH=663,PZ=715,CD=1/Math.tan(50*Math.PI/180),DR=220,KM=46.3,SEGM=1.2;let FIN=3946,TOT=4320;
const TOUCH=(window.matchMedia&&matchMedia("(pointer:coarse)").matches)||navigator.maxTouchPoints>0;let AUTO=TOUCH;try{const a=localStorage.getItem("prAuto");if(a!==null)AUTO=a=="1"}catch(e){}
var QR=(function(){try{const v=localStorage.getItem("prRes");if(v)return +v}catch(e){}return 0})();function QF(){return QR==2?2:QR==1?1:(TOUCH?1:2)}
function rs(){const por=TOUCH&&innerHeight>innerWidth*1.05;let ar=innerWidth/Math.max(1,innerHeight);ar=Math.max(por?.45:1.3,Math.min(2.25,ar));W=Math.round(H*ar/2)*2;FX=Math.min(480,W/2);VF=FX*.9;window.QQ=QF();cv.width=W*QQ;cv.height=H*QQ;document.body.classList.toggle("uhd",QQ==2);document.body.classList.toggle("portrait",por);document.body.classList.toggle("touch",TOUCH);document.body.classList.toggle("auto",AUTO);let k;
{k=Math.min(innerWidth/W,innerHeight/H);cv.style.top="50%";cv.style.transform="translate(-50%,-50%)";document.documentElement.style.setProperty("--ct",((innerHeight-H*k)/2)+"px")}
KS=k;cv.style.width=W*k+"px";cv.style.height=H*k+"px";document.documentElement.style.setProperty("--ch",(H*k)+"px")}rs();
/* ===== Réglages : nuit, vue, trafic ===== */
let NIGHT=false,VIEW=0,TRAF=1,SWH=0,HZ=0,snapL=50;
try{NIGHT=localStorage.getItem("prNight")=="1";VIEW=+(localStorage.getItem("prView")||0)||0;const t=localStorage.getItem("prTraf");if(t!==null&&t!="")TRAF=Math.max(0,Math.min(4,+t||0))}catch(e){}
const TRN=["FLUIDE","NORMAL","DENSE","BOUCHONS","AUCUN"],TRM=[.22,.5,.85,1.25,0],PRE={};
let WREC=null;
/* ===== Vue cockpit ===== */
function rrect(x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
function gauge(x,y,r,f,lab,val){g.fillStyle="#0c0c10";g.beginPath();g.arc(x,y,r+1.5,0,7);g.fill();g.fillStyle=NIGHT?"#140c06":"#1c1c22";g.beginPath();g.arc(x,y,r,0,7);g.fill();
const tc=NIGHT?"#ff9a30":"#e8e8ee";g.strokeStyle=tc;g.lineWidth=.8;for(let i=0;i<=10;i++){const a=-Math.PI*1.25+i/10*Math.PI*1.5,c=Math.cos(a),s=Math.sin(a);g.beginPath();g.moveTo(x+c*r*.78,y+s*r*.78);g.lineTo(x+c*r*.95,y+s*r*.95);g.stroke()}
if(lab=="x1000"){g.strokeStyle="#d01818";g.lineWidth=1.6;g.beginPath();g.arc(x,y,r*.88,-Math.PI*1.25+.8*Math.PI*1.5,-Math.PI*1.25+Math.PI*1.5);g.stroke()}
const a=-Math.PI*1.25+Math.max(0,Math.min(1.02,f))*Math.PI*1.5;g.strokeStyle="#ff3a2a";g.lineWidth=1.4;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*r*.86,y+Math.sin(a)*r*.86);g.stroke();g.fillStyle="#2a2a30";g.beginPath();g.arc(x,y,2.2,0,7);g.fill();
g.fillStyle=tc;g.font="bold 4px monospace";g.textAlign="center";g.fillText(lab,x,y+r*.55);if(val!==undefined){g.font="bold 6px monospace";g.fillText(String(val),x,y+r*.33)}}
function drawCockpit(st){const S_=Math.min(3,WD()/320),W=WD()/S_,H=672/S_,OX=(W-320)/2,c=CARS[ci];g.setTransform(S_,0,0,S_,0,0);if(c.moto){g.imageSmoothingEnabled=true;motoCk(W,H,st);g.imageSmoothingEnabled=false;return}g.imageSmoothingEnabled=true;SWH+=((st*.62)-SWH)*.22;
const ic=NIGHT?"#08080c":"#141419",ic2=NIGHT?"#101016":"#202027";
g.fillStyle=ic;g.fillRect(0,0,W,9);g.fillStyle=ic2;g.fillRect(0,9,W,2);
g.fillStyle=ic;g.beginPath();g.moveTo(0,0);g.lineTo(44,0);g.lineTo(16,152);g.lineTo(0,178);g.fill();g.beginPath();g.moveTo(W,0);g.lineTo(W-44,0);g.lineTo(W-16,152);g.lineTo(W,178);g.fill();
for(const [mx_,sd] of [[15,-1],[W-15,1]]){g.fillStyle=ic2;g.beginPath();g.ellipse(mx_,132,14,9,0,0,7);g.fill();const gr=g.createLinearGradient(0,124,0,140);gr.addColorStop(0,NIGHT?"#141a2a":"#8aa4c4");gr.addColorStop(1,NIGHT?"#0a0c12":"#5a6068");g.fillStyle=gr;g.beginPath();g.ellipse(mx_,132,11,6.5,0,0,7);g.fill();if(pol.on&&Math.floor(T*6)%2==(sd>0?1:0)){g.fillStyle="rgba(80,130,255,.8)";g.beginPath();g.ellipse(mx_+sd*2,133,4,2.5,0,0,7);g.fill()}}
const mx=124+OX,my=12,mw=72,mh=19;g.fillStyle=ic;g.fillRect(158+OX,0,4,13);g.fillStyle="#08080a";rrect(mx-2,my-2,mw+4,mh+4,5);g.fill();g.save();rrect(mx,my,mw,mh,4);g.clip();
const gr=g.createLinearGradient(0,my,0,my+mh);gr.addColorStop(0,NIGHT?"#0c1020":"#a8c8ec");gr.addColorStop(.45,NIGHT?"#141a2c":"#c6dcf0");gr.addColorStop(.46,NIGHT?"#16161c":"#6a6e78");gr.addColorStop(1,NIGHT?"#0c0c10":"#4a4e5a");g.fillStyle=gr;g.fillRect(mx,my,mw,mh);
if(pol.on){const f=Math.floor(T*6)%2,s=Math.max(.04,Math.min(.34,6/(pol.d+12))),im=NI(POLF[f],.6),pw=im.width*s*3/(POLF[0]._s||3),ph=im.height*s*3/(POLF[0]._s||3);g.imageSmoothingEnabled=false;g.drawImage(im,mx+mw/2-pw/2,my+mh*.48+Math.min(10,36*s)-ph*.6,pw,ph);g.globalCompositeOperation="lighter";g.fillStyle="rgba(60,110,255,"+(f?.5:.15)+")";g.fillRect(mx,my,mw/2,mh);g.fillStyle="rgba(60,110,255,"+(f?.15:.5)+")";g.fillRect(mx+mw/2,my,mw/2,mh)}
else if(NIGHT){g.globalCompositeOperation="lighter";glow(mx+mw*.4,my+mh*.55,6,"255,240,200",.5);glow(mx+mw*.5,my+mh*.55,6,"255,240,200",.5)}
g.restore();g.imageSmoothingEnabled=true;
g.translate(0,H-224);const gx=104+OX,gy=191;cabin(W,OX,gx);
{const x0=gx+95,y0=176,gw=Math.min(100,W-gx-101),gh=42;screenBezel(x0,y0,gw,gh);g.fillStyle=NIGHT?"#06101c":"#0c1e30";rrect(x0,y0,gw,gh,3);g.fill();
const pzz=pl.pos+PZ,ln=(t,y,col,bg)=>{if(bg){g.fillStyle=bg;g.fillRect(x0+2,y-6,gw-4,8)}g.fillStyle=col;g.font="bold 5px monospace";g.textAlign="center";g.fillText(String(t).toUpperCase().slice(0,32),x0+gw/2,y)};
ln(sname(Math.floor(pzz/SL)).slice(0,30),y0+8,"#ffffff","#1b4f9c");
if(MODE)ln(MODE==2?"DEST. "+MS.dest:"SORTIE "+MS.tgt.replace("Porte","P."),y0+18,"#1a1208","#ffd23f");
if(MODE==1&&MS.nx){const nx=MS.nx.find(o=>o.i*SL>pzz+60*SL);if(nx)ln("PROCH. "+NORM(nx.name).slice(0,18)+" "+Math.round((nx.i*SL-pzz)/SL*SEGM)+"M",y0+28,"#cfe0ff")}
const rem=(FIN*SL-pzz)/SL*SEGM;if(toast.u>0){if(Math.floor(T*5)%2||toast.u>1)ln(toast.t,y0+39,"#15151b","#ffd23f")}else if(MODE==1&&rem<1000&&rem>0){const nx_=nextEx(pzz);if(nx_&&!nx_.tgt){if(Math.floor(T*3)%2)ln("PAS CELLE-CI : TOUT DROIT",y0+39,"#ff9a40")}else if(Math.floor(T*3)%2)ln("SERREZ A DROITE >>",y0+39,"#ffd23f")}else ln(Math.round(rem)+" M",y0+39,"#7fe0ff")}

wheelDraw(gx);
g.imageSmoothingEnabled=false}
/* ===== Mode POLICE : intercepter les chauffards (débloqué à 10 étoiles) ===== */
let POLICE=0,PCH=0,FUG=null;const UNLPOL=10;
const CHASES=[
 {t:"LE RODÉO DU NORD",d:"UN CHAUFFARD EN COUPÉ ROUGE ZIGZAGUE ENTRE LES FILES PORTE DE BAGNOLET.",b:5,spr:["coupe","#c81414"],v:[165,212],hp:4,time:135,gap:420},
 {t:"LE FOU DU PÉRIPH’",d:"UNE BERLINE NOIRE ENCHAÎNE LES QUEUES DE POISSON DEPUIS LA PORTE MAILLOT. TOUR COMPLET S’IL LE FAUT.",b:8,spr:["sedan","#15151b"],v:[175,225],hp:5,time:170,gap:520},
 {t:"FUITE PAR LE SUD",d:"UN SUV VOLÉ FONCE VERS LA PORTE D’ORLÉANS. IL EST LOURD : 5 IMPACTS.",b:11,spr:["suv","#e0b020"],v:[155,198],hp:5,time:160,gap:520},
 {t:"LE BOLIDE DE LA NUIT",d:"UN CHAUFFARD EN SPORTIVE BLANCHE, DE NUIT, À PLUS DE 230 KM/H.",b:7,spr:["coupe","#f2f2ee"],v:[175,222],hp:5,time:150,gap:600,night:1},
 {t:"LA CAMIONNETTE VOLÉE",d:"UNE CAMIONNETTE PLEINE DE MATÉRIEL VOLÉ FORCE LE PASSAGE PORTE DE LA CHAPELLE. 6 IMPACTS POUR LA STOPPER.",b:2,spr:["van","#f4f4f4"],v:[150,195],hp:6,time:140,gap:480}];
function policeStart(i){POLICE=1;PCH=i;const C=CHASES[i];if(C.night&&!NIGHT){setNight(1);POLICE_N=1}dmgSet(PCI,0);start(PCI,C.b)}
let POLICE_N=0;
function fugSpawn(){const C=CHASES[PCH],sp=aiSpr(C.spr[0],C.spr[1]);const z=pl.pos+PZ+C.gap*SL/4.2;FUG={z,off:LANES[1]||0,v:0,base:C.v[0]*KM,spr:sp,si:Math.floor(z/SL),fug:1,hp:C.hp,cd:0,tl:0};
 for(const c of cars)if(c.z>z-1800&&c.z<z+5000)c.z+=9000;cars.push(FUG);if(segs[FUG.si])segs[FUG.si].cars.push(FUG);msg("CHAUFFARD EN FUITE : INTERCEPTE-LE !",2.6)}
/* ===== Mode police v2 : chauffard rapide, qui esquive, repart après les chocs et ne se laisse plus distancer ===== */
function fugMove(c,dt){const C=CHASES[PCH],pz=pl.pos+PZ,gap=c.z-pz,gm=gap/SL*SEGM,pv=pl.v*KM,vmin=C.v[0]*KM,vmax=C.v[1]*KM,s=segs[Math.floor(c.z/SL)];let tgt;
 if(gm>320)tgt=vmin;else if(gm>80)tgt=(vmin+vmax)/2+(vmax-vmin)*.12*Math.sin(T*.6+c.hp);else if(gm>25)tgt=Math.min(vmax*1.12,Math.max(vmax,pv-25*KM));else if(gm>0)tgt=Math.min(vmax*1.25,pv+(Math.abs(pl.x-c.off)<.3?-8:6)*KM);else tgt=Math.min(vmax*1.22,pv+40*KM);
 if(c.bst>0){c.bst-=dt;tgt=Math.max(tgt,vmax*1.1)}
 if(s)tgt*=1-Math.min(.22,Math.abs(s.curve)*.05);
 if(c.st>0){c.st-=dt;tgt=Math.min(tgt,c.v)}
 let ob=1e9,obv=0;for(const o of cars){if(o===c||Math.abs(o.off-c.off)>.24)continue;const d=o.z-c.z;if(d>0&&d<ob){ob=d;obv=o.v}}
 if(ob<1400&&c.tl>.15)c.tl=.15;if(ob<420)tgt=Math.min(tgt,obv+Math.max(0,ob-200)*1.4);
 const dv=tgt-c.v;c.br=dv<-200;c.v+=Math.max(-1900*dt,Math.min(1000*dt,dv));c.z+=c.v*dt;
 /* il te rentre dedans par l'arrière : il rebondit puis tente de te doubler (percute-le sur le côté) */
 if(gap<0&&gap>-170&&Math.abs(c.off-pl.x)<.33&&c.v>pv+15*KM&&!(c.cd>0)){c.cd=1;c.v=pv*.9;c.z=pz-200;c.bst=2;c.tl=0;shake=.35;vib(50);msg("IL TE COLLE AU PARE-CHOCS : DÉCALE-TOI ET PERCUTE-LE !",1.4)}
 const ni=Math.floor(c.z/SL);if(ni!=c.si){const a=segs[c.si]&&segs[c.si].cars,k=a?a.indexOf(c):-1;if(k>=0)a.splice(k,1);if(segs[ni]){segs[ni].cars.push(c);c.si=ni}}}
function fugUpd(dt){if(!POLICE||!FUG||state!="race")return;const pz=pl.pos+PZ,gm=(FUG.z-pz)/SL*SEGM,s=segs[Math.floor(FUG.z/SL)];if(s){FUG.de=s.ex;FUG.xo=false}
 FUG.tl-=dt;if(FUG.tl<=0){let best=FUG.off,bd=-1e9;for(const l of LANES){let d=4000;for(const c of cars){if(c===FUG)continue;const dz=c.z-FUG.z;if(dz>-180&&dz<4000&&Math.abs(c.off-l)<.26)d=Math.min(d,dz)}
   let sc=d-Math.abs(l-FUG.off)*300;if(gm>0&&gm<70&&Math.abs(pl.x-l)<.3)sc-=1800;if(gm<=0&&Math.abs(pl.x-l)<.3)sc-=2500;sc+=Math.random()*200;if(sc>bd){bd=sc;best=l}}
  FUG.to=best;FUG.tl=gm<90?.28+Math.random()*.25:.7+Math.random()*.7}
 if(FUG.to!==undefined)FUG.off+=(FUG.to-FUG.off)*Math.min(1,dt*4.6);
 if(FUG.cd>0)FUG.cd-=dt;if(pz>(FIN-120)*SL)policeEnd(0,"LE CHAUFFARD A PRIS LA SORTIE ET T’A SEMÉ.")}
function fugHit(o,rear){if(o.cd>0)return;o.cd=1.4;o.hp--;o.v*=.85;o.st=.35;o.bst=3;shake=.5;vib([60,40,60]);if(o.hp<=0){policeEnd(1);return}msg((rear?"IL T’A PERCUTÉ ! ":"IMPACT ! ")+"ENCORE "+o.hp,1.4)}
/* ===== Routes ===== */
let segs=[],LT=[],MODE=0,MI=0,LANES=[-.667,0,.667],MS={},JAM=null,T=0;const PW={t:"p"};
const red=L=>((T+L.off)%18)>=11;
function mkSegs(n){segs=[];for(let i=0;i<n;i++)segs.push({i,z1:i*SL,z2:(i+1)*SL,curve:0,cars:[],spr:[],oc:[],y:0,yb:0})}
function gapC(i){for(const L of LT)if(Math.abs(i-L.i)<=(L.i==1463?45:12))return 1;if(Math.abs(i-3186)<=80)return 2;return hs(Math.floor(i/70))<.2&&i%70<6?1:0}
function wsC(i,sd){if(gapC(i))return null;if(i>=3300)return{t:"c"};if(sd<0){if(i>=2420)return{t:"g"};if(i>=1886)return{t:"l"};return{t:"h"}}if(i>=1886)return{t:"a"};if(i>=900&&i<1010)return{t:"v"};return{t:"h"}}
const gap=i=>MODE==1?0:MODE==2?(segs[i]?segs[i].g:0):gapC(i),ws=(i,sd)=>MODE==1?PW:MODE==2?(segs[i]?(sd<0?segs[i].stl:segs[i].str):null):wsC(i,sd);
function snameC(i){return i<493?"RUE SAINT-ANTOINE":i>=1418&&i<1508?"PLACE DU CHATELET":i>=3106&&i<3266?"PLACE DE LA CONCORDE":i>=3266?"AV. DES CHAMPS-ELYSEES":"RUE DE RIVOLI"}
const sname=i=>MODE==1?MS.road:MODE==2?cname(i):snameC(i);
function buildCenter(){MODE=0;FIN=3946;TOT=4320;LANES=[-.667,0,.667];JAM=null;MS={};mkSegs(TOT+DR+10);
[[493,-1.1],[955,-11.9],[1463,-9.1],[1886,11.1],[2257,-3.2],[2707,21.7],[3186,-18.5],[3536,2.5],[3946,-4.1]].forEach(([idx,d])=>{const L=160,s0=idx-L/2;for(let k=0;k<L;k++){const sg=segs[s0+k];if(sg)sg.curve+=-d*.1*.5*(1-Math.cos(2*Math.PI*k/L))}});
LT=[493,955,1463,1886,2257,2707].map((i,k)=>({i,off:k*5.3,stop:(i-7)*SL}));LT.forEach(L=>{for(let j=6;j<=8;j++)segs[L.i-j].cw=true;segs[L.i-7].lt=L});
for(const s of segs){const i=s.i;s.g=gap(i);s.stl=ws(i,-1);s.str=ws(i,1);if(s.g==2)continue;
for(const sd of[-1,1]){const st=sd<0?s.stl:s.str;if(!st)continue;
if(i%12==(sd<0?3:9))s.spr.push({c:PLAMP,o:sd*1.13,w:330});else if(i%3==0)s.spr.push({c:BOLL,o:sd*1.075,w:55});if(hs(i*3+(sd>0?1:2))<.005)s.spr.push({c:KIOSK,o:sd*1.45,w:760});if(sd>0&&hs(i*5+9)<.004)s.spr.push({c:SHELT,o:1.42,w:1150});
if(st.t=="g"){if(i%5==(sd<0?0:2))s.spr.push({c:SP.tree[i&1],o:sd*(1.5+hs(i)*.5),w:1000+hs(i+9)*300});if(i%7==1)s.spr.push({c:SP.tree[1],o:sd*(2.3+hs(i+3)*.6),w:1100})}
if(st.t=="c"){if(i%5==0)s.spr.push({c:SP.tree[0],o:sd*1.6,w:1050});if(i%5==2)s.spr.push({c:SP.tree[1],o:sd*2.2,w:1100})}
if(sd>0&&st.t!="g"&&st.t!="c"&&hs(i*7)<.012)s.spr.push({c:SP.morris,o:1.45,w:380})}}
for(let j=120;j<FIN-40;j+=75)putDec(j,16,DBUS,.42,.9);for(let j=150;j<FIN-40;j+=64)putDec(j,7,DBIKE,-.965,-.82);for(let j=220;j<FIN-40;j+=150)putDec(j,10,DARR,-.2,.2);
segs[3200].spr.push({c:SP.obel,o:-3.2,w:420});MS.rad=[2380];segs[2380].spr.push({c:RADAR,o:1.18,w:380});segs[2170].spr.push({c:RSIGN,o:1.18,w:420});segs[TOT].spr.push({c:monuImg("arc"),o:0,w:7500,sg:1});monuCentre();segs[FIN].spr.push({c:SP.gate,o:0,w:2300})}const PD={};
/* ===== Conducteurs qui s'énervent ===== */
const ANGRY=["HÉ !","OH !","T’ES MALADE ?!","#@!*","DOUCEMENT !","CHAUFFARD !","RECULE !","PIN-POOON !","ÇA VA PAS ?!","%#&@ !"];
function angryUpd(dt){const pz=pl.pos+PZ;for(const c of cars){if(c.fug||c.gh||!c.spr)continue;if(c.ang>0)c.ang-=dt;if(c.angCd>0)c.angCd-=dt;const dz=c.z-pz,dx=Math.abs(c.off-pl.x);
 if(dz>0&&dz<780&&dx<.3&&pl.v>25)c.tail=(c.tail||0)+dt;else if(c.tail)c.tail=Math.max(0,c.tail-dt*2);
 const brush=Math.abs(dz)<240&&dx<.5&&dx>.2&&pl.v*KM>c.v+180;
 if(!(c.angCd>0)&&(c.tail>1.1||brush)&&Math.random()<.6){c.ang=2.2;c.angCd=9;c.angT=ANGRY[Math.floor(Math.random()*ANGRY.length)];c.bc=c.tail>1.1?.45:0;c.tail=0;honk()}else if(!(c.angCd>0)&&(c.tail>1.1||brush))c.angCd=4;
 if(c.bc>0){c.bc-=dt;c.br=true}}}
function angryFx(cx,top,dw,c){const a=Math.min(1,c.ang/.3),sz=Math.max(7,Math.min(16,Math.round(dw*.13))),t=c.angT||"HÉ !";g.save();g.globalAlpha=a;g.font=sz+"px "+FONT;const tw=g.measureText(t).width+sz,th=sz*1.9,bx=Math.round(cx-tw/2),by=Math.round(top-th-sz*.9-(Math.sin(T*18)>0?2:0));
 g.fillStyle="#fff";g.strokeStyle="#111";g.lineWidth=2;g.beginPath();g.rect(bx,by,tw,th);g.fill();g.stroke();g.beginPath();g.moveTo(cx-sz*.4,by+th);g.lineTo(cx,by+th+sz*.8);g.lineTo(cx+sz*.4,by+th);g.closePath();g.fill();g.stroke();g.fillStyle="#fff";g.fillRect(cx-sz*.4+1,by+th-2,sz*.8-2,3);
 g.fillStyle="#d01818";g.textAlign="center";g.fillText(t,cx,by+th*.7);g.restore()}
/* ===== Panneaux de sortie : destinations réelles, une seule porte par panneau ===== */
const PSIGN={"Porte de Bercy":[["A 4"],["Metz - Nancy","Charenton"]],"Quai d'Ivry":[["D 19"],["Ivry-sur-Seine"]],"Porte d'Ivry":[[],["Ivry-sur-Seine"]],"Porte d'Italie":[["A 6b"],["Lyon - Orly","Le Kremlin-Bicêtre"]],
 "Porte de Gentilly":[["A 6a"],["Orly - Rungis","Gentilly"]],"A6a Lyon - Évry":[["A 6a"],["Lyon - Évry","Orly - Rungis"]],"Porte d'Orléans":[["D 920"],["Montrouge","Bourg-la-Reine"]],"Porte de Châtillon":[["D 906"],["Châtillon","Malakoff"]],
 "Porte Brancion":[[],["Vanves","Parc G. Brassens"]],"Porte de Vanves":[[],["Vanves","Malakoff"]],"Porte de Sèvres":[[],["Issy-les-Moulineaux","Héliport"]],"Quai d'Issy":[["D 7"],["Issy-les-Moulineaux","Meudon"]],
 "Porte de Saint-Cloud":[[],["Boulogne-Billancourt","Parc des Princes"]],"Porte Molitor":[[],["Boulogne","Roland-Garros"]],"Porte d'Auteuil":[["A 13"],["Rouen","St-Quentin-en-Yv."]],"Porte de Passy":[[],["Bois de Boulogne","La Muette"]],
 "Porte de la Muette":[[],["Bois de Boulogne","Passy"]],"Porte Dauphine":[[],["Bois de Boulogne","Avenue Foch"]],"Porte Maillot":[["N 13"],["La Défense","Neuilly-sur-Seine"]],"Porte des Ternes":[["N 13"],["Neuilly-sur-Seine","Place des Ternes"]],
 "Porte de Champerret":[["D 908"],["Levallois-Perret","Neuilly-sur-Seine"]],"Porte d'Asnières":[["D 909"],["Levallois-Perret","Asnières"]],"Porte de Clichy":[["D 911"],["Clichy","Gennevilliers"]],"Porte de Saint-Ouen":[["D 111"],["Saint-Ouen","Saint-Denis"]],
 "Porte de Clignancourt":[["D 14"],["Saint-Ouen","Marché aux Puces"]],"Porte de la Chapelle":[["A 1"],["Lille","✈ Ch. de Gaulle"]],"Porte d'Aubervilliers":[["N 301"],["Aubervilliers"]],"Porte de la Villette":[["N 2"],["Pantin","Le Bourget"]],
 "Porte de Pantin":[["N 3"],["Pantin","Bobigny"]],"Porte du Pré-Saint-Gervais":[[],["Le Pré-St-Gervais"]],"Porte des Lilas":[[],["Les Lilas","Romainville"]],"Porte de Bagnolet":[["A 3"],["Bobigny","Lille - Roissy"]],
 "Porte de Montreuil":[["N 302"],["Montreuil"]],"Porte de Vincennes":[["D 120"],["Vincennes","Saint-Mandé"]],"Porte Dorée":[[],["Bois de Vincennes","Parc Zoologique"]],"Porte de Charenton":[["D 6"],["Charenton","Bercy"]],
 "Montreuil - Centre":[["D 20"],["Montreuil","Bagnolet"]],"Fontenay-sous-Bois":[["A 86"],["Fontenay-ss-Bois","Le Raincy"]],"Bondy":[[],["Bondy","Meaux"]],"Bondy-La Noue Caillet":[["D 78"],["Bondy-Nord","Aulnay-sous-Bois"]],
 "Maisons-Alfort":[["D 6"],["Maisons-Alfort","Charenton"]],"Sénart":[["A 86"],["Créteil","Sénart"]],"Saint-Maur":[["D 4"],["Saint-Maur","Joinville"]],"Rungis":[[],["Rungis - MIN","Thiais"]],"Aéroport d'Orly":[[],["Aéroport d'Orly","Orly 1-2-3-4"]]};
const PNAME_ONLY=k=>!/^(Porte|Quai)/.test(k);
for(const k of["int","ext","a1","a3","a4","a6"]){const o=PERI[k];if(!o)continue;for(const e of o.ex){const S=PSIGN[e[1]];if(S)e[2]=PNAME_ONLY(e[1])?[...S[0],...S[1]]:[...S[0],e[1],...S[1]]}}
function dashMoto(gx,y0){const d=dashData(),G=d.G,N=NIGHT;g.fillStyle="#08080a";rrect(gx-46,y0+2,92,40,7);g.fill();g.strokeStyle="#3a3a42";g.lineWidth=.8;rrect(gx-46,y0+2,92,40,7);g.stroke();
 dial({cx:gx-14,cy:y0+24,r:17,min:0,max:12,major:1,minor:.5,red:10.5,lab:v=>v%2==0?v:null,face:"#0a0a0e",face2:"#18181e",tick:"#e8e8ec",num:"#f4f4f6",needle:"#ff6418",unit:"x1000",val:d.rpm,nsz:3,glow:N});
 g.fillStyle=N?"#0c1a10":"#b8c8a8";g.fillRect(gx+6,y0+8,34,26);dTxt(String(Math.round(d.v)),gx+38,y0+23,"#141a10",10,"right",1);dTxt("km/h",gx+38,y0+29,"#141a10",2.2,"right");
 dTxt(String(d.gear),gx+10,y0+16,"#141a10",5,"left",1);for(let k=0;k<6;k++){g.fillStyle=k<Math.ceil(d.fuel*6)?"#141a10":"rgba(20,26,16,.2)";g.fillRect(gx+8+k*3,y0+31,2,2)}
 const sh_=d.rpm*1000>G.red*.92;if(sh_&&Math.floor(T*10)%2)dCirc(gx-14,y0+5,2,"#ff3030");warnRow(gx,y0+44,d,4)}
function motoCk(W,H,st){const c=PCOL[ci],N=NIGHT,cx=W/2;g.save();g.translate(0,H-224);
 /* bulle */g.fillStyle=N?"rgba(20,30,50,.45)":"rgba(70,90,120,.32)";g.beginPath();g.moveTo(cx-58,190);g.quadraticCurveTo(cx,118,cx+58,190);g.closePath();g.fill();g.strokeStyle="rgba(255,255,255,.18)";g.lineWidth=1;g.beginPath();g.moveTo(cx-50,182);g.quadraticCurveTo(cx-10,132,cx+20,140);g.stroke();
 /* carénage */g.fillStyle=N?sh(c,-.6):c;g.beginPath();g.moveTo(cx-130,224);g.lineTo(cx-70,186);g.quadraticCurveTo(cx,170,cx+70,186);g.lineTo(cx+130,224);g.fill();g.fillStyle="rgba(0,0,0,.35)";g.fillRect(cx-130,212,260,12);
 /* tableau de bord */g.save();g.translate(cx,166);g.scale(1.15,1.15);g.translate(-cx,-166);dashMoto(cx,150);g.restore();
 /* guidon + mains */g.save();g.translate(cx,206);g.rotate(st*.1);g.fillStyle="#2a2a32";g.fillRect(-120,-3,240,5);g.fillStyle="#8a8e98";g.fillRect(-24,-6,48,6);
 for(const s of[-1,1]){g.fillStyle="#15151b";g.fillRect(s>0?96:-140,-7,44,13);g.fillStyle="#0c0c10";rrect(s>0?100:-136,-12,34,22,6);g.fill();g.fillStyle="#2a2a32";g.fillRect(s>0?104:-132,-12,26,3);
  g.fillStyle="#15151b";g.fillRect(s>0?118:-130,-50,4,40);g.fillStyle="#0c0c10";g.beginPath();g.ellipse(s*124,-56,20,11,0,0,7);g.fill();const mg=g.createLinearGradient(0,-66,0,-46);mg.addColorStop(0,N?"#141a2a":"#8aa4c4");mg.addColorStop(1,N?"#0a0c12":"#5a6068");g.fillStyle=mg;g.beginPath();g.ellipse(s*124,-56,17,8.6,0,0,7);g.fill();
  if(pol.on&&Math.floor(T*6)%2==(s>0?1:0)){g.fillStyle="rgba(80,130,255,.8)";g.beginPath();g.ellipse(s*124,-55,6,3,0,0,7);g.fill()}}g.restore();
 /* réservoir */g.fillStyle=N?sh(c,-.55):sh(c,-.15);g.beginPath();g.ellipse(cx,236,62,24,0,Math.PI,0);g.fill();g.fillStyle="rgba(255,255,255,.12)";g.beginPath();g.ellipse(cx-14,222,22,5,-.2,0,7);g.fill();
 g.restore()}


function pd(k){if(!PD[k]){const o=PERI[k],b=atob(o.c),a=new Float32Array(b.length);for(let i=0;i<b.length;i++)a[i]=(b.charCodeAt(i)<<24>>24)/20;const hb_=atob(o.h),hy=new Float32Array(hb_.length);for(let i=0;i<hb_.length;i++)hy[i]=(hb_.charCodeAt(i)<<24>>24)/7.5;PD[k]={N:o.N,cv:a,hy,tun:o.tun,br:o.br,ex:o.ex,lin:o.lin,zn:o.zn,lm:o.lm,stade:o.stade}}return PD[k]}
const MIS=[
{t:"BASTILLE → CHAMPS",sub:"CENTRE-VILLE • RIVOLI",story:"Traverse Paris par la rue de Rivoli, aux feux et dans la circulation du centre. Rejoins les Champs-Élysées le plus vite possible."},
{t:"COURSE DE TAXI",sub:"CLICHY → MAILLOT → ÉTOILE",dir:"ext",from:"Porte de Clichy",to:"Porte Maillot",dest:"Arc de Triomphe",story:"Un client pressé t’attend à l’Arc de Triomphe. Prends le périph’ extérieur à Clichy, sors Porte Maillot puis remonte jusqu’à l’Étoile."},
{t:"LIVRAISON EXPRESS",sub:"CHAPELLE → BAGNOLET → GAMBETTA",dir:"int",from:"Porte de la Chapelle",to:"Porte de Bagnolet",dest:"Place Gambetta",story:"Un colis urgent pour la place Gambetta, près du Père-Lachaise. Sors à Bagnolet sans rater la bretelle, puis fonce en ville."},
{t:"DÉPANNAGE",sub:"ITALIE → CHÂTILLON → MALAKOFF",dir:"int",from:"Porte d'Italie",to:"Porte de Châtillon",dest:"Mairie de Malakoff",story:"Une voiture en panne attend devant la mairie de Malakoff. Prudence dans les tunnels, puis la banlieue sud."},
{t:"RETOUR AU STUDIO",sub:"MAILLOT → SAINT-OUEN",dir:"int",from:"Porte Maillot",to:"Porte de Saint-Ouen",dest:"Mairie de Saint-Ouen",story:"Le tournage reprend à Saint-Ouen dans quelques minutes. Évite les bouchons, sors à Saint-Ouen et rejoins la mairie."},
{t:"BOUCLE NORD",sub:"BAGNOLET → CHAPELLE → AUBERVILLIERS",dir:"ext",from:"Porte de Bagnolet",to:"Porte de la Chapelle",dest:"Mairie d'Aubervilliers",story:"Longue remontée vers le nord par l’extérieur, sortie Porte de la Chapelle puis la Plaine Saint-Denis jusqu’à la mairie d’Aubervilliers."},
{t:"TRAVERSÉE OUEST",sub:"MAILLOT → SÈVRES → ISSY",dir:"ext",from:"Porte Maillot",to:"Porte de Sèvres",dest:"Mairie d'Issy-les-Moulineaux",story:"Tu longes le bois de Boulogne puis la Seine, sors à Sèvres et rejoins la mairie d’Issy-les-Moulineaux."},
{t:"HEURE DE POINTE",sub:"SÈVRES → MAILLOT → NEUILLY",dir:"int",from:"Porte de Sèvres",to:"Porte Maillot",dest:"Mairie de Neuilly",story:"Dix-huit heures : tout le monde rentre. Trouve les failles dans les files, sors à Maillot et file à Neuilly."},
{t:"LE TOUR DE PARIS",sub:"BOUCLE COMPLÈTE • 35 KM",dir:"ext",from:"Porte Maillot",to:"Porte des Ternes",dest:"Place des Ternes",story:"Un tour complet du périphérique extérieur, 35 km sans erreur, puis la place des Ternes. Chronomètre lancé."},
{t:"CHÂTEAU DE VINCENNES",sub:"BAGNOLET → VINCENNES",dir:"int",from:"Porte de Bagnolet",to:"Porte de Vincennes",dest:"Château de Vincennes",story:"Une visite guidée privée au château de Vincennes. Sors Porte de Vincennes et suis le cours jusqu’au château."},
{t:"CITÉ DES SCIENCES",sub:"CHAPELLE → VILLETTE",dir:"int",from:"Porte de la Chapelle",to:"Porte de la Villette",dest:"Cité des Sciences",story:"Une course courte : sors Porte de la Villette et rejoins la Cité des Sciences avant la fermeture."},
{t:"PIQUE-NIQUE AU PARC",sub:"VINCENNES → ORLÉANS → MONTSOURIS",dir:"int",from:"Porte de Vincennes",to:"Porte d'Orléans",dest:"Parc Montsouris",story:"Toute la boucle sud par l’intérieur : Porte Dorée, Bercy, Italie, Gentilly, puis sortie Porte d’Orléans jusqu’au parc Montsouris."},
{t:"SOIR DE MATCH",sub:"CLICHY → CHAPELLE → STADE DE FRANCE",dir:"int",from:"Porte de Clichy",to:"Porte de la Chapelle",dest:"Stade de France",story:"Coup d’envoi dans vingt minutes ! Périph’ intérieur jusqu’à la Chapelle, puis cap sur Saint-Denis et le Stade de France."}];
function resolve(m){if(m.r)return m.r;if(m.hw){const D=pd(m.hw),f=D.ex.find(e=>e[1]==m.to)[0];return m.r={D,a:0,f,par:f*SEGM/1000/95*3600+20}}const D=pd(m.dir),N=D.N,a=D.ex.find(e=>e[1]==m.from)[0];let f=1e9;const last=m.to.split(" ").pop(),ok=(e,st)=>e[1]==m.to&&(st==2?e[2].some(t=>t.includes(last))&&!e[2].some(t=>/^(A |N |Périph)/.test(t)):st==1?!e[2].some(t=>/^(A |Périph)/.test(t)):true);for(const st of[2,1,0]){for(const e of D.ex){if(!ok(e,st))continue;const d=(e[0]-a+N)%N;if(d>=600&&d<f)f=d}if(f<1e9)break}return m.r={D,a,f,par:f*SEGM/1000/50*3600+25}}
const HWY={a1:{hw:"a1",to:"Aéroport Charles de Gaulle",road:"A1 AUTOROUTE DU NORD",main:{badges:[["E19","#1f7a3a"],["A1","#c81e1e"]],dests:["LILLE","✈ CH. DE GAULLE"],sub:"ST DENIS-CENTRE",lanes:3}},
a3:{hw:"a3",to:"Bondy",road:"A3 AUTOROUTE",main:{badges:[["A3","#c81e1e"]],dests:["LILLE","✈ CH. DE GAULLE"],sub:"BOBIGNY",lanes:3}},
a4:{hw:"a4",to:"Saint-Maur",road:"A4 AUTOROUTE DE L'EST",main:{badges:[["E50","#1f7a3a"],["A4","#c81e1e"]],dests:["METZ-NANCY","MARNE-LA-VALLEE"],sub:"CRETEIL",lanes:3}},
a6:{hw:"a6",to:"Aéroport d'Orly",road:"A6 AUTOROUTE DU SOLEIL",main:{badges:[["E15","#1f7a3a"],["A6","#c81e1e"]],dests:["LYON","✈ ORLY"],sub:"EVRY",lanes:3}}};
MIS.push({t:"ROISSY EXPRESS",sub:"PÉRIPH → A1 → AÉROPORT CDG",dir:"int",from:"Porte de Clichy",to:"Porte de la Chapelle",next:"a1",dest:"Aéroport Charles de Gaulle",story:"Ton client a un vol dans quarante minutes ! Périph’ intérieur jusqu’à la Porte de la Chapelle, puis l’A1 : tunnel du Landy, Stade de France, Le Bourget, Gonesse… et la sortie Aéroport Charles-de-Gaulle."});
MIS.push({t:"DIRECTION BONDY",sub:"PÉRIPH → A3 → BONDY",dir:"ext",from:"Porte de Vincennes",to:"Porte de Bagnolet",next:"a3",dest:"Bondy",story:"Une livraison urgente à Bondy. Périph’ extérieur jusqu’à la Porte de Bagnolet, puis l’A3 : tunnels, Montreuil, l’échangeur de l’A86… et la sortie Bondy."},
{t:"CAP À L'EST",sub:"PÉRIPH → A4 → SAINT-MAUR",dir:"int",from:"Porte de Vincennes",to:"Porte de Bercy",next:"a4",dest:"Saint-Maur",story:"Ton client t’attend à Saint-Maur. Périph’ intérieur jusqu’à Bercy, puis l’A4 le long de la Seine et de la Marne : Charenton, Maisons-Alfort, l’A86… sortie Saint-Maur / Joinville."},
{t:"ORLY EXPRESS",sub:"PÉRIPH → A6 → AÉROPORT D'ORLY",dir:"int",from:"Porte de Bercy",to:"Porte d'Italie",next:"a6",dest:"Aéroport d'Orly",story:"Un vol pour Nice dans trente minutes ! Périph’ intérieur jusqu’à la Porte d’Italie, puis l’A6 : tunnel de Bicêtre, Rungis… et la sortie Aéroport d’Orly."});
function misKm(i){const m=MIS[i];if(!i)return 4.7;return (resolve(m).f+(CITY[i]?CITY[i].n:0)+(m.next?resolve(HWY[m.next]).f:0)+(m.pre?resolve(HWYIN[m.pre]).f:0))*SEGM/1000}
function misPar(i){const m=MIS[i];return resolve(m).par+(CITY[i]?CITY[i].n*SEGM/1000/40*3600+25:0)+(m.next?resolve(HWY[m.next]).par:0)+(m.pre?resolve(HWYIN[m.pre]).par:0)}
const NORM=t=>t.normalize("NFD").replace(/[̀-ͯ]/g,"").toUpperCase().replace(/^PORTE /,"PTE ").replace(/SAINT/g,"ST").replace(/ - /g,"-").replace(/CHARLES DE GAULLE/,"ROISSY CDG");

const TUNH=1500,TAPER=180,NOSE=70,GOREW=.62;
function zoneAt(z,i){let t="city";if(!z)return t;for(const q of z){if(q[0]<=i)t=q[1];else break}return t}
function buildPeri(m){const r=resolve(m),D=r.D,N=D.N,lin=!!D.lin;MODE=1;FIN=r.f;TOT=Math.min(FIN+330,lin?N-r.a-DR-12:1e9);LANES=[-.75,-.25,.25,.75];LT=[];
MS={road:m.road||("BD PERIPHERIQUE "+(m.dir=="int"?"INT.":"EXT.")),tgt:m.to,r,gan:[],rad:[],nx:[],hwy:lin,ex:[],hm:m.main||null,far:[]};mkSegs(TOT+DR+10);
const tun=new Uint8Array(N),brg=new Uint8Array(N);D.tun.forEach(([a,b])=>{for(let k=a;k<b;k++)tun[k]=1});D.br.forEach(([a,b])=>{for(let k=a;k<b;k++)brg[k]=1});
const gi=i=>lin?Math.min(N-1,r.a+i):(r.a+i)%N;
for(const s of segs){const g0=gi(s.i),i=s.i;s.g0=g0;s.curve=D.cv[g0];s.tun=tun[g0];s.bg=brg[g0];s.y=D.hy[g0]*167;s.stl=s.str=PW;s.zone=lin?zoneAt(D.zn,g0):"peri";s.lim=50;
if(lin&&D.lm)for(const q of D.lm)if(q[0]<=g0)s.lim=q[1];
if(!s.tun){if(i%10==3)s.spr.push({c:SP.lamp,o:-1.07,w:420});
if(s.zone=="peri"||s.zone=="city"||s.zone=="park"){if(s.y>-120&&!s.bg){if(i%7==2)s.spr.push({c:SP.tree[i&1],o:2.3+hs(i)*.5,w:1100,pre:1});if(i%9==5)s.spr.push({c:SP.tree[1],o:-4.1-hs(i+3)*.5,w:1100,pre:1});if(s.zone=="park"){if(i%4==1)s.spr.push({c:SP.tree[i>>2&1],o:4.6+hs(i+5)*3.5,w:1300+hs(i)*500,pre:1});if(i%4==3)s.spr.push({c:SP.tree[(i>>2&1)^1],o:-5.6-hs(i+7)*3.5,w:1300+hs(i+2)*500,pre:1})}}}
else if(s.zone=="field"){if(i%13==4)s.spr.push({c:SP.tree[i&1],o:4+hs(i)*5,w:1300,pre:1});if(i%17==8)s.spr.push({c:SP.tree[1],o:-5-hs(i+4)*4,w:1300,pre:1});if(i%160==30)s.spr.push({c:PYLON,o:7+hs(i)*3,w:2600,pre:1})}
else if(s.zone=="ind"||s.zone=="air"||s.zone=="cdg"){if(i%60==11)s.spr.push({c:s.zone=="ind"?WARE:HANGAR,o:5.5+hs(i)*2.5,w:7000,pre:1});if(i%70==40)s.spr.push({c:WARE,o:-6.2-hs(i)*2,w:6500,pre:1});if(i%11==3)s.spr.push({c:SP.tree[1],o:2.4,w:900,pre:1})}}}
for(let i=0;i<segs.length-1;i++)segs[i].yb=segs[i+1].y;segs[segs.length-1].yb=segs[segs.length-1].y;
if(lin&&D.stade!==undefined){const k=D.stade-r.a;if(k>0&&segs[k])MS.far.push({z:k,c:STADE,o:31,w:40000})}
if(lin)for(const s of segs)if(s.zone=="cdg"&&s.i%400==120)s.spr.push({c:TOWER,o:-14,w:5000,pre:1});
/* sorties */
const EX=[];for(const e of D.ex){const ei=lin?e[0]-r.a:(e[0]-r.a+N)%N;if(ei<TAPER+60||ei>TOT-80)continue;EX.push({no:e[3]||"",i:ei,name:e[1]||(e[2][0]||"SORTIE"),sign:e[2].length?e[2]:[e[1]||"SORTIE"],tgt:ei==FIN||(e[1]==m.to&&ei<FIN&&ei>FIN-1500)})}
EX.sort((a,b)=>a.i-b.i);MS.ex=EX;
for(let j=0;j<EX.length;j++){const o=EX[j],prev=EX[j-1],next=EX[j+1];o.t0=Math.max(o.i-TAPER,prev?prev.end+4:0);o.end=Math.min(o.i+240,next?next.i-TAPER-4:1e9);o.nose=o.i+NOSE;MS.nx.push(o);
for(let k=o.i-70;k<=o.nose+45;k++)if(segs[k])segs[k].tun=0;for(let k=o.t0;k<=o.end&&k<segs.length;k++){const s=segs[k];s.ex=o;s.ek=k-o.i;if(k<=o.i){const u=Math.min(1,(k-o.t0)/45);s.rl=1;s.rr=1+.52*u;s.dl=u>=1}else{const t=(k-o.i)/120;s.rl=Math.min(2.3,1+GOREW*t*t*(1+.35*t));s.rr=s.rl+.55;s.gz=k<o.nose;s.gb=k>=o.nose;s.gw=s.ek>=150?Math.min(1,(s.ek-150)/40):0}}
const sn=segs[o.nose];if(sn)sn.spr.push({c:CUSH,o:(1+sn.rl)/2,w:330},{c:noseSign(o.name),o:(1+sn.rl)/2,w:560});
for(let k=o.i-44;k<=o.i-30;k++)if(segs[k]&&!segs[k].tun&&!lin){segs[k].ov=k==o.i-44?2:1;segs[k].ovn=o.name}}
for(const s of segs)if(s.rr!==undefined)s.spr=s.spr.filter(p=>!(p.pre&&p.o>0&&p.o<s.rr+1.4));
/* panneaux : jamais deux au même endroit, versions suspendues dans les tunnels */
const used=[];for(const o of EX){const prevN=EX[EX.indexOf(o)-1];for(const [d,l] of [[167,"200 M"],[417,"500 M"]]){let z=o.i-d;if(z<30)continue;if(prevN&&z<prevN.nose+12&&d!=167)continue;if(used.some(u=>Math.abs(u-z)<28)){if(d==167){z+=30;if(used.some(u=>Math.abs(u-z)<28))continue}else continue}
const s=segs[z];if(!s)continue;used.push(z);{const re=(s.rr!==undefined?Math.max(1,s.rr):1)+.13,le=-1.1;if(s.tun){const c=MS.hm?hgT(MS.hm,o,l):gantryT(o.sign,l),w=MS.hm?2560:2380;s.spr.push({c,o:.015,w,sg:1,h:Math.max(0,TUNH-w*c.height/c.width-30)})}else{const pc=MS.hm?hgP(MS.hm,o,l):gantryP(o.sign,l),pw=MS.hm?2300:2200,ph=pw*pc.height/pc.width;s.spr.push({c:gStr(re-le,GCL+ph*.9),o:(le+re)/2,w:(re-le)*RW,sg:1});s.spr.push({c:pc,o:.015,w:pw,sg:1,h:GCL})}}if(o.tgt)MS.gan.push({z,l})}}
/* radars et limitations */
let k=420+Math.floor(hs(FIN)*600);while(k<FIN-250){const s=segs[k];if(!s.tun&&!segs[k-210].tun&&!s.ex&&!segs[k-210].ex){s.spr.push({c:RADAR,o:1.35,w:420});segs[k-210].spr.push({c:RSIGN,o:1.35,w:460});MS.rad.push(k)}k+=1500+Math.floor(hs(k)*1800)}
for(let j=300;j<FIN;j+=1100){const s=segs[j];if(!s.tun&&!s.ex)s.spr.push({c:limSign(s.lim),o:1.3,w:400})}
JAM={a:Math.floor(FIN*(.25+.4*hs(MIS.indexOf(m)+1))),b:0};JAM.b=JAM.a+(TRAF==3?1400:TRAF==2?450:0)}
function toHwy(){const v=pl.v,m=MIS[MI],p1=MS.r.par;buildPeri(HWY[m.next]);MS.r={...MS.r,par:MS.r.par+p1};addAds();spawnCars();spawnOC();pl.pos=0;pl.x=.25;pl.v=Math.max(50,Math.min(v,90));pl.lastPz=PZ;pl.cd=.8;T=0;bgX=0;shake=0;msg(HWY[m.next].road.split(" ")[0]+" • DIRECTION "+NORM(HWY[m.next].to),2.8)}
function cname(i){const r=MS.names;let v="";for(let k=0;k<r.length&&r[k][0]<=i;k++)v=r[k][1]||v;return(v||"AVENUE").toUpperCase().slice(0,32)}
function buildCity(mi){const o=CITY[mi],n=o.n,dec=atob(o.c);MODE=2;FIN=n;TOT=n+60;LANES=[-.667,0,.667];JAM=null;MS={names:o.nm,dest:MIS[mi].dest,rad:[]};mkSegs(TOT+DR+10);
const ramp=o.nm.length>1?o.nm[1][0]:0,gp=new Uint8Array(n+90),ins=new Uint8Array(n+90);for(const g of o.gp)for(let k=g-7;k<=g+7;k++)if(k>=0&&k<gp.length)gp[k]=1;
for(let k=0;k<o.in.length;k++){const a=o.in[k][0],b=k+1<o.in.length?o.in[k+1][0]:n+90;for(let j=a;j<b&&j<ins.length;j++)ins[j]=o.in[k][1]}
LT=o.lt.map((i,k)=>({i,off:k*5.3,stop:(i-7)*SL}));LT.forEach(L=>{for(let j=6;j<=8;j++)segs[L.i-j].cw=true;segs[L.i-7].lt=L});
for(const s of segs){const i=s.i,j=Math.min(i,n+89);s.curve=i<n?(dec.charCodeAt(i)<<24>>24)/20:0;const t=i<ramp?{t:"g"}:ins[j]?{t:"h"}:{t:"b"};s.g=gp[j]&&i>=ramp?1:0;s.stl=s.str=s.g?null:t;
if(!s.g)for(const sd of[-1,1]){if(i%12==(sd<0?3:9))s.spr.push({c:PLAMP,o:sd*1.13,w:330});else if(i%3==0)s.spr.push({c:BOLL,o:sd*1.075,w:55});if(hs(i*3+(sd>0?1:2))<.005)s.spr.push({c:KIOSK,o:sd*1.45,w:760});if(sd>0&&hs(i*5+9)<.004)s.spr.push({c:SHELT,o:1.42,w:1150});
if(t.t=="g"){if(i%5==(sd<0?0:2))s.spr.push({c:SP.tree[i&1],o:sd*(1.5+hs(i)*.5),w:1000+hs(i+9)*300});if(i%7==1)s.spr.push({c:SP.tree[1],o:sd*(2.3+hs(i+3)*.6),w:1100})}
if(t.t=="b"&&i%7==(sd<0?2:5))s.spr.push({c:SP.tree[i&1],o:sd*1.25,w:750});if(sd>0&&t.t=="h"&&hs(i*7)<.012)s.spr.push({c:SP.morris,o:1.45,w:380})}}
for(let j=ramp+60;j<FIN-40;j+=75)putDec(j,16,DBUS,.42,.9);for(let j=ramp+90;j<FIN-40;j+=64)putDec(j,7,DBIKE,-.965,-.82);
if(n>700){const k=Math.floor(n*.55);MS.rad=[k];segs[k].spr.push({c:RADAR,o:1.18,w:380});segs[k-210].spr.push({c:RSIGN,o:1.18,w:420})}segs[FIN].spr.push({c:SP.gate,o:0,w:2300});monuDest(mi)}
function toCity(){const v=pl.v;buildCity(MI);addLife();addAds();spawnCars();OC=[];pl.pos=0;pl.x=0;pl.v=Math.min(v,60);pl.lastPz=PZ;pl.cd=.8;T=0;bgX=0;shake=0;msg("DIRECTION "+MIS[MI].dest.toUpperCase(),2.6)}
function onR(s,x){if(Math.abs(x)<=1)return true;if(MODE==1&&s.rr!==undefined&&x>0)return s.gb?(x>=s.rl-.03&&x<=s.rr+.02):x<=s.rr+.02;if(MODE&&s.rr!==undefined&&x>0)return x>=s.rl-.02&&x<=s.rr+.02;return false}
/* ===== État ===== */
let OC=[],pol={on:false,d:0,t:0},flashT=0,snapT=0,snapV=0,snapC=null,needSnap=false,state="menu",ci=0,pl,cars=[],cd=0,toast={t:"",u:0},shake=0,pen=0,raceT=0,keys={},bgX=0;
function fmt(t){const m=Math.floor(t/60),s=t-m*60;return m+":"+(s<10?"0":"")+s.toFixed(1)}
const CVAL=[{v:4500,km:"231 400"},{v:18000,km:"148 200"},{v:65000,km:"87 900"},{v:92000,km:"41 300"},{v:1250000,km:"6 800"}];

/* ===== Météo : soleil, pluie, brouillard ===== */
let WX=0,WXS=0;try{WXS=Math.max(0,Math.min(3,+(localStorage.getItem("prWx")||0)||0));WX=WXS==3?0:WXS}catch(e){}
const WXN=["SOLEIL","PLUIE","BROUILLARD","VARIABLE"];
function setWx(v){WXS=v;WX=v==3?0:v;try{localStorage.setItem("prWx",String(v))}catch(e){}}
const DROPS=[];let wipA=0,wipD=1;
function wxDraw(CK){if(!WX)return;const v=Math.max(0,pl?pl.v:0);
 if(WX==2){const fc=NIGHT?"30,34,46":"200,204,210",gr=g.createLinearGradient(0,HZ-30,0,H);gr.addColorStop(0,"rgba("+fc+",.95)");gr.addColorStop(.08,"rgba("+fc+",.86)");gr.addColorStop(.35,"rgba("+fc+",.45)");gr.addColorStop(1,"rgba("+fc+",.12)");g.fillStyle=gr;g.fillRect(0,0,W,H);g.fillStyle="rgba("+fc+",.9)";g.fillRect(0,0,W,Math.max(0,HZ-30));return}
 g.fillStyle=NIGHT?"rgba(0,4,12,.18)":"rgba(40,48,64,.2)";g.fillRect(0,0,W,H);
 g.globalCompositeOperation="lighter";const rg=g.createLinearGradient(0,HZ,0,H);rg.addColorStop(0,"rgba(90,110,140,.0)");rg.addColorStop(.4,"rgba(90,110,140,.10)");rg.addColorStop(1,"rgba(90,110,140,.04)");g.fillStyle=rg;g.fillRect(0,HZ,W,H-HZ);g.globalCompositeOperation="source-over";
 if(!CK){g.strokeStyle=NIGHT?"rgba(170,190,230,.32)":"rgba(220,228,240,.42)";g.lineWidth=1.4;g.beginPath();const sl=.18+v/700,ln=16+v/9;
  for(let i=0;i<190;i++){const hx=(Math.sin(i*12.9898)*43758.5453)%1,hy=(Math.sin(i*78.233)*12543.21)%1,x=((Math.abs(hx)*W+T*(60+v*1.5)*(i%2?1:-.4))%W+W)%W,y=((Math.abs(hy)*H+T*(900+v*3))%H);g.moveTo(x,y);g.lineTo(x-ln*sl,y+ln)}g.stroke();return}
 /* vue cockpit : gouttes sur le pare-brise + essuie-glaces */
 const dt=1/60;if(Math.random()<.9)for(let k=0;k<2+v/60;k++)DROPS.push({x:Math.random()*W,y:Math.random()*H*.62,r:1.5+Math.random()*3.5,a:wipA});if(DROPS.length>420)DROPS.splice(0,DROPS.length-420);
 wipA+=wipD*dt*2.4;if(wipA>1){wipA=1;wipD=-1}if(wipA<0){wipA=0;wipD=1}
 const piv=[[W*.27,H*.98],[W*.66,H*.98]],ang=a=>-Math.PI*.92+a*Math.PI*.8,L=H*.78;
 for(let i=DROPS.length-1;i>=0;i--){const d=DROPS[i];for(const [px,py] of piv){const da=Math.atan2(d.y-py,d.x-px),dd=Math.hypot(d.x-px,d.y-py),wa=ang(wipA);if(dd<L&&Math.abs(da-wa)<.08){DROPS.splice(i,1);break}}}
 for(const d of DROPS){g.fillStyle=NIGHT?"rgba(120,140,180,.35)":"rgba(210,222,240,.45)";g.beginPath();g.ellipse(d.x,d.y,d.r,d.r*1.25,0,0,7);g.fill();g.fillStyle="rgba(255,255,255,.55)";g.fillRect(d.x-d.r*.4,d.y-d.r*.6,Math.max(1,d.r*.4),Math.max(1,d.r*.4))}
 if(CARS[ci]&&CARS[ci].moto){if(DROPS.length>90)DROPS.splice(0,DROPS.length-90);return}
 for(const [px,py] of piv){const a=ang(wipA);g.strokeStyle="#0c0c10";g.lineWidth=7;g.beginPath();g.moveTo(px,py);g.lineTo(px+Math.cos(a)*L*.98,py+Math.sin(a)*L*.98);g.stroke();g.strokeStyle="#2a2a32";g.lineWidth=3;g.stroke()}}

function wxVar(){if(WXS!=3||state!="race")return;const r=Math.sin(raceT/32+MI*1.7)>.1?1:0;if(r!=WX){WX=r;msg(r?"IL PLEUT : ESSUIE-GLACES EN MARCHE":"LA PLUIE S’ARRÊTE",2)}}

/* ===== Boîte de vitesses, carburant, température, turbo + moteur audio ===== */
const GB=[
 {red:6500,max:7000,idle:850,cyl:6,tops:[52,92,135,178,228],tank:55,cons:11,mix:[.6,.5,.12],cut:1},
 {red:7000,max:8000,idle:900,cyl:4,tops:[55,95,135,175,212],tank:50,cons:9,mix:[.5,.3,.35],cut:1.25},
 {red:6500,max:8000,idle:950,cyl:4,tops:[50,88,128,165,200],tank:43,cons:13,turbo:1,mix:[.5,.42,.3],cut:1.15},
 {red:6800,max:8000,idle:700,cyl:8,tops:[50,85,120,155,190,225,255,280],tank:75,cons:16,turbo:1,auto:1,mix:[.7,.75,.06],cut:.85,lfo:1},
 {red:9000,max:10000,idle:1100,cyl:6,tops:[70,115,160,205,250,295,330],tank:80,cons:22,auto:1,hyb:1,mix:[.4,.2,.55],cut:1.6}];
function thr(){return (state=="race"||state=="count")&&(keys.up||(AUTO&&state=="race"))&&!keys.down?1:0}
function drvInit(){const G=GB[ci]||GB[0];pl._d=1;pl.gear=1;pl.rpm=G.idle;pl.fuel=.55+Math.random()*.45;pl.temp=.14;pl.boost=0;pl.sh=0;pl.trip=0;pl.hyb=.85;pl.odo=+String((CVAL[ci]||CVAL[0]).km).replace(/\s/g,"");lastDmg=0}
function drvUpd(dt){if(!pl)return;if(pl._d!==1)drvInit();wxVar();if(UPG.armor&&pl._pd!==undefined&&pl.dmg>pl._pd)pl.dmg=pl._pd+(pl.dmg-pl._pd)*.7;pl._pd=pl.dmg;if(NITROT>0)NITROT-=dt;if(SLOWT>0)SLOWT-=dt;const G=GB[ci]||GB[0],n=G.tops.length,th=thr(),v=Math.max(0,pl.v);
 const rAt=k=>v/G.tops[k-1]*G.red;let g_=pl.gear;
 if(pl.sh>0)pl.sh-=dt;else if(state=="race"){if(g_<n&&rAt(g_)>G.red*(th?.95:.64)){g_++;pl.sh=G.auto?.12:.26;auClick()}else if(g_>1&&rAt(g_)<G.red*(th?.4:.28)&&rAt(g_-1)<G.red*.9){g_--;pl.sh=.12}}
 if(v<3&&!th)g_=1;pl.gear=g_;
 let tgt=Math.max(G.idle,rAt(g_));if(g_==1&&v<18&&!G.ev)tgt=Math.max(tgt,G.idle+th*G.red*.42);if(state=="count")tgt=G.idle+(keys.up?G.red*.72:0);
 if(pl.sh>0&&!G.auto)tgt=Math.max(G.idle,tgt*.8);tgt=Math.min(G.max,tgt)+Math.sin(T*23)*18;
 pl.rpm+=(tgt-pl.rpm)*Math.min(1,dt*(tgt>pl.rpm?(th?9:5):6));
 const km=v*dt/3600;pl.trip+=km;pl.odo+=km;
 pl.fuel=Math.max(.015,pl.fuel-km*G.cons/100*(th?1.45:.7)*6/G.tank);
 if(G.hyb)pl.hyb=Math.max(.05,Math.min(1,pl.hyb+(th?-dt*.012:dt*.03)*(v>5?1:0)));
 pl.temp+=((pl.dmg>70?.85:.5)-pl.temp)*dt*.035;
 if(G.turbo){const bt=th?Math.min(1,Math.max(-.4,(pl.rpm/G.red-.32)/.45)):-.6;if(wasTh&&!th&&pl.boost>.45)auBlow();pl.boost+=(bt-pl.boost)*dt*(bt>pl.boost?2.2:6)}
 wasTh=th;if(pl.dmg>lastDmg+.4)auCrash(Math.min(1,(pl.dmg-lastDmg)/12));lastDmg=pl.dmg;auUpd(dt,th)}

/* ===== Combinés d'instruments par voiture (dessinés, inspirés de chaque époque) ===== */
const DA0=Math.PI*.75,DA1=Math.PI*2.25;
function dFont(px,b){g.font=(b?"bold ":"")+px+"px monospace"}
function dTxt(t,x,y,col,px,al,b){dFont(px,b);g.textAlign=al||"center";g.fillStyle=col;g.fillText(t,x,y)}
function dCirc(x,y,r,col){g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function dArc(x,y,r,a0,a1,col,w){g.strokeStyle=col;g.lineWidth=w;g.beginPath();g.arc(x,y,r,a0,a1);g.stroke()}
/* cadran générique */
function dial(o){const {cx,cy,r}=o,a0=o.a0??DA0,a1=o.a1??DA1,ang=t=>a0+(a1-a0)*Math.max(0,Math.min(1,t));
 if(o.chrome){const gr=g.createLinearGradient(cx,cy-r-1.6,cx,cy+r+1.6);gr.addColorStop(0,"#f2f4f8");gr.addColorStop(.5,"#7a7e88");gr.addColorStop(1,"#d8dce4");g.fillStyle=gr;g.beginPath();g.arc(cx,cy,r+1.4,0,7);g.fill()}
 dCirc(cx,cy,r,o.bezel||"#000");const fg=g.createRadialGradient(cx,cy-r*.3,r*.1,cx,cy,r);fg.addColorStop(0,o.face2||o.face);fg.addColorStop(1,o.face);g.fillStyle=fg;g.beginPath();g.arc(cx,cy,r-.5,0,7);g.fill();
 if(o.red!==undefined){dArc(cx,cy,r-1.6,ang((o.red-o.min)/(o.max-o.min)),a1,o.redCol||"#e01818",1.6)}
 if(o.band)dArc(cx,cy,r-1.2,a0,a1,o.band,.5);
 for(let v=o.min;v<=o.max+1e-6;v+=o.minor){const t=(v-o.min)/(o.max-o.min),a=ang(t),maj=Math.abs((v-o.min)/o.major-Math.round((v-o.min)/o.major))<1e-6,l=maj?2.3:1.2;
  g.strokeStyle=(o.red!==undefined&&v>=o.red)?(o.redTick||"#ff4040"):o.tick;g.lineWidth=maj?.55:.3;g.beginPath();g.moveTo(cx+Math.cos(a)*(r-.9),cy+Math.sin(a)*(r-.9));g.lineTo(cx+Math.cos(a)*(r-.9-l),cy+Math.sin(a)*(r-.9-l));g.stroke();
  if(maj&&o.lab&&o.lab(v)!==null){const tr=r-(o.numIn||5.4);dTxt(String(o.lab(v)),cx+Math.cos(a)*tr,cy+Math.sin(a)*tr+(o.nsz||2.6)*.36,(o.red!==undefined&&v>=o.red)?(o.redTick||"#ff4040"):o.num,o.nsz||2.6,"center",o.nb)}}
 if(o.unit)dTxt(o.unit,cx,cy+r*.42,o.unitCol||o.num,o.usz||1.7);if(o.unit2)dTxt(o.unit2,cx,cy-r*.32,o.unitCol||o.num,o.usz||1.7);
 if(o.inner)o.inner(cx,cy,r);
 const a=ang((o.val-o.min)/(o.max-o.min));g.save();g.translate(cx,cy);g.rotate(a);if(o.glow){g.shadowColor=o.needle;g.shadowBlur=2}g.fillStyle=o.needle;g.beginPath();g.moveTo(-r*.18,-.55);g.lineTo(r-1.4,-.18);g.lineTo(r-1.4,.18);g.lineTo(-r*.18,.55);g.closePath();g.fill();g.restore();
 dCirc(cx,cy,o.cap||r*.13,o.capCol||"#111");if(o.capRim)dArc(cx,cy,o.cap||r*.13,0,7,o.capRim,.4)}
function lcd(x,y,w,h,txt,col,bg,px){g.fillStyle=bg;g.fillRect(x,y,w,h);dTxt(txt,x+w-.8,y+h-.9,col,px||2.1,"right",1)}
function wl(x,y,col,on,kind){g.globalAlpha=on?1:.18;g.fillStyle=on?col:"#555";if(kind=="b"){g.fillRect(x-1.2,y-.8,2.4,1.6);g.fillRect(x-.8,y-1.1,.4,.3);g.fillRect(x+.4,y-1.1,.4,.3)}else if(kind=="o"){g.beginPath();g.ellipse(x,y,1.3,.8,0,0,7);g.fill();g.fillRect(x+1,y-.3,.8,.3)}else if(kind=="p"){dArc(x,y,1.2,0,7,g.fillStyle,.45);dTxt("P",x,y+.7,g.fillStyle,1.8)}else if(kind=="f"){g.fillRect(x-1,y-1.2,1.6,2.4);g.fillRect(x+.6,y-.6,.5,1.4)}else if(kind=="h"){g.fillRect(x-1.3,y-.8,1.2,1.6);for(let i=0;i<3;i++)g.fillRect(x+.2,y-.8+i*.6,1.2,.25)}else if(kind=="e"){g.beginPath();g.moveTo(x-1.3,y+.9);g.lineTo(x-1.3,y-.4);g.lineTo(x-.4,y-1);g.lineTo(x+1.3,y-1);g.lineTo(x+1.3,y+.9);g.closePath();g.fill()}else dCirc(x,y,1,g.fillStyle);g.globalAlpha=1}
function dashData(){const G=GB[ci]||GB[0];return {G,v:Math.max(0,pl.v),rpm:Math.max(0,pl.rpm||G.idle)/1000,fuel:pl.fuel??.8,temp:pl.temp??.5,gear:pl.gear||1,boost:pl.boost||0,odo:Math.floor(pl.odo||0),trip:(pl.trip||0),rng:Math.round((pl.fuel??.8)*G.tank/(G.cons*6/100))}}
function hood(x,y,w,h,col,col2){g.fillStyle=col2;rrect(x-2,y-3,w+4,h+5,6);g.fill();g.fillStyle=col;rrect(x,y,w,h,5);g.fill()}
function warnRow(cx,y,d,sp){const lowF=d.fuel<.12,bl=Math.floor(T*3)%2;wl(cx-sp*2.5,y,"#ff3030",keys.hand||state!="race","p");wl(cx-sp*1.5,y,"#ffb020",pl.dmg>55,"e");wl(cx-sp*.5,y,"#ff3030",pl.dmg>85&&bl,"o");wl(cx+sp*.5,y,"#ff3030",state=="count","b");wl(cx+sp*1.5,y,"#ffb020",lowF&&(bl||d.fuel<.06),"f");wl(cx+sp*2.5,y,"#3a7aff",NIGHT,"h")}
/* --- 0 : Golf III VR6 (VDO début 90) --- */
function dashGolf(gx,y0){const d=dashData(),N=NIGHT,num=N?"#ffb070":"#f2f2f2",tick=N?"#ff9a50":"#e8e8e8",face=N?"#060404":"#0c0c0e";hood(gx-68,y0,136,44,"#0a0a0c","#1a1a1e");
 dial({cx:gx-35,cy:y0+22,r:18,min:0,max:7,major:1,minor:.5,red:6.5,lab:v=>v,face,tick,num,needle:"#ff6418",unit:"1/min x1000",val:d.rpm,nsz:3.4,glow:N});
 dial({cx:gx+35,cy:y0+22,r:19,min:0,max:260,major:20,minor:10,lab:v=>v%40==0?v:null,face,tick,num,needle:"#ff6418",unit:"km/h",val:d.v,nsz:2.8,glow:N,inner:(cx,cy)=>{lcd(cx-7,cy+9,14,3.6,String(d.odo).padStart(6,"0"),N?"#ffb070":"#c8e8a8","#1a1c18",2.4)}});
 for(const [cy,lb,val,lo,hi] of [[y0+12,"°C",d.temp,"50","130"],[y0+32,"⛽",d.fuel,"0","1/1"]]){dial({cx:gx,cy,r:7.2,min:0,max:1,major:.5,minor:.25,a0:Math.PI*1.15,a1:Math.PI*1.85,face,tick,num,needle:"#ff6418",val,cap:1.2,lab:null});dTxt(lb,gx,cy+3.6,num,2.2);dTxt(lo,gx-5,cy+.2,num,1.6);dTxt(hi,gx+5,cy+.2,num,1.6)}
 lcd(gx-5.5,y0+20,11,4.4,String(d.gear),N?"#ffb070":"#c8e8a8","#1a1c18",3.4);warnRow(gx,y0+42,d,4.4);dTxt("V6",gx+35,y0+17.6,N?"#ff5030":"#c81818",2,"center",1)}
/* --- 1 : Clio Williams (cadrans bleus) --- */
function dashClio(gx,y0){const d=dashData(),N=NIGHT,face=N?"#0c1c50":"#1d3f9a",face2=N?"#13286a":"#2f5ac8",num=N?"#d8ecff":"#ffffff",tick=num;hood(gx-68,y0,136,44,"#101014","#1e1e24");
 dial({cx:gx-34,cy:y0+22,r:19,min:0,max:220,major:20,minor:10,lab:v=>v%40==0?v:null,face,face2,tick,num,needle:"#ff3a20",unit:"km/h",val:d.v,nsz:2.8,inner:(cx,cy)=>lcd(cx-7,cy+8.5,14,3.6,String(d.odo).padStart(6,"0"),"#ffd0a0","#141418",2.4)});
 dial({cx:gx+34,cy:y0+22,r:18,min:0,max:8,major:1,minor:.5,red:7,lab:v=>v,face,face2,tick,num,needle:"#ff3a20",unit:"tr/min x1000",val:d.rpm,nsz:3.4});
 for(const [cy,lb,val] of [[y0+12,"EAU",d.temp],[y0+32,"ESSENCE",d.fuel]]){dial({cx:gx,cy,r:7.4,min:0,max:1,major:.5,minor:.25,a0:Math.PI*1.1,a1:Math.PI*1.9,face,face2,tick,num,needle:"#ff3a20",val,cap:1.2,lab:null});dTxt(lb,gx,cy+3.8,num,1.6)}
 dTxt("16S",gx-34,y0+17.2,"#ffd23f",2,"center",1);g.fillStyle="#141418";g.fillRect(gx-4,y0+19.5,8,5);dTxt(String(d.gear),gx,y0+23.6,"#ffd0a0",3.6,"center",1);warnRow(gx,y0+42,d,4.4)}
/* --- 2 : R5 Turbo (bloc rectangulaire, six cadrans) --- */
function dashR5(gx,y0){const d=dashData(),N=NIGHT,face=N?"#040404":"#0a0a0a",num=N?"#ffa040":"#f0a030",tick=num;hood(gx-68,y0,136,44,"#121212","#2a2a2a");g.fillStyle="#1c1c1c";rrect(gx-66,y0+2,132,40,2);g.fill();
 dial({cx:gx-17,cy:y0+22,r:17.5,min:0,max:8,major:1,minor:.5,red:6.5,lab:v=>v,face,tick,num,needle:"#f4f4f4",unit:"x1000",val:d.rpm,nsz:3.2});
 dial({cx:gx+20,cy:y0+22,r:17.5,min:0,max:240,major:20,minor:10,lab:v=>v%40==0?v:null,face,tick,num,needle:"#f4f4f4",unit:"km/h",val:d.v,nsz:2.6,inner:(cx,cy)=>lcd(cx-6.5,cy+8,13,3.4,String(d.odo).padStart(6,"0"),"#f0a030","#141414",2.2)});
 const sm=[[gx-52,y0+12,"TURBO",(d.boost+.8)/1.8,"bar"],[gx-52,y0+32,"HUILE",Math.min(1,.25+.6*d.rpm/6.5),"bar"],[gx+54,y0+12,"EAU",d.temp,"°C"],[gx+54,y0+32,"ESS.",d.fuel,""]];
 for(const [cx,cy,lb,val,u] of sm){dial({cx,cy,r:8.6,min:0,max:1,major:.25,minor:.125,face,tick,num,needle:"#f4f4f4",val,cap:1.3,lab:null,red:lb=="TURBO"?.9:undefined});dTxt(lb,cx,cy+5.2,num,1.6)}
 dTxt(String(d.gear),gx+1.5,y0+6,num,3,"center",1);dTxt("TURBO",gx+20,y0+17.4,"#e01818",1.8,"center",1);warnRow(gx-17,y0+42.2,d,3.6)}
/* --- 3 : Lynx GT (deux grands cadrans chromés + écran couleur) --- */
function dashLynx(gx,y0){const d=dashData(),N=NIGHT,face="#08080a",face2="#16161a",num="#f4f4f6",tick="#e8e8ec";hood(gx-70,y0-2,140,48,"#050506","#1a1a1e");
 for(const [cx,lb,val,lo,hi,col] of [[gx-66,"°C",d.temp,"50","130","#ff5a3a"],[gx+66,"⛽",d.fuel,"R","1/1","#f4f4f6"]]){const L=cx<gx;const a0=L?Math.PI*.62:Math.PI*1.62,a1=L?Math.PI*1.38:Math.PI*2.38;dArc(cx+(L?14:-14),y0+22,15,a0,a1,"#2a2a30",1.1);const t=L?1-val:val,aa=a0+(a1-a0)*t;dCirc(cx+(L?14:-14)+Math.cos(aa)*15,y0+22+Math.sin(aa)*15,.9,"#ff3a20");dTxt(lb,cx+(L?1.5:-1.5),y0+23,num,2);dTxt(lo,cx+(L?3.5:-3.5),y0+(L?36:36),num,1.6);dTxt(hi,cx+(L?3.5:-3.5),y0+10,num,1.6)}
 dial({cx:gx-41,cy:y0+22,r:20,min:0,max:8,major:1,minor:.5,red:6.8,lab:v=>v?v:null,face,face2,tick,num,needle:"#ff2010",unit:"1/min x1000",val:d.rpm,nsz:3.4,chrome:1,glow:1,redCol:"#c81414",capCol:"#18181c",capRim:"#8a8e98",inner:(cx,cy)=>dTxt("READY",cx,cy+11,"#c8c8cc",1.8)});
 dial({cx:gx+41,cy:y0+22,r:20,min:0,max:300,major:20,minor:10,lab:v=>v&&v%40==0||v==20||v==100?v:null,face,face2,tick,num,needle:"#ff2010",unit:"km/h",val:d.v,nsz:2.7,chrome:1,glow:1,capCol:"#18181c",capRim:"#8a8e98"});
 const sx=gx-19,sw=38,sy=y0+3,sh=38;g.fillStyle="#000";g.fillRect(sx,sy,sw,sh);const tg=g.createLinearGradient(0,sy,0,sy+sh);tg.addColorStop(0,"#0e0f14");tg.addColorStop(1,"#05050a");g.fillStyle=tg;g.fillRect(sx+.5,sy+.5,sw-1,sh-1);
 g.fillStyle="#c81414";g.fillRect(sx+1,sy+5.6,sw-2,.25);dTxt("⛽"+d.rng+"km",sx+1.2,sy+4.4,"#f4f4f6",1.9,"left");dTxt("NAV",sx+sw-1.2,sy+4.4,"#f4f4f6",1.9,"right");dTxt(NIGHT?"♪ FIP":"♪ Radio",sx+sw/2,sy+4.4,"#f4f4f6",1.9);
 let m1="",m2="";if(MODE==1&&MS.nx){const pzz=pl.pos+PZ,nx=MS.nx.find(o=>o.i*SL>pzz+60*SL);if(nx){m1=NORM(nx.name).slice(0,16);m2=Math.round((nx.i*SL-pzz)/SL*SEGM)+" m"}}else if(MODE==2){m1=String(MS.dest||"").toUpperCase().slice(0,16);m2=Math.round((FIN*SL-pl.pos-PZ)/SL*SEGM)+" m"}else{m1="CHAMPS-ÉLYSÉES";m2=Math.round((FIN*SL-pl.pos-PZ)/SL*SEGM)+" m"}
 if(toast.u>0){m1=String(toast.t).slice(0,18);m2=""}if(d.fuel<.12&&Math.floor(T*2)%2){m1="RÉSERVE CARBURANT";m2="Faire le plein"}
 dTxt(m1,sx+sw/2,sy+15,"#f4f4f6",2.2);dTxt(m2,sx+sw/2,sy+19.5,"#c8d4e8",2.2);
 g.fillStyle="#2a2c34";g.fillRect(sx+2,sy+24,sw-4,.25);dTxt(fmt(raceT),sx+2,sy+28.5,"#f4f4f6",2,"left");dTxt(d.trip.toFixed(1)+"km",sx+sw-2,sy+28.5,"#f4f4f6",2,"right");
 dTxt("D"+d.gear,sx+sw/2,sy+29,"#ffb020",2.8,"center",1);dTxt(String(d.odo)+" km",sx+sw-2,sy+34,"#f4f4f6",2,"right");dTxt((WX==2?"7":WX==1?"11":NIGHT?"9":"18")+"°C",sx+2,sy+34,"#f4f4f6",2,"left");
 warnRow(gx,y0+44,d,5)}
/* --- 4 : Vortex (tout numérique) --- */
function dashVortex(gx,y0){const d=dashData(),G=d.G,N=NIGHT;hood(gx-68,y0,136,44,"#050508","#16161c");const sx=gx-64,sw=128,sy=y0+3,sh=38;g.fillStyle="#020204";g.fillRect(sx,sy,sw,sh);
 const segs_=40,rr=d.rpm*1000/G.max;for(let i=0;i<segs_;i++){const t=i/segs_,a=Math.PI*(1.12+.76*t),R=30,cx=gx,cy=y0+40,on=t<rr,col=t>G.red/G.max?"#ff2a2a":t>.65?"#ffd020":"#2affb0";g.strokeStyle=on?col:"#1c1e24";g.lineWidth=3.2;g.beginPath();g.arc(cx,cy,R,a,a+Math.PI*.76/segs_*.7);g.stroke()}
 for(let k=0;k<=10;k+=2){const a=Math.PI*(1.12+.76*k/10);dTxt(String(k),gx+Math.cos(a)*35,y0+40+Math.sin(a)*35+.8,"#8a90a0",2)}
 dTxt(String(Math.round(d.v)),gx,y0+30,"#ffffff",11,"center",1);dTxt("km/h",gx,y0+35,"#8a90a0",2.2);
 g.strokeStyle="#ff2a2a";g.lineWidth=.5;g.strokeRect(gx+19,y0+18,10,9);dTxt(String(d.gear),gx+24,y0+25.4,"#ff2a2a",7,"center",1);
 const bar=(x,lb,val,col)=>{g.fillStyle="#1c1e24";g.fillRect(x,sy+8,4,26);g.fillStyle=col;g.fillRect(x,sy+8+26*(1-val),4,26*val);dTxt(lb,x+2,sy+38,"#8a90a0",1.7)};bar(sx+5,"EV",pl.hyb??.8,"#2ab0ff");bar(sx+12,"FUEL",d.fuel,d.fuel<.12?"#ff2a2a":"#f4f4f6");bar(sx+sw-9,"°C",d.temp,"#ff8a2a");
 dTxt("TRACK",sx+sw-14,sy+6,"#ff2a2a",2.4,"right",1);dTxt(fmt(raceT),sx+20,sy+6,"#f4f4f6",2.2,"left");dTxt(String(d.odo)+" km",sx+sw-14,sy+36,"#8a90a0",2,"right");
 if(toast.u>0)dTxt(String(toast.t).slice(0,22),gx,sy+sh+0,"#ffd23f",2,"center",1);warnRow(gx,y0+44.5,d,4.4)}
const DASH=[dashGolf,dashClio,dashR5,dashLynx,dashVortex];

/* ===== Habitacle : planche de bord, casquette du combiné, aérateurs, volant (par voiture) ===== */
const INT=[
 {d1:"#26262b",d2:"#0d0d10",trim:"#3a3a42",acc:"#c81818",wh:"#18181c",em:"F"},
 {d1:"#22242e",d2:"#0c0d12",trim:"#22408a",acc:"#e0b030",wh:"#16171d",em:"C"},
 {d1:"#2a2522",d2:"#120f0d",trim:"#5a4636",acc:"#d71920",wh:"#1c1714",em:"T"},
 {d1:"#1d1d21",d2:"#08080a",trim:"alu",acc:"#c8ccd4",wh:"#141417",em:"L"},
 {d1:"#141416",d2:"#050506",trim:"carbon",acc:"#ff2a2a",wh:"#101012",em:"V"}];
function dashBody(W,cy){g.beginPath();g.moveTo(0,cy+4);g.quadraticCurveTo(W/2,cy-22,W,cy+4);g.lineTo(W,224);g.lineTo(0,224);g.closePath()}
function trimBand(W,y,I){const tr=I.trim;g.save();g.beginPath();g.moveTo(0,y+4);g.quadraticCurveTo(W/2,y-18,W,y+4);g.lineTo(W,y+8);g.quadraticCurveTo(W/2,y-14,0,y+8);g.closePath();g.clip();
 if(tr=="alu"){const gr=g.createLinearGradient(0,y-18,0,y+8);gr.addColorStop(0,"#d8dce4");gr.addColorStop(.5,"#8a8e98");gr.addColorStop(1,"#c0c4cc");g.fillStyle=gr;g.fillRect(0,y-20,W,30);g.fillStyle="rgba(255,255,255,.18)";for(let x=0;x<W;x+=1.5)g.fillRect(x,y-20,.4,30)}
 else if(tr=="carbon"){g.fillStyle="#1a1a1e";g.fillRect(0,y-20,W,30);for(let x=0;x<W;x+=2)for(let yy=y-20;yy<y+10;yy+=2)if(((x+yy)/2|0)%2){g.fillStyle="#2a2a30";g.fillRect(x,yy,1,1)}}
 else{g.fillStyle=tr;g.fillRect(0,y-20,W,30)}g.restore()}
function vent(x,y,w,h,I){g.fillStyle="#050506";rrect(x,y,w,h,2.5);g.fill();g.fillStyle=I.d1;for(let i=1;i<5;i++)g.fillRect(x+1.2,y+i*h/5-.4,w-2.4,.8);g.fillStyle=I.trim=="alu"?"#b8bcc4":I.trim=="carbon"?"#ff2a2a":"#2a2a30";g.fillRect(x+w/2-.6,y+.8,1.2,h-1.6)}
function cabin(W,OX,gx){const I=INT[ci]||INT[0],N=NIGHT,d1=N?"#0d0d10":I.d1,d2=N?"#050506":I.d2;
 /* planche */const gr=g.createLinearGradient(0,150,0,224);gr.addColorStop(0,d1);gr.addColorStop(1,d2);g.fillStyle=gr;dashBody(W,176);g.fill();
 g.strokeStyle=N?"rgba(255,255,255,.04)":"rgba(255,255,255,.10)";g.lineWidth=.8;g.beginPath();g.moveTo(0,180);g.quadraticCurveTo(W/2,154,W,180);g.stroke();
 g.fillStyle="rgba(0,0,0,.45)";for(let i=0;i<26;i++){const t=(i+.5)/26,x=W*.15+W*.7*t,y=(1-t)*(1-t)*180+2*(1-t)*t*154+t*t*180+3;g.fillRect(x,y,W*.7/26*.55,.8)}
 trimBand(W,196,I);vent(6,183,26,13,I);vent(W-32,183,26,13,I);
 if(I.trim!="alu"&&I.trim!="carbon"){g.fillStyle=I.acc;g.globalAlpha=.5;g.fillRect(gx+98,201,W-gx-110,.6);g.globalAlpha=1}
 /* casquette du combiné */const cy=172,k=1.2;g.fillStyle="rgba(0,0,0,.5)";g.beginPath();g.moveTo(gx-90,204);g.lineTo(gx-88,152);g.quadraticCurveTo(gx,128,gx+88,152);g.lineTo(gx+90,204);g.fill();
 const hg2=g.createLinearGradient(0,130,0,156);hg2.addColorStop(0,N?"#18181c":I.d1);hg2.addColorStop(1,d2);g.fillStyle=hg2;g.beginPath();g.moveTo(gx-87,158);g.quadraticCurveTo(gx,128,gx+87,158);g.quadraticCurveTo(gx,141,gx-87,158);g.fill();
 g.strokeStyle=N?"rgba(255,255,255,.05)":"rgba(255,255,255,.14)";g.lineWidth=.6;g.beginPath();g.moveTo(gx-86,157.5);g.quadraticCurveTo(gx,128.6,gx+86,157.5);g.stroke();
 g.save();g.translate(gx,cy);g.scale(k,k);g.translate(-gx,-cy);(DASH[ci]||dashGolf)(gx,150);g.restore();
 /* ombre de la casquette + reflet de la vitre */const sg=g.createLinearGradient(0,146,0,160);sg.addColorStop(0,"rgba(0,0,0,.6)");sg.addColorStop(1,"rgba(0,0,0,0)");g.fillStyle=sg;g.fillRect(gx-84,146,168,14);
 g.save();g.beginPath();g.rect(gx-82,146,164,54);g.clip();const rf=g.createLinearGradient(gx-60,146,gx+20,200);rf.addColorStop(0,"rgba(255,255,255,0)");rf.addColorStop(.45,N?"rgba(255,255,255,.025)":"rgba(255,255,255,.07)");rf.addColorStop(.55,"rgba(255,255,255,0)");g.fillStyle=rf;g.fillRect(gx-82,146,164,54);g.restore()}
function screenBezel(x0,y0,gw,gh){const I=INT[ci]||INT[0];g.fillStyle="#020203";rrect(x0-4,y0-4,gw+8,gh+8,4);g.fill();g.strokeStyle=I.trim=="alu"?"#9aa0aa":I.trim=="carbon"?"#2a2a30":"#1e1e22";g.lineWidth=.8;rrect(x0-4,y0-4,gw+8,gh+8,4);g.stroke()}
function wheelDraw(gx){if(CARS[ci].moto)return;const I=INT[ci]||INT[0],N=NIGHT;g.save();g.translate(gx,240);g.rotate(SWH);
 g.strokeStyle="rgba(0,0,0,.5)";g.lineWidth=12;g.beginPath();g.arc(1.5,2,47,Math.PI*1.02,Math.PI*1.98);g.stroke();
 const rg=g.createLinearGradient(0,-56,0,-36);rg.addColorStop(0,N?"#1c1c20":"#3a3a40");rg.addColorStop(.5,I.wh);rg.addColorStop(1,"#050506");g.strokeStyle=rg;g.lineWidth=10;g.beginPath();g.arc(0,0,47,Math.PI*1.02,Math.PI*1.98);g.stroke();
 g.strokeStyle=I.acc;g.globalAlpha=.55;g.lineWidth=.35;g.setLineDash([1.2,1]);g.beginPath();g.arc(0,0,51.2,Math.PI*1.08,Math.PI*1.92);g.stroke();g.setLineDash([]);g.globalAlpha=1;
 g.fillStyle=I.acc;g.fillRect(-1.3,-52,2.6,5);
 g.strokeStyle=N?"rgba(255,255,255,.04)":"rgba(255,255,255,.14)";g.lineWidth=1.6;g.beginPath();g.arc(0,0,50,Math.PI*1.12,Math.PI*1.55);g.stroke();
 const sp=g.createLinearGradient(0,-16,0,10);sp.addColorStop(0,"#26262c");sp.addColorStop(1,"#0a0a0c");g.fillStyle=sp;g.beginPath();g.moveTo(-44,-9);g.lineTo(-14,-12);g.lineTo(-10,4);g.lineTo(-42,-1);g.closePath();g.fill();g.beginPath();g.moveTo(44,-9);g.lineTo(14,-12);g.lineTo(10,4);g.lineTo(42,-1);g.closePath();g.fill();g.fillRect(-6,4,12,14);
 g.fillStyle="#141418";rrect(-16,-19,32,24,6);g.fill();g.strokeStyle="rgba(255,255,255,.08)";g.lineWidth=.6;rrect(-16,-19,32,24,6);g.stroke();
 g.fillStyle=I.acc;g.beginPath();g.arc(0,-8,4.2,0,7);g.fill();g.fillStyle="#0c0c0e";g.beginPath();g.arc(0,-8,3.3,0,7);g.fill();dTxt(I.em,0,-6.6,I.acc,4,"center",1);
 if(ci>=3){g.fillStyle=I.trim=="alu"?"#b8bcc4":"#2a2a30";g.fillRect(-36,-24,3,10);g.fillRect(33,-24,3,10)}
 g.restore()}

/* ===== Médailles par mission et voitures à débloquer ===== */
const UNL=[0,0,5,14,26],MEDN=["","🥉","🥈","🥇"];
function addLife(){if(MODE==1)return;{let a=0;for(let i=0;i<=segs.length;i++){const s=segs[i];if(s&&s.g){continue}const L=i-a;if(L>=20)for(let k=a;k<i;k++)segs[k].pz=1;a=i+1}}const r=(i,k)=>hs(i*7.31+k*13.7);
 for(const s of segs){if(!s||s.i>FIN+40)continue;const i=s.i;
  for(const sd of [-1,1]){const st=sd<0?s.stl:s.str;if(!st||st.t=="g"||st.t=="c"&&false)continue;
   if(r(i,sd)<.085){const q=Math.floor(r(i,sd+3)*PIETONS2.length);s.spr.push({c:PIETONS2[q],cd:PIETONS2[q],cr:PIETONS2R[q],o:sd*(1.22+r(i,sd+5)*.38),w:205})}
   if(st.t!="b"&&r(i,sd+9)<.012)s.spr.push({c:TERRA,o:sd*1.5,w:620});
   if(r(i,sd+11)<.006)s.spr.push({c:VELIBS,o:sd*1.42,w:800});
   if(r(i,sd+15)<.004)s.spr.push({c:KIOSQ,o:sd*1.45,w:330})}}
 if(MODE==0){for(const s of segs){if(s&&s.g==2&&s.i<FIN&&s.i%14==0){s.spr.push({c:ROSTR,o:-1.4,w:300},{c:ROSTR,o:1.4,w:300})}}const cc=segs.find(s=>s&&s.g==2);if(cc){segs[cc.i+60].spr.push({c:FONTC,o:-3.4,w:1700},{c:FONTC,o:3.6,w:1700})}}
 if(MODE==0){const sc=segs.find(s=>s&&s.g&&sname(s.i).includes("CHATELET"));if(sc){segs[sc.i+62].spr.push({c:FONTP,o:-2.1,w:560});segs[sc.i+48].spr.push({c:TOURSJ,o:2.6,w:900})}}}

function addCarsData(){
 GB.push({red:15000,max:16000,idle:0,cyl:2,tops:[225],tank:75,cons:18,ev:1,auto:1,mix:[.25,0,.3],cut:2.4},
  {red:5000,max:6000,idle:750,cyl:4,tops:[45,75,105,135,160,185,200,205],tank:60,cons:8,turbo:1,auto:1,mix:[.6,.6,.08],cut:.8},
  {red:10500,max:11500,idle:1200,cyl:4,tops:[78,112,142,172,205,240],tank:20,cons:7,mix:[.35,.3,.55],cut:2});
 INT.push({d1:"#2c2e33",d2:"#101114",trim:"alu",acc:"#2ab0ff",wh:"#1a1b1f",em:"E"},{d1:"#222428",d2:"#0c0d0f",trim:"#6a4a2e",acc:"#c8ccd4",wh:"#18191c",em:"A"},{d1:"#28281f",d2:"#0f0f0b",trim:"#4a4a3a",acc:"#e0b030",wh:"#1a1a14",em:"R"});
 UNL.push(0,9,20);CVAL.push({v:38000,km:"52 300"},{v:31000,km:"88 600"},{v:9500,km:"38 200"});
 DASH.push(dashEV,dashSUV,dashMoto)}
/* compteurs */
function dashEV(gx,y0){const d=dashData(),N=NIGHT;hood(gx-68,y0,136,44,"#0a0b0d","#1c1d22");const sx=gx-64,sy=y0+3,sw=128,sh_=38;g.fillStyle=N?"#05070c":"#0d1118";g.fillRect(sx,sy,sw,sh_);
 dTxt(String(Math.round(d.v)),gx-28,y0+28,"#ffffff",13,"center",1);dTxt("km/h",gx-28,y0+34,"#8a98b0",2.4);dTxt("READY",sx+4,sy+5,"#2aff9a",2.2,"left",1);dTxt("D",gx-28,y0+10,"#2ab0ff",4,"center",1);
 const pw=thr()?Math.min(1,.3+pl.rpm/15000):0,rg=keys.down&&pl.v>5?.6:0;g.fillStyle="#1c2230";g.fillRect(gx-56,y0+37,56,2);g.fillStyle="#2ab0ff";g.fillRect(gx-28,y0+37,28*pw,2);g.fillStyle="#2aff9a";g.fillRect(gx-28-28*rg,y0+37,28*rg,2);dTxt("REGEN",gx-50,y0+36,"#2aff9a",1.6,"left");dTxt("POWER",gx-6,y0+36,"#2ab0ff",1.6,"right");
 /* route stylisée */g.fillStyle="#141a26";g.beginPath();g.moveTo(gx+10,sy+sh_);g.lineTo(gx+26,sy+6);g.lineTo(gx+34,sy+6);g.lineTo(gx+58,sy+sh_);g.fill();for(let i=0;i<4;i++){const yy=sy+8+((i*8+T*40*(d.v/100))%30);g.fillStyle="#3a4a6a";g.fillRect(gx+29.5,yy,1,3)}g.fillStyle="#e8e8ec";g.fillRect(gx+27,sy+28,6,4);
 for(const c of cars){if(c.gh)continue;const dz=c.z-(pl.pos+PZ);if(dz>0&&dz<4000){const t=dz/4000,y=sy+30-t*24,xw=1-t*.7,xx=gx+30+(c.off-pl.x)*10*xw;g.fillStyle="#6a7a9a";g.fillRect(xx-2*xw,y,4*xw,2.4*xw)}}
 g.fillStyle="#1c2230";g.fillRect(sx+sw-14,sy+4,10,4.6);g.fillStyle=d.fuel<.15?"#ff3a3a":"#2aff9a";g.fillRect(sx+sw-13.4,sy+4.6,8.8*d.fuel,3.4);dTxt(Math.round(d.fuel*100)+"%",sx+sw-16,sy+8,"#e8e8ec",2.2,"right");dTxt(d.rng+" km",sx+sw-4,sy+13,"#8a98b0",2,"right");
 dTxt(fmt(raceT),sx+sw/2+6,sy+5,"#e8e8ec",2,"center");warnRow(gx-28,y0+44,d,4)}
function dashSUV(gx,y0){const d=dashData(),N=NIGHT,face="#0a0c10",face2="#151a22",num="#e8f0ff",tick="#c8d8f0";hood(gx-68,y0,136,44,"#08090b","#1a1b1f");
 dial({cx:gx-40,cy:y0+22,r:19,min:0,max:6,major:1,minor:.5,red:5,lab:v=>v,face,face2,tick,num,needle:"#2ab0ff",unit:"x1000",val:d.rpm,nsz:3.4,chrome:1,glow:1,band:"#1f4fb4",capCol:"#141820"});
 dial({cx:gx+40,cy:y0+22,r:19,min:0,max:220,major:20,minor:10,lab:v=>v%40==0?v:null,face,face2,tick,num,needle:"#2ab0ff",unit:"km/h",val:d.v,nsz:2.8,chrome:1,glow:1,band:"#1f4fb4",capCol:"#141820"});
 const sx=gx-17,sw=34,sy=y0+5,sh_=34;g.fillStyle="#04060a";g.fillRect(sx,sy,sw,sh_);dTxt("D"+d.gear,sx+sw/2,sy+12,"#ffffff",6,"center",1);dTxt("ECO",sx+3,sy+5,"#2aff9a",1.8,"left",1);dTxt(fmt(raceT),sx+sw-2,sy+5,"#c8d8f0",1.8,"right");
 g.fillStyle="#1c2230";g.fillRect(sx+3,sy+17,sw-6,2);g.fillStyle="#2ab0ff";g.fillRect(sx+3,sy+17,(sw-6)*d.fuel,2);dTxt("⛽ "+d.rng+" km",sx+sw/2,sy+24,"#c8d8f0",2,"center");dTxt(String(d.odo)+" km",sx+sw/2,sy+30,"#8a98b0",1.9,"center");warnRow(gx,y0+44,d,5)}
function dash4x4(gx,y0){const d=dashData(),N=NIGHT,face=N?"#0a0806":"#121008",num=N?"#ffc070":"#f0e8d0",tick=num;hood(gx-68,y0,136,44,"#0e0d0a","#24221c");
 dial({cx:gx-42,cy:y0+22,r:18,min:0,max:7,major:1,minor:.5,red:6,lab:v=>v,face,tick,num,needle:"#ff8a20",unit:"x1000",val:d.rpm,nsz:3.3,chrome:1});
 dial({cx:gx+42,cy:y0+22,r:18,min:0,max:200,major:20,minor:10,lab:v=>v%40==0?v:null,face,tick,num,needle:"#ff8a20",unit:"km/h",val:d.v,nsz:2.7,chrome:1});
 const cx=gx,cy=y0+16,roll=Math.max(-.5,Math.min(.5,(keys.right?1:0)-(keys.left?1:0)))*.18+Math.sin(T*3)*.02*(d.v>5?1:0);dCirc(cx,cy,11,"#000");dCirc(cx,cy,10,face);g.save();g.beginPath();g.arc(cx,cy,10,0,7);g.clip();g.translate(cx,cy);g.rotate(roll);g.fillStyle="#4a6a9a";g.fillRect(-12,-12,24,12);g.fillStyle="#6a4a2a";g.fillRect(-12,0,24,12);g.fillStyle="#f0e8d0";g.fillRect(-12,-.2,24,.4);g.restore();g.fillStyle=num;g.fillRect(cx-5,cy-1.5,10,3);g.fillRect(cx-3,cy-3.5,6,2);dCirc(cx-3.5,cy+2,1.4,"#15151b");dCirc(cx+3.5,cy+2,1.4,"#15151b");dTxt(Math.round(roll*57)+"°",cx,cy+8.5,num,1.8);
 dTxt("4H",cx-8,y0+35,"#3cff6a",2.6,"center",1);dTxt("D"+d.gear,cx+8,y0+35,"#ffc070",2.6,"center",1);g.fillStyle="#1c1a14";g.fillRect(cx-12,y0+38,24,2);g.fillStyle=d.fuel<.12?"#ff3a3a":"#ffc070";g.fillRect(cx-12,y0+38,24*d.fuel,2);warnRow(gx,y0+44,d,5)}

function rearWiper(bw,dh){const yb=[.35,.36,.28,.33,0,.3,.36,0,0][ci];if(!yb)return;const wp=Math.sin(T*3.4)*.5+.5,a=-Math.PI*(.06+.78*wp),L=bw*.3,Ly=dh*(yb-.16),py=-dh*(1-yb);
 g.strokeStyle="#0c0c10";g.lineWidth=Math.max(1.5,bw*.028);g.beginPath();g.moveTo(0,py);g.lineTo(Math.cos(a)*L,py+Math.sin(a)*Ly);g.stroke();g.strokeStyle="#3a3a42";g.lineWidth=Math.max(1,bw*.012);g.stroke();g.fillStyle="#15151b";g.fillRect(-bw*.02,py-bw*.015,bw*.04,bw*.03)}
function portal(s,k){const a=s.sc1*FX,X=e=>W/2+a*(e*RW-s.cx1),Y=h=>s.Y1-s.sc1*h*VF,sp=s.gz||s.gb,re=sp?1.06:Math.max(1.4,(s.rr!==undefined?s.rr+.12:1.4)),top=TUNH+260,LL=-3.6,RR=sp?Math.max(1.12,s.rl-.06):re+2.3;
 const c1=C("#8f939c",k),c2=C("#6e727b",k);
 P4(X(LL),Y(top),X(RR),Y(top),X(RR),Y(TUNH),X(LL),Y(TUNH),c1);P4(X(LL),Y(TUNH),X(-1.4),Y(TUNH),X(-1.4),Y(0),X(LL),Y(0),c1);P4(X(re),Y(TUNH),X(RR),Y(TUNH),X(RR),Y(0),X(re),Y(0),c1);
 P4(X(-1.4),Y(TUNH+90),X(re),Y(TUNH+90),X(re),Y(TUNH),X(-1.4),Y(TUNH),c2);P4(X(LL),Y(top),X(RR),Y(top),X(RR),Y(top-50),X(LL),Y(top-50),C("#b4b8c2",k));
 for(let e=LL;e<=RR;e+=.55)P4(X(e),Y(top+150),X(e+.06),Y(top+150),X(e+.06),Y(top),X(e),Y(top),C("#5a5e68",k));P4(X(LL),Y(top+150),X(RR),Y(top+150),X(RR),Y(top+125),X(LL),Y(top+125),C("#5a5e68",k))}
const REFT=[190, 175, 240, 210, 220, 350, 310, 250, 970, 150, 100, 340, 235, 390, 190, 160, 250];function refT(i){if(POLICE)return CHASES[PCH].time;return REFT[i]||parOf0(i)}
function useNitro(){if(state!="race"||NITRO<=0||NITROT>0)return;NITRO--;NITROT=3;msg("NITRO !",1);try{auShot(.6,"bandpass",600,2400,1.2,.12)}catch(e){}vib(60)}
function useSlow(){if(state!="race"||SLOWN<=0||SLOWT>0)return;SLOWN--;SLOWT=12;msg("MODE FANTÔME : INVISIBLE AUX RADARS",1.8);try{auShot(.8,"bandpass",300,2400,3,.05)}catch(e){}}
function nitroFx(bw,dh){const f=.6+.4*Math.random();g.globalCompositeOperation="lighter";for(const sx of[-.3,.3]){const gr=g.createRadialGradient(bw*sx,-dh*.08,0,bw*sx,-dh*.08+bw*.25*f,bw*.22);gr.addColorStop(0,"rgba(255,255,255,.95)");gr.addColorStop(.3,"rgba(90,200,255,.8)");gr.addColorStop(1,"rgba(40,80,255,0)");g.fillStyle=gr;g.beginPath();g.ellipse(bw*sx,-dh*.08+bw*.12*f,bw*.07,bw*.2*f,0,0,7);g.fill()}g.globalCompositeOperation="source-over"}
function slowFx(){if(SLOWT<=0)return;g.save();g.setTransform(1,0,0,1,0,0);const a=Math.min(1,SLOWT/1.5)*(.5+.15*Math.sin(T*6)),gr=g.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.95);gr.addColorStop(0,"rgba(0,0,0,0)");gr.addColorStop(1,"rgba(80,220,255,"+(.45*a)+")");g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}
function smokeFx(bw,dh){if(!(pl.drift&&Math.abs(pl.drift)>.05||keys.hand&&pl.v>25))return;for(let i=0;i<5;i++){const sx=(i%2?.33:-.33)*bw+(Math.random()-.5)*bw*.2,sy=-Math.random()*dh*.25,r=bw*(.08+Math.random()*.12);g.fillStyle="rgba(220,220,225,"+(.18+Math.random()*.2)+")";g.beginPath();g.arc(sx,sy,r,0,7);g.fill()}}
function addAds(){txWarm();if(MODE==1){if(MS.hwy){for(let k=300;k<FIN-200;k+=550){const s=segs[k];if(s&&!s.tun&&s.rr===undefined)s.spr.push({c:PIZZAD,sg:1,o:3.4,w:2600,h:300})}}else{for(let k=200;k<FIN-150;k+=420){for(let j=0;j<60;j++){const s=segs[k+j];if(s&&!s.tun&&s.rr===undefined&&!s.ov&&s.y>-120&&!(segs[k+j+30]&&segs[k+j+30].rr!==undefined)){s.spr.push({c:PIZZAD,sg:1,o:-4.3,w:3200,h:Math.max(0,-s.y)+280});break}}}}}
 else{for(let k=120;k<FIN-60;k+=170){const sd=(k/170|0)%2?-1:1,s=segs[k];if(s&&(sd>0?s.str:s.stl)&&(sd>0?s.str:s.stl).t!="g")s.spr.push({c:PIZZAB,sg:1,o:sd*1.42,w:620})}for(let k=400;k<FIN-80;k+=700){const s=segs[k];if(s&&s.g)s.spr.push({c:PIZZAD,sg:1,o:(k/700|0)%2?-3.2:3.2,w:2400})}}}

const PNM={};function porteName(n){if(PNM[n])return PNM[n];const t=NORM(n).replace(/^PTE /,"PORTE "),c=document.createElement("canvas"),f=28;c.width=Math.max(200,t.length*f*.75+40);c.height=f+16;const x=c.getContext("2d");x.font="bold "+f+"px 'Press Start 2P',monospace";x.textAlign="center";x.textBaseline="middle";x.fillStyle="#f4f4f0";x.fillText(t,c.width/2,c.height/2+2);return PNM[n]=c}
function nextEx(pz){return MS.nx?MS.nx.find(o=>(o.i+NOSE)*SL>pz):null}

/* ===== Nouveaux niveaux : livraison Point Pizza (Saint-Cyr-l'École → Élysée), Trocadéro, Montmartre ===== */
const HWYIN={a13:{hw:"a13",to:"Paris - Porte d'Auteuil",road:"A13 AUTOROUTE DE NORMANDIE",main:{badges:[["A13","#c81e1e"]],dests:["PARIS","BOULOGNE"],sub:"PTE D'AUTEUIL",lanes:3}}};
HWYP.a13=[[-21598,-6620],[-17296,-6084],[-18040,-2739],[-14196,-1923],[-11290,-1515],[-9812,-1655],[-7107,-954]];
Object.assign(DESTC,{"Palais de l'Élysée":[-2560,1550],"Place du Trocadéro":[-4752,641],"Sacré-Cœur":[-578,3420]});
MIS.push({t:"LIVRAISON POINT PIZZA",sub:"SAINT-CYR → A13 → PÉRIPH → ÉLYSÉE",pre:"a13",start:"Point Pizza, Saint-Cyr-l'École",dir:"int",from:"Porte d'Auteuil",to:"Porte Maillot",dest:"Palais de l'Élysée",story:"Vingt pizzas à livrer à l’Élysée ! Pars de Point Pizza à Saint-Cyr-l’École, traverse Versailles, prends l’A13 (forêt, tunnel de Saint-Cloud, pont sur la Seine), puis le périph’ intérieur à la Porte d’Auteuil. Sors Porte Maillot, contourne l’Arc de Triomphe, descends les Champs-Élysées et file au palais."},
 {t:"VUE SUR LA TOUR EIFFEL",sub:"MAILLOT → LA MUETTE → TROCADÉRO",dir:"ext",from:"Porte Maillot",to:"Porte de la Muette",dest:"Place du Trocadéro",story:"Une photographe doit saisir le soleil couchant sur la tour Eiffel. Périph’ extérieur jusqu’à la Porte de la Muette, puis l’avenue Henri-Martin et l’avenue Georges-Mandel jusqu’au Trocadéro."},
 {t:"MONTMARTRE",sub:"CLICHY → CLIGNANCOURT → SACRÉ-CŒUR",dir:"int",from:"Porte de Clichy",to:"Porte de Clignancourt",dest:"Sacré-Cœur",story:"Un peintre de la place du Tertre attend ses toiles. Périph’ intérieur jusqu’à Clignancourt, le boulevard Ornano, puis les lacets de la rue Lamarck jusqu’au parvis du Sacré-Cœur. Ça grimpe !"});
REFT.push(480,140,190);
CHASES.push({t:"GO-FAST SUR L’A13",d:"UNE BERLINE PUISSANTE FONCE DE NUIT SUR L’A13 VERS PARIS. INTERCEPTE-LA AVANT LE PÉRIPH’.",b:17,spr:["coupe","#1a1a20"],v:[175,225],hp:5,time:160,gap:500,night:1});
function newDeco(mi){const m=MIS[mi];if(!m)return;const put=(i,o)=>{if(segs[i])segs[i].spr.push(o)};
 if(MODE==1&&MS.pre){put(26,{c:pizzeriaXL(),o:2.3,w:2500,sg:1});put(330,{c:villeSign("SAINT-CYR-L'ÉCOLE",1),o:1.45,w:900});put(420,{c:villeSign("VERSAILLES",0),o:1.45,w:900});put(660,{c:versaillesXL(),o:19,w:26000,sg:1});put(5300,{c:villeSign("BOULOGNE-BILLANCOURT",0),o:1.45,w:900})}}
function cityHills(mi){const o=CITY[mi];if(!o||!o.hy)return;const P=o.hy;for(const s of segs){const i=s.i;let y=P[P.length-1][1];for(let k=1;k<P.length;k++){if(i<=P[k][0]){const [x0,y0]=P[k-1],[x1,y1]=P[k],t=Math.max(0,Math.min(1,(i-x0)/Math.max(1,x1-x0)));y=y0+(y1-y0)*t*t*(3-2*t);break}}s.y=y*167}for(let i=0;i<segs.length-1;i++)segs[i].yb=segs[i+1].y;segs[segs.length-1].yb=segs[segs.length-1].y}
function newDest(mi,d,s){if(d=="Arc de Triomphe")for(let k=FIN-70;k<segs.length;k++){const t=segs[k];if(t){t.g=1;t.stl=t.str=null;t.opL=1}}if(mi==17&&CITY[17].arc){const a=CITY[17].arc;for(let k=a-150;k<a+140;k++)if(segs[k]&&segs[k].g)segs[k].opL=1}if(mi==17&&CITY[17].arc&&segs[CITY[17].arc])segs[CITY[17].arc].spr.push({c:monuImg("arc"),o:-4.7,w:6800,sg:1});
 if(d=="Palais de l'Élysée")s.spr.push({c:elyseeXL(),o:0,w:11000,sg:1});else if(d=="Place du Trocadéro"){const t=segs[Math.min(segs.length-1,FIN+90)];if(t)t.spr.push({c:monuImg("eiffel"),o:4.4,w:12500,sg:1})}else if(d=="Sacré-Cœur"){const t=segs[Math.min(segs.length-1,FIN+70)];if(t)t.spr.push({c:monuImg("sacre"),o:0,w:15000,sg:1})}}
function toPeri(){const v=pl.v,m=MIS[MI],p1=MS.r.par;buildPeri(m);MS.r={...MS.r,par:MS.r.par+p1};addAds();spawnCars();spawnOC();pl.pos=0;pl.x=.75;pl.v=Math.max(50,Math.min(v,90));pl.lastPz=PZ;pl.cd=.8;T=0;bgX=0;shake=0;msg("BD PÉRIPHÉRIQUE "+(m.dir=="int"?"INTÉRIEUR":"EXTÉRIEUR")+" • SORTIE "+NORM(m.to),2.8)}
/* fontaines Wallace sur les trottoirs des avenues (si l'image est disponible) */
const _newDest=newDest;
newDest=function(mi,d,s){_newDest(mi,d,s);if(!GFX.wallace||MODE!=2)return;for(let i=140;i<FIN-60;i+=230){const t=segs[i],sd=(i/230|0)%2?-1:1,st=t&&(sd<0?t.stl:t.str);if(st&&st.t!="g"&&!t.g)t.spr.push({c:GFX.wallace,o:sd*1.2,w:250})}};
/* --- course : fantôme, écarts, frôlages, statistiques --- */
function ghKey(){return DAILY&&DDEF?"prGhD"+DDEF.n:"prGh"+MI}
function ghSpr(){const im=PSP[ci][0];return{c:im,cb:im,u:U*3/(im._s||3),t:"car"}}
function ghDrop(){const c=VW.ghc;if(!c)return;const A=segs[c.si]&&segs[c.si].cars,k=A?A.indexOf(c):-1;if(k>=0)A.splice(k,1);const j=cars.indexOf(c);if(j>=0)cars.splice(j,1);VW.ghc=null}
function vwReset(){Object.assign(VW,{run:VW.run+1,dist:0,tot:Math.max(500,misKm(MI)*1000),cp:0,spl:[],grid:[],near:0,combo:0,lastNear:-9,flash:0,fl:0,cops:0,pc:0,leg:0,lseg:segs,rec:[],rt:0,nr:0,ghc:null,win:0});VW.gh=POLICE?null:vwLS(ghKey())}
const _start=start;start=function(i,mi){_start(i,mi);try{vwReset()}catch(e){}};
function vwTick(dt){VW.rt+=dt;VW.dist+=Math.max(0,pl.v)/3.6*dt;if(segs!==VW.lseg){VW.lseg=segs;VW.leg++;VW.ghc=null}
 const pz=pl.pos+PZ;if(VW.rt>=VW.nr){VW.nr+=.2;VW.rec.push([VW.leg,Math.round(pz),Math.round(pl.x*100)/100])}
 /* points de passage : 7 jalons + l'arrivée */
 const k=Math.min(7,Math.floor(VW.dist/VW.tot*8));while(VW.cp<k){VW.cp++;const t=raceT+pen,pace=refT(MI)*VW.cp/8;VW.spl.push(+t.toFixed(2));VW.grid.push(t<=pace*.72?"🟩":t<=pace*.86?"🟨":t<=pace?"🟧":"🟥");
  const g0=VW.gh&&VW.gh.spl&&VW.gh.spl[VW.cp-1];if(g0!==undefined){const d=t-g0;badge(fmtD(d),d<=0?"#3cff6a":"#ff5a4a",d<=0?"#062":"#fff")}else badge("JALON "+VW.cp+"/8","#ffd23f")}
 /* fantôme du meilleur temps */
 const R=VW.gh&&VW.gh.rec;if(R){const i=Math.floor(VW.rt/.2),a=R[i];if(a&&a[0]==VW.leg){const b=R[i+1]&&R[i+1][0]==a[0]?R[i+1]:a,f=VW.rt/.2-i,z=a[1]+(b[1]-a[1])*f,x=a[2]+(b[2]-a[2])*f;
   if(!VW.ghc||cars.indexOf(VW.ghc)<0){VW.ghc={gh:1,z,off:x,v:0,base:0,spr:ghSpr(),si:-1};cars.push(VW.ghc)}const c=VW.ghc;c.z=z;c.off=x;const ni=Math.floor(z/SL);if(ni!=c.si){const A=segs[c.si]&&segs[c.si].cars,q=A?A.indexOf(c):-1;if(q>=0)A.splice(q,1);if(segs[ni]){segs[ni].cars.push(c);c.si=ni}}}else ghDrop()}
 /* frôlages : dépasser une voiture de très près sans la toucher */
 for(const o of cars){if(o.gh||o.fug||!o.spr)continue;const dz=o.z-pz;if(o._pz!==undefined&&o._pz>0&&dz<=0&&dz>-500&&pl.v>65&&!o._nm){const hw=(o.spr.c.width*o.spr.u*.8+(pl.c.moto?60:300))/2/RW,lat=Math.abs(o.off-pl.x);if(lat>=hw*.98&&lat<hw*1.6){o._nm=1;VW.near++;VW.combo=VW.rt-VW.lastNear<3?VW.combo+1:1;VW.lastNear=VW.rt;if(!RUSH)nearPop("FROLE !"+(VW.combo>1?" x"+VW.combo:""));whoosh()}}o._pz=dz}
 if(flashT>.6&&!VW.fl){VW.fl=1;VW.flash++}if(flashT<=0)VW.fl=0;if(pol.on&&!VW.pc){VW.cops++}VW.pc=pol.on?1:0}
const _update=update;update=function(dt){_update(dt);try{if(state=="race"&&!POLICE&&pl)vwTick(dt)}catch(e){}};
const _finish=finish;finish=function(){VW.win=1;_finish()};

/* ===== RUSH 60 : partie éclair de 60 secondes sur le périph' (score = distance + frôlages + flashs), clip vidéo, défis entre amis par lien ===== */
let RUSH=0,RSAVE=null,RCLIP=1,RREC=null,RBLOB=null;
const RS={score:0,bonus:0,vmax:0,near0:0,flash0:0,dmg0:0,cmax:0,crash:0,over:0};
const RMI=2,RT=60;
function rushGo(){dailyExit();if(!RSAVE)RSAVE={n:NIGHT,w:WXS,t:TRAF};if(NIGHT)setNight(0);setWx(0);setTraf(3);POLICE=0;RUSH=1;try{initSnd()}catch(e){}
 const ng=window.NOGAR;window.NOGAR=1;start(ci,RMI);window.NOGAR=ng;pl.dmg=0;cd=Math.min(cd,2.2);VW.tot=1e9;VW.gh=null;
 try{for(const k of [560,1250,1950,2650,3300]){const s=segs[k],q=segs[k-210];if(!s||s.tun||q.tun||s.ex||q.ex||MS.rad.some(r=>Math.abs(r-k)<300))continue;s.spr.push({c:RADAR,o:1.35,w:420});q.spr.push({c:RSIGN,o:1.35,w:460});MS.rad.push(k)}MS.rad.sort((a,b)=>a-b)}catch(e){}
 Object.assign(RS,{score:0,bonus:0,vmax:0,near0:0,flash0:0,dmg0:0,cmax:0,crash:0,over:0});RBLOB=null;recStart();const h=document.getElementById("rh");if(h){h.className="";h.style.display="block";h.innerHTML=RT+"<small>0 PTS</small>"}}
function rushTick(){const left=Math.max(0,RT-raceT);RS.vmax=Math.max(RS.vmax,pl.v);
 if(VW.near>RS.near0){const k=Math.min(8,VW.combo),p=100*k;RS.bonus+=p*(VW.near-RS.near0);RS.near0=VW.near;RS.cmax=Math.max(RS.cmax,VW.combo);nearPop("FROLE ! +"+p)}
 if(VW.flash>RS.flash0){const p=Math.round(pl.v)*2;RS.bonus+=p;RS.flash0=VW.flash;badge("FLASHE A "+Math.round(pl.v)+" KM/H : +"+p,"#fff","#d01818",1.8)}
 if(pl.dmg>RS.dmg0+.5){RS.bonus-=150;RS.crash++;VW.combo=0;VW.lastNear=-9;badge("ACCROCHAGE -150","#ff5a4a","#fff",1.2)}RS.dmg0=pl.dmg;
 RS.score=Math.max(0,Math.round(VW.dist+RS.bonus));const h=document.getElementById("rh");
 if(raceT>=RT)rushEnd("time")}
const _update2=update;update=function(dt){_update2(dt);try{if(RUSH&&state=="race"&&pl)rushTick()}catch(e){console.error(e)}};
const _callPolice=callPolice;callPolice=function(c){if(RUSH)return;_callPolice(c)};
const _wreck=wreck;wreck=function(){if(RUSH){rushEnd("wreck");return}_wreck()};
const _busted=busted;busted=function(){if(RUSH){rushEnd("time");return}_busted()};
const _timeUp=timeUp;timeUp=function(){if(RUSH){rushEnd("time");return}_timeUp()};
const _missed=missed;missed=function(){if(RUSH){rushEnd("time");return}_missed()};
const _startR=start;start=function(i,mi){if(RUSH&&RS.over){rushExit()}_startR(i,mi)};
/* haies en bordure des zones vertes du périph' et des autoroutes */
const _sideP=sideP;sideP=function(s,k){if(FXON&&!s.tun&&(s.zone=="park"||s.zone=="field")&&s.y>-120&&!s.bg&&!(s.y>140)){const i=s.i,h=150+((i*7)%5)*16,h2=150+(((i+1)*7)%5)*16,cA=(i>>1)&1?"#3f7d3c":"#387436";q(s,-4.5,0,1,0,h,cA,k,-4.5,h2);q(s,-4.5,0,1,h-34,h,"#56994a",k,-4.5,h2);if(s.rr===undefined&&!(segs[i+1]&&segs[i+1].rr!==undefined)){q(s,2.5,0,1,0,h,cA,k,2.5,h2);q(s,2.5,0,1,h-34,h,"#56994a",k,2.5,h2)}}_sideP(s,k)};

/* ===== Jouabilité v2 : guidage des sorties, bonus à ramasser, aspiration, phares adoucis ===== */
const PL2={seg:null,pk:[],lz:0,asp:0,aspCd:0,got:0,spd:0};
/* --- sorties : marquage au sol + panneau vivant --- */
function exMark(){if(MODE!=1||!MS.nx)return;for(const o of MS.nx)for(let k=o.i-260;k<=o.i+NOSE+6;k++){const s=segs[k];if(s&&!s.xz)s.xz=o.tgt?1:2}}
function exBand(s,xa,xb,col){const a=s.sc1*FX,b=s.sc2*FX,y1=Math.round(s.Y1)+1,y2=Math.round(s.Y2);P4(W/2+a*(xa*RW-s.cx1),y1,W/2+a*(xb*RW-s.cx1),y1,W/2+b*(xb*RW-s.cx2),y2,W/2+b*(xa*RW-s.cx2),y2,col)}
const _sidePx=sideP;sideP=function(s,k){if(s.xz&&!s.lod&&!POLICE&&!RUSH){const on=(((s.i-Math.floor(T*14))%8)+8)%8<3,ramp=s.rr!==undefined&&s.rr>1.02;
 if(s.xz==1){const A=NIGHT?.6:1;if(ramp)exBand(s,s.gb&&s.rl!==undefined?s.rl:1,s.rr,"rgba(60,255,130,"+(on?.5:.2)*A+")");if(!s.gb)exBand(s,.5,1,"rgba(60,255,130,"+(on?.34:.1)*A+")")}
 else if(ramp&&on)exBand(s,s.gb&&s.rl!==undefined?s.rl:1,s.rr,"rgba(255,70,50,.3)")}_sidePx(s,k)};
/* --- bonus à ramasser --- */
const PKT={n:{c:"#2aa8ff",t:"TURBO !"},r:{c:"#3cd66a",t:"RÉPARATION −20 %"},c:{c:"#ffd23f",t:"CHRONO −3 S"},s:{c:"#ff4fa0",t:"+50 €"}};
function pkImg(k){const P=PKT[k];if(P.im)return P.im;const c=document.createElement("canvas");c.width=c.height=128;const x=c.getContext("2d");let gr=x.createRadialGradient(64,64,30,64,64,64);gr.addColorStop(0,P.c);gr.addColorStop(1,"rgba(255,255,255,0)");x.globalAlpha=.55;x.fillStyle=gr;x.fillRect(0,0,128,128);x.globalAlpha=1;
 x.beginPath();x.arc(64,64,44,0,7);x.fillStyle="#111";x.fill();x.beginPath();x.arc(64,64,39,0,7);gr=x.createLinearGradient(0,25,0,103);gr.addColorStop(0,"#fff");gr.addColorStop(.18,P.c);gr.addColorStop(1,P.c);x.fillStyle=gr;x.fill();x.beginPath();x.arc(64,64,39,0,7);x.strokeStyle="rgba(0,0,0,.25)";x.lineWidth=5;x.stroke();
 x.fillStyle=k=="c"?"#1a1208":"#fff";x.strokeStyle="#111";x.lineWidth=4;x.lineJoin="round";const poly=p=>{x.beginPath();p.forEach((q,i)=>i?x.lineTo(q[0],q[1]):x.moveTo(q[0],q[1]));x.closePath();x.stroke();x.fill()};
 if(k=="n")poly([[72,30],[44,68],[60,68],[52,98],[86,56],[68,56]]);
 else if(k=="r")poly([[55,36],[73,36],[73,55],[92,55],[92,73],[73,73],[73,92],[55,92],[55,73],[36,73],[36,55],[55,55]]);
 else if(k=="s"){const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?14:32;p.push([64+Math.cos(a)*r,64+Math.sin(a)*r])}poly(p)}
 else{x.beginPath();x.arc(64,66,24,0,7);x.fillStyle="#fff";x.fill();x.stroke();x.beginPath();x.moveTo(64,66);x.lineTo(64,50);x.moveTo(64,66);x.lineTo(76,70);x.lineWidth=5;x.lineCap="round";x.stroke();x.fillStyle="#111";x.fillRect(58,30,12,8)}
 c._xl=1;return P.im=c}
function pkPlace(){PL2.pk=[];if(POLICE)return;let i=150;while(i<FIN-70){const s=segs[i];if(s&&!s.ex&&!s.xz&&s.rr===undefined){const h=hs(i*7+MI*13+MODE),k=RUSH?(h<.42?"n":h<.86?"s":"r"):(h<.34?"n":h<.56?"r":h<.8?"c":"s"),o=LANES[Math.floor(hs(i*3+5)*LANES.length)%LANES.length],sp={c:pkImg(k),o,w:MODE==1?440:380,sg:1,h:70,pk:1};s.spr.push(sp);PL2.pk.push({i,o,k,sp,s})}i+=(RUSH?70:115)+Math.floor(hs(i+9)*90)}}
function pkSnd(a,b){if(!ac)return;try{const o=ac.createOscillator(),gg=ac.createGain();o.type="square";o.frequency.setValueAtTime(a,ac.currentTime);o.frequency.setValueAtTime(b,ac.currentTime+.08);gg.gain.setValueAtTime(.06,ac.currentTime);gg.gain.exponentialRampToValueAtTime(.001,ac.currentTime+.24);o.connect(gg);gg.connect(ac.destination);o.start();o.stop(ac.currentTime+.25)}catch(e){}}
function pkTake(p){const j=p.s.spr.indexOf(p.sp);if(j>=0)p.s.spr.splice(j,1);p.got=1;PL2.got++;const k=p.k;let t=PKT[k].t;
 if(k=="n"){NITROT=Math.max(NITROT,2.6);pkSnd(520,1040)}else if(k=="r"){pl.dmg=Math.max(0,pl.dmg-20);if(RUSH)RS.dmg0=pl.dmg;pkSnd(660,880)}
 else if(k=="c"){raceT=Math.max(0,raceT-3);pkSnd(880,1320)}else{if(RUSH){RS.bonus+=300;t="ÉTOILE +300"}else{CASH+=50;try{saveEco()}catch(e){}}pkSnd(990,1480)}
 if(RUSH&&k=="c")t="+3 S";badge(t,PKT[k].c,"#111",1.3);vib(30)}
function play2Tick(dt){if(!PL2.art){PL2.art=1;art2Init()}if(segs!==PL2.seg){PL2.seg=segs;PL2.lz=pl.pos+PZ;exMark();pkPlace();periGreen();adSwap()}pitTick(dt);const pz=pl.pos+PZ;
 for(const p of PL2.pk){if(p.got)continue;const z=p.i*SL;if(z<PL2.lz-SL)continue;if(z>pz+60*SL)break;p.sp.h=70+Math.sin(T*5+p.i)*28;if(!p.w0)p.w0=p.sp.w;p.sp.w=p.w0*(VIEW==1?.4:1);if(z>PL2.lz&&z<=pz+SL*.6&&Math.abs(pl.x-p.o)<.23)pkTake(p)}PL2.lz=pz;
 /* aspiration : rester 2 s dans le sillage d'un véhicule = coup de boost */
 if(PL2.aspCd>0)PL2.aspCd-=dt;let ok=0;if(pl.v>75&&PL2.aspCd<=0&&state=="race")for(const o of cars){if(o.gh||!o.spr)continue;const dz=o.z-pz;if(dz>420&&dz<3600&&Math.abs(o.off-pl.x)<.15&&o.v/KM>45){ok=1;break}}
 PL2.asp=ok?PL2.asp+dt:Math.max(0,PL2.asp-dt*2);if(PL2.asp>=2){PL2.asp=0;PL2.aspCd=4;NITROT=Math.max(NITROT,1.6);if(RUSH)RS.bonus+=100;badge("ASPIRATION !"+(RUSH?" +100":""),"#7cf9ff","#111",1.3);whoosh()}}
const _update3=update;update=function(dt){_update3(dt);try{if((state=="race"||state=="count")&&pl)play2Tick(dt)}catch(e){console.error(e)}};
/* la voiture se cabre à l'accélération et plonge au freinage */
const PIT={v:0,a:0};function pitTick(dt){const acc=(pl.v-PIT.v)/Math.max(.001,dt);PIT.v=pl.v;const tg=Math.max(-1,Math.min(1,acc/38));PIT.a+=(tg-PIT.a)*Math.min(1,dt*7)}

/* ===== Sensations v3 : aspiration continue, caractère par modèle, moto en interfile, retour de flamme, tunnels, sirène Doppler, joints de pont ===== */
const FEEL={thr:0,lift:0,bf:0,gear:1,si:-1,near:0,pd:0,q0:null};
const EXH={0:[-.2,-.14],1:[-.17],2:[-.05,.05],3:[-.3,-.24,.24,.3],4:[-.04,.04]};
function feelTick(dt){const p=pl,c=CARS[ci],i=Math.floor((p.pos+PZ)/SL),seg=segs[i]||{},cv=seg.curve||0,th=thr(),v=p.v,G=GB[ci]||GB[0],r=p.rpm/G.red;
 /* aspiration : moins de traînée tant qu'on reste dans le sillage */
 if(PL2.asp>.3&&th&&v<c.vmax*1.04)p.v+=dt*(MODE==1?7:4);
 /* Furia (moteur central) : l'arrière se dérobe au lever de pied en courbe */
 if(FEEL.thr&&!th&&Math.abs(cv)>.5&&v>80)FEEL.lift=.75;
 if(FEEL.lift>0){FEEL.lift-=dt;if(ci==2){const k=Math.sign(cv)*Math.min(1,v/150);p.x+=k*dt*.4;p.drift=(p.drift||0)+k*dt*2.4}}
 /* Fennec V6 : léger sous-virage plein gaz à haute vitesse, sauf dans la plage de couple du V6 */
 if(ci==0&&th&&Math.abs(cv)>.5&&v>130&&!(r>.45&&r<.8))p.x-=Math.sign(cv)*dt*.1*Math.min(1,(v-130)/60);
 /* moto : chaque frôlage en interfile relance */
 if(VW.near>FEEL.near){if(c.moto){NITROT=Math.max(NITROT,.7);if(RUSH)RS.bonus+=100}FEEL.near=VW.near}if(VW.near<FEEL.near)FEEL.near=VW.near;
 /* retour de flamme : passage de rapport à haut régime ou lever de pied, sur les sportives */
 if(EXH[ci]&&ci>=2&&state=="race"){if((p.gear>FEEL.gear&&r>.6)||(FEEL.thr&&!th&&r>.72&&v>70)){FEEL.bf=.14;try{auShot(.07,"lowpass",700,160,1,.13,1)}catch(e){}}}
 FEEL.gear=p.gear;FEEL.thr=th;if(FEEL.bf>0)FEEL.bf-=dt;
 /* joints de dilatation sur les ponts et viaducs */
 if(i!=FEEL.si){if(seg.bg&&i%24==0&&v>30)try{auShot(.05,"lowpass",150,70,1,Math.min(.16,.05+v/1600),1)}catch(e){}FEEL.si=i}}
const _updateF=update;update=function(dt){_updateF(dt);try{if(state=="race"&&pl)feelTick(dt)}catch(e){console.error(e)}};
const _drawCockpit=drawCockpit;
drawCockpit=function(st){const im=GFX.cock;if(!im||CARS[ci].moto)return _drawCockpit(st);
 g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=true;const s=Math.max(W/im.width,H/im.height),dw=im.width*s,dh=im.height*s,x0=(W-dw)/2,y0=H-dh,X=u=>x0+u*dw,Y=v=>y0+v*dh;
 /* rétroviseur : ce qui suit, et la police quand elle te colle */
 {const mx=X(.42),my=Y(.108),mw=dw*.166,mh=dh*.09;g.save();g.beginPath();g.rect(mx,my,mw,mh);g.clip();const gr=g.createLinearGradient(0,my,0,my+mh);gr.addColorStop(0,NIGHT?"#0c1020":"#a8c8ec");gr.addColorStop(.45,NIGHT?"#141a2c":"#c6dcf0");gr.addColorStop(.46,NIGHT?"#16161c":"#6a6e78");gr.addColorStop(1,NIGHT?"#0c0c10":"#4a4e5a");g.fillStyle=gr;g.fillRect(mx,my,mw,mh);
  if(pol.on){const f=Math.floor(T*6)%2,p=NI(POLF[f],.6),ph=mh*Math.max(.3,Math.min(1.6,16/(pol.d+10))),pw=ph*p.width/p.height;g.drawImage(p,mx+mw/2-pw/2,my+mh*.92-ph*.8,pw,ph);g.globalCompositeOperation="lighter";g.fillStyle="rgba(60,110,255,"+(f?.5:.15)+")";g.fillRect(mx,my,mw/2,mh);g.fillStyle="rgba(60,110,255,"+(f?.15:.5)+")";g.fillRect(mx+mw/2,my,mw/2,mh)}g.restore()}
 g.drawImage(NI(im,.5),x0,y0,dw,dh);
 /* compteurs : on masque les aiguilles dessinées et on trace les vraies */
 const G=GB[ci]||GB[0],A0=143*Math.PI/180,ndl=(u,v,fr,sw)=>{const cx=X(u),cy=Y(v),r=dw*.027,a=A0+Math.max(0,Math.min(1.04,fr))*sw*Math.PI/180;g.fillStyle="#1d1d21";g.beginPath();g.arc(cx,cy,dw*.0205,0,7);g.fill();g.strokeStyle=NIGHT?"#ff7a3a":"#ff5a2a";g.lineWidth=Math.max(1.5,dw*.0024);g.lineCap="round";g.beginPath();g.moveTo(cx-Math.cos(a)*r*.18,cy-Math.sin(a)*r*.18);g.lineTo(cx+Math.cos(a)*r,cy+Math.sin(a)*r);g.stroke();g.fillStyle="#0c0c0e";g.beginPath();g.arc(cx,cy,dw*.0052,0,7);g.fill()};
 ndl(.3009,.692,pl.rpm/7000,249);ndl(.3952,.6905,Math.max(0,pl.v)/260,258);
 const lcd=(u,v,t)=>{const w=dw*.024,h=dh*.019;g.fillStyle=NIGHT?"#7ad0a0":"#b9b48a";g.fillRect(X(u)-w/2,Y(v)-h/2,w,h);g.fillStyle="#15151b";g.font="bold "+Math.round(h*.9)+"px monospace";g.textAlign="center";g.textBaseline="middle";g.fillText(t,X(u),Y(v)+h*.06);g.textBaseline="alphabetic"};
 lcd(.3025,.7285,G.ev?"D":String(pl.gear||1));lcd(.3955,.7285,String(Math.round(Math.max(0,pl.v))));
 /* GPS à la place de l'autoradio */
 {const gx=X(.5),gy=Y(.718),gw=dw*.134,gh=dh*.09,lh=gh/4.2,pzz=pl.pos+PZ;g.fillStyle="#08080a";g.fillRect(gx-3,gy-3,gw+6,gh+6);g.fillStyle=NIGHT?"#06101c":"#0c1e30";g.fillRect(gx,gy,gw,gh);g.font="bold "+Math.max(7,Math.round(lh*.78))+"px monospace";g.textAlign="center";
  const ln=(t,k,col,bg)=>{const y=gy+lh*(k+.1);if(bg){g.fillStyle=bg;g.fillRect(gx+2,y,gw-4,lh*.92)}g.fillStyle=col;g.fillText(String(t).toUpperCase().slice(0,26),gx+gw/2,y+lh*.74,gw-8)};
  ln(sname(Math.floor(pzz/SL)),0,"#ffffff","#1b4f9c");if(MODE)ln(MODE==2?"DEST. "+MS.dest:"SORTIE "+MS.tgt.replace("Porte","P."),1,"#1a1208","#ffd23f");
  const rem=(FIN*SL-pzz)/SL*SEGM;if(MODE==1&&MS.nx){const nx=nextEx(pzz);if(nx)ln((nx.tgt?"SORTIE ":"PAS ")+NORM(nx.name).slice(0,14)+" "+Math.max(0,Math.round((nx.i*SL-pzz)/SL*SEGM/10)*10)+"M",2,nx.tgt?"#7cffb0":"#ff9a40")}
  if(toast.u>0){if(Math.floor(T*5)%2||toast.u>1)ln(toast.t,3,"#15151b","#ffd23f")}else ln(rem>=1000?(rem/1000).toFixed(1).replace(".",",")+" KM":Math.round(Math.max(0,rem))+" M",3,"#7fe0ff")}
 g.imageSmoothingEnabled=false};

/* ===== Un tableau de bord par voiture : habitacles dessinés + instruments vivants (5 styles) ===== */
const CK2={1:{k:"cock1",st:"rally",cu:.37,mir:[.424,.125,.155,.081],clu:[.2575,.519,.1545,.106],scr:[.479,.683,.112,.105]},
 2:{k:"cock2",st:"retro",cu:.38,mir:[.431,.092,.154,.078],clu:[.2555,.450,.168,.100],scr:[.489,.664,.081,.111]},
 3:{k:"cock3",st:"lux",cu:.39,mir:[.443,.123,.132,.0615],clu:[.276,.418,.1085,.084],scr:[.434,.416,.1345,.098]},
 4:{k:"cock4",st:"hyper",cu:.4,mir:[.467,.113,.125,.057],clu:[.278,.396,.119,.092],scr:[.5,.551,.0735,.095],ws:[.294,.531,.0825,.096]},
 5:{k:"cock5",st:"ev",cu:.42,mir:[.453,.23,.098,.038],clu:[.304,.48,.07,.0566],scr:[.431,.461,.1435,.1685]},
 6:{k:"cock3",st:"lux",cu:.39,mir:[.443,.123,.132,.0615],clu:[.276,.418,.1085,.084],scr:[.434,.416,.1345,.098]}};
function ckMirror(mx,my,mw,mh){g.save();g.beginPath();g.rect(mx,my,mw,mh);g.clip();const gr=g.createLinearGradient(0,my,0,my+mh);gr.addColorStop(0,NIGHT?"#0c1020":"#a8c8ec");gr.addColorStop(.45,NIGHT?"#141a2c":"#c6dcf0");gr.addColorStop(.46,NIGHT?"#16161c":"#6a6e78");gr.addColorStop(1,NIGHT?"#0c0c10":"#4a4e5a");g.fillStyle=gr;g.fillRect(mx,my,mw,mh);
 if(pol.on){const f=Math.floor(T*6)%2,p=NI(POLF[f],.6),ph=mh*Math.max(.3,Math.min(1.6,16/(pol.d+10))),pw=ph*p.width/p.height;g.drawImage(p,mx+mw/2-pw/2,my+mh*.92-ph*.8,pw,ph);g.globalCompositeOperation="lighter";g.fillStyle="rgba(60,110,255,"+(f?.5:.15)+")";g.fillRect(mx,my,mw/2,mh);g.fillStyle="rgba(60,110,255,"+(f?.15:.5)+")";g.fillRect(mx+mw/2,my,mw/2,mh)}g.restore()}
function ckGps(gx,gy,gw,gh){const lh=gh/4.2,pzz=pl.pos+PZ;g.fillStyle=NIGHT?"#06101c":"#0c1e30";g.fillRect(gx,gy,gw,gh);g.font="bold "+Math.max(7,Math.round(lh*.78))+"px monospace";g.textAlign="center";
 const ln=(t,k,col,bg)=>{const y=gy+lh*(k+.1);if(bg){g.fillStyle=bg;g.fillRect(gx+2,y,gw-4,lh*.92)}g.fillStyle=col;g.fillText(String(t).toUpperCase().slice(0,26),gx+gw/2,y+lh*.74,gw-8)};
 ln(sname(Math.floor(pzz/SL)),0,"#ffffff","#1b4f9c");if(MODE)ln(MODE==2?"DEST. "+MS.dest:"SORTIE "+MS.tgt.replace("Porte","P."),1,"#1a1208","#ffd23f");
 const rem=(FIN*SL-pzz)/SL*SEGM;if(MODE==1&&MS.nx){const nx=nextEx(pzz);if(nx)ln((nx.tgt?"SORTIE ":"PAS ")+NORM(nx.name).slice(0,14)+" "+Math.max(0,Math.round((nx.i*SL-pzz)/SL*SEGM/10)*10)+"M",2,nx.tgt?"#7cffb0":"#ff9a40")}
 if(toast.u>0){if(Math.floor(T*5)%2||toast.u>1)ln(toast.t,3,"#15151b","#ffd23f")}else ln(rem>=1000?(rem/1000).toFixed(1).replace(".",",")+" KM":Math.round(Math.max(0,rem))+" M",3,"#7fe0ff")}
function ckVals(){const G=GB[ci]||GB[0],v=Math.max(0,pl.v);return{G,v,vr:Math.round(v),rf:Math.max(0,Math.min(1.03,pl.rpm/(G.max||7000))),red:(G.red||6500)/(G.max||7000),gear:G.ev||G.auto?"D":String(pl.gear||1),vmax:Math.ceil((CARS[ci].vmax+20)/20)*20}}
function ckTxt(t,x,y,px,col,al){g.font="bold "+Math.max(6,Math.round(px))+"px monospace";g.textAlign=al||"center";g.textBaseline="middle";g.fillStyle=col;g.fillText(t,x,y);g.textBaseline="alphabetic"}
function ckDial(cx,cy,r,fr,o){const A0=Math.PI*.75,SW=Math.PI*1.5;g.fillStyle=o.face;g.beginPath();g.arc(cx,cy,r,0,7);g.fill();g.strokeStyle=o.rim||"#0a0a0c";g.lineWidth=Math.max(1,r*.08);g.stroke();
 const n=o.n||8;g.lineCap="butt";for(let i=0;i<=n*2;i++){const a=A0+SW*i/(n*2),big=i%2==0,r0=r*(big?.72:.82);g.strokeStyle=o.red!==undefined&&i/(n*2)>=o.red?"#e02a1c":o.tick;g.lineWidth=Math.max(1,r*(big?.06:.035));g.beginPath();g.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);g.lineTo(cx+Math.cos(a)*r*.92,cy+Math.sin(a)*r*.92);g.stroke();
  if(big&&o.lab&&r>16){const v=o.lab(i/(n*2));ckTxt(v,cx+Math.cos(a)*r*.54,cy+Math.sin(a)*r*.54,r*.2,o.tick)}}
 if(o.txt)ckTxt(o.txt,cx,cy+r*.5,r*.2,o.tick);
 const a=A0+SW*Math.max(0,Math.min(1.03,fr));g.strokeStyle=o.ndl||"#ff3a1c";g.lineWidth=Math.max(1.5,r*.07);g.lineCap="round";g.beginPath();g.moveTo(cx-Math.cos(a)*r*.16,cy-Math.sin(a)*r*.16);g.lineTo(cx+Math.cos(a)*r*.86,cy+Math.sin(a)*r*.86);g.stroke();g.fillStyle=o.hub||"#111";g.beginPath();g.arc(cx,cy,r*.13,0,7);g.fill()}
const CKS={
 /* rallye : deux cadrans blancs, témoin de passage de rapport */
 rally(x,y,w,h){const V=ckVals(),r=Math.min(h*.47,w*.235),cy=y+h*.52,o={face:NIGHT?"#e9e2c6":"#f4f1e6",tick:"#15151b",ndl:"#e0241a"};
  ckDial(x+w*.27,cy,r,V.rf,Object.assign({red:V.red,n:Math.round((V.G.max||7000)/1000),lab:f=>String(Math.round(f*(V.G.max||7000)/1000)),txt:"x1000"},o));
  ckDial(x+w*.73,cy,r,V.v/V.vmax,Object.assign({n:V.vmax/20/2,lab:f=>String(Math.round(f*V.vmax)),txt:"KM/H"},o));
  const on=V.rf>=V.red*.97&&Math.floor(T*12)%2;g.fillStyle=on?"#ff2a1a":"#3a1410";g.beginPath();g.arc(x+w*.5,y+h*.2,Math.max(2,h*.07),0,7);g.fill();if(on){g.globalAlpha=.35;g.beginPath();g.arc(x+w*.5,y+h*.2,h*.14,0,7);g.fill();g.globalAlpha=1}
  g.fillStyle="#0c0c0e";g.fillRect(x+w*.44,y+h*.5,w*.12,h*.34);ckTxt(V.gear,x+w*.5,y+h*.68,h*.3,"#ffd23f")},
 /* années 80 : affichage numérique ambre, compte-tours en barres */
 retro(x,y,w,h){const V=ckVals(),am=NIGHT?"#ffb428":"#ffa818",dim="#3a2606";g.fillStyle="#0b0806";g.fillRect(x,y,w,h);
  const n=22,bw=w*.9/n,bx=x+w*.05;for(let i=0;i<n;i++){const f=i/(n-1),hh=h*(.14+.3*f*f),on=f<=V.rf;g.fillStyle=on?(f>=V.red?"#ff3a20":am):dim;g.fillRect(bx+i*bw,y+h*.52-hh,bw*.72,hh)}
  ckTxt(String(V.vr).padStart(3," "),x+w*.66,y+h*.76,h*.4,am,"right");ckTxt("KM/H",x+w*.69,y+h*.82,h*.12,am,"left");
  g.strokeStyle=am;g.lineWidth=1;g.strokeRect(x+w*.06,y+h*.6,w*.16,h*.32);ckTxt(V.gear,x+w*.14,y+h*.77,h*.26,am);
  if(V.G.turbo){const bf=Math.max(0,Math.min(1,pl.boost||0));g.fillStyle=dim;g.fillRect(x+w*.06,y+h*.06,w*.3,h*.07);g.fillStyle="#58e06a";g.fillRect(x+w*.06,y+h*.06,w*.3*bf,h*.07);ckTxt("TURBO",x+w*.39,y+h*.1,h*.1,am,"left")}
  g.fillStyle="rgba(0,0,0,.22)";for(let yy=y;yy<y+h;yy+=3)g.fillRect(x,yy,w,1)},
 /* grand tourisme moderne : dalle numérique, deux anneaux */
 lux(x,y,w,h){const V=ckVals(),gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,"#070b18");gr.addColorStop(1,"#101c34");g.fillStyle=gr;g.fillRect(x,y,w,h);
  const r=Math.min(h*.42,w*.2),cy=y+h*.52,ring=(cx,fr,col,big,sm)=>{const A0=Math.PI*.75,SW=Math.PI*1.5;g.lineCap="round";g.lineWidth=Math.max(2,r*.13);g.strokeStyle="#1c2a48";g.beginPath();g.arc(cx,cy,r,A0,A0+SW);g.stroke();g.strokeStyle=col;g.beginPath();g.arc(cx,cy,r,A0,A0+SW*Math.max(.001,Math.min(1,fr)));g.stroke();ckTxt(big,cx,cy-r*.05,r*.62,"#ffffff");ckTxt(sm,cx,cy+r*.5,r*.24,"#8fb4ff")};
  ring(x+w*.24,V.rf,V.rf>=V.red?"#ff4a3a":"#5ad0ff",(pl.rpm/1000).toFixed(1),"x1000");ring(x+w*.76,V.v/V.vmax,"#5ad0ff",String(V.vr),"KM/H");
  ckTxt(V.gear,x+w*.5,y+h*.42,h*.34,"#ffffff");ckTxt(NIGHT?"NUIT":"SPORT",x+w*.5,y+h*.74,h*.11,"#8fb4ff");
  const fu=Math.max(0,Math.min(1,pl.fuel||0));g.fillStyle="#1c2a48";g.fillRect(x+w*.42,y+h*.86,w*.16,h*.05);g.fillStyle=fu<.15?"#ff4a3a":"#7cffb0";g.fillRect(x+w*.42,y+h*.86,w*.16*fu,h*.05)},
 /* hypercar : rampe de diodes, rapport géant */
 hyper(x,y,w,h){const V=ckVals();g.fillStyle="#050507";g.fillRect(x,y,w,h);const n=14,bw=w*.9/n,f0=V.red*.62,lim=V.rf>=V.red*.985&&Math.floor(T*14)%2;
  for(let i=0;i<n;i++){const f=f0+(V.red-f0)*i/(n-1),on=V.rf>=f,col=lim?"#4aa0ff":i<5?"#38e060":i<10?"#ffd23f":"#ff3a20";g.fillStyle=on||lim?col:"#1c1c22";g.beginPath();g.arc(x+w*.05+bw*(i+.5),y+h*.13,Math.max(1.5,Math.min(bw*.36,h*.08)),0,7);g.fill()}
  ckTxt(V.gear,x+w*.5,y+h*.56,h*.56,"#ffffff");ckTxt(String(V.vr),x+w*.2,y+h*.5,h*.3,"#ffd23f");ckTxt("KM/H",x+w*.2,y+h*.76,h*.11,"#9a9aa8");
  ckTxt(String(Math.round(pl.rpm/100)*100),x+w*.8,y+h*.5,h*.2,"#7fe0ff");ckTxt("TR/MIN",x+w*.8,y+h*.76,h*.11,"#9a9aa8");
  const hy=Math.max(0,Math.min(1,pl.hyb===undefined?.8:pl.hyb));g.fillStyle="#1c1c22";g.fillRect(x+w*.3,y+h*.9,w*.4,h*.05);g.fillStyle="#38e060";g.fillRect(x+w*.3,y+h*.9,w*.4*hy,h*.05)},
 /* électrique : vitesse seule, jauge de puissance */
 ev(x,y,w,h){const V=ckVals();g.fillStyle="#0a0e14";g.fillRect(x,y,w,h);const ink="#e8f0ff",sub="#7f8aa0";
  ckTxt(String(V.vr),x+w*.5,y+h*.42,h*.5,ink);ckTxt("KM/H",x+w*.5,y+h*.72,h*.11,sub);
  const p=Math.max(0,Math.min(1,V.rf)),bx=x+w*.1,bw=w*.8;g.fillStyle="#1c2430";g.fillRect(bx,y+h*.84,bw,h*.06);g.fillStyle=thr()?"#2a8cff":"#2ac46a";g.fillRect(bx+bw*.25,y+h*.84,(thr()?1:-.25)*bw*.75*p,h*.06);
  ckTxt("D",x+w*.1,y+h*.2,h*.16,ink,"left");ckTxt(Math.round(100*Math.max(0,Math.min(1,pl.fuel||.8)))+" %",x+w*.9,y+h*.2,h*.13,"#2ac46a","right")}};
const _drawCockpit2=drawCockpit;
drawCockpit=function(st){const C=CK2[ci],im=C&&GFX[C.k];if(!im||CARS[ci].moto)return _drawCockpit2(st);
 g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=true;const s=Math.max(W/im.width,H/im.height),dw=im.width*s,dh=im.height*s,vf=W/dw,cu=.5+(C.cu-.5)*Math.max(0,Math.min(1,(.62-vf)/.3)),x0=Math.max(W-dw,Math.min(0,W/2-cu*dw)),y0=Math.min(0,(H-dh)*.25),X=u=>x0+u*dw,Y=v=>y0+v*dh;
 ckMirror(X(C.mir[0]),Y(C.mir[1]),dw*C.mir[2],dh*C.mir[3]);
 g.drawImage(NI(im,.5),x0,y0,dw,dh);
 try{CKS[C.st](X(C.clu[0]),Y(C.clu[1]),dw*C.clu[2],dh*C.clu[3])}catch(e){}
 if(C.ws){const x=X(C.ws[0]),y=Y(C.ws[1]),w=dw*C.ws[2],h=dh*C.ws[3];g.fillStyle="#050507";g.fillRect(x,y,w,h);ckTxt(fmt(raceT),x+w/2,y+h*.3,h*.26,"#7cffb0");ckTxt(Math.round(Math.max(0,pl.v))+"",x+w/2,y+h*.68,h*.36,"#ffffff")}
 if(C.scr){g.save();g.beginPath();g.rect(X(C.scr[0]),Y(C.scr[1]),dw*C.scr[2],dh*C.scr[3]);g.clip();try{ckGps(X(C.scr[0]),Y(C.scr[1]),dw*C.scr[2],dh*C.scr[3])}catch(e){}g.restore()}
 g.imageSmoothingEnabled=false};

/* ===== Police v3 : elle accélère comme une vraie voiture, monte en niveau, te percute, pose des barrages ===== */
const POL3={lv:1,vk:0,ram:0,blk:null,nb:0,far:0,ht:0};
function polBlkDrop(){const c=POL3.blk;if(!c)return;try{const A=segs[c.si]&&segs[c.si].cars,k=A?A.indexOf(c):-1;if(k>=0)A.splice(k,1);const j=cars.indexOf(c);if(j>=0)cars.splice(j,1)}catch(e){}POL3.blk=null}
function polBlkAdd(){try{const pz=pl.pos+PZ,dA=Math.max(260,pl.v/3.6*5.5),z=pz+dA/SEGM*SL,si=Math.floor(z/SL),s=segs[si];if(!s||s.tun||s.ex||si>FIN-20)return;
 let off=LANES[0],bd=9;for(const l of LANES){const d=Math.abs(l-pl.x);if(d<bd){bd=d;off=l}}
 if(cars.some(c=>Math.abs(c.z-z)<900&&Math.abs(c.off-off)<.25))return;
 const im=PSP[PCI][0],c={z,off,v:0,base:0,spr:{c:im,cb:POLP[0][1]&&PSP[PCI][0],u:U*3/(im._s||3),t:"car"},dmg:1,si,blk:1};cars.push(c);s.cars.push(c);POL3.blk=c;POL3.nb=0;msg("BARRAGE DROIT DEVANT !",2);vib([60,40,60])}catch(e){}}
const _callPolice3=callPolice;callPolice=function(close){const was=pol.on;_callPolice3(close);if(pol.on&&!was){Object.assign(POL3,{lv:1,vk:Math.max(55,pl.v*.8),ram:0,nb:0,far:0,ht:0});pol.d=320;polBlkDrop()}else if(pol.on&&was)POL3.ht+=5};
polUpdate=function(dt){if(!pol.on){if(POL3.blk)polBlkDrop();return}const P=POL3,c=pl.c;P.ht+=dt;pol.t+=dt;
 const lv=P.ht>30?3:P.ht>12?2:1;if(lv>P.lv){P.lv=lv;msg(lv==2?"RENFORTS ! LA POLICE ACCÉLÈRE":"NIVEAU 3 : INTERCEPTEURS ET BARRAGES",2.4);vib(120)}
 const K=MS.hwy?[0,.72,.82,.9]:MODE==1?[0,.68,.78,.88]:[0,.58,.67,.75],top=Math.max(MS.hwy?150:MODE==1?115:MODE==2?85:75,c.vmax*K[P.lv]);
 P.vk+=Math.max(-70*dt,Math.min((13+4*P.lv)*dt,top-P.vk));
 pol.d+=(pl.v-P.vk)/3.6*dt;pol.d=Math.min(pol.d,1000);
 const vp=Math.round(P.vk),zP=pl.pos+PZ-pol.d/SEGM*SL;if(pol.lz===undefined)pol.lz=zP;if(MS.rad&&pol.d>3)for(const k of MS.rad){const zk=k*SL,L_=(segs[k]&&segs[k].lim)||50;if(pol.lz<zk&&zP>=zk&&vp>L_+5){PFL=.7;shutter();msg(RND(["LA POLICE S’EST FAIT FLASHER À "+vp+" KM/H !","MÊME LA POLICE SE FAIT FLASHER : "+vp+" KM/H !","FLASH ! LA POLICE PRISE À "+vp+" KM/H, ÇA VA RIGOLER AU COMMISSARIAT..."]),2.4);break}}pol.lz=zP;
 /* barrages au niveau 3 */
 if(P.blk){if(pl.pos+PZ>P.blk.z+700)polBlkDrop()}else if(P.lv>=3){P.nb+=dt;if(P.nb>9&&pl.v>60)polBlkAdd()}
 /* semée : hors de vue assez longtemps, ou très loin */
 P.far=pol.d>450?P.far+dt:0;
 if(pol.d>650||P.far>12){pol.on=false;polBlkDrop();msg("POLICE SEMÉE !",2.2);return}
 if(pol.d<=0){if(pl.v<45||P.ram>=(c.tank?7:4)){polBlkDrop();busted();return}
  P.ram++;const tk=c.tank?1:0;pl.v*=tk?.9:.72;pl.dmg+=(tk?2:6)*c.dmg;pl.x+=(Math.random()<.5?-1:1)*(tk?.05:.12);shake=tk?.25:.45;pol.d=tk?26:12;P.vk=Math.min(P.vk,pl.v*.9);msg(tk?"L’ATLAS ENCAISSE ! ("+P.ram+"/7)":"LA POLICE TE PERCUTE ! ("+P.ram+"/4)",1.6);vib(180);if(pl.dmg>=100){wreck();return}}};

function start(i,mi){if(dmgGet(i)>=95&&!window.NOGAR){ci=i;MI=mi||0;garage(missionMenu,"⚠ TA "+CARS[i].nm+" EST HORS SERVICE : RÉPARE-LA OU CHANGE DE VOITURE.");return}ci=i;RADS=[];{const pk=NIGHT?"n":"d";if(!PRE[pk]){PRE[pk]=1;["h1","h2","a","l","v","g","b"].forEach(k=>mips(texOf(k)))}}MI=mi||0;ov.style.display="none";if(MI){const m_=MIS[MI];if(m_.pre){buildPeri(HWYIN[m_.pre]);MS.pre=1;newDeco(MI)}else buildPeri(m_)}else buildCenter();addLife();addAds();spawnCars();PAR1=MODE==1?MS.r.par:0;pl={pos:0,x:MODE==1?.75:0,v:0,b:0,dmg:dmgGet(i),c:CARS[i],cd:0,cd2:0,brk:0,lastPz:PZ,wl:0};pol={on:false,d:0,t:0};flashT=0;snapT=0;spawnOC();if(POLICE)fugSpawn();else FUG=null;T=0;raceT=0;pen=0;FINES=0;NITRO=POLICE?4:UPG.nitro?3:0;NITROT=0;SLOWN=UPG.slow2?2:UPG.slow?1:0;SLOWT=0;cd=3.6;state="count";shake=0;bgX=0}
let PAR1=0;
const MIXP=[["hatch",20],["sedan",12],["city",12],["suv",10],["estate",7],["mpv",6],["coupe",4],["deuche",2],["taxi",7],["van",7],["truck",5],["bus",2],["moto",4],["scoot",2]],
MIXC=[["hatch",18],["sedan",9],["city",14],["suv",6],["estate",5],["mpv",5],["coupe",3],["deuche",4],["taxi",9],["van",8],["truck",3],["bus",7],["moto",4],["scoot",8]];
function pick(mx){let t=0;for(const m of mx)t+=m[1];let r=Math.random()*t;for(const m of mx){r-=m[1];if(r<=0)return m[0]}return mx[0][0]}
function colOf(t){const c=VEH[t].cols;return c[Math.floor(Math.random()*c.length)]}
function spawnCars(ex){for(const s of segs)s.cars.length=0;cars=[];const r=Math.random,NL=LANES.length,pz0=pl?pl.pos+PZ:PZ,NC=Math.round((MODE==1?Math.min(MS.hwy?420:320,(FIN+60)*SEGM/1000*(MS.hwy?24:34)):FIN*SEGM/1000*45)*TRM[TRAF]),SF=TRAF==3?.6:TRAF==2?.85:1;
for(let n=0;n<NC;n++){const type=pick(MODE==1?MIXP:MIXC),lane=Math.floor(r()*NL);let off=LANES[lane]+(r()-.5)*.06;if(type=="bus"||type=="truck")off=LANES[NL-1-(r()<.3?1:0)];if(type=="scoot"||type=="moto"){const bs=NL==3?[-.333,.333]:[-.5,0,.5];off=bs[Math.floor(r()*bs.length)]}
if(MODE!=1){if(type=="bus")off=.667;else if(off>.3)off=r()<.5?-.667:0}const z=(40+r()*(FIN+60-40))*SL;if(ex&&Math.abs(z-pz0)<2600)continue;if(cars.some(c=>Math.abs(c.off-off)<.22&&Math.abs(c.z-z)<(TRAF>=2?700:1000)))continue;{const oc_=new Set([Math.round(off*3)]);for(const c of cars)if(Math.abs(c.z-z)<1300)oc_.add(Math.round(c.off*3));if(oc_.size>=NL)continue}
const zi=z/SL,inJ=JAM&&zi>=JAM.a&&zi<=JAM.b,sp=aiSpr(type,colOf(type)),base=SF*(inJ?10+r()*8:MS.hwy?(type=="bus"||type=="truck"?70+r()*15:80+r()*35):MODE==1?(type=="scoot"?45+r()*20:type=="moto"?60+r()*35:type=="bus"||type=="truck"?30+r()*15:35+r()*35):(type=="scoot"||type=="moto"?40+r()*20:type=="bus"||type=="truck"?25+r()*15:22+r()*30))*KM;const c={z,off,v:base,base,spr:sp,dmg:1,si:Math.floor(z/SL)};cars.push(c);segs[c.si].cars.push(c)}}
function spawnOC(){OC=[];if(MODE!=1)return;for(let n=0;n<Math.round(34*TRM[TRAF]);n++){const t=pick(MIXP);OC.push({z:pl.pos+Math.random()*DR*SL,off:[-1.38,-1.88,-2.38,-2.88][Math.floor(Math.random()*4)],v:(50+Math.random()*55)*KM,spr:aiSpr(t,colOf(t))})}}
function ocUpdate(dt){for(const c of OC){c.z-=c.v*dt;if(c.z<pl.pos-300){c.z=pl.pos+(DR-8)*SL*(.55+.45*Math.random());c.v=(50+Math.random()*55)*KM}}}
function callPolice(close){if(state!="race"||POLICE)return;if(!pol.on){pol.on=true;pol.d=450;pol.t=0;pol.lz=undefined;msg("POLICE ! SEME-LA !",2.2)}else{pol.d=Math.max(6,pol.d-Math.max(close,40));pol.t=0}}
let PFL=0;function polUpdate(dt){if(!pol.on)return;const vp=MS.hwy?160:MODE==1?120:MODE==2?78:68;pol.d+=(pl.v-vp)/3.6*dt;pol.t+=dt;pol.d=Math.min(pol.d,1000);const zP=pl.pos+PZ-pol.d/SEGM*SL;if(pol.lz===undefined)pol.lz=zP;if(MS.rad&&pol.d>3)for(const k of MS.rad){const zk=k*SL,L_=(segs[k]&&segs[k].lim)||50;if(pol.lz<zk&&zP>=zk&&vp>L_+5){PFL=.7;shutter();msg(RND(["LA POLICE S’EST FAIT FLASHER À "+vp+" KM/H !","MÊME LA POLICE SE FAIT FLASHER : "+vp+" KM/H !","FLASH ! LA POLICE PRISE À "+vp+" KM/H, ÇA VA RIGOLER AU COMMISSARIAT..."]),2.4);break}}pol.lz=zP;if(pol.d>780||pol.t>30){pol.on=false;msg("POLICE SEMÉE !",2.2)}else if(pol.d<=0)busted()}
function aiUpdate(dt){const pz=pl.pos+PZ;for(const c of cars){if(c.fug){fugMove(c,dt);continue}if(c.gh)continue;let tgt=c.base;
for(const L of LT){const d=L.stop-c.z;if(d>-60&&d<2600&&red(L)){tgt=Math.min(tgt,Math.max(0,(d-150)*1.6));break}}
let bst=1e9,bv=0;for(const o of cars){if(o===c||o.gh||Math.abs(o.off-c.off)>.28)continue;const gg=o.z-c.z;if(gg>0&&gg<bst){bst=gg;bv=o.v}}
{const gg=pz-c.z;if(gg>0&&gg<bst&&Math.abs(pl.x-c.off)<.4){bst=gg;bv=pl.v*KM}}
const gp=bst-450;if(gp<1500)tgt=Math.min(tgt,gp<0?0:Math.max(0,Math.min(bv+gp*.25,gp*2.2)));
if(MODE==1&&c.z>(FIN+10)*SL&&c.off>.95){c.xo=false;c.de=null;c.z=pl.pos+(DV-12)*SL*(.6+.4*Math.random());c.off=LANES[Math.floor(Math.random()*LANES.length)];c.v=c.base}if(c.z>(FIN+80)*SL)tgt=0;if(JAM&&!c.fug&&c.off>LANES[0]+.15&&c.z>=JAM.a*SL&&c.z<=JAM.b*SL)tgt=Math.min(tgt,16*KM);
const dv=tgt-c.v;c.br=dv<-120||(c.v<8*KM&&tgt<8*KM);c.v+=Math.max(-1850*dt,Math.min(463*dt,dv));c.z+=c.v*dt;
if(MODE==1){const s=segs[Math.floor(c.z/SL)];if(s&&s.ex){if(c.de!==s.ex){c.de=s.ex;c.xo=c.off>.4&&c.spr.t!="bus"&&Math.random()<.35}if(c.xo&&s.ek>-150){const tg=(s.gb||s.gz?s.rl:1)+.27;c.off+=(tg-c.off)*Math.min(1,dt*1.3)}}else if(c.xo){c.xo=false;c.de=null;c.z=pl.pos+(DV-12)*SL*(.6+.4*Math.random());c.off=LANES[Math.floor(Math.random()*LANES.length)];c.v=c.base}}
const ni=Math.floor(c.z/SL);if(ni!=c.si){const a=segs[c.si].cars,k=a.indexOf(c);if(k>=0)a.splice(k,1);if(segs[ni]){segs[ni].cars.push(c);c.si=ni}}}}
function physics(dt){const p=pl,c=p.c,run=state=="race",up=run&&(keys.up||(AUTO&&!keys.down&&!keys.hand)),dn=run&&keys.down,hb=run&&keys.hand,si=run?((keys.right?1:0)-(keys.left?1:0)):0;
if(c.turbo)p.b=up?Math.min(1,p.b+dt/1.1):Math.max(0,p.b-dt*2);
const pct=p.v/c.vmax;if(up)p.v+=c.acc*(c.turbo?.5+p.b:1)*Math.max(0,1-Math.pow(pct,1.6))*dt;else p.v-=Math.max(3,p.v*.04)*dt;
p.brk=dn||hb?1:0;if(dn)p.v-=(UPG.brk?80:62)*dt*(WX==1?.82:1);if(hb)p.v-=(si?14:36)*dt;p.drift=(p.drift||0)+((hb&&p.v>25?si*.28:0)-(p.drift||0))*Math.min(1,dt*7);if(NITROT>0&&run)p.v+=c.acc*1.6*dt;
const lat=(.45+1.05*Math.min(1,p.v/150))*c.steer*(hb?2.4:1)*(WX==1?.9:1);p.x+=si*lat*dt;
const seg=segs[Math.floor((p.pos+PZ)/SL)];p.x-=dt*1.25*pct*pct*seg.curve*.5*(6.4/(c.grip*(UPG.grip?1.15:1)))*(hb?.35:1)*(WX==1?1.22:1)*(si&&Math.sign(si)==Math.sign(seg.curve)?.7:1)*(dn?.85:1);
const on=onR(seg,p.x);if(!on&&p.v>45)p.v-=(c.off?22:85)*dt;if(!on&&run&&p.v>60)p.dmg+=dt*(p.v/100)*1.2*c.dmg*(c.off?.25:1);
p.v=Math.max(0,Math.min(c.vmax*(NITROT>0?1.25:1),p.v));p.pos+=p.v*KM*dt;p.cd-=dt;p.cd2-=dt;
{const lr=MODE==1?-1.07:-1.38,rr=MODE==1?(seg.rr!==undefined?seg.rr+.08:1.07):1.38;if(p.x<lr||p.x>rr){p.x=p.x<lr?lr:rr;if(p.v>40&&p.cd<=0&&run){p.dmg+=p.v*(MODE==1?.03:.05)*c.dmg;p.v*=MODE==1?.85:.5;shake=.3;p.cd=.5;msg(MODE==1?"GLISSIERE !":"MUR !",.8)}}}
if(run){const pz=p.pos+PZ;
for(const L of LT)if(p.lastPz<L.stop&&pz>=L.stop&&red(L)&&p.v>12){msg("FEU ROUGE GRILLÉ !",1.8)}
if(MS.rad&&!POLICE&&!(SLOWT>0))for(const k of MS.rad)if(p.lastPz<k*SL&&pz>=k*SL&&p.v>(segs[k].lim||50)+5){const L_=segs[k].lim||50,ps=3+Math.floor((p.v-L_)/10);snapL=L_;flashT=.75;snapT=3;snapV=Math.round(p.v);needSnap=true;shutter();vib([40,50,40]);msg("FLASHÉ À "+Math.round(p.v)+" KM/H !",2.2);if(p.v>L_+40)callPolice(0)}
p.lastPz=pz;
for(const o of cars){if(o.gh)continue;const dz=o.z-pz;if(dz>-250&&dz<330&&p.cd<=0){const hw=(o.spr.c.width*o.spr.u*.8+(pl.c.moto?60:300))/2/RW;if(Math.abs(o.off-p.x)<hw){const cl=p.v-o.v/KM;if((cl>-5||o.fug&&cl>-60)&&dz>-100){p.dmg+=Math.min(28,Math.max(4,cl*.14))*c.dmg;if(o.fug){p.v=Math.max(o.v/KM*.8,p.v*.6);p.pos-=SL*.6}else{p.v=Math.max(o.v/KM*.7,p.v*(c.tank?.74:.4));p.pos-=SL*(c.tank?.5:1.4)}p.x+=(p.x>=o.off?1:-1)*.07;shake=.3;p.cd=.5;if(o.fug){fugHit(o);continue}msg("CHOC !",.8);vib(70);callPolice(70)}}}}
const sx=segs[Math.floor(pz/SL)];if(MODE==1&&sx.ex){if(sx.gb&&p.x>1.03&&p.x<sx.rl-.03){const mid=(1+sx.rl)/2;p.x=p.x<mid?1.02:sx.rl-.02;if(p.cd<=0){const hit=sx.ek<NOSE+16;p.dmg+=(hit?p.v*.18:p.v*.04)*c.dmg;p.v*=hit?.25:.8;shake=hit?.5:.3;p.cd=.6;msg(hit?"MUSOIR !":"GLISSIERE !",1);vib(hit?200:60)}}
if(sx.gb&&p.x>sx.rl-.03&&sx.ek>(sx.ex.tgt?Math.min(NOSE+70,sx.ex.end-sx.ex.i-3):NOSE+6)){if(sx.ex.tgt){const m=MIS[MI];if(m.pre&&MS.pre&&!POLICE){toPeri();return}if(m.next&&!MS.hwy){toHwy();return}if(CITY[MI]&&!MS.hwy){toCity();return}finish();return}else if(p.cd2<=0){pen+=20;msg("MAUVAISE SORTIE +20s",2);p.x=.75;p.v*=.7;p.cd2=3;shake=.3}}}
if(MODE==1&&pz>=(FIN+260)*SL){missed();return}
if(MODE!=1&&pz>=FIN*SL)finish();else if(p.dmg>=100)wreck()}}
function update(dt){T+=dt;if(pl&&pl.pos<0){pl.pos=0;if(pl.v<0)pl.v=0}if(toast.u>0)toast.u-=dt;if(shake>0)shake-=dt;
if(state=="count"){cd-=dt;if(cd<=0){state="race";msg("GO !",1.2)}}
if(state=="race"){fugUpd(dt);if(POLICE)PSP[PCI]=POLP[Math.floor(T*6)%2];aiUpdate(dt);ocUpdate(dt);polUpdate(dt)}if(state=="race"||state=="count")physics(dt);if(flashT>0)flashT-=dt;if(PFL>0)PFL-=dt;if(snapT>0)snapT-=dt;
const sg=segs[Math.floor((pl.pos+PZ)/SL)];bgX-=sg.curve*pl.v*KM*dt/SL*2.7;if(state=="race"){raceT+=dt;if(raceT+pen>=refT(MI)){timeUp();return}}
sirenUpd();drvUpd(dt);if(state=="race")angryUpd(dt)}
function finish(){const _st0=stars();state="done";pol.on=false;const tot=raceT+pen,key="pr4"+ci+"_"+MI;let nb=false;try{const b=localStorage.getItem(key);if(!b||tot<+b){localStorage.setItem(key,tot.toFixed(2));nb=true}}catch(e){}
const par=parOf(MI),medal=tot<=par?"🥇 OR":tot<=par*1.15?"🥈 ARGENT":tot<=par*1.35?"🥉 BRONZE":"TERMINÉ";
ov.style.display="flex";ov.innerHTML="<h1>"+(MODE==2?"🏁 "+MIS[MI].dest.toUpperCase()+" !":MODE==1?"🏁 SORTIE "+MS.tgt.toUpperCase()+" !":"🏁 ARRIVÉE AUX CHAMPS-ÉLYSÉES !")+"</h1>"+bdHTML("win")+"<p style='font-size:9px;color:#fff'>"+CARS[ci].n+"<br><br><b style='font-size:24px;color:#ffd23f'>"+fmt(tot)+"</b><br><br>CONDUITE "+fmt(raceT)+" + PÉNALITÉS "+pen+" S<br>DÉGÂTS "+Math.round(pl.dmg)+" %"+("<br>TEMPS IMPARTI "+fmt(par)+" • IL TE RESTAIT "+fmt(Math.max(0,par-tot)))+(nb?"<br><br>🏆 NOUVEAU RECORD !":"")+"</p>"+medBanner(tot,_st0)+ecoEnd("win")+radGal()+BT;endBtns()}
function wreck(){ENDK="wreck";state="done";pol.on=false;ov.style.display="flex";ov.innerHTML="<h1>💥 VOITURE HORS SERVICE</h1>"+bdHTML("wreck")+"<p>TA "+CARS[ci].n.toUpperCase()+" EST À LA CASSE "+(MODE==1?"AVANT LA SORTIE.":MODE==2?"AVANT D’ARRIVER À DESTINATION.":"AVANT LES CHAMPS-ÉLYSÉES.")+"</p>"+ecoEnd(ENDK)+radGal()+BT;endBtns()}
function busted(){ENDK="busted";state="done";vib(400);pol.on=false;ov.style.display="flex";ov.innerHTML="<h1>🚓 INTERPELLÉ !</h1>"+bdHTML("busted")+"<p>LA POLICE T’A RATTRAPÉ APRÈS TES ACCROCHAGES. CONTRÔLE, PV ET PERMIS SUSPENDU : MISSION ÉCHOUÉE.</p>"+ecoEnd(ENDK)+radGal()+BT;endBtns()}
function timeUp(){if(POLICE){state="race";policeEnd(0,"LE CHRONO EST À ZÉRO : LE CHAUFFARD S’EST ENFUI.");return}ENDK="fail";state="done";pol.on=false;ov.style.display="flex";ov.innerHTML="<h1>⏱ TEMPS ÉCOULÉ</h1>"+bdHTML("late")+"<p>LE CHRONO EST TOMBÉ À ZÉRO AVANT L’ARRIVÉE : "+CL[MI].n+" T’ATTENDAIT. MISSION ÉCHOUÉE.</p>"+ecoEnd(ENDK)+radGal()+BT;endBtns()}
function missed(){ENDK="fail";state="done";pol.on=false;ov.style.display="flex";ov.innerHTML="<h1>🚫 SORTIE RATÉE</h1>"+bdHTML("missed")+"<p>TU AS DÉPASSÉ LA SORTIE "+MS.tgt.toUpperCase()+". IMPOSSIBLE DE FAIRE DEMI-TOUR SUR LE PÉRIPH’ : MISSION ÉCHOUÉE.</p>"+ecoEnd(ENDK)+radGal()+BT;endBtns()}function C(col,k){const key=col+k+(NIGHT?"n":"");if(CC[key])return CC[key];const a=parseInt(col.slice(1),16);let r=a>>16,gg=a>>8&255,b=a&255;const t=k/20;if(NIGHT&&!BRIGHT[col]){r*=.3;gg*=.33;b*=.46;return CC[key]="rgb("+Math.round(r+(10-r)*t)+","+Math.round(gg+(14-gg)*t)+","+Math.round(b+(30-b)*t)+")"}return CC[key]="rgb("+Math.round(r+(168-r)*t)+","+Math.round(gg+(200-gg)*t)+","+Math.round(b+(232-b)*t)+")"}
function P4(a,b,c,d,e,f,h,i,col){g.fillStyle=col;g.beginPath();g.moveTo(Math.round(a),Math.round(b));g.lineTo(Math.round(c),Math.round(d));g.lineTo(Math.round(e),Math.round(f));g.lineTo(Math.round(h),Math.round(i));g.closePath();g.fill()}
function band(s,xa,xb,col,k){const a=s.sc1*FX,b=s.sc2*FX,y1=Math.round(s.Y1)+1,y2=Math.round(s.Y2);P4(W/2+a*(xa*RW-s.cx1),y1,W/2+a*(xb*RW-s.cx1),y1,W/2+b*(xb*RW-s.cx2),y2,W/2+b*(xa*RW-s.cx2),y2,C(col,k))}
function q(s,e,u0,u1,h0,h1,col,k,e2,h2){const xa=W/2+s.sc1*(e*RW-s.cx1)*FX,xb=W/2+s.sc2*((e2===undefined?e:e2)*RW-s.cx2)*FX,xA=xa+(xb-xa)*u0,xB=xa+(xb-xa)*u1,A0=s.Y1-s.sc1*h0*VF,A1=s.Y1-s.sc1*h1*VF,B0=s.Y2-s.sc2*h0*VF,B1=s.Y2-s.sc2*(h2===undefined?h1:h2)*VF;
P4(xA,A0+(B0-A0)*u0,xA,A1+(B1-A1)*u0,xB,A1+(B1-A1)*u1,xB,A0+(B0-A0)*u1,C(col,k))}
function spr1(s,p){if(p.cr)p.c=WX==1?p.cr:p.cd;const pw=s.sc1*FX,dw=Math.round(p.w*pw);if(dw<2)return;const dh=Math.round(dw*p.c.height/p.c.width),yb=Math.round(s.Y1-(p.h?s.sc1*p.h*VF:0)),xc=Math.round(s.X1c+p.o*RW*pw-dw/2),fa=s.n>DV-25?Math.max(0,(DV-s.n)/25):1;if(fa<1)g.globalAlpha=fa;g.drawImage(NI(p.c._xl?xlLvl(p.c,dw):p.c,p.sg?.9:.42),xc,yb-dh,dw,dh);g.globalAlpha=1;
if(NIGHT&&(p.c===PLAMP||p.c===SP.lamp)){g.globalCompositeOperation="lighter";glow(xc+dw/2,yb-dh+dh*.05,dw*2.4,"255,210,140",.5*fa);if(dw>3)glow(xc+dw/2,yb,dw*3,"255,190,120",.1*fa);g.globalCompositeOperation="source-over"}}
function ceil(s,xa,xb,h,col,k){const a=s.sc1*FX,b=s.sc2*FX,y1=s.Y1-s.sc1*h*VF,y2=s.Y2-s.sc2*h*VF;P4(W/2+a*(xa*RW-s.cx1),y1,W/2+a*(xb*RW-s.cx1),y1,W/2+b*(xb*RW-s.cx2),y2,W/2+b*(xa*RW-s.cx2),y2,C(col,k))}
function sideP(s,k){const i=s.i,z=s.zone,nx=segs[i+1]||s;
if(s.tun){if(!(segs[i-1]&&segs[i-1].tun))portal(s,k);const sp=s.gz||s.gb,re=sp?1.06:s.rr!==undefined?Math.max(1.4,s.rr+.12):1.4,re2=sp?1.06:nx.rr!==undefined?Math.max(1.4,nx.rr+.12):1.4;for(const [e,e2] of [[-1.4,-1.4],[re,re2]]){q(s,e,0,1,0,TUNH,"#5d616c",k,e2);q(s,e,0,1,280,320,"#464952",k,e2);q(s,e,0,1,0,110,"#3e4048",k,e2);if(i%5==0)q(s,e,.2,.8,TUNH-260,TUNH-190,"#ffe9a8",k,e2)}ceil(s,-1.4,Math.max(re,re2),TUNH,"#3e414a",k);if(i%5==0)ceil(s,-.3,.3,TUNH-4,"#fff3c8",k);if(sp){rail(s,s.rr+.1,k,(nx.rr||s.rr)+.1);if(s.n<120)bld(s,s.rr+2,k,-s.y)}return}
const y=s.y,trench=y<-120,viad=!trench&&(s.bg||y>140),ex=s.rr!==undefined,hide=s.gw>=1,base=-y,rx=ex?s.rr+.1:1.1,rx2=nx.rr!==undefined?nx.rr+.1:1.1;
if(s.n<DV-4&&(z=="peri"||z=="city"||z=="noise")){if(!hide)bld(s,3.7,k,base);bld(s,-5,k,base)}
if(trench){cwall(s,-3.35,-y+260,k);if(!hide)cwall(s,rx+.05,-y+260,k,rx2+.05)}
else if(viad){rail(s,-3.3,k);if(!hide)rail(s,rx,k,rx2)}
else if(z=="noise"||z=="tun"||z=="stade"){abruit(s,-3.6,k);if(!hide)abruit(s,rx+.1,k,rx2+.1)}
else if(z=="field"||z=="park"||z=="air"||z=="cdg"||z=="ind"){rail(s,-3.3,k);if(!hide)rail(s,rx,k,rx2)}
else{nwall(s,-3.6,-1,k);if(!hide){q(s,rx,0,1,0,140,"#aeb2bb",k,rx2);q(s,rx,0,1,118,140,"#d9dce2",k,rx2);qTex(s,rx,0,140,k,rx2,.8);nwall(s,rx+.5,1,k,rx2+.5)}}
if(s.gb){const h=110+(s.gw||0)*70,h2=110+(nx.gw||0)*70,lr=s.rl-.06,lr2=(nx.rl||s.rl)-.06;if(h>112||h2>112){q(s,1.06,0,1,0,h,"#8f939d",k,1.06,h2);q(s,1.06,0,1,h-40,h,"#b8bcc4",k,1.06,h2);q(s,lr,0,1,0,h,"#7f838d",k,lr2,h2)}else{rail(s,1.06,k);rail(s,lr,k,lr2)}}
q(s,-1.07,0,1,0,150,"#aeb2bb",k);q(s,-1.07,0,1,128,150,"#d9dce2",k);qTex(s,-1.07,0,150,k,undefined,.8);
if(s.ov)porteBridge(s,k,y)}
function drawSeg(s,k){const i=s.i,y1=Math.round(s.Y1)+1,y2=Math.round(s.Y2),alt=(i>>2)&1;
const gc=(st)=>st&&st.t=="g"?(alt?"#cdbf9a":"#c6b892"):st&&st.t=="b"?(alt?"#a8a8a4":"#a2a29e"):(alt?"#b8b5ae":"#b1aea7");
if(MODE==1){if(!s.lod){roadP(s,k);periTex(s,k)}for(const p of s.spr)if(p.pre)spr1(s,p);if(!s.tun)for(const c of s.oc)ocar(s,c);sideP(s,k)}else{if(!s.lod){
P4(0,y1,s.X1c,y1,s.X2c,y2,0,y2,C(gc(s.stl),k));P4(s.X1c,y1,W,y1,W,y2,s.X2c,y2,C(gc(s.str),k));
if(s.g)band(s,-9,9,"#575a63",k);band(s,-1,1,(i/3|0)%2?"#585b64":"#565962",k);
if(!s.g){band(s,-1.045,-1,"#d6d4ce",k);band(s,1,1.045,"#d6d4ce",k);band(s,-.81,-.785,"#f0f0f0",k);band(s,.31,.345,"#f0f0f0",k);if(i%6<2){band(s,-1.75,-1.74,"#9d9a93",k);band(s,1.74,1.75,"#9d9a93",k)}}
if(!alt)band(s,-.35,-.325,"#f0f0f0",k);band(s,-.985,-.965,"#f0f0f0",k);band(s,.965,.985,"#f0f0f0",k);
if(s.cw)for(let j=-9;j<=9;j++)band(s,j*.1-.035,j*.1+.035,"#f2f2f2",k);
if(s.dec)for(const d of s.dec)drawDec(s,d,k);cityTex(s,k)}
if(s.stl)wall(s,-1,s.stl,k);else if(s.g&&MODE!=1&&!s.opL){const nb=segs[Math.max(0,i-14)].stl;texFace(s,-(s.pz?3.3:s.g==2?7:5.5),-1,texOf(tkey(nb?nb.t:"h",-1)),k)}
if(s.str)wall(s,1,s.str,k);else if(s.g&&MODE!=1){const nb=segs[Math.max(0,i-14)].str;texFace(s,(s.pz?3.3:s.g==2?7:5.5),1,texOf(tkey(nb?nb.t:"h",1)),k)}
}
for(const p of s.spr)if(!(MODE&&p.pre))spr1(s,p);
if(s.lt)drawLight(s,s.lt);
for(const c of s.cars){const pc=(c.z%SL)/SL,sc=s.sc1+(s.sc2-s.sc1)*pc,xc=s.X1c+(s.X2c-s.X1c)*pc,Y=s.Y1+(s.Y2-s.Y1)*pc,dw=Math.round(c.spr.c.width*c.spr.u*sc*FX);if(dw<2)continue;const dh=Math.round(dw*c.spr.c.height/c.spr.c.width),dx=Math.round(xc+c.off*RW*sc*FX-dw/2);
const im=c.br?c.spr.cb:c.spr.c,iw=dw,ix=dx;
if(c.gh){g.globalAlpha=.42;g.drawImage(im,ix,Math.round(Y-dh),iw,dh);g.globalAlpha=1;continue}if(WX==1&&dw>5){g.save();g.globalAlpha=.22;g.translate(0,Y);g.scale(1,-1.5);g.drawImage(im,ix,-dh,iw,dh);g.restore()}shad(dx,Y,dw,dh);g.drawImage(NI(im,.5),ix,Math.round(Y-dh),iw,dh);if(!NIGHT&&dw>3&&(c.spr.t=="moto"||c.spr.t=="scoot")){g.globalCompositeOperation="lighter";glow(dx+dw/2,Math.round(Y-dh*.47),dw*.55,"255,50,30",.75);g.globalCompositeOperation="source-over"}if(c.ang>0&&dw>10)angryFx(dx+dw/2,Math.round(Y-dh),dw,c);if(NIGHT&&dw>3){g.globalCompositeOperation="lighter";const yy=Math.round(Y-dh*.5),a=c.br?.85:.5,rr=dw*(c.br?.28:.18);if(c.spr.t=="moto"||c.spr.t=="scoot")glow(dx+dw/2,yy,rr,"255,40,30",a);else{glow(dx+dw*.16,yy,rr,"255,40,30",a);glow(dx+dw*.84,yy,rr,"255,40,30",a)}g.globalCompositeOperation="source-over"}}}
function ocar(s,c){const pc=1-(c.z%SL)/SL,sc=s.sc1+(s.sc2-s.sc1)*pc,xc=s.X1c+(s.X2c-s.X1c)*pc,Y=s.Y1+(s.Y2-s.Y1)*pc,im=c.spr.fr,dw=Math.round(im.width*c.spr.u*sc*FX);if(dw<2)return;const dh=Math.round(dw*im.height/im.width),dx=Math.round(xc+c.off*RW*sc*FX-dw/2);g.drawImage(NI(im,.5),dx,Math.round(Y-dh),dw,dh);if(NIGHT){g.globalCompositeOperation="lighter";glow(dx+dw*.22,Y-dh*.36,dw*.55,"255,250,225",.75);glow(dx+dw*.78,Y-dh*.36,dw*.55,"255,250,225",.75);g.globalCompositeOperation="source-over"}}
const HZB=Math.round(H*.2),HZC=Math.round(H*.4),CHC=300;
function render(){const CK=VIEW==1,pz=pl.pos+PZ,pos=Math.max(0,CK?pz-40:pl.pos),bi=Math.floor(pos/SL),bs=segs[bi],bp=(pos%SL)/SL,camX=pl.x*RW;const PB=H-(TOUCH&&innerHeight>innerWidth*1.05&&!CK?Math.min(innerHeight*.34,300)/KS:0),HZB2=Math.max(HZB,Math.round(PB-6-1100*(CD/PZ)*VF));HZ=CK?HZC:HZB2;const CHV=CK?CHC:(PB-6-HZB2)/((CD/PZ)*VF);
g.setTransform(1,0,0,1,0,0);g.imageSmoothingEnabled=false;
const bx=Math.round(((bgX%W)+W)%W);drawSky(bx);wxSky();g.fillStyle=C(MODE==1?"#858992":"#b9af93",8);g.fillRect(0,HZ,W,H-HZ);
const ps=segs[Math.floor(pz/SL)],pq=(pz%SL)/SL,RO=(MODE==1&&ps.gb&&pl.x>ps.rl-.15)?ps.ex:null,SAV=[];if(RO){const sn=segs[RO.nose],y0=sn?sn.y:0;for(let k=RO.nose-1;k<=RO.end+1;k++){const s=segs[k];if(!s)continue;SAV.push([s,s.y,s.yb,s.tun]);}for(let k=RO.nose;k<=RO.end+1;k++){const s=segs[k];if(!s)continue;const u=Math.min(1,Math.max(0,(k-RO.nose)/70)),e=u*u*(3-2*u);s.y=y0*(1-e);s.tun=0}for(const q of SAV)q[0].yb=(segs[q[0].i+1]||q[0]).y}const camY=CHV+ps.y+(ps.yb-ps.y)*pq;let x=0,dx=-(bs.curve*bp);
for(let n=0;n<DV;n++){const s=segs[bi+n],z1=s.z1-pos,z2=s.z2-pos;s.n=n;s.ok=z1>CD;s.cx1=camX-x;x+=dx;s.cx2=camX-x;dx+=s.curve;
if(s.ok){s.sc1=CD/z1;s.sc2=CD/z2;s.Y1=HZ+s.sc1*(camY-s.y)*VF;s.Y2=HZ+s.sc2*(camY-s.yb)*VF;s.oc.length=0;s.X1c=W/2-s.sc1*s.cx1*FX;s.X2c=W/2-s.sc2*s.cx2*FX}}
for(const c of OC){const n=Math.floor(c.z/SL)-bi;if(n>=0&&n<DV)segs[bi+n].oc.push(c)}
const sx=shake>0?Math.round((Math.random()-.5)*15):0,sy=shake>0?Math.round((Math.random()-.5)*12):0;g.setTransform(1,0,0,1,sx,sy);
if(!MODE&&bi>2150&&bi<3750){const ex=Math.round((((bgX+270)%2880)+2880)%2880)-960;if(ex>-90&&ex<W+90)eiffel(ex)}
const dA=TOT*SL-pz;if(!MODE&&dA>DR*SL&&bi>3000){const fs=segs[bi+DR-1],ax=fs.ok?fs.X2c:W/2,hh=Math.max(2,Math.round(CD/dA*6000*VF)),ww=Math.round(hh*1.3);g.fillStyle=NIGHT?"#3a3a48":"#9aa3b5";g.fillRect(Math.round(ax-ww/2),HZ-hh,ww,hh);g.fillStyle=NIGHT?"#22222c":"#6a7388";g.fillRect(Math.round(ax-ww/6),HZ-Math.round(hh*.6),Math.max(1,Math.round(ww/3)),Math.round(hh*.6))}
if(MS.hwy&&(ps.zone=="cdg"||ps.zone=="air")){const t=(T*.05)%1.4,px=W*(1.2-t),py=HZ*.55-t*HZ*.25;if(px>-200&&px<W+40){g.drawImage(NI(PLANE,.5),px,py,150,50);if(NIGHT){g.globalCompositeOperation="lighter";glow(px+10,py+28,10,"255,60,40",Math.floor(T*3)%2?.9:.2);glow(px+140,py+20,8,"255,255,255",Math.floor(T*3)%2?.2:.9);g.globalCompositeOperation="source-over"}}}
if(MS.far)for(const f of MS.far){const n=f.z-bi;if(n<1||f.z*SL-pos>4200*SL)continue;let X,Y,sc;if(n<DV&&segs[f.z].ok){const s=segs[f.z];sc=s.sc1;X=s.X1c+f.o*RW*sc*FX;Y=s.Y1}else{const fs=segs[bi+DV-1];if(!fs||!fs.ok)continue;sc=CD/(f.z*SL-pos);X=fs.X2c+f.o*RW*sc*FX;Y=HZ+sc*(camY-fs.y)*VF}const w=f.w*sc*FX,h=w*f.c.height/f.c.width;g.globalAlpha=Math.max(0,Math.min(1,(4200*SL-(f.z*SL-pos))/(900*SL)));g.drawImage(NI(f.c,.5),Math.round(X-w/2),Math.round(Y-h),Math.round(w),Math.round(h));g.globalAlpha=1}
let lk_="";for(let n=DV-1;n>=0;n--){const s=segs[bi+n];if(!s.ok)continue;const key=Math.round(s.Y1)+"_"+Math.round(s.Y2);s.lod=n>12&&key===lk_&&!s.ov;lk_=key;drawSeg(s,Math.min(15,Math.floor(Math.pow(n/DV,1.3)*18)))}
/* joueur */
const c=CARS[ci],st=state=="race"?((keys.right?1:0)-(keys.left?1:0)):0,bk=pl.brk?1:0,base=PSP[ci][bk],scl=c.u*(CD/PZ)*FX,bw=Math.round(base.width*scl*3/(base._s||3)),dh=Math.round(base.height*scl*3/(base._s||3)),bob=pl.v>5?Math.round(Math.sin(T*40)*1.2+(Math.abs(pl.x)>1&&!onR(ps,pl.x)?Math.sin(T*70)*3:0)):0,pcx=Math.round(W/2+st*4),by=PB-2+bob;
if(!CK){if(NIGHT||(ps&&ps.tun)){beam(pcx,by-dh*.55,bw*.95,HZ+(H-HZ)*.2,W*.62,.3);beam(pcx,by-dh*.55,bw*.5,HZ+(H-HZ)*.32,W*.3,.18)}
if(WX==1){g.save();g.globalAlpha=.22;g.translate(pcx,by);g.scale(1,-1.4);g.drawImage(base,-Math.round(bw/2),-dh,bw,dh);g.restore()}shad(pcx-bw/2,by,bw,dh);g.save();g.translate(pcx,by+Math.round(PIT.a*dh*.012));g.transform(1,0,st*.05,1+PIT.a*.035,0,0);g.rotate(pl.drift||0);if(c.moto)g.rotate(st*.22);smokeFx(bw,dh);if(SLOWT>0)g.globalAlpha=.4+.18*Math.sin(T*14);const sm_=g.imageSmoothingEnabled;if(base._xl){g.imageSmoothingEnabled=true;g.imageSmoothingQuality="high"}g.drawImage(NI(base,.62),-Math.round(bw/2),-dh,bw,dh);g.imageSmoothingEnabled=sm_;g.globalAlpha=1;if(WX==1)rearWiper(bw,dh);if(NITROT>0)nitroFx(bw,dh);g.restore();
if(NIGHT){g.globalCompositeOperation="lighter";const yy=by-dh*.55,a=bk?.95:.55,r=bw*(bk?.22:.14);glow(pcx-bw*.36,yy,r,"255,40,30",a);glow(pcx+bw*.36,yy,r,"255,40,30",a);g.globalCompositeOperation="source-over"}
if(pol.on&&pol.d<20){const zP=pz-520*(pol.d/20),dz=zP-pos;if(dz>60){const sc=CD/dz,px=pl.x>0?pl.x-.55:pl.x+.55,sP=segs[Math.floor(zP/SL)],yP=sP?sP.y:0,X=W/2+sc*(px*RW-camX)*FX,Y=HZ+sc*(camY-yP)*VF,im=NI(POLR[Math.floor(T*6)%2],.6),pw=Math.round(im.width*U*3/(POLR[0]._s||3)*sc*FX),ph=Math.round(pw*im.height/im.width);g.drawImage(im,Math.round(X-pw/2),Math.round(Y-ph),pw,ph)}}}
else if(NIGHT){beam(W/2,H,W*.9,HZ+(H-HZ)*.25,W*.7,.32)}
if(pol.on){const I=Math.max(.25,Math.min(1,1-pol.d/450)),f=Math.floor(T*6)%2;g.save();g.globalCompositeOperation="lighter";const gx=f?W*.1:W*.9,gr=g.createRadialGradient(gx,H,0,gx,H,H*.8);gr.addColorStop(0,"rgba(50,100,255,"+(.6*I)+")");gr.addColorStop(1,"rgba(50,100,255,0)");g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}
if(pl.v>170){g.fillStyle="rgba(255,255,255,.35)";for(let j=0;j<8;j++){const lx=Math.random()<.5?Math.random()*180:W-Math.random()*180;g.fillRect(Math.round(lx),Math.round(HZ+30+Math.random()*(H-HZ)*.6),3,Math.round(18+Math.random()*30))}}
if(needSnap){needSnap=false;try{snapC=radarShot(bw,dh,pcx,by,CK);if(RADS.length<16)RADS.push({u:snapC.toDataURL("image/jpeg",.78),v:snapV,l:snapL,r:sname(Math.floor((pl.pos+PZ)/SL))})}catch(e){snapC=null}}
if(PFL>0){const a=Math.min(1,PFL/.7),k=a>.85?1:a;g.save();g.globalCompositeOperation="lighter";const gr=g.createRadialGradient(W/2,H*1.08,0,W/2,H*1.08,W*.8);gr.addColorStop(0,"rgba(255,255,255,"+(.85*k*k)+")");gr.addColorStop(.5,"rgba(230,240,255,"+(.35*k*k)+")");gr.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}if(flashT>0){const t=.75-flashT,a=t<.07?1:Math.max(0,1-(t-.07)/.55);g.fillStyle="rgba(245,250,255,"+a+")";g.fillRect(0,0,W,H);if(t<.2){g.save();g.globalCompositeOperation="lighter";const gr=g.createRadialGradient(W*.92,H*.45,0,W*.92,H*.45,W*.6);gr.addColorStop(0,"rgba(255,255,255,.9)");gr.addColorStop(1,"rgba(255,255,255,0)");g.fillStyle=gr;g.fillRect(0,0,W,H);g.restore()}}
for(const q of SAV){q[0].y=q[1];q[0].yb=q[2];q[0].tun=q[3]}wxDraw(CK);slowFx();if(CK)drawCockpit(st);
/* HUD */
hud(pz,c)}
function hud(pz,c){const S_=Math.min(3,WD()/320),W=WD()/S_,H=672/S_,HB=H-(TOUCH&&uiShown=="1"?(innerHeight>innerWidth?Math.min(innerHeight*.36,300):132)/(S_*KS):0),HX=TOUCH&&uiShown=="1"&&innerWidth>innerHeight?110/(S_*KS):0;g.setTransform(S_,0,0,S_,0,0);
if(state!="menu"){const rem=Math.max(0,(FIN*SL-pz)/SL*SEGM),sp=pl.v;
if(!RUSH){const lft=Math.max(0,refT(MI)-raceT-pen),hot=lft<30;if(!POLICE){const e_=raceT+pen,r_=refT(MI),nx=e_<=r_*.72?["OR",r_*.72-e_,"#ffd23f"]:e_<=r_*.86?["ARGENT",r_*.86-e_,"#d8dce4"]:["BRONZE",r_-e_,"#d8925a"];0&&tx2(nx[0]+" : RESTE "+fmt(Math.max(0,nx[1])).replace(/\.\d$/,""),8,52,nx[2],7)}else{const ph=policeHud();if(ph)tx2(ph,8,34,"#ff6060",7)}tx2(fmt(lft),8,20,hot&&Math.floor(T*4)%2?"#ff3838":hot?"#ffd23f":"#fff",10)}if(pen)tx2("+"+pen+"S",8,34,"#ff5050",8);if(FINES)tx2("AMENDES "+FINES+" €",8,pen?74:64,"#ff5050",7);ecoHud(8,VIEW==1?88:pen?46:36);
if(VIEW!=1){tx2(String(Math.round(sp)),8+HX,HB-18,"#fff",16);tx2("KM/H",62+HX,HB-18,"#ffd23f",8)}
const DBX=VIEW==1?8:7+HX,DBY=VIEW==1?60:HB-12,on=Math.ceil((100-Math.min(100,pl.dmg))/10);for(let i=0;i<10;i++){g.fillStyle="#000";g.fillRect(DBX+i*8,DBY,7,7);g.fillStyle=i<on?(on<=3?"#ff3838":on<=6?"#ffd23f":"#3cff6a"):"#2a2a3a";g.fillRect(DBX+1+i*8,DBY+1,5,5)}

const b0=104,b1=W-8;g.fillStyle="rgba(0,0,0,.35)";g.fillRect(b0-2,7,b1-b0+4,8);g.fillStyle="#8a90a8";g.fillRect(b0,10,b1-b0,2);g.font="bold 6px monospace";g.textAlign="center";
(MODE==1?[[0,"DÉPART"],[FIN,"SORTIE"]]:MODE==2?[[0,"SORTIE"],[FIN,"ARRIVÉE"]]:[[0,"BAST."],[955,"HDV"],[1463,"CHAT."],[1886,"LOUVRE"],[3186,"CONC."],[FIN,"CHAMPS"]]).forEach(([i,t],j)=>{const mx=b0+(b1-b0)*i/FIN;g.fillStyle="#ffd23f";g.fillRect(Math.round(mx)-1,8,2,6);});
if(Math.floor(T*4)%2||state=="count"){g.fillStyle="#ff3838";g.fillRect(Math.round(b0+(b1-b0)*Math.min(1,pz/(FIN*SL)))-2,6,4,10)}
if(VIEW!=1){const nm=sname(Math.floor(pz/SL)),sw=nm.length*4.4+10;g.font="bold 6px monospace";g.textAlign="center";if(MODE){const tn=(MODE==2?"DEST. "+MS.dest.slice(0,24):"SORTIE "+MS.tgt.replace("Porte","P.")).toUpperCase()+" • "+(rem>=1000?(rem/1000).toFixed(1).replace(".",",")+" KM":Math.round(rem/10)*10+" M"),tw=tn.length*4.4+10;g.fillStyle="#000";g.fillRect(W-8-tw-1,21,tw+2,13);g.fillStyle="#ffd23f";g.fillRect(W-8-tw,22,tw,11);g.fillStyle="#1a1208";g.fillText(tn,W-8-tw/2,30);if(MODE==1&&rem<1000&&Math.floor(T*3)%2){const nx_=nextEx(pz);if(0){}}}}
if(MODE!=1&&!onR(segs[Math.floor(pz/SL)],pl.x)&&state=="race"&&Math.floor(T*6)%2)tx2("TROTTOIR !",W/2,70,"#ff5050",10,"center");
if(state=="count"){const n=Math.ceil(cd-.6);if(n>0)tx2(String(n),W/2,H/2-6,"#ffd23f",48,"center")}
if(toast.u>0&&VIEW!=1){g.fillStyle="rgba(0,0,0,.65)";g.fillRect(0,86,W,18);tx2(toast.t,W/2,99,"#ffd23f",10,"center")}}
if(state!="menu"){
if(0&&MODE==1&&MS.nx&&VIEW!=1){const nx=MS.nx.find(o=>o.i*SL>pz+60*SL);if(nx){const t="PROCHAINE "+NORM(nx.name).slice(0,20)+" "+Math.round((nx.i*SL-pz)/SL*SEGM)+"M",tw=t.length*4.4+10;g.fillStyle="#000";g.fillRect(W-8-tw-1,59,tw+2,12);g.fillStyle="#f4f4f0";g.fillRect(W-8-tw,60,tw,10);g.fillStyle="#15151b";g.font="bold 6px monospace";g.textAlign="center";g.fillText(t,W-8-tw/2,67)}}
if(MS.rad){const RY=VIEW==1?72:44,nr=MS.rad.find(k=>k*SL>pz);if(nr){const dm=(nr*SL-pz)/SL*SEGM,lm=segs[nr].lim||50;if(dm<(UPG.radar?900:450)){g.drawImage(limSign(lm),6,RY,16,32);if(Math.floor(T*4)%2)tx2("RADAR "+Math.round(dm)+"M",26,RY+14,pl.v>lm+5?"#ff5050":"#7fe0ff",8)}}}
if(snapT>0&&snapC){const sl=Math.min(1,(3-snapT)*4,snapT*3),CKs=VIEW==1,px=CKs?W+4-64*sl:-110+118*sl,py=CKs?34:108;g.save();g.translate(px,py);g.rotate(CKs?.04:-.05);g.scale(CKs?.55:.82,CKs?.55:.82);g.fillStyle="#f4f4f0";g.fillRect(-4,-4,108,86);g.drawImage(snapC,0,0,100,70);g.fillStyle="rgba(0,0,0,.7)";g.fillRect(0,58,100,12);g.fillStyle="#ffd23f";g.font="bold 7px monospace";g.textAlign="left";g.fillText(snapV+" KM/H",3,67);g.fillStyle="#ff6060";g.textAlign="right";g.fillText("LIM. "+snapL,97,67);g.fillStyle="#15151b";g.font="bold 6px monospace";g.textAlign="center";g.fillText("CONTROLE AUTOMATIQUE",50,79);if(Math.floor(T*4)%2){g.fillStyle="#ff3030";g.fillRect(90,3,6,6)}g.restore()}
if(pol.on&&VIEW!=1){const mx=112,my=30,mw=64,mh=28,f=Math.floor(T*6)%2;g.fillStyle="#15151b";g.fillRect(mx-3,my-3,mw+6,mh+6);g.fillStyle="#4a4e5a";g.fillRect(mx-2,my-2,mw+4,mh+4);
const gr=g.createLinearGradient(0,my,0,my+mh);gr.addColorStop(0,"#9ac4ee");gr.addColorStop(.45,"#c6dcf0");gr.addColorStop(.46,"#6a6e78");gr.addColorStop(1,"#4a4e5a");g.fillStyle=gr;g.fillRect(mx,my,mw,mh);
g.save();g.beginPath();g.rect(mx,my,mw,mh);g.clip();const s=Math.max(.04,Math.min(.34,6/(pol.d+12))),im=POLF[f],pw=im.width*s*3/(POLF[0]._s||3),ph=im.height*s*3/(POLF[0]._s||3);g.imageSmoothingEnabled=false;g.drawImage(im,mx+mw/2-pw/2,my+mh*.48+Math.min(12,40*s)-ph*.6,pw,ph);
g.globalCompositeOperation="lighter";g.fillStyle="rgba(60,110,255,"+(f?.45:.15)+")";g.fillRect(mx,my,mw/2,mh);g.fillStyle="rgba(60,110,255,"+(f?.15:.45)+")";g.fillRect(mx+mw/2,my,mw/2,mh);g.restore();
g.fillStyle="rgba(0,0,0,.6)";g.fillRect(mx,my+mh-8,mw,8);g.fillStyle=f?"#8ab8ff":"#ff6060";g.font="bold 6px monospace";g.textAlign="center";g.fillText("POLICE "+Math.max(0,Math.round(pol.d))+"M",mx+mw/2,my+mh-2)}}}

let DV=DR,rt=0,rn=0,last=performance.now();let TXSL=0,SDT=1/60,FTA=16,SLOWC=0;function loop(t){const raw=Math.min(.05,(t-last)/1000);last=t;SDT+=(raw-SDT)*.25;const dt=Math.abs(raw-SDT)<.012?SDT:raw;FTA+=(raw*1000-FTA)*.05;if(pl&&state=="race"){if(FTA>26&&DV>130&&rn%6==0)DV-=2;if(FTA>28&&DV<=132&&TXN>0){if(++TXSL>90){TXN=0;TXW=0}}else TXSL=Math.max(0,TXSL-1);if(FTA>34&&QQ==2){if(++SLOWC>180){QR=1;rs();SLOWC=0;msg("RÉSOLUTION ADAPTÉE (HD)",2)}}else SLOWC=Math.max(0,SLOWC-1)}if(pl&&(state=="race"||state=="count"))update(dt);else T+=dt;uiSync();
if(pl){const t0=performance.now();render();if(state=="race"){rt=rt*.97+(performance.now()-t0)*.03;if(++rn%12==0){if(rt>13&&DV>120)DV-=2;else if(rt<7&&FTA<20&&DV<DR)DV=Math.min(DR,DV+1)}}}requestAnimationFrame(loop)}
