// JUEGO: une números, dibujo, botones, guardado y roadmap.
{
const VERSION=5,$=i=>document.getElementById(i),N=Nucleo,D=Dibujo,f=N.fmt,x=$("c").getContext("2d"),CL="agujero-negro",mk=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!==undefined)e.textContent=s;return e};
const lee=k=>{try{return localStorage.getItem(k)}catch{return null}},escribe=(k,v)=>{try{localStorage.setItem(k,v);return true}catch{return false}};
let gu=null;try{gu=JSON.parse(lee(CL))}catch{}
let G=N.nuevo(gu),son=lee("an-sonido")!=="no",cant=1,t=0,ant=0,ui=0,et=N.etapa(G),borrado=false,golpe=0,quieto=0,atr=0,sel="ini",mc=[];const ultimo=new Map();
const pon=(e,v)=>{if(ultimo.get(e)!==v){ultimo.set(e,v);e.textContent=v}},salva=()=>{if(!borrado)escribe(CL,JSON.stringify({...N.guarda(G),h:Date.now()}))};
function modal(a,b,bot,txt){$("mo1").textContent=a;$("mo2").textContent=b;$("mo3").hidden=txt===undefined;$("mo3").value=txt||"";$("mo4").replaceChildren(...bot.map(([s,fn])=>{const q=mk("button","",s);q.onclick=()=>{if(fn?.()!==false)$("modal").classList.remove("on")};return q}));$("modal").classList.add("on");$("mo4").firstChild.focus()}
function color(){const P=D.PAL[et],r=document.documentElement.style;r.setProperty("--c",P[2]);r.setProperty("--o",P[3])}
function gran(a,b){$("g1").textContent=a;$("g2").textContent=b;const g=$("gran");g.classList.remove("on");void g.offsetWidth;g.classList.add("on")}
// ---- máquinas ----
N.MAQ.forEach((q,i)=>{const b=mk("button","maq"),n=mk("b","",q.n),k=mk("em","","0"),d=mk("small","",q.d),c=mk("span"),p=mk("small"),u=mk("u"),l=mk("i");u.append(l);b.append(n,k,d,c,p,u);b.title="Cada 25 iguales, esa máquina produce el doble";b.onclick=()=>{const w=cuantas(i);if(w&&N.compra(G,i,w)){Sonido.toca("compra");refresca()}else Sonido.toca("no")};$("lista").append(b);mc.push({b,k,c,p,l})});
const cuantas=i=>cant||Math.max(1,N.maximo(G,i));
document.querySelectorAll("#cant button").forEach(b=>b.onclick=()=>{cant=+b.dataset.n;document.querySelectorAll("#cant button").forEach(q=>q.classList.toggle("on",q===b));refresca()});
document.querySelectorAll("nav button").forEach(b=>b.onclick=()=>{document.querySelectorAll("nav button").forEach(q=>q.classList.toggle("on",q===b));document.querySelectorAll(".hoja").forEach(h=>h.classList.toggle("on",h.id===b.dataset.h))});
// ---- constelación ----
const NS="http://www.w3.org/2000/svg",sv=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e},nod={},lin={};
for(const a of N.ARBOL)if(a.de){const o=N.porId[a.de];$("sv").append(lin[a.id]=sv("line",{x1:o.x*100,y1:o.y*100,x2:a.x*100,y2:a.y*100,"stroke-width":3}))}
for(const a of N.ARBOL){const g=sv("g",{class:"es",tabindex:0,role:"button",transform:`translate(${a.x*100} ${a.y*100})`}),c=sv("circle",{r:19,class:"h","stroke-width":3}),e=sv("path",{d:"M0-12 3-3 12 0 3 3 0 12-3 3-12 0-3-3Z"}),T=sv("text",{y:39});g.append(sv("circle",{r:42,fill:"transparent"}),c,e,T);$("sv").append(g);nod[a.id]={g,c,e,T};
 const ve=()=>{sel=a.id;ficha()},va=()=>{ve();if(N.aprende(G,a.id)){Sonido.toca("estrella");salva();refresca()}else if(!G.arb.has(a.id))Sonido.toca("no")};g.addEventListener("pointerenter",ve);g.addEventListener("focus",ve);g.addEventListener("click",va);g.addEventListener("keydown",k=>{if(k.key==="Enter"||k.key===" "){k.preventDefault();k.stopPropagation();va()}})}
