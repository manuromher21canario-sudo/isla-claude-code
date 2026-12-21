// DIBUJO: el agujero negro y todo lo que cae en él. Sin imágenes de fuera.
(function(raiz){
const N=raiz.Nucleo,TAU=Math.PI*2,{sin,cos,hypot,min,max,random,PI}=Math;
const lienzo=(w,h)=>{if(raiz.creaLienzo)return raiz.creaLienzo(w,h);const c=document.createElement("canvas");c.width=w;c.height=h;return c};
// colores de cada etapa: fondo, nebulosas, disco claro, disco oscuro
const PAL=[["#070512","#2a1a5e","#ffd9a0","#ff6a2a"],["#0b0610","#5a2030","#ffe0a8","#ff7a1f"],["#04090f","#144a5a","#d8fbff","#28b7d8"],["#050b0c","#1c5a48","#e6ffd8","#3fd08a"],["#0f0606","#7a2a12","#fff3c0","#ff8a1a"],["#0a0414","#5a1a7a","#ffe0ff","#d04aff"],["#030818","#1a3a9a","#e0ecff","#4a7aff"],["#0e0410","#8a1a50","#ffe0ee","#ff3a8a"],["#060606","#6a6a8a","#ffffff","#ffd86a"]];
let W=960,H=600,fondo=null,fE=-1,disco=null,ruedas={};
const mancha=(x,cx,cy,r,c)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,c);g.addColorStop(1,c.slice(0,7)+"00");x.fillStyle=g;x.fillRect(cx-r,cy-r,r*2,r*2)};
const cache={};function brillo(c){if(cache[c])return cache[c];const l=lienzo(64,64);mancha(l.getContext("2d"),32,32,32,c+"ff");return cache[c]=l}
const luz=(x,cx,cy,r,c,a=1)=>{x.globalCompositeOperation="lighter";x.globalAlpha=a;x.drawImage(brillo(c),cx-r,cy-r,r*2,r*2);x.globalAlpha=1;x.globalCompositeOperation="source-over"};
let sem=9;const az=()=>(sem=(sem*16807)%2147483647)/2147483647;
function prepara(e){if(fE===e&&fondo.width===W&&fondo.height===H)return;fE=e;sem=101+e*17;const P=PAL[e];fondo=lienzo(W,H);let x=fondo.getContext("2d");x.fillStyle=P[0];x.fillRect(0,0,W,H);
 for(let i=0;i<9;i++)mancha(x,az()*W,az()*H,(.2+az()*.32)*max(W,H),P[1]+(i%3?"38":"60"));for(let i=0;i<4;i++)mancha(x,az()*W,az()*H,(.1+az()*.15)*max(W,H),P[3]+"26");
 for(let i=0;i<W*H/2600;i++){x.globalAlpha=.15+az()*.75;x.fillStyle=az()<.2?P[2]:"#fff";const r=az()**4*1.7+.35;x.beginPath();x.arc(az()*W,az()*H,r,0,TAU);x.fill()}x.globalAlpha=1;
 // disco de acreción: cientos de arcos finos
 disco=lienzo(512,512);x=disco.getContext("2d");x.translate(256,256);x.globalCompositeOperation="lighter";for(let i=0;i<620;i++){const u=az()**1.5,r=92+u*158,a=az()*TAU,l=.3+az()*1.5;x.strokeStyle=u<.22?P[2]:P[3];x.globalAlpha=(1-u)**1.4*(.1+az()*.3);x.lineWidth=.8+az()*2.6;x.beginPath();x.arc(0,0,r,a,a+l);x.stroke()}}
