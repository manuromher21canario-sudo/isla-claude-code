// JUEGO: une teclado, pantalla, sonido y roadmap.
{
const VERSION=6;
const $=i=>document.getElementById(i),N=Nucleo,ctx=$("c").getContext("2d"),quieto=matchMedia("(prefers-reduced-motion:reduce)").matches;
let G=N.nuevo(5),en="menu",t=0,ant=0,acum=0,rec=0,pa={x:0,y:0},son=true;const tec={},dedo={id:null,x:0,y:0};
try{rec=+localStorage.getItem("pio-record")||0;son=localStorage.getItem("pio-sonido")!=="no"}catch{}
G.p.inv=0;
const guarda=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const capa=n=>{en=n;for(const c of["menu","pausa","mejora","final"])$(c).classList.toggle("on",c===n);$("tDash").classList.toggle("on",n==="juego");const b=document.querySelector(`#${n} button`);if(b&&n!=="juego"&&n!=="mejora")b.focus({preventScroll:true})};
function empieza(){G=N.nuevo();Sonido.enciende(son);Sonido.musica(0);suelta();acum=0;capa("juego");document.activeElement?.blur?.()}
function suelta(){for(const k in tec)tec[k]=false;dedo.id=null}
const letrero=()=>{$("rec").textContent=rec?`Tu récord: ${rec}`:""};
function hud(){const p=G.p;$("vidas").textContent="♥".repeat(Math.max(0,p.vida))+"♡".repeat(Math.max(0,p.max-p.vida));$("zona").textContent=G.jefe?"Guayota":N.ZONAS[G.zona].n;
  $("pts").innerHTML=`${G.pts}<div id="combo">${G.combo>=6?"Combo x"+(1+Math.min(9,Math.floor(G.combo/6))):""}</div>`;
  const j=G.jefe;$("barra").firstElementChild.style.cssText=`width:${j?Math.max(0,j.hp/j.max*100):Math.min(100,G.tz/N.ZONAS[G.zona].dur*100)}%;background:${j?"#ff3a3a":"#ffd02e"}`}
function entrada(){let x=(tec.ArrowRight||tec.KeyD?1:0)-(tec.ArrowLeft||tec.KeyA?1:0),y=(tec.ArrowDown||tec.KeyS?1:0)-(tec.ArrowUp||tec.KeyW?1:0);
  if(dedo.id!==null){const dx=dedo.x-G.p.x,dy=dedo.y-G.p.y,d=Math.hypot(dx,dy);if(d>4){const k=Math.min(1,d/45);x=dx/d*k;y=dy/d*k}else x=y=0}
  if(pa.x||pa.y){x=pa.x;y=pa.y}const r={x,y,fuego:tec.Space||tec.KeyJ||dedo.id!==null||pa.fuego||pa.a,dash:tec.dash};tec.dash=false;return r}
function cambia(){if(G.modo==="juego"||en!=="juego")return;
  if(G.modo==="mejora"){$("mt").textContent=`${N.ZONAS[G.zona].n}: superada`;$("cartas").replaceChildren(...G.opc.map((m,i)=>{const b=document.createElement("button");b.textContent=m.n;const s=document.createElement("small");s.textContent=m.d;b.append(s);b.onclick=()=>{N.elige(G,i);suelta();acum=0;Sonido.musica(G.zona);capa("juego")};return b}));capa("mejora");return}
  const gana=G.modo==="gana",nuevo=G.pts>rec;if(nuevo){rec=G.pts;guarda("pio-record",rec)}letrero();
  $("ft").textContent=gana?"¡El sol ha vuelto!":"Pío ha caído";
  $("fp").textContent=`${G.pts} puntos y ${G.luz} trozos de luz.${nuevo?" ¡Récord nuevo!":""}${gana?" Guayota vuelve a dormir dentro del volcán.":` Llegaste a: ${N.ZONAS[G.zona].n}.`}`;Sonido.musica(-1);capa("final")}
const VIB={ay:[.9,260],dash:[.3,80],boom:[.4,110],jefe:[1,800],rugido:[1,500],gana:[1,1000],fin:[1,700]},opM={pausa:s=>{if(en==="juego")capa("pausa");else if(!s&&en==="pausa"){suelta();acum=0;capa("juego")}}};
for(const n of["pointerdown","keydown"])addEventListener(n,()=>{if(en==="juego")Sonido.enciende(son)});
function bucle(ms){const dt=Math.min(.05,(ms-ant)/1000||0);ant=ms;pa=Mando.lee(dt,opM);if(pa.dash||pa.b)tec.dash=true;if(en!=="pausa")t+=dt;
  if(en==="juego"){acum+=dt;const i=entrada();let n=0;while(acum>=1/60&&n++<4){N.paso(G,i,1/60);i.dash=false;acum-=1/60}if(!n&&i.dash)tec.dash=true;Dibujo.eventos(G.ev,quieto);for(const e of G.ev){Sonido.toca(e.k);if(VIB[e.k])Mando.vibra(...VIB[e.k])};G.ev.length=0;hud();cambia()}
  Dibujo.pinta(ctx,G,t,en==="pausa"?0:dt);requestAnimationFrame(bucle)}
addEventListener("keydown",e=>{if(e.repeat&&en!=="juego"&&/^(Arrow|Space)/.test(e.code)){e.preventDefault();return}if(en==="juego"&&["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space"].includes(e.code))e.preventDefault();
  if(e.code==="KeyP"||e.code==="Escape"){if(e.repeat)return;if(en==="juego")capa("pausa");else if(en==="pausa"){suelta();capa("juego")}return}
  if(en==="mejora"&&/^Digit[123]$/.test(e.code)){$("cartas").children[+e.code[5]-1]?.click();return}
  if(!e.repeat&&(e.code.startsWith("Shift")||e.code==="KeyK"))tec.dash=true;tec[e.code]=true});
addEventListener("keyup",e=>{tec[e.code]=false});
addEventListener("blur",()=>{suelta();if(en==="juego")capa("pausa")});document.addEventListener("visibilitychange",()=>{if(document.hidden&&en==="juego")capa("pausa")});
const mide=e=>{const r=$("c").getBoundingClientRect();dedo.x=(e.clientX-r.left)/r.width*960+(e.pointerType==="touch"?70:0);dedo.y=(e.clientY-r.top)/r.height*540};
$("c").addEventListener("pointerdown",e=>{if(e.button)return;if(en!=="juego"||dedo.id!==null)return;if(e.pointerType==="touch")$("caja").classList.add("tactil");dedo.id=e.pointerId;mide(e);try{$("c").setPointerCapture(e.pointerId)}catch{}});
$("c").addEventListener("pointermove",e=>{if(e.pointerId===dedo.id)mide(e)});
for(const n of["pointerup","pointercancel"])$("c").addEventListener(n,e=>{if(e.pointerId===dedo.id)dedo.id=null});
$("tDash").addEventListener("pointerdown",e=>{e.preventDefault();tec.dash=true});
$("jugar").onclick=$("otra").onclick=empieza;$("seguir").onclick=()=>{suelta();acum=0;capa("juego")};
const ps=()=>$("sonido").textContent="Sonido: "+(son?"sí":"no");$("sonido").onclick=()=>{son=!son;guarda("pio-sonido",son?"si":"no");ps();Sonido.enciende(son);$("sonido").blur()};ps();
// roadmap en directo: se vuelve a leer cada 15 segundos
async function ruta(){try{const r=await fetch("progreso.json?"+Date.now(),{cache:"no-store"});if(!r.ok)return;const P=await r.json();
  $("fases").replaceChildren(...P.fases.map(f=>{const l=document.createElement("li");l.className=f.e;l.textContent=f.n;if(f.e==="ahora"){const s=document.createElement("span");s.textContent=P.ahora;l.append(s)}return l}));
  $("rev").textContent=P.revisor;$("diario").replaceChildren(...P.diario.map(d=>{const l=document.createElement("li");l.textContent=d;return l}));
  $("nueva").style.display=P.version>VERSION?"block":"none"}catch{}}
$("nueva").onclick=()=>{location.href=location.pathname+"?v="+Date.now()};
if(matchMedia("(pointer:coarse)").matches)$("caja").classList.add("tactil");
letrero();ruta();setInterval(ruta,15000);requestAnimationFrame(bucle);
}