function ficha(){const a=N.porId[sel],h=G.arb.has(sel),ab=N.abierta(G,a);pon($("fn"),ab||h?a.n:"Estrella apagada");pon($("fd"),h?a.d+". Ya la tienes.":ab?`${a.d}. Cuesta ${f(N.costeA(G,a))}${G.m>=N.costeA(G,a)?": pulsa la estrella para encenderla":""}`:"Enciende antes la estrella anterior.")}
function arbol(){for(const a of N.ARBOL){const q=nod[a.id],h=G.arb.has(a.id),ab=N.abierta(G,a),p=!h&&ab&&G.m>=N.costeA(G,a),s=h?3:p?2:ab?1:0;if(q.s!==s){q.s=s;q.c.setAttribute("fill",["#120c20","#1d1433","#33204a","var(--c)"][s]);q.c.setAttribute("stroke",["#3a3050","#8576a6","var(--o)","#fff"][s]);q.e.setAttribute("fill",["#3a3050","#8576a6","#fff","#1a0f22"][s]);q.g.setAttribute("class","es"+(p?" puedo":""));q.g.setAttribute("aria-label",ab||h?a.n+": "+a.d:"Estrella apagada");lin[a.id]?.setAttribute("stroke",h?"var(--c)":ab?"#6a5c8a":"#2a2140")}const T=h||ab?a.n:"?";pon(q.T,T)}ficha()}
$("bA").onclick=()=>{$("arbol").classList.add("on");D.campo.on=false;arbol();$("cA").focus()};const cierra=()=>$("arbol").classList.remove("on");$("cA").onclick=cierra;
// ---- big bang ----
const eb=N.ETERNAS.map(e=>{const b=mk("button","maq"),n=mk("b","",e.n),k=mk("em","",e.c),d=mk("small","",e.d);b.append(n,k,d);b.onclick=()=>{if(N.eterna(G,e.id)){Sonido.toca("estrella");salva();refresca()}else Sonido.toca("no")};$("ets").append(b);return{b,k,e}});
$("bb").onclick=()=>{const s=N.gana(G);if(s<1)return Sonido.toca("no");modal("¿Provocar un Big Bang?",`Pierdes masa, máquinas y constelación. Ganas ${s} ${s===1?"singularidad":"singularidades"}: todo valdrá un ${s*25} % más de lo normal, para siempre.`,[["Mejor no"],["¡Big Bang!",()=>{N.bigbang(G);D.explota();golpe=1;et=N.etapa(G);color();Sonido.toca("bang");gran("Universo número",G.bangs+1);salva();refresca()}]])};
// ---- refresco de textos, 8 veces por segundo ----
function refresca(){pon($("m"),f(G.m));pon($("ps"),`${f(G.ps)} por segundo`);
 N.MAQ.forEach((q,i)=>{const e=mc[i],v=i===0||G.maq[i]>0||G.max>=q.c*.35;e.b.style.display=v?"":"none";if(!v)return;const w=cuantas(i),c=N.precio(G,i,w),s=c<=G.m;e.b.className="maq "+(s?"si":"no");pon(e.k,G.maq[i]);pon(e.c,`${w>1?"x"+w+"  ":""}${f(c)}`);pon(e.p,G.maq[i]?`${f(G.pm[i])}/s`:"");e.l.style.width=G.maq[i]%25*4+"%"});
 const n=N.ARBOL.filter(a=>!G.arb.has(a.id)&&N.abierta(G,a)&&G.m>=N.costeA(G,a)).length;pon($("nA"),n?String(n):"");if($("arbol").classList.contains("on"))arbol();
 const A=N.ETAPAS[et],B=N.ETAPAS[et+1];pon($("mt"),B?`${A.n}. Siguiente: ${B.n}, con ${f(B.m)}`:A.n);$("mb").style.width=B?Math.max(0,Math.min(100,100*(et?Math.log(Math.max(1,G.tot/A.m))/Math.log(B.m/A.m):G.tot/B.m)))+"%":"100%";
 const o=$("onda");o.hidden=!G.f.onda;o.style.setProperty("--k",G.onda);o.classList.toggle("ya",G.onda>=1);
 const s=N.gana(G);pon($("bt"),`Cuando este universo se te quede pequeño, revienta todo y empieza otro. Cada singularidad da un 25 % más a todo, para siempre. Ahora mismo tu bonus es de +${G.singT*25} %.`);pon($("bb"),s?`Big Bang: +${f(s)} singularidades`:"Necesitas tragar 4 B en este universo");$("bb").disabled=s<1;pon($("sg"),f(G.sing));for(const q of eb){const h=G.et.has(q.e.id);q.b.className="maq "+(h||G.sing>=q.e.c?"si":"no");pon(q.k,h?"✓":String(q.e.c))}}
