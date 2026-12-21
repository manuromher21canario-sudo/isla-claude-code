// MANDO: lo usan los dos juegos de Pío. Se lee en cada fotograma, que es como funcionan los mandos en el navegador.
{let visto=false,capaA=null,dirA="",rep=0,centro=false,espera=0,pad=null,foco=null,antes=[],mudo=[];
const nada={x:0,y:0,s:0,fuego:false,dash:false},eje=v=>{v=v||0;return Math.abs(v)<.16?0:(v-Math.sign(v)*.16)/.84};
const pulsado=(p,i)=>!!p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>.4),activo=p=>p.buttons.some((_,i)=>pulsado(p,i))||Math.abs(p.axes[0]||0)>.5||Math.abs(p.axes[1]||0)>.5;
const marca=e=>{foco?.classList.remove("pf");foco=e||null;if(foco){foco.classList.add("pf");foco.focus({preventScroll:true});const c=foco.closest(".capa");if(c&&c.scrollHeight>c.clientHeight)foco.scrollIntoView?.({block:"nearest"})}};
// arriba y abajo buscan el botón de la fila de al lado; si solo hay una fila, pasa al siguiente
const vecino=(L,d,ver)=>{const i=L.indexOf(foco),s=d==="+"?1:-1,li=L[(i+s+L.length)%L.length];if(!ver||!foco)return li;const c=e=>{const q=e.getBoundingClientRect();return[q.left+q.width/2,q.top+q.height/2]},[x,y]=c(foco);let b=null,k=1e9,otra=false;for(const e of L){const[a,h]=c(e);if(Math.abs(h-y)>12)otra=true;if((h-y)*s>12){const v=Math.abs(h-y)*3+Math.abs(a-x);if(v<k){k=v;b=e}}}return b||(otra?foco:li)};
// los botones que ya estaban apretados no cuentan hasta que se sueltan
const calla=()=>{for(let i=0;i<16;i++){antes[i]=pulsado(pad,i);mudo[i]=antes[i]}};
globalThis.Mando={get visto(){return visto},
 vibra(f,ms){if(!visto)return;try{pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:ms,strongMagnitude:f,weakMagnitude:f*.7})?.catch?.(()=>{})}catch{}},
 // o = {pausa(), mapa()}. Devuelve cómo se mueve Pío; en los menús devuelve todo quieto
 lee(dt,o){let L=[];try{L=[...navigator.getGamepads?.()||[]].filter(q=>q&&q.connected!==false)}catch{}
  const de=pad?.index,mio=pad&&L.find(q=>q.index===de);
  if(!L.length||visto&&!mio){pad=null;if(visto){visto=false;document.body.classList.remove("conmando");marca(null);capaA=null;o.pausa?.(true)}return nada}
  // con varios mandos manda el que se esté usando
  pad=mio||L[0];if(!visto||!activo(pad)){const q=L.find(activo);if(q&&q!==pad){pad=q;if(visto)calla()}}
  // la primera pulsación solo despierta el mando: así da tiempo a leer los controles
  if(!visto){if(!activo(pad))return nada;visto=true;document.body.classList.add("conmando");capaA=null;calla();return nada}
  const r=[];for(let i=0;i<16;i++){const b=pulsado(pad,i);if(!b)mudo[i]=false;r[i]=b&&!antes[i];antes[i]=b}const B=i=>antes[i]&&!mudo[i];
  // en mandos raros el eje 3 puede ser un gatillo: ahí se sube y baja solo con A y B
  const x=eje(pad.axes[0]),y=eje(pad.axes[1]),y2=pad.mapping==="standard"?eje(pad.axes[3]):0;
  const capa=document.querySelector(".capa.on");
  if(capa){const L=[...capa.querySelectorAll("button,a")].filter(e=>!e.hidden&&!e.disabled&&!(e.getAttribute("href")||"").startsWith("#"));
   // menú recién abierto: la palanca tiene que volver al centro, y si ha salido solo, A espera medio segundo
   if(capa!==capaA){capaA=capa;centro=false;dirA="";espera=/^(mejora|final)$/.test(capa.id)?.5:0;marca(L[0])}else if(!L.includes(foco))marca(L[0]);espera-=dt;
   let d=B(12)||B(14)||y<-.5||x<-.5?"-":B(13)||B(15)||y>.5||x>.5?"+":"";if(!centro){if(d)d="";else centro=true}
   if(d&&(d!==dirA||(rep-=dt)<=0)){rep=d!==dirA?.4:.15;marca(vecino(L,d,B(12)||B(13)||Math.abs(y)>Math.abs(x)))}dirA=d;
   for(let i=0;i<16;i++)if(antes[i]&&i<12)mudo[i]=true;
   if(r[0]&&foco){if(espera<=0)foco.click()}else if(r[9])o.pausa?.();else if(r[3])o.mapa?.();else if(r[1]){const v=capa.querySelector("[data-atras]");if(v)v.click();else if(capa.id==="pausa"||capa.id==="mapa")o.pausa?.()}return nada}
  if(capaA){capaA=null;marca(null);dirA=""}
  if(r[9]){o.pausa?.();return nada}if(r[3]){o.mapa?.();return nada}
  const cx=(B(15)?1:0)-(B(14)?1:0),cy=(B(13)?1:0)-(B(12)?1:0);
  return{x:cx||x,y:cy||y,s:Math.max(-1,Math.min(1,(B(0)?1:0)-(B(1)?1:0)-y2)),fuego:B(7)||B(2),dash:r[5]||r[6],grito:r[4],a:B(0),b:r[1]}}};
}