// los ocho tipos de cosas que se tragan
const CUERPO=[
 (x,r,s)=>{for(let i=0;i<9;i++){x.fillStyle=["#ffd9a8","#c9b0ff","#fff"][i%3];x.globalAlpha=.85;x.beginPath();x.arc((az()-.5)*r*1.7,(az()-.5)*r*1.7,r*(.12+az()*.17),0,TAU);x.fill()}x.globalAlpha=1},
 (x,r)=>{const g=x.createLinearGradient(-r,-r,r,r);g.addColorStop(0,"#c2a08a");g.addColorStop(1,"#3d2b30");x.fillStyle=g;x.beginPath();for(let i=0;i<11;i++){const a=i/11*TAU,q=r*(.72+az()*.3);x.lineTo(cos(a)*q,sin(a)*q)}x.closePath();x.fill();x.fillStyle="#2c1e2466";for(let i=0;i<4;i++){x.beginPath();x.arc((az()-.5)*r,(az()-.5)*r,r*(.1+az()*.13),0,TAU);x.fill()}},
 (x,r)=>esfera(x,r,["#eceaf2","#77728c"],()=>{x.fillStyle="#5d587455";for(let i=0;i<8;i++){x.beginPath();x.arc((az()-.5)*r*1.6,(az()-.5)*r*1.6,r*(.08+az()*.18),0,TAU);x.fill()}}),
 (x,r)=>{const c=[["#7fe0ff","#164a9a","#6fd06a"],["#ffb27a","#9a2f1c","#7a2416"],["#b6ffcf","#1c7a5a","#e8ffd0"]][Math.floor(az()*3)];esfera(x,r,c,()=>{x.fillStyle=c[2]+"99";for(let i=0;i<5;i++){x.beginPath();x.ellipse((az()-.5)*r*1.5,(az()-.5)*r*1.5,r*(.2+az()*.32),r*(.1+az()*.16),az()*3,0,TAU);x.fill()}})},
 (x,r)=>{const q=r*.66,c=az()<.5?["#ffe2ad","#a65a2a","#fff1cf"]:["#d9c2ff","#5a2f9a","#f0e4ff"];x.rotate(-.35);x.strokeStyle=c[2];x.lineWidth=r*.13;x.globalAlpha=.75;x.beginPath();x.ellipse(0,0,r*1.12,r*.3,0,PI,TAU);x.stroke();x.globalAlpha=1;esfera(x,q,c,()=>{x.fillStyle=c[1]+"66";for(let i=-2;i<3;i++)x.fillRect(-q,i*q*.36,q*2,q*.14)});x.globalAlpha=.9;x.beginPath();x.ellipse(0,0,r*1.12,r*.3,0,0,PI);x.stroke();x.globalAlpha=1},
 (x,r)=>{const c=["#ffd23a","#ff7a3a","#8ac8ff"][Math.floor(az()*3)];mancha(x,0,0,r*1.35,c+"cc");x.fillStyle=c;x.beginPath();x.arc(0,0,r*.62,0,TAU);x.fill();mancha(x,0,0,r*.62,"#ffffffee")},
 (x,r)=>{const c=["#ff9ae0","#8ab4ff","#ffd08a"][Math.floor(az()*3)];x.rotate(az()*3);x.scale(1,.55);mancha(x,0,0,r*1.2,c+"77");for(let i=0;i<190;i++){const u=az(),a=u*5.2+(i%2)*PI+(az()-.5)*.5,q=u*r*1.2;x.fillStyle=i%4?c:"#fff";x.globalAlpha=1-u*.7;x.fillRect(cos(a)*q,sin(a)*q,1.7,1.7)}x.globalAlpha=1;mancha(x,0,0,r*.4,"#ffffffff")},
 (x,r)=>{for(let i=0;i<8;i++){const a=az()*TAU,q=az()*r*.8;mancha(x,cos(a)*q,sin(a)*q,r*(.2+az()*.28),["#ff9ae0","#8ab4ff","#ffe0a0"][i%3]+"dd")}}];
