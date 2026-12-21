// ESCENA: dibuja el mundo en 3D. Todo hecho con código, sin modelos ni imágenes de fuera.
(function(raiz){
const T=raiz.THREE,W=raiz.Mundo,C=h=>new T.Color(h),V=(x,y,z)=>new T.Vector3(x,y,z);
// junta piezas de colores en una sola malla (así el portátil trabaja menos)
function modelo(ps){const p=[],n=[],c=[];const o=new T.Object3D();for(const q of ps){let g=q.g.index?q.g.toNonIndexed():q.g.clone();o.position.set(...(q.p||[0,0,0]));o.rotation.set(...(q.r||[0,0,0]));const s=q.s||1;Array.isArray(s)?o.scale.set(...s):o.scale.setScalar(s);o.updateMatrix();g.applyMatrix4(o.matrix);g.computeVertexNormals();const k=C(q.c);p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);for(let i=0;i<g.attributes.position.count;i++)c.push(k.r,k.g,k.b)}
 const g=new T.BufferGeometry();g.setAttribute("position",new T.Float32BufferAttribute(p,3));g.setAttribute("normal",new T.Float32BufferAttribute(n,3));g.setAttribute("color",new T.Float32BufferAttribute(c,3));return g}
const caja=(x,y,z)=>new T.BoxGeometry(x,y,z),bola=(r,d=1)=>new T.IcosahedronGeometry(r,d),cono=(r,h,l=6)=>new T.ConeGeometry(r,h,l),tubo=(a,b,h,l=7)=>new T.CylinderGeometry(a,b,h,l);
const mat=()=>new T.MeshLambertMaterial({vertexColors:true,flatShading:true}),luzM=(c,o=1)=>new T.MeshBasicMaterial({color:c,transparent:o<1,opacity:o,depthWrite:o>=1,fog:o>=1,side:o<1?T.DoubleSide:T.FrontSide});
const CIELO=[{a:"#241542",b:"#d9705a",n:"#c9685c",luz:"#ff9c74",am:"#8b7bc4",su:"#4b3050",mar:"#2c3f73"},{a:"#2f7fd0",b:"#ffe0b0",n:"#f3d9b4",luz:"#fff0cf",am:"#bfe2ff",su:"#8b7a58",mar:"#1596b0"}];
function crear(lienzo){
 const S={},escena=S.escena=new T.Scene(),cam=S.cam=new T.PerspectiveCamera(62,16/9,1,2600);escena.fog=new T.Fog(0,260,1150);escena.background=C(0);
 if(lienzo){S.r=new T.WebGLRenderer({canvas:lienzo,antialias:false,powerPreference:"high-performance"});S.pr=Math.min(1,raiz.devicePixelRatio||1);S.r.setPixelRatio(S.pr)}
 const amb=new T.HemisphereLight(0,0,2.6),sol=new T.DirectionalLight(0,3);sol.position.set(-.55,.75,.45);escena.add(amb,sol);
 // cielo
 const cg=new T.SphereGeometry(2300,20,12),cp=cg.attributes.position,cc=new Float32Array(cp.count*3);cg.setAttribute("color",new T.BufferAttribute(cc,3));const cielo=new T.Mesh(cg,new T.MeshBasicMaterial({vertexColors:true,side:T.BackSide,fog:false,depthWrite:false}));cielo.renderOrder=-2;escena.add(cielo);
 const disco=new T.Group(),nucleo=new T.Mesh(new T.CircleGeometry(120,28),luzM("#170c26")),corona=new T.Mesh(new T.RingGeometry(120,136,36),luzM("#ffcf5a",.95));nucleo.material.fog=false;disco.add(nucleo,corona);disco.position.set(-1050,820,-1500);disco.lookAt(0,0,0);escena.add(disco);
 // mar y tierra
 const mar=new T.Mesh(new T.PlaneGeometry(5200,5200),new T.MeshLambertMaterial());mar.rotation.x=-Math.PI/2;escena.add(mar);
 {const N=150,L=1320,g=new T.PlaneGeometry(L+300,L,N+34,N).toNonIndexed();g.rotateX(-Math.PI/2);g.translate(100,0,0);const p=g.attributes.position,c=new Float32Array(p.count*3),idx=[];const H=[];for(let i=0;i<p.count;i++){H[i]=W.alto(p.getX(i),p.getZ(i));p.setY(i,H[i])}
  const k={are:C("#efcf8f"),ver:C("#7d9a3c"),bos:C("#3c6b34"),sec:C("#b08a4a"),roc:C("#8a5238"),cum:C("#5b3a3a"),lav:C("#33262e"),nie:C("#fff4ea"),fue:C("#ff5a12"),pie:C("#c9a878")};
  for(let i=0;i<p.count;i+=3){const x=(p.getX(i)+p.getX(i+1)+p.getX(i+2))/3,z=(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3,h=(H[i]+H[i+1]+H[i+2])/3,e=Math.max(H[i],H[i+1],H[i+2])-Math.min(H[i],H[i+1],H[i+2]),n=W.ruido(x/40,z/40),d=Math.hypot(x-W.VOL.x,z-W.VOL.z);
   let q=h<5?k.are:x<-60&&h<95&&n+(-x)/900>.45?k.bos:h<60?(n>.55?k.sec:k.ver):h<105?(n>.5?k.roc:k.sec):h<150?k.roc:k.cum;
   if(h>158&&d>58&&n>.38)q=k.nie;if(Math.hypot(x-365,z-60)<150&&h>5)q=n>.42?k.lav:k.cum;if(d<50)q=d<33?k.fue:k.lav;if(e>17&&d>70&&q!==k.nie&&h>12)q=k.roc;for(const s of W.SITIOS)if(Math.hypot(x-s.x,z-s.z)<s.pad*.62&&s.id!=="bosque")q=k.pie;
   const t=.9+W.ruido(x/7,z/7)*.2;for(let j=0;j<3;j++){c[(i+j)*3]=q.r*t;c[(i+j)*3+1]=q.g*t;c[(i+j)*3+2]=q.b*t}}
  // quita el fondo del mar que nunca se ve
  const pp=[],cc2=[];for(let i=0;i<p.count;i+=3)if(Math.max(H[i],H[i+1],H[i+2])>-9)for(let j=0;j<3;j++){pp.push(p.getX(i+j),p.getY(i+j),p.getZ(i+j));cc2.push(c[(i+j)*3],c[(i+j)*3+1],c[(i+j)*3+2])}
  const t=new T.BufferGeometry();t.setAttribute("position",new T.Float32BufferAttribute(pp,3));t.setAttribute("color",new T.Float32BufferAttribute(cc2,3));t.computeVertexNormals();escena.add(new T.Mesh(t,mat()))}
 // cosas repetidas
 const q=W.azar(31),o=new T.Object3D();
 function siembra(g,lista){const m=new T.InstancedMesh(g,mat(),lista.length);m.frustumCulled=false;lista.forEach((a,i)=>{o.position.set(a[0],a[1],a[2]);o.rotation.set(0,a[4]||0,0);o.scale.setScalar(a[3]||1);o.updateMatrix();m.setMatrixAt(i,o.matrix)});escena.add(m);return m}
 const hojas=[];for(let i=0;i<7;i++)hojas.push({g:cono(1.3,9,3),c:i%2?"#4f8a35":"#3b7430",p:[Math.cos(i*.9)*4,13.4,Math.sin(i*.9)*4],r:[0,-i*.9,-1.9]});
 const palma=modelo([{g:tubo(.5,.9,14,6),c:"#8a5a34",p:[0,7,0]},...hojas]),laurel=modelo([{g:tubo(.6,1,7,5),c:"#5b3c28",p:[0,3,0]},{g:bola(4.6,0),c:"#2f6a35",p:[0,9,0]},{g:bola(3.4,0),c:"#3f8040",p:[2.4,12,1]}]),
  cardon=modelo([0,1,2,3,4].map(i=>({g:tubo(.6,.7,5+i,5),c:i%2?"#6f8f4a":"#5d7d40",p:[Math.cos(i*1.26)*1.5,2.6,Math.sin(i*1.26)*1.5]}))),
  casa=modelo([{g:caja(11,8,9),c:"#fff7e6",p:[0,3,0]},{g:cono(8.9,5,4),c:"#c8492a",p:[0,9.4,0],r:[0,Math.PI/4,0],s:[1,1,.86]},{g:caja(2.2,4.4,.4),c:"#1d7a8c",p:[0,1.6,4.6]},{g:caja(1.8,1.8,.4),c:"#ffcf5a",p:[-3.4,4,4.6]},{g:caja(1.8,1.8,.4),c:"#ffcf5a",p:[3.4,4,4.6]}]),
  drago=modelo([{g:tubo(2.4,3.6,14,8),c:"#9a7355",p:[0,7,0]},...[0,1,2,3,4,5].map(i=>({g:tubo(.8,1.4,10,5),c:"#a98263",p:[Math.cos(i*1.05)*4,16,Math.sin(i*1.05)*4],r:[Math.sin(i*1.05)*.7,0,-Math.cos(i*1.05)*.7]})),{g:bola(12,1),c:"#4c8347",p:[0,22,0],s:[1,.36,1]}]);
 const L={pal:[],lau:[],car:[]};for(let i=0;i<5200;i++){const a=q()*6.28,r=60+q()*510,x=Math.cos(a)*r,z=Math.sin(a)*r,h=W.alto(x,z),n=W.ruido(x/40,z/40);if(h<2.5||W.SITIOS.some(s=>Math.hypot(x-s.x,z-s.z)<s.pad*.8))continue;const e=.75+q()*.6,m=[x,h-.5,z,e,q()*6];if(h<17&&L.pal.length<130)L.pal.push(m);else if(x<-60&&h<95&&n-x/900>.45){if(L.lau.length<380)L.lau.push(m)}else if(h<80&&L.car.length<150&&Math.hypot(x-365,z-60)>150)L.car.push(m)}
 siembra(palma,L.pal);siembra(laurel,L.lau);siembra(cardon,L.car);
 const casas=[],pon=(s,n,r0)=>{for(let i=0;i<n;i++){const a=i/n*6.28+q()*.3,r=r0+q()*12,x=s.x+Math.cos(a)*r,z=s.z+Math.sin(a)*r;casas.push([x,W.suelo(x,z),z,.85+q()*.4,Math.atan2(s.x-x,s.z-z)])}};pon(W.SITIOS[0],13,42);pon(W.SITIOS[2],6,40);pon(W.SITIOS[1],5,30);siembra(casa,casas);
 const fijo=(g,x,y,z,s=1)=>{const m=new T.Mesh(g,mat());m.position.set(x,y,z);m.scale.setScalar(s);escena.add(m);return m};
 const b=W.SITIOS[1];fijo(drago,b.x-15,b.y-1,b.z-12,1.35);
 const f=W.SITIOS[3];fijo(modelo([0,1,2,3].map(i=>({g:tubo(5.2-i*.7,5.9-i*.7,11,12),c:i%2?"#d8432a":"#fff4e2",p:[0,5.5+i*11,0]})).concat([{g:tubo(4.6,4.6,1.2,12),c:"#4a2b2b",p:[0,44.6,0]},{g:cono(4.4,5,12),c:"#4a2b2b",p:[0,53,0]}])),f.x-14,f.y-1,f.z-12);
 const llama=S.llama=new T.Mesh(bola(3,1),luzM("#4a3a55"));llama.position.set(f.x-14,f.y+46.5,f.z-12);escena.add(llama);const haz=new T.Mesh(new T.ConeGeometry(34,240,14,1,true).rotateX(Math.PI/2).translate(0,0,120).rotateX(0),luzM("#ffe58a",.13));haz.geometry.scale(1,.35,1);haz.rotation.order="YXZ";haz.position.copy(llama.position);haz.visible=false;escena.add(haz);
 const pu=W.SITIOS[0],barco=modelo([{g:caja(5,2.4,14),c:"#d8432a",p:[0,.6,0]},{g:caja(5.4,.7,14.6),c:"#fff4e2",p:[0,2,0]},{g:tubo(.25,.3,13,5),c:"#7a5536",p:[0,8,0]},{g:cono(5,10,3),c:"#fff4e2",p:[0,9,2.5],s:[.12,1,.8]}]);S.barcos=[[150,640],[60,662],[215,628],[-560,430],[640,250]].map(([x,z],i)=>{const m=fijo(barco,x,0,z);m.rotation.y=i*1.3;return m});
 const nub=[];for(let i=0;i<16;i++){const a=q()*6.28,r=250+q()*650;nub.push([Math.cos(a)*r,235+q()*120,Math.sin(a)*r,2+q()*2.6,q()*6])}const nubes=siembra(modelo([{g:bola(9,1),c:"#ffffff",s:[1.7,.55,1]},{g:bola(7,1),c:"#ffffff",p:[11,1,2],s:[1.3,.6,1]},{g:bola(6,1),c:"#ffffff",p:[-11,-.5,-2],s:[1.3,.55,1]}]),nub);
 const lava=new T.Mesh(new T.CircleGeometry(35,24).rotateX(-Math.PI/2),luzM("#ff7a1a"));lava.position.set(0,W.alto(0,-60)+3,-60);escena.add(lava);
 const humo=[];for(let i=0;i<7;i++){const m=new T.Mesh(bola(11,1),luzM("#5d4058",.5));m.material.fog=true;escena.add(m);humo.push(m)}
 // Pío
 const pio=S.pio=new T.Group(),am="#ffd02e",cu=new T.Mesh(modelo([{g:bola(1.35,1),c:am,s:[.92,.88,1.3]},{g:bola(.95,1),c:"#ffda4a",p:[0,.75,-1.3]},{g:bola(1.05,1),c:"#fff0b0",p:[0,-.42,-.25],s:[.8,.75,1.05]},{g:cono(.36,1,5),c:"#ff7a1a",p:[0,.62,-2.55],r:[-Math.PI/2,0,0]},{g:caja(1.95,.26,1.7),c:"#7a3b16",p:[0,.98,-1.3]},{g:bola(.36,1),c:"#8ff0ff",p:[.62,.95,-1.85]},{g:bola(.36,1),c:"#8ff0ff",p:[-.62,.95,-1.85]},{g:bola(.17,0),c:"#1d120c",p:[.7,.95,-2.13]},{g:bola(.17,0),c:"#1d120c",p:[-.7,.95,-2.13]},{g:caja(1.5,.16,1.9),c:"#e0a400",p:[0,.15,2.1],r:[.2,0,0]},{g:caja(1.7,.42,.6),c:"#d63a16",p:[0,.1,-.95]},{g:caja(.5,.14,2.2),c:"#d63a16",p:[.45,.55,.6],r:[.15,.2,0]}]),mat());pio.add(cu);
 const alaG=modelo([{g:caja(2.5,.18,1.5),c:"#ffc400",p:[1.25,0,0]},{g:caja(1.5,.14,1),c:"#ffe173",p:[2.9,0,.25]}]),al=[1,-1].map(s=>{const g=new T.Group(),m=new T.Mesh(alaG,mat());if(s<0)m.rotation.y=Math.PI;g.position.set(s*.85,.35,0);g.add(m);pio.add(g);return g});escena.add(pio);
 const estela=new T.Mesh(cono(1.5,9,8),luzM("#ffb02e",.55));estela.rotation.x=Math.PI/2;estela.position.z=6;pio.add(estela);const antorcha=new T.Mesh(bola(1.1,1),luzM("#ff8a1a"));antorcha.position.set(0,-1.9,-.6);pio.add(antorcha);
 const sombra=new T.Mesh(new T.CircleGeometry(1.8,14).rotateX(-Math.PI/2),luzM("#120a18",.38));escena.add(sombra);
 // montones que se mueven
 const pila=(g,m,n)=>{const k=new T.InstancedMesh(g,m,n);k.frustumCulled=false;k.count=0;escena.add(k);return k};
 const plumas=pila(modelo([{g:cono(1,5,4),c:"#ffd02e",s:[1,1,.35]},{g:cono(1,1.6,4),c:"#fff3c0",p:[0,-3,0],r:[Math.PI,0,0],s:[1,1,.35]}]),new T.MeshBasicMaterial({vertexColors:true}),50),balas=pila(bola(.75,0),luzM("#fff3a0"),70),fue=pila(bola(1,1),luzM("#ff3d6e"),140),aros=pila(new T.TorusGeometry(10,.9,6,24),new T.MeshBasicMaterial(),10),pollos=pila(modelo([{g:bola(1.1,1),c:"#ffe173"},{g:bola(.75,1),c:"#ffe98f",p:[0,1,-.7]},{g:cono(.25,.7,4),c:"#ff7a1a",p:[0,.9,-1.6],r:[-Math.PI/2,0,0]}]),mat(),5),chis=pila(caja(1,1,1),new T.MeshBasicMaterial(),160);
 const perroG=modelo([{g:caja(2.6,2.6,6),c:"#2a1420"},{g:caja(2.2,2.3,2.6),c:"#351a28",p:[0,1.5,-3.9]},{g:caja(1.3,1.1,1.7),c:"#1d0d16",p:[0,1,-5.6]},{g:cono(.6,1.7,4),c:"#2a1420",p:[.75,3.2,-3.6]},{g:cono(.6,1.7,4),c:"#2a1420",p:[-.75,3.2,-3.6]},{g:caja(.45,.4,.2),c:"#ffe14a",p:[.6,1.9,-5.25]},{g:caja(.45,.4,.2),c:"#ffe14a",p:[-.6,1.9,-5.25]},...[0,1,2,3].map(i=>({g:cono(.9,2.4,4),c:i%2?"#ff6a1a":"#ffb02e",p:[0,2.2,-2+i*1.5]})),...[[1,-2],[-1,-2],[1,2],[-1,2]].map(([a,c])=>({g:caja(.8,2.4,.8),c:"#1d0d16",p:[a,-2,c]})),{g:cono(.7,3.4,4),c:"#ff6a1a",p:[0,1.6,4],r:[1,0,0]}]),
  murG=modelo([{g:bola(1.5,1),c:"#5a2f86"},{g:cono(.5,1.5,4),c:"#5a2f86",p:[.7,1.6,0]},{g:cono(.5,1.5,4),c:"#5a2f86",p:[-.7,1.6,0]},{g:caja(4.4,.2,2.2),c:"#3a1c5a",p:[3,.4,0],r:[0,0,.3]},{g:caja(4.4,.2,2.2),c:"#3a1c5a",p:[-3,.4,0],r:[0,0,-.3]},{g:bola(.32,0),c:"#ff5bd0",p:[.55,.3,-1.3]},{g:bola(.32,0),c:"#ff5bd0",p:[-.55,.3,-1.3]}]),
  ojoG=modelo([{g:bola(4.6,1),c:"#3a1218"},...[0,1,2,3,4,5,6,7].map(i=>({g:cono(1.1,3.6,4),c:"#7a2414",p:[Math.cos(i*.785)*5,Math.sin(i*.785)*5,0],r:[0,0,i*.785-Math.PI/2]})),{g:bola(3.4,1),c:"#ffb02e",p:[0,0,-2.1]},{g:bola(1.4,1),c:"#1d0a12",p:[0,0,-4.8],s:[.55,1.5,.6]}]);
 const ene={perro:pila(perroG,mat(),12),murci:pila(murG,mat(),14),ojo:pila(ojoG,mat(),6)};
 // Guayota
 const jefe=new T.Group();jefe.add(new T.Mesh(modelo([{g:bola(24,1),c:"#2a1018",s:[1,1.05,.95]},{g:caja(24,13,18),c:"#351520",p:[0,-7,-19]},{g:caja(22,5,16),c:"#1d0a12",p:[0,-20,-18]},{g:caja(20,5,15),c:"#ff7a1a",p:[0,-15.6,-18]},...[-8,-4,0,4,8].map(x=>({g:cono(1.7,5,4),c:"#fff0d0",p:[x,-15.5,-26.6],r:[Math.PI,0,0]})),{g:cono(6,26,5),c:"#1d0a12",p:[15,25,4],r:[0,0,-.35]},{g:cono(6,26,5),c:"#1d0a12",p:[-15,25,4],r:[0,0,.35]},{g:caja(9,4,3),c:"#ffe14a",p:[10,5,-22],r:[0,0,.35]},{g:caja(9,4,3),c:"#ffe14a",p:[-10,5,-22],r:[0,0,-.35]},{g:caja(2.4,4.6,3.4),c:"#1d0a12",p:[8,4.6,-22.4]},{g:caja(2.4,4.6,3.4),c:"#1d0a12",p:[-8,4.6,-22.4]},...[0,1,2,3,4,5,6,7,8].map(i=>({g:cono(5,24+i%3*7,5),c:i%2?"#ff6a1a":"#ffb02e",p:[Math.cos(i*.4-.05)*19,14+Math.sin(i*.4-.05)*15,10],r:[.5,0,i*.4-1.6]}))]),mat()));jefe.visible=false;escena.add(jefe);
 // columnas de luz de las misiones
 const hac={};for(const s of W.SITIOS){const m=new T.Mesh(new T.CylinderGeometry(9,13,170,14,1,true),luzM("#ffe14a",.26));m.position.set(s.x,s.y+84,s.z);escena.add(m);hac[s.id]=m}
 const flecha=new T.Mesh(new T.ConeGeometry(2.2,6,5).rotateX(Math.PI),luzM("#ff4a1a"));flecha.material.fog=false;escena.add(flecha);
 const ch=[];let sac=0,k=-1,camy=null;const c1=C(0);
 const brota=(e,n,c,v)=>{for(let i=0;i<n&&ch.length<160;i++)ch.push({x:e.x,y:e.y,z:e.z,vx:(Math.random()-.5)*v,vy:(Math.random()-.3)*v,vz:(Math.random()-.5)*v,t:0,d:.4+Math.random()*.6,c:C(c),s:.5+Math.random()*1.3})};
 S.eventos=(ev,quieto)=>{for(const e of ev){if(e.x===undefined)continue;if(e.k==="boom"){brota(e,18,"#ff8a2b",46);if(!quieto)sac=Math.max(sac,.8)}if(e.k==="ay"){brota(e,14,"#ff3a3a",30);if(!quieto)sac=1.6}if(e.k==="toc")brota(e,3,"#ffe58a",24);if(e.k==="pluma"||e.k==="aro")brota(e,14,"#ffe14a",30);if(e.k==="sol")brota(e,40,"#fff0a0",60)}};
 function dia(t){const g=(a)=>C(CIELO[0][a]).lerp(c1.set(CIELO[1][a]),t);const A=g("a"),B=g("b");for(let i=0;i<cp.count;i++){const u=Math.max(0,Math.min(1,cp.getY(i)/1300)),q=A.clone().sub(B).multiplyScalar(Math.pow(u,.6)).add(B);cc.set([q.r,q.g,q.b],i*3)}cg.attributes.color.needsUpdate=true;escena.fog.color.copy(g("n"));escena.background.copy(B);amb.color.copy(g("am"));amb.groundColor.copy(g("su"));sol.color.copy(g("luz"));sol.intensity=2.4+t*1.3;mar.material.color.copy(g("mar"));nubes.material.color.copy(g("n")).lerp(c1.set("#fff"),.25+t*.6);nucleo.material.color.set("#170c26").lerp(c1.set("#fff6cf"),t>=1?1:0);corona.scale.setScalar(1+t*.35)}
 const pon1=(m,i,x,y,z,ry=0,s=1,rx=0)=>{o.position.set(x,y,z);o.rotation.set(rx,ry,0);o.scale.setScalar(s);o.updateMatrix();m.setMatrixAt(i,o.matrix)},fin=(m,n)=>{m.count=n;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true};
 S.pinta=(M,t,dt,menu)=>{const p=M.p,k2=M.fin?1:M.sol.size/5*.62;if(k2!==k){k=k2;dia(k)}
  mar.position.y=Math.sin(t*.8)*.35-.3;S.barcos.forEach((b,i)=>{b.position.y=Math.sin(t*1.1+i)*.7;b.rotation.z=Math.sin(t*.9+i*2)*.05});nubes.rotation.y=t*.004;
  pio.position.set(p.x,p.y,p.z);pio.rotation.set(p.vy*.013,p.yaw,-p.lado*.6,"YXZ");const al2=Math.sin(t*(p.v>30||p.vy>5?17:11))*.75;al[0].rotation.z=al2;al[1].rotation.z=-al2;pio.visible=menu||!(p.inv>0&&p.dash<=0&&Math.floor(t*16)%2);estela.visible=p.dash>0;antorcha.visible=!!(M.mis&&M.mis.id==="faro"&&M.mis.lleva);
  const g=W.suelo(p.x,p.z);sombra.position.set(p.x,g+.7,p.z);sombra.scale.setScalar(1+Math.min(3,(p.y-g)*.02));sombra.visible=p.y-g<90;
  let n=0;for(let i=0;i<50;i++)if(!M.plu.has(i)){const q=W.PLUMAS[i];if(Math.hypot(q.x-p.x,q.z-p.z)<700)pon1(plumas,n++,q.x,q.y+Math.sin(t*2+i)*.8,q.z,t*2+i,1.15)}fin(plumas,n);
  n=0;for(const b of M.balas)if(n<70)pon1(balas,n++,b.x,b.y,b.z);fin(balas,n);n=0;for(const b of M.fuego)pon1(fue,n++,b.x,b.y,b.z,0,b.r*(1+Math.sin(t*20)*.1));fin(fue,n);
  n=0;if(M.mis&&M.mis.id==="puerto")W.aros.forEach((a,i)=>{if(i<M.mis.i)return;pon1(aros,n,a.x,a.y,a.z,a.g,i===M.mis.i?1+Math.sin(t*6)*.05:.8);aros.setColorAt(n++,c1.set(i===M.mis.i?"#ffd02e":"#d8efe8"))});fin(aros,n);
  n=0;if(M.mis&&M.mis.pol)for(const q of M.mis.pol)pon1(pollos,n++,q.x,q.y+Math.abs(Math.sin(t*6+n))*.8,q.z,q.sig&&!q.ok?p.yaw:t+n,q.sig?1:1.7);fin(pollos,n);
  for(const ti in ene){n=0;for(const e of M.enem)if(e.tipo===ti&&e.hp>0&&n<ene[ti].instanceMatrix.count){pon1(ene[ti],n,e.x,e.y,e.z,e.yaw,e.golpe>0?1.22:1,ti==="perro"&&e.salto?.25:0);n++}fin(ene[ti],n)}
  const j=M.jefe;jefe.visible=!!j;if(j){jefe.position.set(j.x,j.y,j.z);jefe.rotation.set(j.cd<.5&&!j.muere?-.12:0,j.yaw,j.muere>0?Math.sin(t*30)*.1:0,"YXZ");jefe.scale.setScalar(j.golpe>0?1.035:1)}
  lava.material.color.set("#ff7a1a").lerp(c1.set("#ffcf3a"),.5+.5*Math.sin(t*2));humo.forEach((m,i)=>{const u=(t*.07+i/7)%1;m.position.set(Math.sin(i*2+t*.2)*9+u*46,170+u*165,-60+Math.cos(i*3)*9);m.scale.setScalar(.6+u*2);m.material.opacity=(1-u)*.5*Math.min(1,u*6)});
  const ff=M.sol.has("faro");llama.material.color.set(ff?"#ffe58a":"#4a3a55");haz.visible=ff;haz.rotation.y=t*.6;
  for(const s of W.SITIOS)hac[s.id].visible=!M.sol.has(s.id)&&!M.mis&&!M.jefe;const ob=M.jefe||menu?null:W.objetivo(M);flecha.visible=!!ob;if(ob)flecha.position.set(ob.x,ob.y+14+Math.sin(t*5)*2,ob.z);
  for(let i=ch.length-1;i>=0;i--){const c=ch[i];c.t+=dt;if(c.t>c.d){ch.splice(i,1);continue}c.vy-=22*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.z+=c.vz*dt}ch.forEach((c,i)=>{pon1(chis,i,c.x,c.y,c.z,c.t*9,c.s*(1-c.t/c.d));chis.setColorAt(i,c.c)});fin(chis,ch.length);
  // cámara: sigue a Pío por detrás sin meterse en la montaña
  if(menu){const a=t*.05+2.2;cam.position.set(Math.sin(a)*620,215,Math.cos(a)*620);cam.lookAt(0,95,0)}
  else{const y=camy??p.yaw;let d=p.yaw-y;d=Math.atan2(Math.sin(d),Math.cos(d));camy=y+d*Math.min(1,dt*4.5);const D=19+Math.min(9,p.v*.07);let cx=p.x+Math.sin(camy)*D,cz=p.z+Math.cos(camy)*D,cy=p.y+7.5-p.vy*.08;cy=Math.max(cy,W.suelo(cx,cz)+4,W.suelo((cx+p.x)/2,(cz+p.z)/2)+4);
   if(j&&!j.muere)cy+=2;cam.position.set(cx+(Math.random()-.5)*sac,cy+(Math.random()-.5)*sac,cz);cam.lookAt(p.x-Math.sin(camy)*16,p.y+2.5+p.vy*.12,p.z-Math.cos(camy)*16)}
  sac*=Math.exp(-6*dt);cielo.position.set(cam.position.x,0,cam.position.z);
  if(S.r)S.r.render(escena,cam)};
 S.reinicia=()=>{camy=null;ch.length=0};
 S.mide=(w,h)=>{cam.aspect=w/h;cam.fov=w<h?78:62;cam.updateProjectionMatrix();S.r?.setSize(w,h,false)};
 S.calidad=v=>{S.pr=v;S.r?.setPixelRatio(v)};
 return S}
raiz.Escena={crear};
})(globalThis);
