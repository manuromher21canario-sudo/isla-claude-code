// DIBUJO: todo lo que se ve. Hecho con código, sin imágenes de fuera.
(function(raiz){
const{W,H}=raiz.Nucleo;
const PAL=[
 {a:"#1b1440",b:"#c04a4e",c:"#ff9a5c",l:["#4b2a5e","#2f1c47","#160f2b"],f:"costa"},
 {a:"#1a0508",b:"#5c140f",c:"#d9481c",l:["#57180f","#36100c","#170605"],f:"cueva"},
 {a:"#0b1f33",b:"#28566e",c:"#86a9a8",l:["#48718a","#2b4c63","#152a3c"],f:"nubes"},
 {a:"#05030f",b:"#1b0f3d",c:"#4a1f63",l:["#2d1a52","#1c1038","#0b0719"],f:"espacio"}];
const lienzo=(w,h)=>{if(raiz.creaLienzo)return raiz.creaLienzo(w,h);const c=document.createElement("canvas");c.width=w;c.height=h;return c};
let sem=7;const az=()=>(sem=(sem*16807)%2147483647)/2147483647;
const brillos={};
function brillo(col){if(brillos[col])return brillos[col];const c=lienzo(64,64),x=c.getContext("2d"),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,col);g.addColorStop(1,"rgba(0,0,0,0)");x.fillStyle=g;x.fillRect(0,0,64,64);return brillos[col]=c}
const luzEn=(x,cx,cy,r,col,a=1)=>{x.globalCompositeOperation="lighter";x.globalAlpha=a;x.drawImage(brillo(col),cx-r,cy-r,r*2,r*2);x.globalAlpha=1;x.globalCompositeOperation="source-over"};
const fondos=[];
const onda=(i,s,am)=>am*(Math.sin(i*2*Math.PI*2+s)+.6*Math.sin(i*2*Math.PI*5+s*2.1)+.35*Math.sin(i*2*Math.PI*11+s*3.7));
function fondo(z){if(fondos[z])return fondos[z];sem=77+z*31;const P=PAL[z],R=[];
  let c=lienzo(W,H),x=c.getContext("2d"),g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,P.a);g.addColorStop(.62,P.b);g.addColorStop(1,P.c);x.fillStyle=g;x.fillRect(0,0,W,H);
  if(P.f!=="cueva"){x.fillStyle="#fff";for(let i=0;i<(P.f==="espacio"?260:70);i++){x.globalAlpha=.2+az()*.7;const r=az()*1.6+.4;x.beginPath();x.arc(az()*W,az()*H*(P.f==="espacio"?1:.55),r,0,7);x.fill()}x.globalAlpha=1}
  if(P.f==="costa"){x.fillStyle="#6d3357";x.beginPath();x.moveTo(330,H);x.bezierCurveTo(480,430,560,250,620,205);x.lineTo(668,205);x.bezierCurveTo(730,260,800,430,960,H);x.fill();x.fillStyle="#8d4460";x.beginPath();x.moveTo(620,205);x.lineTo(668,205);x.lineTo(690,245);x.lineTo(655,232);x.lineTo(640,262);x.lineTo(618,230);x.lineTo(596,248);x.fill();
    g=x.createLinearGradient(0,430,0,H);g.addColorStop(0,"#d9685a");g.addColorStop(1,"#3a1f4d");x.fillStyle=g;x.fillRect(0,430,W,110);x.fillStyle="#ffc08a";x.globalAlpha=.5;for(let i=0;i<40;i++)x.fillRect(az()*W,434+az()*90,20+az()*60,1.6);x.globalAlpha=1}
  if(P.f==="espacio"){for(const[a,b,r,k]of[[640,170,190,"#7a2f86"],[250,380,230,"#253a8e"],[860,430,170,"#8e2f4a"]]){g=x.createRadialGradient(a,b,0,a,b,r);g.addColorStop(0,k+"66");g.addColorStop(1,k+"00");x.fillStyle=g;x.fillRect(0,0,W,H)}
    g=x.createLinearGradient(150,60,290,200);g.addColorStop(0,"#ffcf8a");g.addColorStop(1,"#7a2d3e");x.fillStyle=g;x.beginPath();x.arc(215,130,62,0,7);x.fill();x.strokeStyle="#ffe0ab";x.globalAlpha=.7;x.lineWidth=7;x.beginPath();x.ellipse(215,130,108,20,-.3,-.35,Math.PI+.35);x.stroke();x.globalAlpha=1}
  R.push(c);
  P.l.forEach((col,i)=>{c=lienzo(W*2,H);x=c.getContext("2d");x.fillStyle=col;const base=[395,450,500][i],am=[26,20,12][i];
    if(P.f==="nubes"){for(let k=0;k<26;k++){const cx=k/26*W*2,cy=base+20+az()*30,r=50+az()*50-i*8;for(const d of[-W*2,0,W*2]){x.beginPath();x.arc(cx+d,cy,r,0,7);x.fill()}}x.fillRect(0,base+30,W*2,H)}
    else if(P.f==="espacio"){for(let k=0;k<9+i*3;k++){const cx=az()*W*2,cy=i===2?(az()<.5?az()*40:H-az()*40):60+az()*(H-120),r=(8+az()*16)*(1+i*.6);for(const d of[-W*2,0,W*2]){x.beginPath();for(let q=0;q<9;q++){const a=q/9*6.28,rr=r*(.75+.25*Math.sin(q*5+k));x.lineTo(cx+d+Math.cos(a)*rr,cy+Math.sin(a)*rr)}x.fill()}}}
    else{x.beginPath();x.moveTo(0,H);for(let q=0;q<=W*2;q+=8)x.lineTo(q,base-onda(q/(W*2),i*2+1,am));x.lineTo(W*2,H);x.fill();
      if(P.f==="cueva"){x.beginPath();x.moveTo(0,0);for(let q=0;q<=W*2;q+=8)x.lineTo(q,[105,64,30][i]+onda(q/(W*2),i*3+2,am));x.lineTo(W*2,0);x.fill();for(let k=0;k<16;k++){const cx=(k+az()*.7)/16*W*2+20,h=60+az()*70-i*12,w=13+az()*10;for(const d of[0]){x.beginPath();x.moveTo(cx-w+d,[95,52,18][i]);x.lineTo(cx+d,[95,52,18][i]+h);x.lineTo(cx+w+d,[95,52,18][i]);x.fill()}}}
      if(P.f==="costa"&&i===2)for(let k=0;k<9;k++){const cx=(k+.2+az()*.5)/9*W*2,cy=505,s=.8+az()*.6;x.save();x.translate(cx,cy);x.scale(s,s);x.lineWidth=8;x.strokeStyle=col;x.beginPath();x.moveTo(0,20);x.quadraticCurveTo(10,-30,2,-74);x.stroke();for(const a of[-2.7,-2.1,-1.5,-.9,-.3]){x.beginPath();x.moveTo(2,-74);x.quadraticCurveTo(2+Math.cos(a)*34,-88+Math.sin(a)*20,2+Math.cos(a)*56,-62+Math.sin(a)*22);x.quadraticCurveTo(2+Math.cos(a)*28,-74+Math.sin(a)*14,2,-74);x.fill()}x.restore()}}
    R.push(c)});
  return fondos[z]=R}
