// MANDO: todo el juego sin ratón. Se lee en cada fotograma (así funcionan los mandos en el navegador).
{const $=i=>document.getElementById(i),J=globalThis.Juego,D=Dibujo,antes=[];let foco=null,rep=0,dirA="",visto=false,usado=0;
const visible=e=>e&&!e.disabled&&!e.hidden&&e.getClientRects().length>0;
const marca=e=>{foco?.classList.remove("pf");foco=e||null;if(foco){foco.classList.add("pf");foco.scrollIntoView?.({block:"nearest"})}};
const modo=()=>$("modal").classList.contains("on")?"modal":$("arbol").classList.contains("on")?"arbol":"juego";
const lista=()=>[...(modo()==="modal"?$("mo4"):document.querySelector(".hoja.on")).querySelectorAll("button")].filter(e=>visible(e)&&!e.closest("#cant"));
function vibra(p,f,ms){try{p.vibrationActuator?.playEffect?.("dual-rumble",{duration:ms,strongMagnitude:f,weakMagnitude:f*.6})?.catch?.(()=>{})}catch{}}
function mueveFoco(d){const m=modo();if(m==="arbol"){const v={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]}[d],a=Nucleo.porId[J.sel()];let b=null,k=1e9;for(const q of Nucleo.ARBOL){const x=q.x-a.x,y=q.y-a.y,h=x*v[0]+y*v[1],l=Math.abs(x*v[1])+Math.abs(y*v[0]);if(h>.1&&h+l*1.6<k){k=h+l*1.6;b=q}}if(b)J.elige(b.id);marca(J.estrella(J.sel()));return}
 const L=lista();if(!L.length)return;const i=L.indexOf(foco);if(i<0){marca(L[0]);return}marca(L[Math.max(0,Math.min(L.length-1,i+(d==="d"||d==="r"?1:-1)))])}
function pestana(d){const L=[...document.querySelectorAll("nav button")],i=L.findIndex(b=>b.classList.contains("on"));L[(i+d+L.length)%L.length].click();marca(lista()[0])}
function pulsa(p){const m=modo();if(m==="arbol"){J.estrella(J.sel()).dispatchEvent(new Event("click"));vibra(p,.3,60);return}if(foco&&visible(foco)&&lista().includes(foco)){foco.click();vibra(p,.25,45);if(modo()==="modal"&&m!=="modal")marca(lista()[0])}else marca(lista()[0])}
Juego.mando=dt=>{let p=null;try{p=[...navigator.getGamepads?.()||[]].find(q=>q&&q.connected!==false)}catch{}if(!p){if(visto){visto=false;marca(null);document.body.classList.remove("conmando");D.campo.on=false}return}
 const B=i=>!!p.buttons[i]&&(p.buttons[i].pressed||p.buttons[i].value>.5),ya=i=>{const b=B(i),r=b&&!antes[i];antes[i]=b;return r},eje=i=>{const v=p.axes[i]||0;return Math.abs(v)<.18?0:(v-Math.sign(v)*.18)/.82};
 const bot=[0,1,2,3,4,5,6,7].map(ya),x=eje(0),y=eje(1),x2=eje(2),y2=eje(3),algo=x||y||x2||y2||bot.some(Boolean)||[12,13,14,15].some(B);
 if(!visto){if(!algo)return;visto=true;document.body.classList.add("conmando");Sonido.enciende(J.son())}
 if(algo)usado=0;else usado+=dt;const m=modo();
 // palanca izquierda: el campo; en menús, elegir
 if(m==="juego"&&(x||y)){const c=$("c"),v=Math.max(c.width,c.height)*.85*dt;if(D.campo.x<0){D.campo.x=c.width/2;D.campo.y=c.height*.3}J.campo(Math.max(0,Math.min(c.width,D.campo.x+x*v)),Math.max(0,Math.min(c.height,D.campo.y+y*v)))}else if(m==="juego"&&D.campo.x>=0&&usado<2&&!D.campo.on&&!J.auto())D.campo.on=true;
 const ex=m==="juego"?x2:x||x2,ey=m==="juego"?y2:y||y2,d=B(12)||ey<-.5?"u":B(13)||ey>.5?"d":B(14)||ex<-.5?"l":B(15)||ex>.5?"r":"";
 if(d){if(d!==dirA){mueveFoco(d);rep=.38}else if((rep-=dt)<=0){mueveFoco(d);rep=.11}}dirA=d;
 if(m!=="juego"&&foco&&m==="modal"&&!$("mo4").contains(foco))marca(lista()[0]);
 if(bot[0])pulsa(p);if(bot[1]){if(m==="modal")$("modal").classList.remove("on");else if(m==="arbol")$("cA").click();marca(null)}
 if(m==="juego"){if((bot[2]||bot[7])&&J.onda()!==undefined)vibra(p,.8,260);if(bot[4])pestana(-1);if(bot[5])pestana(1);if(bot[6]){const L=[...$("cant").children];L[(L.findIndex(b=>b.classList.contains("on"))+1)%L.length].click()}}
 if(bot[3]&&m!=="modal"){if(m==="arbol"){$("cA").click();marca(null)}else{$("bA").click();marca(J.estrella(J.sel()))}}
 const v=J.golpe();if(v)vibra(p,v,v>.9?900:220)};
}