function esfera(x,r,c,dentro){const g=x.createRadialGradient(-r*.4,-r*.45,r*.1,0,0,r*1.1);g.addColorStop(0,c[0]);g.addColorStop(1,c[1]);x.save();x.beginPath();x.arc(0,0,r,0,TAU);x.fillStyle=g;x.fill();x.clip();dentro();const s=x.createRadialGradient(-r*.45,-r*.5,r*.4,-r*.1,-r*.1,r*1.35);s.addColorStop(0,"#00000000");s.addColorStop(1,"#000000cc");x.fillStyle=s;x.fillRect(-r,-r,r*2,r*2);x.restore()}
const cuerpos=[];function cuerpo(k,v){const i=k*4+v;if(cuerpos[i])return cuerpos[i];sem=500+i*7919;for(let q=0;q<6;q++)az();const c=lienzo(96,96),x=c.getContext("2d");x.translate(48,48);CUERPO[k](x,34);return cuerpos[i]=c}
// ---- estado visual ----
const D={cosas:[],campo:{x:-999,y:-999,r:50,on:false},zoom:1,onda:0,blanco:0,cometa:null};let chis=[],txt=[],acum=0,sac=0,giro=0;
const LET=["#fff3d6","#ffe14a"];
D.mide=(w,h)=>{W=max(200,Math.round(w));H=max(200,Math.round(h))};
const centro=()=>[W/2,H/2],radio=G=>{const e=N.etapa(G),a=N.ETAPAS[e].m||10,b=N.ETAPAS[e+1]?.m||a*1e6,u=max(0,min(1,Math.log(max(1,G.tot/a))/Math.log(b/a)));return min(W,H)*(.066+.034*u)};
function nace(e){const v=random(),k=max(0,min(7,e+(v<.45?-1:v<.88?0:1))),lado=max(W,H)*.56,a=random()*TAU;D.cosas.push({k,v:Math.floor(random()*4),r:lado*(.62+random()*.5),a,w:(random()<.85?1:-1)*(.8+random()*.5),s:[10,13,15,17,21,19,25,28][k]*(.75+random()*.6),val:1+random()*1.3+(k>e?2.5:0),g:random()*6,vg:random()-.5,t:0,vr:0})}
const pos=(c)=>[W/2+cos(c.a)*c.r,H/2+sin(c.a)*c.r*.86];
function chispa(x,y,n,c,v){for(let i=0;i<n&&chis.length<220;i++){const a=random()*TAU,q=v*(.3+random());chis.push({x,y,vx:cos(a)*q,vy:sin(a)*q,t:0,d:.3+random()*.5,c,s:1+random()*2.4})}}
D.texto=(x,y,s,g)=>{if(txt.length<26)txt.push({x,y,s,g,t:0})};D.chispa=chispa;
D.etapaNueva=()=>{D.zoom=1.75;D.onda=.001;sac=9};D.explota=()=>{D.blanco=1;D.cosas=[];D.zoom=2.6;sac=16};
D.tragaTodo=()=>{D.onda=.001;let n=0;for(const c of D.cosas)if(!c.va){c.va=1;c.o=1;n++}return n};
// mueve las cosas; avisa con al(c) cuando algo cae dentro
D.mueve=(G,dt,al)=>{const e=N.etapa(G),R=radio(G),f=G.f,F=D.campo;F.r=min(W,H)*.075*f.radio;acum+=dt*1.7*f.lluvia;while(acum>1){acum--;if(D.cosas.length<70)nace(e)}
 if(f.auto&&!F.on){let b=null,m=1e9;for(const c of D.cosas)if(!c.va){const[x,y]=pos(c),d=hypot(x-F.x,y-F.y)+(x<0||y<0||x>W||y>H?900:0);if(d<m){m=d;b=[x,y]}}if(F.x<-900){F.x=W/2;F.y=H*.3}if(b){const d=max(1,m),v=min(d,150*dt);F.x+=(b[0]-F.x)/d*v;F.y+=(b[1]-F.y)/d*v}}
 for(const c of D.cosas){c.t+=dt;c.g+=c.vg*dt;const[x,y]=pos(c);if(!c.va&&(F.on||f.auto)&&hypot(x-F.x,y-F.y)<F.r+c.s*.7){c.va=1;chispa(x,y,3,PAL[e][2],60)}
  if(c.va){c.vr+=dt*(620+c.vr*1.4);c.r-=c.vr*dt;c.a+=c.w*dt*(1.2+190/max(40,c.r))}else{c.a+=c.w*dt*(.1+22/max(60,c.r));c.r-=dt*(5+900/max(60,c.r))}
  if(c.r<R*.95){c.fin=1;al(c,x,y);if(!c.va)c.val*=.3;chispa(W/2+cos(c.a)*R,H/2+sin(c.a)*R*.7,2,PAL[e][2],90)}}
 D.cosas=D.cosas.filter(c=>!c.fin);
 if(f.cometa){D.cT=(D.cT??25)-dt;if(!D.cometa&&D.cT<0){const s=random()<.5?1:-1;D.cometa={x:s>0?-60:W+60,y:H*(.12+random()*.76),vx:s*W/7,vy:(random()-.5)*50,t:0};D.cT=(65+random()*50)/f.cometa}const q=D.cometa;if(q){q.t+=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.x<-90||q.x>W+90)D.cometa=null}}};