function pio(x,G,t){const p=G.p;if(p.inv>0&&p.dash<=0&&Math.floor(t*18)%2)return;x.save();x.translate(p.x,p.y);
  x.rotate(Math.max(-.45,Math.min(.45,p.vy/800)));if(p.dash>0){luzEn(x,0,0,70,"#ffb02e",.9);x.scale(1.25,.8)}else luzEn(x,0,0,46,"#ffb02e",.35);
  const al=Math.sin(t*22)*.9;
  x.fillStyle="#c98a00";x.beginPath();x.moveTo(-14,0);x.lineTo(-36,-8);x.lineTo(-33,2);x.lineTo(-37,9);x.closePath();x.fill();
  x.fillStyle="#ffd02e";x.beginPath();x.ellipse(0,2,20,15,0,0,7);x.fill();x.beginPath();x.arc(13,-7,12,0,7);x.fill();
  x.fillStyle="#f0ac00";x.beginPath();x.ellipse(-1,8,16,8,.1,0,7);x.fill();
  x.fillStyle="#7a3b16";x.fillRect(3,-13,20,4);x.fillStyle="#8ff0ff";x.beginPath();x.arc(17,-9,6,0,7);x.fill();x.lineWidth=2.4;x.strokeStyle="#7a3b16";x.stroke();x.fillStyle="#23160f";x.beginPath();x.arc(19,-9,2.4,0,7);x.fill();
  x.fillStyle="#ff7a1a";x.beginPath();x.moveTo(23,-8);x.lineTo(35,-3);x.lineTo(23,1);x.fill();
  x.fillStyle="#d63a16";x.beginPath();x.moveTo(4,3);x.quadraticCurveTo(-14,4,-30,-2+al*4);x.lineTo(-27,7+al*4);x.quadraticCurveTo(-10,10,6,7);x.fill();
  x.save();x.translate(-3,-2);x.rotate(al*.7);x.fillStyle="#ffe173";x.beginPath();x.moveTo(8,0);x.quadraticCurveTo(-4,-26,-22,-22);x.quadraticCurveTo(-18,-4,-6,4);x.fill();x.restore();x.restore()}
