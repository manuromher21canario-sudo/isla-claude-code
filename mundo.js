// MUNDO: la isla y las reglas del mundo abierto. No dibuja: se puede probar sin navegador.
(function(raiz){
const {sin,cos,hypot,max,min,PI,exp,atan2,floor,abs}=Math,lim=(v,a,b)=>max(a,min(b,v)),suave=t=>{t=lim(t,0,1);return t*t*(3-2*t)};
const VOL={x:0,z:-60,r:54};
const SITIOS=[
 {id:"puerto",n:"Puerto Canario",x:110,z:475,pad:62},
 {id:"bosque",n:"Bosque de laurisilva",x:-340,z:150,pad:26},
 {id:"malpais",n:"El Malpaís",x:365,z:60,pad:50},
 {id:"faro",n:"El islote del faro",x:700,z:-360,pad:30},
 {id:"cumbre",n:"La cumbre",x:-70,z:-265,pad:28}];
const MIS={
 puerto:{t:"La carrera del puerto",quien:"Candelaria, pescadora",dice:"Atraviesa los 10 aros antes de que se acabe el tiempo y te doy el trozo de sol que cayó en mis redes."},
 bosque:{t:"Los pollitos perdidos",quien:"Yaya Guacimara",dice:"Se me han perdido 5 pollitos por el bosque. Tócalos, que te sigan, y tráelos al nido."},
 malpais:{t:"La manada",quien:"Tenesor, pastor",dice:"Las tibicenas, los perros de Guayota, guardan un trozo de sol. Son ocho. ¡Dispara!"},
 faro:{t:"El fuego del faro",quien:"Bentejuí, farero",dice:"El faro está apagado. Coge fuego del cráter del volcán y tráelo antes de que se apague. ¡No toques el agua!"},
 cumbre:{t:"Los ojos de la cumbre",quien:"Una voz en el viento",dice:"Cuatro ojos de lava vigilan la cima. Ciérralos todos."}};
function ruido(x,z){const h=(i,j)=>{let n=i*374761393+j*668265263|0;n=Math.imul(n^n>>>13,1274126177);return((n^n>>>16)>>>0)/4294967295};
 const i=floor(x),j=floor(z),u=suave(x-i),v=suave(z-j);return(h(i,j)*(1-u)+h(i+1,j)*u)*(1-v)+(h(i,j+1)*(1-u)+h(i+1,j+1)*u)*v}
function bruta(x,z){const r=hypot(x,z),a=atan2(z,x),n=ruido(x/70+9,z/70+9),R=560+42*sin(3*a+1)+26*sin(5*a+2)+50*(ruido(x/130,z/130)-.5);
 let l=(R-r)/170,h=l<0?max(-45,l*60):20*suave(l*1.3)+26*(n-.35)*suave(l)+6*(ruido(x/22,z/22)-.5)*suave(l);
 const d=hypot(x-VOL.x,z-VOL.z);h+=l>0?235*exp(-d/145)*suave(l*3):0;
 if(l>0&&d>90)h-=20*suave((d-90)/80)*suave((430-d)/200)*max(0,sin(a*10+n*3))**2;
 if(d<VOL.r+8){const k=lim(d/VOL.r,0,1),b=172+6*ruido(x/9,z/9);h=d<VOL.r?b-52*(1-k*k):h+(b-h)*suave((VOL.r+8-d)/8)}
 const di=hypot(x-700,z+360);if(di<150)h=max(h,26*suave((105-di)/80)-6+5*(ruido(x/18,z/18)-.5));
 return h}
for(const s of SITIOS)s.y=max(6,bruta(s.x,s.z));
function alto(x,z){let h=bruta(x,z);for(const s of SITIOS){const d=hypot(x-s.x,z-s.z);if(d<s.pad+34)h+=(s.y-h)*suave((s.pad+34-d)/34)}return h}
const suelo=(x,z)=>max(0,alto(x,z));
// azar repetible: la isla es siempre la misma
function azar(s){return()=>(s=(s*1664525+1013904223)>>>0)/4294967296}
const aros=(()=>{const L=[];for(let i=0;i<10;i++){const a=1.25-i*.235,r=i%2?500:455,x=cos(a)*r,z=sin(a)*r;L.push({x,z,y:suelo(x,z)+16+8*sin(i*1.7)})}
 for(let i=0;i<10;i++){const b=L[(i+1)%10],c=L[max(0,i-1)];const o=i<9?b:c;L[i].g=i<9?atan2(o.x-L[i].x,o.z-L[i].z):atan2(L[i].x-c.x,L[i].z-c.z)}return L})();
const PLUMAS=(()=>{const q=azar(99),L=[];while(L.length<50){const a=q()*2*PI,r=90+q()*450,x=cos(a)*r,z=sin(a)*r,h=alto(x,z);if(h<2||L.some(p=>hypot(p.x-x,p.z-z)<48))continue;L.push({x,z,y:h+5+(L.length%4===0?24:0)})}
 for(const[x,z,k]of[[0,-60,8],[700,-392,34],[560,-280,7],[640,-150,9],[-560,420,8]]){L.pop();L.unshift({x,z,y:suelo(x,z)+k})}return L})();
const PREMIOS=[[10,"alas","Alas de alisio: vuelas más rápido"],[20,"doble","Pipas dobles"],[30,"vida","Corazón de gofio: dos vidas más"],[40,"triple","Pipas triples"],[50,"oro","¡Pío de oro! Haces el doble de daño"]];
function nuevo(g){g=g||{};const s=SITIOS[0],M={t:0,p:{x:s.x,y:s.y+14,z:s.z+48,yaw:0,v:0,vy:0,lado:0,vida:5,max:5,inv:0,cd:0,dash:0,dashCd:0,calma:9},
 sol:new Set((g.sol||[]).filter(i=>MIS[i])),plu:new Set((g.plu||[]).filter(i=>i>=0&&i<50)),fin:!!g.fin,mis:null,balas:[],fuego:[],enem:[],jefe:null,ev:[],aviso:null,dentro:null,r:azar((Date.now()>>>0)||1),cas:s,nid:1,bT:0};
 M.p.max=M.p.vida=5+(M.plu.size>=30?2:0);return M}
const di=(M,q,t,s=6)=>{M.aviso={q,t,s};M.ev.push({k:"aviso"})};
const tiene=(M,n)=>M.plu.size>=n;
function crea(M,tipo,x,y,z,o){const e={id:M.nid++,tipo,x,y,z,hx:x,hy:y,hz:z,yaw:0,hp:{perro:3,murci:1,ojo:7}[tipo],r:{perro:4.5,murci:3.5,ojo:6}[tipo],t:M.r()*6,cd:1.5+M.r()*2,golpe:0,...o};M.enem.push(e);return e}
function duele(M){const p=M.p;if(p.inv>0||p.dash>0)return;p.vida--;p.inv=1.5;p.calma=0;M.ev.push({k:"ay",x:p.x,y:p.y,z:p.z});
 if(p.vida<=0){M.ev.push({k:"fin"});di(M,"Pío","¡Me han derribado! Vuelvo a "+M.cas.n+". No pierdo nada de lo conseguido.");falla(M,true);if(M.jefe){M.jefe=null;M.jefeT=6}M.fuego=[];M.balas=[];const s=M.cas;Object.assign(p,{x:s.x,y:s.y+16,z:s.z+48,v:0,vy:0,vida:p.max,inv:3})}}
function falla(M,callado){const m=M.mis;if(!m)return;M.mis=null;M.enem=M.enem.filter(e=>!e.mis);M.espera=4;if(!callado)M.ev.push({k:"falla"})}
function gana(M){const m=M.mis;M.mis=null;M.enem=M.enem.filter(e=>!e.mis);M.sol.add(m.id);M.ev.push({k:"sol",x:M.p.x,y:M.p.y,z:M.p.z});M.p.vida=M.p.max;
 const q=5-M.sol.size;di(M,"Trozo de sol conseguido",q?`Te ${q===1?"falta 1":"faltan "+q}. ¿Notas que hay más luz?`:"¡Los tienes todos! El volcán tiembla: vuela al cráter.",7)}
function empieza(M,id){const s=SITIOS.find(q=>q.id===id),m={id,s,t:0};M.mis=m;M.cas=s;M.ev.push({k:"mision"});di(M,MIS[id].quien,MIS[id].dice,8);
 if(id==="puerto"){m.i=0;m.queda=62}
 if(id==="bosque"){const q=azar(5);m.pol=[];for(let i=0;i<5;i++){const a=i*1.256+q()*.6,r=75+q()*60,x=s.x+cos(a)*r,z=s.z+sin(a)*r;m.pol.push({x,z,y:suelo(x,z)+1.5,sig:false,ok:false})}}
 if(id==="malpais")manada(M,s,4);
 if(id==="faro"){m.lleva=false;m.queda=0}
 if(id==="cumbre")for(let i=0;i<4;i++){const a=i*PI/2;crea(M,"ojo",s.x+cos(a)*46,s.y+26,s.z+sin(a)*46,{mis:1,a})}}
function manada(M,s,n){for(let i=0;i<n;i++){const a=i/n*2*PI+.4,x=s.x+cos(a)*58,z=s.z+sin(a)*58;crea(M,"perro",x,suelo(x,z)+3,z,{mis:1})}}
function pasoMision(M,dt){const m=M.mis,p=M.p;if(!m){
  if(M.espera>0){M.espera-=dt;return}
  for(const s of SITIOS)if(!M.sol.has(s.id)&&hypot(p.x-s.x,p.z-s.z)<20&&p.y<s.y+42){empieza(M,s.id);return}return}
 m.t+=dt;
 // entrar en otro pueblo abandona el encargo a medias: así nunca bloquea los demás
 if(m.id==="bosque"||m.id==="faro"){const o=SITIOS.find(s=>s.id!==m.id&&!M.sol.has(s.id)&&hypot(p.x-s.x,p.z-s.z)<20&&p.y<s.y+42);if(o&&!m.lleva){falla(M,true);M.espera=2.5;di(M,"Dejas el encargo a medias",`Vuelve a ${m.s.n} cuando quieras repetirlo.`,2.5);return}}
 if(m.id==="puerto"){m.queda-=dt;const a=aros[m.i];if(hypot(p.x-a.x,p.y-a.y,p.z-a.z)<11.5){m.i++;m.queda+=1;M.ev.push({k:"aro",x:a.x,y:a.y,z:a.z});if(m.i===10)return gana(M)}if(m.queda<=0){falla(M);di(M,"Candelaria, pescadora","¡Casi! Vuelve al puerto cuando quieras repetir.")}}
 if(m.id==="bosque"){let c=0;for(const q of m.pol){if(q.ok){c++;continue}if(!q.sig){if(hypot(p.x-q.x,p.y-q.y,p.z-q.z)<11){q.sig=true;q.n=m.pol.filter(k=>k.sig).length;M.ev.push({k:"pollito"})}}
   else{const L=q.n*4.5+2,tx=p.x+sin(p.yaw)*L,tz=p.z+cos(p.yaw)*L,k=1-exp(-5*dt);q.x+=(tx-q.x)*k;q.z+=(tz-q.z)*k;q.y+=(p.y-1-q.y)*k;if(hypot(q.x-m.s.x,q.z-m.s.z)<17&&q.y<m.s.y+30){q.ok=true;q.y=m.s.y+2;q.x=m.s.x+cos(q.n)*3;q.z=m.s.z+sin(q.n)*3;M.ev.push({k:"aro",x:q.x,y:q.y,z:q.z})}}}
  if(c===5)gana(M)}
 if(m.id==="malpais"&&!M.enem.some(e=>e.mis)){if(!m.dos){m.dos=1;manada(M,m.s,4);di(M,"Tenesor, pastor","¡Vienen más!",3)}else gana(M)}
 if(m.id==="cumbre"&&!M.enem.some(e=>e.mis))gana(M);
 if(m.id==="faro"){if(!m.lleva){if(hypot(p.x-VOL.x,p.z-VOL.z)<34&&p.y<142){m.lleva=true;m.queda=30;M.ev.push({k:"fuego"});di(M,"Pío","¡Tengo el fuego! Al faro, y sin tocar el agua.",4)}}
  else{m.queda-=dt;if(hypot(p.x-m.s.x,p.z-m.s.z)<20&&p.y<m.s.y+60)return gana(M);if(m.queda<=0||(p.y<3.2&&alto(p.x,p.z)<0)){m.lleva=false;M.ev.push({k:"falla"});di(M,"Pío","Se ha apagado. Toca volver al cráter a por más fuego.",5)}}}
 if(m&&M.mis&&["malpais","cumbre"].includes(m.id)&&hypot(p.x-m.s.x,p.z-m.s.z)>260){falla(M);di(M,"Misión abandonada","Vuelve al sitio cuando quieras intentarlo otra vez.")}}
const fuego=(M,x,y,z,vx,vy,vz,r=1.8)=>{if(M.fuego.length<140)M.fuego.push({x,y,z,vx,vy,vz,r,t:0})};
function apunta(M,o,v,err=0){const p=M.p,dx=p.x-o.x,dy=p.y-o.y,dz=p.z-o.z,d=hypot(dx,dy,dz)||1;fuego(M,o.x,o.y,o.z,dx/d*v+(M.r()-.5)*err,dy/d*v+(M.r()-.5)*err,dz/d*v+(M.r()-.5)*err)}
function pasoEnem(M,dt){const p=M.p;
 if((M.bT-=dt)<=0){M.bT=9;if(!M.fin&&!M.mis&&!M.jefe&&M.enem.length<4&&alto(p.x,p.z)>4){const a=M.r()*6.28,x=p.x+cos(a)*130,z=p.z+sin(a)*130;crea(M,"murci",x,suelo(x,z)+26,z)}}
 for(const e of M.enem){e.t+=dt;e.cd-=dt;e.golpe=max(0,e.golpe-dt);const dx=p.x-e.x,dy=p.y-e.y,dz=p.z-e.z,d=hypot(dx,dy,dz)||1;e.yaw=atan2(-dx,-dz);
  if(e.tipo==="murci"){if(e.cd<0){e.cd=3.2;e.va=1.3;e.v=[dx/d*52,dy/d*52,dz/d*52];if(d<90)M.ev.push({k:"chillido"})}if(e.va>0){e.va-=dt;e.x+=e.v[0]*dt;e.y+=e.v[1]*dt;e.z+=e.v[2]*dt}else{e.x+=dx/d*15*dt;e.z+=dz/d*15*dt;e.y+=(p.y+7-e.y)*dt}e.y=max(e.y,suelo(e.x,e.z)+4)}
  if(e.tipo==="perro"){const g=suelo(e.x,e.z)+3;if(e.salto){e.vy-=42*dt;e.x+=e.v[0]*dt;e.z+=e.v[1]*dt;e.y+=e.vy*dt;if(e.y<g){e.y=g;e.salto=0}}
   else{const q=hypot(dx,dz)||1,o=sin(e.t*.8+e.id)*.9,s=q>16?23:-8;e.x+=(dx/q*s+dz/q*o*14)*dt;e.z+=(dz/q*s-dx/q*o*14)*dt;e.y=suelo(e.x,e.z)+3;if(e.cd<0&&q<48){e.cd=2.4+M.r()*1.4;e.salto=1;const T=.9;e.v=[dx/T*.9,dz/T*.9];e.vy=min(40,dy/T+21*T);M.ev.push({k:"ladra"})}}}
  if(e.tipo==="ojo"){e.a+=dt*.35;const c=M.mis?.s||SITIOS[4];e.x=c.x+cos(e.a)*46;e.z=c.z+sin(e.a)*46;e.y=max(suelo(e.x,e.z)+12,c.y+26+sin(e.t)*8);if(e.cd<0&&d<150){e.cd=2.5;apunta(M,e,42,4);M.ev.push({k:"dispara"})}}
  if(d<e.r+2.2){if(p.dash>0){if(M.t-(e.dg??-9)>.5){e.dg=M.t;golpea(M,e,3)}}else duele(M)}}
 M.enem=M.enem.filter(e=>e.hp>0&&(e.mis||e.jefe||hypot(e.x-p.x,e.z-p.z)<260))}
function golpea(M,e,d){e.hp-=d*(tiene(M,50)?2:1);e.golpe=.1;M.ev.push({k:"toc",x:e.x,y:e.y,z:e.z});if(e.hp<=0)M.ev.push({k:"boom",x:e.x,y:e.y,z:e.z,r:e.r})}
function pasoJefe(M,dt){const p=M.p;let j=M.jefe;
 if(!j){if(M.fin||M.sol.size<5||M.mis)return;if(M.jefeT>0){M.jefeT-=dt;return}if(hypot(p.x-VOL.x,p.z-VOL.z)<125&&p.y>120){M.jefe={x:VOL.x,z:VOL.z,y:95,hp:150,max:150,r:27,t:0,cd:4,n:0,fase:1,golpe:0,yaw:0,muere:0};M.enem=[];M.ev.push({k:"jefe"});di(M,"Guayota","¿Quién se atreve a tocar MI sol?",5)}return}
 j.t+=dt;j.golpe=max(0,j.golpe-dt);const dx=p.x-j.x,dz=p.z-j.z,d=hypot(dx,dz)||1;let g=atan2(-dx,-dz)-j.yaw;g=atan2(sin(g),cos(g));j.yaw+=g*min(1,dt*2.5);
 if(j.muere>0){j.muere-=dt;j.y-=dt*9;if(M.r()<dt*14)M.ev.push({k:"boom",x:j.x+(M.r()-.5)*50,y:j.y+(M.r()-.5)*50,z:j.z+(M.r()-.5)*50,r:9});if(j.muere<=0){M.jefe=null;M.fin=true;M.ev.push({k:"gana"})}return}
 j.y+=(208+sin(j.t*.7)*8-j.y)*min(1,dt*.9);
 if(d>330){M.jefe=null;M.jefeT=3;M.fuego=[];di(M,"Guayota","Eso, huye. Aquí te espero.",4);return}
 const f=j.hp>100?1:j.hp>50?2:3;if(f!==j.fase){j.fase=f;j.cd=2;M.fuego=[];p.vida=min(p.max,p.vida+1);M.ev.push({k:"rugido"})}
 j.cd-=dt;if(j.cd<=0){const a=j.n++%(j.fase+1),b={x:j.x-sin(j.yaw)*26,y:j.y-6,z:j.z-cos(j.yaw)*26};
  if(a===0){for(let i=-1;i<=1;i++){const q=atan2(p.x-b.x,p.z-b.z)+i*.22,D=hypot(p.x-b.x,p.z-b.z)||1,v=52,T=D/v;fuego(M,b.x,b.y,b.z,sin(q)*v,(p.y-b.y)/T,cos(q)*v,3)}j.cd=2}
  else if(a===1){const alt=p.y;for(let i=0;i<22;i++){const q=i/22*2*PI;fuego(M,j.x+sin(q)*30,alt,j.z+cos(q)*30,sin(q)*34,0,cos(q)*34,2.6)}j.cd=2.8}
  else if(a===2){for(let i=0;i<3;i++)crea(M,"murci",j.x+(i-1)*30,j.y+30,j.z,{jefe:1,cd:1+i*.5});j.cd=3}
  else{for(let i=0;i<5;i++)apunta(M,b,46+i*7,10);j.cd=2}
  M.ev.push({k:"dispara"})}
 if(hypot(p.x-j.x,p.y-j.y,p.z-j.z)<j.r+2){if(p.dash>0){if(M.t-(j.dg??-9)>.5){j.dg=M.t;hiere(M,5);p.dash=0;p.v=-90;p.inv=max(p.inv,1)}}else duele(M)}}
function hiere(M,d){const j=M.jefe;if(!j||j.muere>0||j.y<170)return;j.hp-=d*(tiene(M,50)?2:1);j.golpe=.1;M.ev.push({k:"toc",x:j.x-sin(j.yaw)*24,y:j.y,z:j.z-cos(j.yaw)*24});if(j.hp<=0){j.hp=0;j.muere=4;M.fuego=[];M.enem=[];M.ev.push({k:"rugido"})}}
function blanco(M){const p=M.p,fx=-sin(p.yaw),fz=-cos(p.yaw);let b=null,m=1e9;const L=[...M.enem];if(M.jefe&&!M.jefe.muere)L.push(M.jefe);
 for(const e of L){const dx=e.x-p.x,dy=e.y-p.y,dz=e.z-p.z,d=hypot(dx,dy,dz)||1,c=(dx*fx+dz*fz)/d;if(d<170&&c>.55){const q=d*(2-c);if(q<m){m=q;b=e}}}return b}
function paso(M,i,dt){const p=M.p;M.t+=dt;if(M.aviso&&(M.aviso.s-=dt)<=0)M.aviso=null;
 p.inv=max(0,p.inv-dt);p.dashCd=max(0,p.dashCd-dt);p.calma+=dt;if(p.calma>9&&p.vida<p.max){p.vida++;p.calma=5}
 const vm=tiene(M,10)?58:46;if(i.dash&&p.dashCd<=0){p.dash=.35;p.dashCd=1.4;M.ev.push({k:"dash"})}
 p.lado+=((i.x||0)-p.lado)*min(1,dt*7);p.yaw-=p.lado*2*dt;
 const meta=(i.y||0)>=0?(i.y||0)*vm:(i.y||0)*14;p.v+=(meta-p.v)*min(1,dt*(meta>p.v?1.7:1.3));if(p.dash>0){p.dash-=dt;p.v=130;if(p.dash<=0)p.v=vm}
 p.vy+=((i.s||0)*32-p.vy)*min(1,dt*5);
 p.x-=sin(p.yaw)*p.v*dt;p.z-=cos(p.yaw)*p.v*dt;p.y+=p.vy*dt;
 const g=suelo(p.x,p.z)+2.4;if(p.y<g){p.y=g;p.vy=max(0,p.vy)}p.y=min(p.y,320);
 const R=hypot(p.x,p.z);if(R>1050){p.x*=1050/R;p.z*=1050/R;if(!M.lejos){M.lejos=1;di(M,"Pío","Más allá solo hay mar. Mejor doy la vuelta.",4)}}else if(R<1000)M.lejos=0;
 // disparo con ayuda para apuntar
 p.cd-=dt;if(i.fuego&&p.cd<=0){p.cd=.2;const b=blanco(M),o={x:p.x-sin(p.yaw)*3,y:p.y,z:p.z-cos(p.yaw)*3},n=tiene(M,40)?3:tiene(M,20)?2:1;let dx=-sin(p.yaw),dy=0,dz=-cos(p.yaw);if(b){dx=b.x-o.x;dy=b.y-o.y;dz=b.z-o.z;const d=hypot(dx,dy,dz)||1;dx/=d;dy/=d;dz/=d}
  for(let k=0;k<n;k++){const s=(k-(n-1)/2)*1.6;M.balas.push({x:o.x+cos(p.yaw)*s,y:o.y,z:o.z-sin(p.yaw)*s,vx:dx*165,vy:dy*165,vz:dz*165,t:0})}M.ev.push({k:"pio"})}
 for(const b of M.balas){b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;const j=M.jefe;
  if(j&&!j.muere&&hypot(b.x-j.x,b.y-j.y,b.z-j.z)<j.r){hiere(M,1);b.t=9;continue}
  for(const e of M.enem)if(e.hp>0&&hypot(b.x-e.x,b.y-e.y,b.z-e.z)<e.r+1.5){golpea(M,e,1);b.t=9;break}
  if(b.y<suelo(b.x,b.z))b.t=9}M.balas=M.balas.filter(b=>b.t<1.3);
 pasoMision(M,dt);pasoEnem(M,dt);pasoJefe(M,dt);
 for(const b of M.fuego){b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;if(p.inv<=0&&p.dash<=0&&hypot(b.x-p.x,b.y-p.y,b.z-p.z)<b.r+1.5){b.t=9;duele(M);break}if(!M.jefe&&b.y<suelo(b.x,b.z))b.t=9}M.fuego=M.fuego.filter(b=>b.t<6);
 for(let k=0;k<50;k++)if(!M.plu.has(k)){const q=PLUMAS[k];if(hypot(p.x-q.x,p.y-q.y,p.z-q.z)<7.5){M.plu.add(k);M.ev.push({k:"pluma",x:q.x,y:q.y,z:q.z});const r=PREMIOS.find(w=>w[0]===M.plu.size);if(r){if(r[1]==="vida"){p.max+=2;p.vida=p.max}M.ev.push({k:"premio"});di(M,r[0]+" plumas",r[2],5)}}}
 for(const s of SITIOS)if(hypot(p.x-s.x,p.z-s.z)<75){if(M.dentro!==s.id){M.dentro=s.id;M.cas=s;M.ev.push({k:"sitio",n:s.n})}}}
// a dónde ir ahora
function objetivo(M){const p=M.p,m=M.mis;if(M.jefe)return null;if(m){if(m.id==="puerto"){const a=aros[m.i];return{...a,n:`Aro ${m.i+1} de 10`}}
  if(m.id==="faro"&&!m.lleva)return{x:VOL.x,z:VOL.z,y:128,n:"Fuego del cráter"};if(m.id==="faro")return{x:m.s.x,z:m.s.z,y:m.s.y+20,n:"El faro"};
  if(m.id==="bosque"){const f=m.pol.filter(q=>!q.sig&&!q.ok).sort((a,b)=>hypot(a.x-p.x,a.z-p.z)-hypot(b.x-p.x,b.z-p.z))[0];return f?{...f,n:"Pollito"}:{x:m.s.x,z:m.s.z,y:m.s.y+6,n:"El nido"}}
  const e=M.enem.filter(e=>e.mis)[0];return e?{x:e.x,y:e.y,z:e.z,n:"Enemigo"}:null}
 if(M.fin)return null;if(M.sol.size===5)return{x:VOL.x,z:VOL.z,y:190,n:"Guayota, en el cráter"};
 const s=SITIOS.filter(s=>!M.sol.has(s.id)).sort((a,b)=>hypot(a.x-p.x,a.z-p.z)-hypot(b.x-p.x,b.z-p.z))[0];return{x:s.x,z:s.z,y:s.y+12,n:s.n}}
raiz.Mundo={VOL,SITIOS,MIS,PLUMAS,PREMIOS,aros,alto,suelo,ruido,azar,nuevo,paso,objetivo,empieza,crea};
})(globalThis);