D.tocaCometa=(x,y,m=0)=>{const q=D.cometa;if(q&&hypot(q.x-x,q.y-y)<34+m){D.cometa=null;chispa(q.x,q.y,40,"#ffe14a",240);sac=5;return q}return null};
function nave(x,i,q){x.fillStyle=["#ffd9a0","#8ff0ff","#ffb36b","#d8d4ea","#7dffb0","#ffe14a","#ff9ae0","#fff"][i];const s=2.6+i*.55;x.beginPath();if(i%2){x.arc(q[0],q[1],s*.7,0,TAU)}else{const a=q[2];x.moveTo(q[0]+cos(a)*s*1.8,q[1]+sin(a)*s*1.8);x.lineTo(q[0]+cos(a+2.5)*s,q[1]+sin(a+2.5)*s);x.lineTo(q[0]+cos(a-2.5)*s,q[1]+sin(a-2.5)*s)}x.fill()}
D.pinta=(x,G,t,dt)=>{const e=N.etapa(G),P=PAL[e],[cx,cy]=centro(),R=radio(G);prepara(e);x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.drawImage(fondo,0,0);x.save();D.zoom+=(1-D.zoom)*min(1,dt*2.2);
 if(sac>.2){x.translate((random()-.5)*sac,(random()-.5)*sac);sac*=Math.exp(-7*dt)}x.translate(cx,cy);x.scale(D.zoom,D.zoom);x.translate(-cx,-cy);
 // campo del ratón
 const F=D.campo;if(F.on||G.f.auto){luz(x,F.x,F.y,F.r*1.25,P[3],.22);x.strokeStyle=P[2];x.globalAlpha=.75;x.lineWidth=1.6;x.setLineDash([10,8]);x.lineDashOffset=-t*26;x.beginPath();x.arc(F.x,F.y,F.r,0,TAU);x.stroke();x.setLineDash([]);x.globalAlpha=1}
 for(const c of D.cosas){const[a,b]=pos(c);if(a<-50||b<-50||a>W+50||b>H+50)continue;const s=c.s*min(1,c.t*2)*(c.va?max(.3,min(1,c.r/(R*3))):1);if(c.va){x.strokeStyle=P[2];x.globalAlpha=.35;x.lineWidth=s*.5;x.lineCap="round";x.beginPath();x.moveTo(a,b);const q=c.r+min(60,c.vr*.09),w=c.a-c.w*.12;x.lineTo(cx+cos(w)*q,cy+sin(w)*q*.86);x.stroke();x.globalAlpha=1}
  x.save();x.translate(a,b);x.rotate(c.g);x.drawImage(cuerpo(c.k,c.v),-s*1.4,-s*1.4,s*2.8,s*2.8);x.restore()}
 // máquinas en órbita
 x.globalAlpha=.95;G.maq.forEach((n,i)=>{const k=min([16,10,8,7,6,6,5,5][i],n),o=R*2.5+i*min(W,H)*.03;if(!k)return;x.strokeStyle=P[2];x.globalAlpha=.07;x.lineWidth=1;x.beginPath();x.ellipse(cx,cy,o,o*.62,i*.35,0,TAU);x.stroke();x.globalAlpha=.95;for(let j=0;j<k;j++){const a=j/k*TAU+t*(.75-i*.07)*(i%2?-1:1),px=cos(a)*o,py=sin(a)*o*.62,q=i*.35;nave(x,i,[cx+px*cos(q)-py*sin(q),cy+px*sin(q)+py*cos(q),a+q+PI/2*(i%2?-1:1)])}});x.globalAlpha=1;
 // agujero negro con su disco
 giro+=dt*.9;luz(x,cx,cy,R*4.6,P[3],.5);const pinDisco=(ky,k,al)=>{x.save();x.translate(cx,cy);x.rotate(-.13);x.scale(1,ky);x.rotate(giro);x.globalAlpha=al;x.globalCompositeOperation="lighter";const s=R*k;x.drawImage(disco,-s,-s,s*2,s*2);x.restore()};
 pinDisco(.27,3.7,1);pinDisco(.97,2.35,.85);x.fillStyle="#000";x.beginPath();x.arc(cx,cy,R,0,TAU);x.fill();
 x.globalCompositeOperation="lighter";x.strokeStyle=P[2];for(const[l,a]of[[R*.16,.16],[R*.07,.4],[R*.03,1]]){x.lineWidth=max(1,l);x.globalAlpha=a;x.beginPath();x.arc(cx,cy,R*1.03,0,TAU);x.stroke()}x.globalAlpha=1;x.globalCompositeOperation="source-over";
 x.save();x.beginPath();x.translate(cx,cy);x.rotate(-.13);x.rect(-W,0,W*2,H);x.rotate(.13);x.translate(-cx,-cy);x.clip();pinDisco(.27,3.7,1);x.restore();
 const q=D.cometa;if(q){const a=Math.atan2(q.vy,q.vx);x.save();x.translate(q.x,q.y);x.rotate(a);const g=x.createLinearGradient(-130,0,0,0);g.addColorStop(0,"#ffe14a00");g.addColorStop(1,"#ffe14acc");x.fillStyle=g;x.beginPath();x.moveTo(-130,0);x.lineTo(0,-10);x.lineTo(0,10);x.fill();x.restore();luz(x,q.x,q.y,46+sin(t*9)*6,"#ffd23a",.9);x.fillStyle="#fffbe0";x.beginPath();x.arc(q.x,q.y,10,0,TAU);x.fill()}
 if(D.onda){D.onda+=dt*1.5;const o=D.onda*max(W,H)*.75;x.strokeStyle=P[2];x.globalAlpha=max(0,1-D.onda);x.lineWidth=26*(1-D.onda)+2;x.beginPath();x.arc(cx,cy,o,0,TAU);x.stroke();x.globalAlpha=1;if(D.onda>=1)D.onda=0}
 x.globalCompositeOperation="lighter";chis=chis.filter(c=>{c.t+=dt;if(c.t>c.d)return false;c.x+=c.vx*dt;c.y+=c.vy*dt;x.globalAlpha=1-c.t/c.d;x.fillStyle=c.c;x.fillRect(c.x-c.s/2,c.y-c.s/2,c.s,c.s);return true});x.globalAlpha=1;x.globalCompositeOperation="source-over";
 x.textAlign="center";txt=txt.filter(c=>{c.t+=dt;if(c.t>1)return false;x.globalAlpha=1-c.t**2;x.font=`700 ${c.g?25:16}px Chakra Petch,sans-serif`;x.fillStyle=LET[c.g?1:0];x.fillText(c.s,c.x,c.y-c.t*38);return true});x.globalAlpha=1;x.restore();
 if(D.blanco>0){x.fillStyle="#fff";x.globalAlpha=min(1,D.blanco);x.fillRect(0,0,W,H);x.globalAlpha=1;D.blanco-=dt*.7}};
raiz.Dibujo=D;D.PAL=PAL;
})(globalThis);