const PINTA={
 perro(x,e,t){luzEn(x,0,0,44,"#ff4a12",.6);const c=Math.sin(t*14+e.f)*7;x.fillStyle="#1c0b12";x.beginPath();x.ellipse(4,0,24,12,0,0,7);x.fill();x.beginPath();x.moveTo(-10,-10);x.lineTo(-32,-6);x.lineTo(-37,2);x.lineTo(-24,7);x.lineTo(-10,8);x.fill();x.beginPath();x.moveTo(-14,-9);x.lineTo(-12,-23);x.lineTo(-4,-9);x.fill();x.lineWidth=5;x.strokeStyle="#1c0b12";x.lineCap="round";x.beginPath();x.moveTo(-8,8);x.lineTo(-12-c,20);x.moveTo(18,8);x.lineTo(22+c,20);x.stroke();x.fillStyle="#ff6a1a";for(let i=0;i<4;i++){x.beginPath();x.moveTo(-6+i*9,-9);x.lineTo(4+i*9,-19-Math.sin(t*16+i)*5);x.lineTo(4+i*9,-8);x.fill()}x.fillStyle="#ffe14a";x.beginPath();x.arc(-22,-4,3,0,7);x.fill()},
 roca(x,e,t){x.rotate(e.t*.7);piedra(x,e.r)},piedra(x,e,t){x.rotate(e.t*3);piedra(x,e.r)},
 murci(x,e,t){const a=Math.sin(t*20)*13;if(e.va)luzEn(x,0,0,34,"#c13cff",.7);x.fillStyle="#2b1240";x.beginPath();x.moveTo(0,-5);x.quadraticCurveTo(-18,-20-a,-34,-4-a);x.quadraticCurveTo(-20,-3,-10,9);x.lineTo(10,9);x.quadraticCurveTo(20,-3,34,-4-a);x.quadraticCurveTo(18,-20-a,0,-5);x.fill();x.fillStyle="#43205f";x.beginPath();x.arc(0,0,11,0,7);x.moveTo(-9,-6);x.lineTo(-7,-19);x.lineTo(0,-9);x.lineTo(7,-19);x.lineTo(9,-6);x.fill();x.fillStyle="#ff5bd0";x.beginPath();x.arc(-5,-1,2.6,0,7);x.arc(4,-1,2.6,0,7);x.fill()},
 ojo(x,e,t){luzEn(x,0,0,50,"#ff3a1a",.55);x.fillStyle="#2a0d10";x.beginPath();for(let i=0;i<16;i++){const a=i/16*6.28+t*.6,r=i%2?26:33;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.fill();x.fillStyle="#ff8a2b";x.beginPath();x.ellipse(0,0,19,14,0,0,7);x.fill();x.fillStyle="#ffe58a";x.beginPath();x.ellipse(-3,0,11,9,0,0,7);x.fill();x.fillStyle="#1a0508";x.beginPath();x.ellipse(-5,0,3.4,9,0,0,7);x.fill()},
 brasa(x,e,t){const k=1+Math.sin(t*8)*.08;luzEn(x,0,0,56*k,"#ff9a1a",.8);x.fillStyle="#ff5a12";x.beginPath();for(let i=0;i<=12;i++){const a=i/12*6.28,r=19*k+Math.sin(i*3+t*10)*3;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.fill();x.fillStyle="#fff0a0";x.beginPath();x.arc(0,0,8*k,0,7);x.fill()}};
function piedra(x,r){x.fillStyle="#3b2430";x.beginPath();for(let i=0;i<9;i++){const a=i/9*6.28,q=r*(.88+.16*Math.sin(i*4.1));x.lineTo(Math.cos(a)*q,Math.sin(a)*q)}x.fill();x.strokeStyle="#ff6a1a";x.lineWidth=Math.max(1.5,r/11);x.beginPath();x.moveTo(-r*.6,-r*.2);x.lineTo(-r*.1,r*.1);x.lineTo(r*.2,-r*.4);x.moveTo(-r*.1,r*.1);x.lineTo(r*.15,r*.6);x.stroke()}
const chispas=[],textos=[];let sacude=0;
function eventos(ev,quieto){for(const e of ev){
  const n={boom:16,ay:22,luz:3,toc:3,dash:8,roce:4,vida:14}[e.k]||0,col={boom:"#ff8a2b",ay:"#ff3a3a",luz:"#ffe58a",toc:"#ffd9a0",dash:"#ffd02e",roce:"#8ff0ff",vida:"#7dff9a"}[e.k];
  for(let i=0;i<n&&chispas.length<240;i++){const a=Math.random()*6.28,v=40+Math.random()*(e.k==="boom"?260:130);chispas.push({x:e.x,y:e.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,d:.25+Math.random()*.4,c:col,r:2+Math.random()*4})}
  if(e.k==="roce")textos.push({x:e.x,y:e.y-26,s:"¡Por los pelos!",t:0});if(e.k==="vida")textos.push({x:e.x,y:e.y-26,s:"+1 vida",t:0});
  if(!quieto){if(e.k==="boom")sacude=Math.max(sacude,e.r/7);if(e.k==="ay")sacude=12}}}
function pinta(x,G,t,dt){const z=Math.min(G.zona,PAL.length-1),F=fondo(z);x.setTransform(1,0,0,1,0,0);x.save();
  if(dt>0&&sacude>.2){x.translate((Math.random()-.5)*sacude,(Math.random()-.5)*sacude);sacude*=Math.exp(-9*dt)}
  x.drawImage(F[0],0,0);
  if(raiz.solRobado!==false){const s=Math.min(1,G.luz/200);x.save();x.translate(760,110);luzEn(x,0,0,70+70*s,"#ffb02e",.25+s*.6);x.fillStyle="#140a22";x.beginPath();x.arc(0,0,38,0,7);x.fill();x.strokeStyle="#ffcf5a";x.lineWidth=4;x.beginPath();x.arc(0,0,38,-1.57,-1.57+6.283*s);x.stroke();x.restore()}
  for(let i=1;i<4;i++){const o=(t*[14,42,120][i-1])%(W*2);x.drawImage(F[i],-o,0);if(o>W)x.drawImage(F[i],W*2-o,0)}
  for(const c of G.luces){luzEn(x,c.x,c.y,17,"#ffd02e",.8);x.fillStyle="#fff6c0";x.save();x.translate(c.x,c.y);x.rotate(t*3);x.fillRect(-4,-4,8,8);x.restore()}
  for(const b of G.balas){luzEn(x,b.x,b.y,18,"#ffd02e",.7);x.fillStyle="#fffbe0";x.beginPath();x.ellipse(b.x,b.y,11,3.6,Math.atan2(b.vy,b.vx),0,7);x.fill()}
  for(const e of G.enem){x.save();x.translate(e.x,e.y);PINTA[e.tipo](x,e,t);x.restore();if(e.golpe>0)luzEn(x,e.x,e.y,e.r*1.7,"#ffffff",.8)}
  if(G.jefe&&raiz.pintaJefe)raiz.pintaJefe(x,G,t,luzEn);
  if(raiz.pintaAmigos)raiz.pintaAmigos(x,G,t,luzEn);
  if(G.modo!=="fin")pio(x,G,t);
  for(const b of G.malas){luzEn(x,b.x,b.y,b.r*3,"#ff2a5a",.85);x.fillStyle="#ff4f7b";x.beginPath();x.arc(b.x,b.y,b.r,0,7);x.fill();x.fillStyle="#fff";x.beginPath();x.arc(b.x,b.y,b.r*.5,0,7);x.fill()}
  x.globalCompositeOperation="lighter";for(let i=chispas.length-1;i>=0;i--){const c=chispas[i];c.t+=dt;if(c.t>c.d){chispas.splice(i,1);continue}c.x+=c.vx*dt;c.y+=c.vy*dt;x.globalAlpha=1-c.t/c.d;x.fillStyle=c.c;x.fillRect(c.x-c.r/2,c.y-c.r/2,c.r,c.r)}x.globalAlpha=1;x.globalCompositeOperation="source-over";
  x.font="700 17px 'Baloo 2',sans-serif";x.textAlign="center";for(let i=textos.length-1;i>=0;i--){const c=textos[i];c.t+=dt;if(c.t>.8){textos.splice(i,1);continue}x.globalAlpha=1-c.t/.8;x.fillStyle="#fff";x.fillText(c.s,c.x,c.y-c.t*30)}x.globalAlpha=1;
  x.restore()}
raiz.Dibujo={pinta,eventos,pio,luzEn,fondo};
})(globalThis);
// JEFE y pollitos
globalThis.pintaJefe=(x,G,t,luz)=>{const j=G.jefe,p=G.p,k=1+Math.sin(t*4)*.02;x.save();x.translate(j.x,j.y);if(j.muere>0){x.translate((Math.random()-.5)*14,(Math.random()-.5)*14);x.globalAlpha=Math.min(1,j.muere)}
  luz(x,0,0,190,["#ff5a1a","#ff2a3a","#ff2ad0"][j.fase-1],.55);
  for(let i=0;i<11;i++){const a=-2.75+i*.26,l=108+Math.sin(t*7+i*1.7)*16;x.fillStyle=i%2?"#ff6a1a":"#ffb02e";x.beginPath();x.moveTo(Math.cos(a-.17)*62,Math.sin(a-.17)*62);x.quadraticCurveTo(Math.cos(a)*88+8,Math.sin(a)*88,Math.cos(a)*l+14,Math.sin(a)*l);x.quadraticCurveTo(Math.cos(a)*78,Math.sin(a)*78,Math.cos(a+.17)*62,Math.sin(a+.17)*62);x.fill()}
  x.scale(k,k);x.fillStyle="#1d0a12";x.beginPath();x.moveTo(-20,-74);x.bezierCurveTo(70,-92,104,-10,74,48);x.bezierCurveTo(50,88,-10,86,-40,70);x.lineTo(-88,58);x.quadraticCurveTo(-104,46,-92,30);x.lineTo(-104,8);x.quadraticCurveTo(-100,-10,-70,-18);x.bezierCurveTo(-66,-52,-46,-70,-20,-74);x.fill();
  x.fillStyle="#3a121c";x.beginPath();x.moveTo(-20,-66);x.bezierCurveTo(40,-78,66,-36,52,-6);x.bezierCurveTo(20,-34,-30,-40,-62,-20);x.bezierCurveTo(-56,-48,-40,-62,-20,-66);x.fill();
  x.fillStyle="#1d0a12";for(const[a,b,c]of[[-24,-66,-52],[34,-70,48]]){x.beginPath();x.moveTo(a-14,b+6);x.quadraticCurveTo(c-8,b-34,c-22,b-58);x.quadraticCurveTo(c+22,b-36,a+20,b+4);x.fill()}
  const ab=j.cd<.5&&j.x<880?1:.35,by=22+ab*22;x.fillStyle="#ff7a1a";x.beginPath();x.moveTo(-98,24);x.lineTo(-24,24);x.quadraticCurveTo(-34,by+10,-86,by+8);x.fill();if(ab===1)luz(x,-70,34,54,"#ffd02e",.9);
  x.fillStyle="#fff0d0";for(let i=0;i<5;i++){x.beginPath();x.moveTo(-94+i*14,23);x.lineTo(-88+i*14,35);x.lineTo(-82+i*14,23);x.fill()}
  const oj=Math.atan2(p.y-j.y,p.x-j.x);luz(x,-44,-10,34,"#ffe14a",.9);x.fillStyle="#ffe14a";x.beginPath();x.moveTo(-70,-22);x.quadraticCurveTo(-40,-22,-22,-6);x.quadraticCurveTo(-46,8,-70,-22);x.fill();x.fillStyle="#1d0a12";x.beginPath();x.arc(-46+Math.cos(oj)*4,-11+Math.sin(oj)*3,4.6,0,7);x.fill();
  x.strokeStyle="#ff6a1a";x.lineWidth=3+j.fase;x.beginPath();x.moveTo(8,-40);x.lineTo(24,-12);x.lineTo(10,14);x.lineTo(34,46);x.moveTo(24,-12);x.lineTo(58,-4);if(j.fase>1){x.moveTo(10,14);x.lineTo(-22,40)}if(j.fase>2){x.moveTo(34,46);x.lineTo(64,30)}x.stroke();
  if(j.golpe>0)luz(x,0,0,110,"#ffffff",.4);x.restore()};
globalThis.pintaAmigos=(x,G,t,luz)=>{for(let i=0;i<(G.mej.pollo||0);i++){const q=Nucleo.pollito(G,i);luz(x,q.x,q.y,24,"#ffb02e",.35);x.fillStyle="#ffe173";x.beginPath();x.arc(q.x,q.y,10,0,7);x.arc(q.x+7,q.y-6,6.5,0,7);x.fill();x.fillStyle="#ff7a1a";x.beginPath();x.moveTo(q.x+12,q.y-8);x.lineTo(q.x+20,q.y-4);x.lineTo(q.x+12,q.y-2);x.fill();x.fillStyle="#23160f";x.fillRect(q.x+7,q.y-9,3,3);x.fillStyle="#f0ac00";x.beginPath();x.ellipse(q.x-3,q.y-1+Math.sin(t*24+i)*4,7,4,.4,0,7);x.fill()}};
