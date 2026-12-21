// MANDO: lo usan los dos juegos de Pío. Se lee en cada fotograma, que es como funcionan los mandos en el navegador.
{const antes=[];let visto=false,capaA=null,dirA="",rep=0,bloq=false,pad=null,foco=null;
const nada={x:0,y:0,s:0,fuego:false,dash:false},eje=v=>{v=v||0;return Math.abs(v)<.16?0:(v-Math.sign(v)*.16)/.84};
const marca=e=>{foco?.classList.remove("pf");foco=e||null;if(foco){foco.classList.add("pf");foco.focus({preventScroll:true})}};
globalThis.Mando={get visto(){return visto},
 vibra(f,ms){if(!visto)return;try{pad?.vibrationActuator?.playEffect?.("dual-rumble",{duration:ms,strongMagnitude:f,weakMagnitude:f*.7})?.catch?.(()=>{})}catch{}},
 // o = {pausa(), mapa(), alUsar()}. Devuelve cómo se mueve Pío; en los menús devuelve todo quieto
 lee(dt,o){pad=null;try{pad=[...navigator.getGamepads?.()||[]].find(q=>q&&q.connected!==false)||null}catch{}
  if(!pad){if(visto){visto=false;document.body.classList.remove("conmando");marca(null);o.pausa?.(true)}return nada}
  const B=i=>!!pad.buttons[i]&&(pad.buttons[i].pressed||pad.buttons[i].value>.4),r=[];for(let i=0;i<16;i++){const b=B(i);r[i]=b&&!antes[i];antes[i]=b}
  const x=eje(pad.axes[0]),y=eje(pad.axes[1]),y2=eje(pad.axes[3]),algo=x||y||y2||r.some(Boolean);if(!visto){if(!algo)return nada;visto=true;document.body.classList.add("conmando")}
  if(algo)o.alUsar?.();
  const capa=document.querySelector(".capa.on");
  if(capa){const L=[...capa.querySelectorAll("button,a")].filter(e=>!e.hidden&&!e.disabled&&!(e.getAttribute("href")||"").startsWith("#"));if(capa!==capaA||!L.includes(foco)){capaA=capa;marca(L[0])}
   const d=B(12)||B(14)||y<-.5||x<-.5?"-":B(13)||B(15)||y>.5||x>.5?"+":"";if(d&&(d!==dirA||(rep-=dt)<=0)){rep=d!==dirA?.4:.15;const i=L.indexOf(foco);marca(L[(i+(d==="+"?1:-1)+L.length)%L.length])}dirA=d;bloq=true;
   if(r[0]&&foco)foco.click();else if(r[9])o.pausa?.();else if(r[3])o.mapa?.();else if(r[1]&&(capa.id==="pausa"||capa.id==="mapa"))o.pausa?.();return nada}
  if(capaA){capaA=null;marca(null);dirA=""}
  // al salir de un menú hay que soltar los botones antes de que cuenten
  if(bloq){if([0,1,2,5,7].some(B))return{...nada,x,y};bloq=false}
  if(r[9]){o.pausa?.();return nada}if(r[3]){o.mapa?.();return nada}
  const cx=(B(15)?1:0)-(B(14)?1:0),cy=(B(13)?1:0)-(B(12)?1:0);
  return{x:cx||x,y:cy||y,s:Math.max(-1,Math.min(1,(B(0)?1:0)-(B(1)?1:0)-y2)),fuego:B(7)||B(2),dash:r[5]||r[4]||r[6],a:B(0),b:r[1]}}};
}
