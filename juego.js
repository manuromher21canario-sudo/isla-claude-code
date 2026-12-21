// JUEGO: une teclado, pantalla, sonido, partida guardada y roadmap.
{
const VERSION=7,$=i=>document.getElementById(i),W=Mundo,quieto=matchMedia("(prefers-reduced-motion:reduce)").matches,caja=$("caja");
let S=null,M,pa={x:0,y:0,s:0},en="menu",t=0,ant=0,acum=0,son=true,quiere=0,sitioT=0,ms=16,mal=0,ultimo={},noGuarda=false,luz=null;const tec={},palo={id:null,x:0,y:0};
const lee=k=>{try{return localStorage.getItem(k)}catch{return null}},guarda=(k,v)=>{try{localStorage.setItem(k,v);noGuarda=false}catch{noGuarda=true}};
son=lee("pio-sonido")!=="no";let gu=null;try{gu=JSON.parse(lee("pio-isla"))}catch{}
M=W.nuevo(gu);const salva=()=>guarda("pio-isla",JSON.stringify({sol:[...M.sol],plu:[...M.plu],fin:M.fin}));
const suelta=()=>{for(const k in tec)tec[k]=false;quiere=0;palo.id=null;palo.x=palo.y=0;$("palo").firstElementChild.style.transform=""};
function capa(n){en=n;suelta();acum=0;for(const c of["menu","pausa","mapa","final","roto"])$(c).classList.toggle("on",c===n);caja.classList.toggle("jugando",n==="juego");if(n==="juego")document.activeElement?.blur?.();else if(n==="mapa")pintaMapa();if(n==="juego")$("nueva").style.display="none";despierta(n==="juego");nota();Sonido.musica(n==="juego"?(M.jefe?9:0):-1)}
// que la pantalla no se apague jugando con mando
function despierta(si){try{if(si&&!luz){const q=luz=navigator.wakeLock?.request("screen");q?.then(l=>{if(luz!==q)l.release();else l.addEventListener("release",()=>{if(luz===q)luz=null})}).catch(()=>{if(luz===q)luz=null})}else if(!si&&luz){const q=luz;luz=null;q.then(l=>l.release()).catch(()=>{})}}catch{luz=null}}
const nota=()=>{const s=(Mando.visto&&Sonido.mudo?"Para oír el sonido, haz clic o pulsa una tecla una vez: el navegador no lo permite solo con el mando. ":"")+(noGuarda?"Ojo: no se puede guardar la partida. Libera espacio en el disco.":"");for(const e of document.querySelectorAll(".nota"))if(e.textContent!==s)e.textContent=s};
const pon=(id,v)=>{if(ultimo[id]!==v){ultimo[id]=v;$(id).textContent=v}};
// mapa: se dibuja una vez y luego solo se ponen las marcas encima
const base=document.createElement("canvas");base.width=base.height=200;{const x=base.getContext("2d"),d=x.createImageData(200,200);for(let j=0;j<200;j++)for(let i=0;i<200;i++){const X=(i-100)*9+90,Z=(j-100)*9,h=W.alto(X,Z),dv=Math.hypot(X,Z+60),q=h<-8?[28,74,120]:h<0?[52,128,160]:h<6?[239,207,143]:dv<48?[255,110,30]:h>158?[245,235,230]:h>105?[122,72,56]:Math.hypot(X-365,Z-60)<140?[62,48,58]:X<-60&&h<95?[62,112,56]:[134,156,70],s=h>0?1+(W.alto(X-9,Z-9)-h)*-.018:1;d.data.set([q[0]*s,q[1]*s,q[2]*s,255],(j*200+i)*4)}x.putImageData(d,0,0)}
const aMapa=(x,z,n)=>[((x-90)/9+100)/200*n,(z/9+100)/200*n];
function marcas(x,n,gr){for(const s of W.SITIOS){const[a,b]=aMapa(s.x,s.z,n);x.beginPath();x.arc(a,b,gr*1.5,0,7);x.fillStyle=M.sol.has(s.id)?"#ffd02e":"#e8471c";x.fill();x.lineWidth=gr*.45;x.strokeStyle="#fff";x.stroke()}
 const[a,b]=aMapa(M.p.x,M.p.z,n);x.save();x.translate(a,b);x.rotate(-M.p.yaw);x.beginPath();x.moveTo(0,-gr*2.6);x.lineTo(gr*1.7,gr*2);x.lineTo(0,gr);x.lineTo(-gr*1.7,gr*2);x.closePath();x.fillStyle="#fff36b";x.fill();x.strokeStyle="#1a0f2c";x.lineWidth=gr*.5;x.stroke();x.restore()}
function pintaMapa(){const x=$("mapaG").getContext("2d");x.imageSmoothingEnabled=true;x.drawImage(base,0,0,640,640);marcas(x,640,7);x.font="800 19px 'Baloo 2',sans-serif";x.textAlign="center";x.lineWidth=5;x.strokeStyle="#1a0f2c";x.fillStyle="#fff";for(const s of W.SITIOS){const[a,b]=aMapa(s.x,s.z,640),c=Math.max(88,Math.min(552,a));x.strokeText(s.n,c,b-19);x.fillText(s.n,c,b-19)}
 x.fillStyle="#ffd02e";for(let i=0;i<50;i++)if(!M.plu.has(i)){const q=W.PLUMAS[i],[a,b]=aMapa(q.x,q.z,640);x.fillRect(a-2.5,b-2.5,5,5)}}
let mT=0;function mini(){const x=$("mini").getContext("2d"),[a,b]=aMapa(M.p.x,M.p.z,480);x.save();x.fillStyle="#1c4a78";x.fillRect(0,0,160,160);x.translate(80-a,80-b);x.drawImage(base,0,0,480,480);marcas(x,480,4.5);x.fillStyle="#ff3d6e";for(const e of M.enem){const[c,d]=aMapa(e.x,e.z,480);x.fillRect(c-2,d-2,5,5)}if(M.jefe){const[c,d]=aMapa(M.jefe.x,M.jefe.z,480);x.beginPath();x.arc(c,d,9,0,7);x.fill();x.lineWidth=2;x.strokeStyle="#fff";x.stroke()}x.restore()}
function hud(){const p=M.p,m=M.mis;pon("vidas","♥".repeat(Math.max(0,p.vida))+"♡".repeat(Math.max(0,p.max-p.vida)));pon("plu",`Plumas ${M.plu.size}/50`);
 const c=M.sol.size;if(ultimo.sol!==c){ultimo.sol=c;$("soles").innerHTML=[0,1,2,3,4].map(i=>`<i class="${i<c?"si":""}"></i>`).join("")}
 const o=W.objetivo(M)||(M.jefe&&!(M.jefe.muere>0)?{x:M.jefe.x,y:M.jefe.y,z:M.jefe.z,n:"Guayota"}:null);$("fl").parentNode.style.display=o?"block":"none";if(o){const a=Math.atan2(-(o.x-p.x),-(o.z-p.z))-p.yaw;$("fl").parentNode.style.transform=`rotate(${-a}rad)`;pon("on",`${o.n}, a ${Math.round(Math.hypot(o.x-p.x,o.y-p.y,o.z-p.z))} m`)}else pon("on",M.jefe?"Guayota":M.fin?"La isla es tuya":"");
 const q=m&&(m.id==="puerto"||m.lleva)?Math.max(0,Math.ceil(m.queda))+" s":m&&m.pol?`En el nido: ${m.pol.filter(k=>k.ok).length} de 5`:"";pon("reloj",q);
 $("bj").style.display=M.jefe?"block":"none";if(M.jefe)$("bj").firstElementChild.style.width=M.jefe.hp/M.jefe.max*100+"%";
 const av=$("aviso"),v=M.aviso;av.style.visibility=v?"visible":"hidden";if(v&&ultimo.av!==v.t){ultimo.av=v.t;av.children[0].textContent=v.q;av.children[1].textContent=v.t}if(!v)ultimo.av=null;
 $("sitio").style.opacity=t<sitioT?1:0;if(++mT%6===0)mini()}
function entrada(){const g=(a,b)=>(tec[a]||tec[b]?1:0);const i={x:g("KeyD","ArrowRight")-g("KeyA","ArrowLeft"),y:g("KeyW","ArrowUp")-g("KeyS","ArrowDown"),s:g("Space","sube")-(g("ShiftLeft","ShiftRight")||g("KeyC","baja")),fuego:g("KeyF","raton")||g("KeyJ","tiro"),dash:quiere>0&&M.p.dashCd<=0};if(palo.id!==null){i.x=palo.x;i.y=-palo.y}if(pa.x||pa.y){i.x=pa.x;i.y=-pa.y}if(pa.s)i.s=pa.s;i.fuego=i.fuego||pa.fuego;if(i.dash)quiere=0;return i}
const opM={pausa:soloPausa=>{if(en==="juego")capa("pausa");else if(!soloPausa&&(en==="pausa"||en==="mapa"))capa("juego")},mapa:()=>{if(en==="juego")capa("mapa");else if(en==="mapa")capa("juego")}};
function bucle(a){requestAnimationFrame(bucle);const real=(a-ant)/1000||0,dt=Math.min(.05,real);ant=a;pa=Mando.lee(dt,opM);if(pa.dash)quiere=.25;const vivo=en==="juego"||en==="menu"||en==="final";if(en!=="juego"&&++mT%20===0)nota();if(!vivo||!S)return;t+=dt;
 if(en==="juego"){acum=Math.min(.1,acum+dt);quiere-=dt;while(acum>=1/60){W.paso(M,entrada(),1/60);acum-=1/60}S.eventos(M.ev,quieto);let g=false,cambio=false;for(const e of M.ev){Sonido.toca(e.k);if(VIB[e.k])Mando.vibra(...VIB[e.k]);if(["sol","pluma"].includes(e.k))cambio=true;if(e.k==="sitio"){$("sitio").textContent=e.n;sitioT=t+2.2}if(e.k==="jefe")Sonido.musica(9);if(e.k==="fin")S.reinicia();if(e.k==="gana")g=cambio=true}M.ev.length=0;if(cambio)salva();if(!M.jefe)Sonido.musica(0);hud();
  if(g){$("ft").textContent=`Guayota vuelve a dormir y la isla ve amanecer. Tienes ${M.plu.size} de 50 plumas: las que faltan salen en el mapa.`;S.pinta(M,t,0);capa("final");return}
  // si va lento, baja la calidad sola
  ms=ms*.96+Math.min(100,real*1000)*.04;if(ms>30){if(++mal>150&&S.pr>.55){S.calidad(S.pr>.8?.75:.55);mide();mal=0}}else mal=0}
 S.pinta(M,t,dt,en==="menu")}
const mide=()=>S?.mide(caja.clientWidth,caja.clientHeight);
const VIB={ay:[.9,260],dash:[.35,90],boom:[.45,130],sol:[.8,600],jefe:[1,900],rugido:[1,600],aro:[.3,80],pluma:[.25,70],gana:[1,1200],falla:[.5,250]};
for(const n of["pointerdown","keydown"])addEventListener(n,()=>{Sonido.enciende(son)});
addEventListener("keydown",e=>{const j=en==="juego";
 if(/^(Arrow|Space)/.test(e.code)&&(j||e.repeat&&en!=="menu")){e.preventDefault();if(!j)return}
 if(e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.code==="KeyP"||e.code==="Escape"){if(!e.repeat){if(j)capa("pausa");else if(en==="pausa"||en==="mapa")capa("juego")}return}
 if(e.code==="KeyM"){if(!e.repeat){if(j)capa("mapa");else if(en==="mapa")capa("juego")}return}
 if(!j)return;if(!e.repeat&&(e.code==="KeyE"||e.code==="KeyK"))quiere=.25;tec[e.code]=true});
addEventListener("keyup",e=>{tec[e.code]=false;if(e.code==="Space"&&en==="juego")e.preventDefault()});
const para=()=>{suelta();if(en==="juego")capa("pausa")};addEventListener("blur",para);document.addEventListener("visibilitychange",()=>{if(document.hidden)para()});
$("c").addEventListener("pointerdown",e=>{if(e.pointerType==="touch"){caja.classList.add("tactil");return}if(!e.button&&en==="juego")tec.raton=true});addEventListener("pointerup",e=>{if(e.pointerType!=="touch")tec.raton=false});
const mueve=e=>{const r=$("palo").getBoundingClientRect();let x=(e.clientX-r.left-66)/46,y=(e.clientY-r.top-66)/46;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}palo.x=x;palo.y=y;$("palo").firstElementChild.style.transform=`translate(${x*38}px,${y*38}px)`};
$("palo").addEventListener("pointerdown",e=>{palo.id=e.pointerId;try{$("palo").setPointerCapture(e.pointerId)}catch{}mueve(e)});$("palo").addEventListener("pointermove",e=>{if(e.pointerId===palo.id)mueve(e)});for(const n of["pointerup","pointercancel"])$("palo").addEventListener(n,e=>{if(e.pointerId===palo.id){palo.id=null;palo.x=palo.y=0;$("palo").firstElementChild.style.transform=""}});
for(const[id,k]of[["tF","tiro"],["tU","sube"],["tD","baja"]]){const b=$(id);b.addEventListener("pointerdown",e=>{e.preventDefault();tec[k]=true;try{b.setPointerCapture(e.pointerId)}catch{}});for(const n of["pointerup","pointercancel"])b.addEventListener(n,()=>tec[k]=false)}
$("tE").addEventListener("pointerdown",e=>{e.preventDefault();quiere=.25});$("tP").onclick=()=>capa("pausa");addEventListener("contextmenu",e=>{if(en==="juego")e.preventDefault()});
if(matchMedia("(pointer:coarse)").matches&&!matchMedia("(any-pointer:fine)").matches)caja.classList.add("tactil");
const vuela=()=>{Sonido.enciende(son);capa("juego");S.reinicia();mide()};
$("jugar").onclick=vuela;$("seguir").onclick=$("cierra").onclick=$("libre").onclick=()=>capa("juego");let seguro=0;$("cero").onclick=()=>{if(Date.now()>seguro){seguro=Date.now()+5000;$("cero").textContent="¿Seguro? Pulsa otra vez";setTimeout(()=>$("cero").textContent="Empezar de cero",5000);return}M=W.nuevo();salva();ultimo={};vuela()};
$("jugar").disabled=false;$("jugar").textContent="Jugar";if(M.sol.size||M.plu.size){$("jugar").textContent="Continuar";$("cero").hidden=false}
const ps=()=>$("son").textContent="Sonido: "+(son?"sí":"no");$("son").onclick=()=>{son=!son;guarda("pio-sonido",son?"si":"no");Sonido.enciende(son);ps()};ps();
async function ruta(){try{const r=await fetch("progreso.json?"+Date.now(),{cache:"no-store"});if(!r.ok)return;const P=await r.json();
 $("fases").replaceChildren(...P.fases.map(f=>{const l=document.createElement("li");l.className=f.e;l.textContent=f.n;if(f.e==="ahora"){const s=document.createElement("span");s.textContent=P.ahora;l.append(s)}return l}));$("rev").textContent=P.revisor;$("diario").replaceChildren(...P.diario.map(d=>{const l=document.createElement("li");l.textContent=d;return l}));$("nueva").style.display=P.version>VERSION&&en!=="juego"?"block":"none"}catch{}}
$("nueva").onclick=()=>{location.href=location.pathname+"?v="+Date.now()};ruta();setInterval(ruta,15000);
try{S=Escena.crear($("c"));mide();addEventListener("resize",mide);$("c").addEventListener("webglcontextlost",e=>{e.preventDefault();capa("roto")});requestAnimationFrame(bucle)}catch(e){console.error(e);capa("roto");requestAnimationFrame(bucle)}
globalThis.PRUEBA={get M(){return M},get en(){return en}};
}