// ---- ratón, dedo y teclado ----
const donde=e=>{const r=$("c").getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]},coge=(a,b,m)=>{const q=D.tocaCometa(a,b,m);if(q){const g=N.cometa(G);D.texto(q.x,q.y,"+"+f(g),1);Sonido.toca("cometa");golpe=.6}};
const mueve=e=>{const[a,b]=donde(e);D.campo.x=a;D.campo.y=b;D.campo.on=true;quieto=0;coge(a,b,0)};
$("c").addEventListener("pointermove",mueve);$("c").addEventListener("pointerdown",e=>{mueve(e);coge(...donde(e),18)});$("c").addEventListener("pointerleave",()=>D.campo.on=false);for(const n of["pointerup","pointercancel"])$("c").addEventListener(n,e=>{if(e.pointerType!=="mouse")D.campo.on=false});
addEventListener("pointerdown",()=>Sonido.enciende(son));
function onda(){if(!G.f.onda||G.onda<1)return;const n=D.tragaTodo();G.onda=0;Sonido.toca("onda");return n}
$("onda").onclick=()=>{onda();$("onda").blur()};
addEventListener("keydown",e=>{if($("modal").classList.contains("on")){if(e.key==="Escape")$("modal").classList.remove("on");return}if(e.code==="Space"&&!/^(BUTTON|TEXTAREA)$/.test(e.target.tagName)){e.preventDefault();if(!e.repeat)onda()}if(e.key==="Escape")cierra()});
// ---- bucle ----
function cae(c,a,b){if(!c.va){N.suma(G,G.mano*c.val*.3);return}const r=N.atrapa(G,c.val,Math.random(),c.o?G.f.ondaX:1);atr++;D.texto(a,b,"+"+f(r.g),r.raro);Sonido.toca(r.raro?"raro":"cae");if(atr===6)$("pista").style.opacity=0}
function avanza(dt){N.paso(G,dt);if(G.f.ondaA&&G.onda>=1)onda();const e=N.etapa(G);if(e!==et){const sube=e>et;et=e;color();if(sube){D.etapaNueva();golpe=.8;Sonido.toca("etapa");gran("Ahora eres",N.ETAPAS[e].n);salva();if(e===8&&!G.fin){G.fin=true;salva();setTimeout(()=>modal("Te has tragado el universo entero",`Has tardado ${Math.round(G.t/60)} minutos y ${G.bangs} Big Bangs. No queda nada, pero puedes seguir creciendo.`,[["Seguir comiendo"]]),3200)}}}}
function bucle(ms){requestAnimationFrame(bucle);const real=Math.max(0,(ms-ant)/1000||0),dt=Math.min(.05,real);ant=ms;t+=dt;
 if(real>2&&real<3600*9){const g=N.fuera(G,real);if(g>0&&real>120)D.texto(D.campo.x>0?D.campo.x:300,200,"+"+f(g),1);if(!g)N.paso(G,real)}else avanza(real);Juego.mando?.(dt);
 if(G.f.auto&&(quieto+=dt)>2)D.campo.on=false;D.mueve(G,dt,cae);D.pinta(x,G,t,dt);if((ui+=dt)>.125){ui=0;refresca()}}
const mide=()=>{const r=$("campo").getBoundingClientRect();if(!r.width)return;$("c").width=Math.round(r.width);$("c").height=Math.round(r.height);D.mide(r.width,r.height)};addEventListener("resize",mide);
setInterval(salva,8000);addEventListener("pagehide",salva);document.addEventListener("visibilitychange",()=>{if(document.hidden)salva()});
// ---- opciones ----
const ps=()=>pon($("son"),"Sonido: "+(son?"sí":"no"));$("son").onclick=()=>{son=!son;escribe("an-sonido",son?"si":"no");Sonido.enciende(son);ps()};ps();
const cambia=g=>{G=N.nuevo(g);et=N.etapa(G);color();D.cosas=[];salva();refresca()};
$("copia").onclick=()=>modal("Tu partida","Copia este código para guardarla. Para cargar otra, pega su código aquí y pulsa Cargar.",[["Cerrar"],["Copiar",()=>{$("mo3").select();navigator.clipboard?.writeText($("mo3").value).catch(()=>{});return false}],["Cargar",()=>{try{const g=JSON.parse(atob($("mo3").value.trim()));if(!Array.isArray(g.maq))throw 0;cambia(g)}catch{$("mo2").textContent="Ese código no vale. Revisa que esté entero.";return false}}]],btoa(JSON.stringify(N.guarda(G))));
$("cero").onclick=()=>modal("¿Borrar la partida?","Se pierde todo, también las singularidades. No se puede deshacer.",[["No, quiero seguir"],["Sí, borrar",()=>cambia({})]]);
async function ruta(){try{const r=await fetch("progreso.json?"+Date.now(),{cache:"no-store"});if(!r.ok)return;const P=await r.json();$("fases").replaceChildren(...P.fases.map(q=>{const l=mk("li",q.e,q.n);if(q.e==="ahora")l.append(mk("span","",P.ahora));return l}));pon($("rev"),P.revisor);$("diario").replaceChildren(...P.diario.map(d=>mk("li","",d)));$("nueva").style.display=P.version>VERSION?"block":"none"}catch{}}
$("nueva").onclick=()=>{salva();location.href=location.pathname+"?v="+Date.now()};ruta();setInterval(ruta,15000);
if(gu?.h){const s=(Date.now()-gu.h)/1000,g=N.fuera(G,s);if(g>0&&s>120)modal("Mientras no estabas",`Tus máquinas han tragado ${f(g)} en ${s>5400?Math.round(s/3600)+" horas":Math.round(s/60)+" minutos"}${s>28800?" (cuentan 8 como mucho)":""}.`,[["¡A seguir!"]]);et=N.etapa(G)}
if(G.tot>30)$("pista").style.opacity=0;if(!matchMedia("(any-pointer:fine)").matches)$("pista").textContent="Arrastra el dedo sobre el polvo para tragártelo";
globalThis.Juego={onda,sel:()=>sel,elige:i=>{sel=i;ficha()},estrella:i=>nod[i].g,son:()=>son,auto:()=>!!G.f.auto,campo:(a,b)=>{D.campo.x=a;D.campo.y=b;D.campo.on=true;quieto=0;coge(a,b,12)},golpe:()=>{const g=golpe;golpe=0;return g}};
color();mide();refresca();requestAnimationFrame(bucle);globalThis.PRUEBA={get G(){return G},D,salva};
}
