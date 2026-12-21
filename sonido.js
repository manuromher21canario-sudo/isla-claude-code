// SONIDO: efectos hechos con código (nada descargado).
{let ac=null,v=null,on=true,esc=0,ue=0;const ult={};
const nota=(f,t,d,g=.08,tipo="sine",f2)=>{const o=ac.createOscillator(),k=ac.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);k.gain.setValueAtTime(.0001,t);k.gain.exponentialRampToValueAtTime(g,t+.01);k.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(k);k.connect(v);o.start(t);o.stop(t+d+.02)};
const PEN=[0,3,5,7,10,12,15,17,19,22,24],arp=(t,l,b=262,g=.09)=>l.forEach((n,i)=>nota(b*2**(n/12),t+i*.08,.5,g,"triangle"));
// lo que cae seguido va subiendo de tono: por eso las rachas suenan bien
const F={cae:t=>{if(t-ue>1)esc=0;ue=t;nota(220*2**(PEN[esc%11]/12),t,.22,.07);esc=Math.min(esc+1,10)},raro:t=>arp(t,[12,19,24],330,.07),compra:t=>{nota(180,t,.1,.1,"triangle",360);nota(520,t+.05,.12,.05)},no:t=>nota(130,t,.1,.06,"square",100),estrella:t=>arp(t,[0,7,12,16],392),cometa:t=>arp(t,[12,16,19,24,28],330,.1),onda:t=>{nota(60,t,1.1,.3,"sine",220);nota(900,t,.7,.04,"sine",120)},etapa:t=>{nota(48,t,1.8,.3,"sine",36);arp(t,[0,4,7,12,16,19],262,.1)},bang:t=>{nota(400,t,1,.12,"sawtooth",30);nota(40,t+.6,2.4,.4,"sine",28);arp(t+1.2,[0,7,12,19,24],196,.1)}};
globalThis.Sonido={toca(k){if(!ac||!on||!F[k]||ac.state!=="running")return;const t=ac.currentTime;if(t-(ult[k]??-1)<.055)return;ult[k]=t;F[k](t)},enciende(b){on=b;try{if(b&&!ac){ac=new(globalThis.AudioContext||globalThis.webkitAudioContext)();v=ac.createGain();v.gain.value=.7;const c=ac.createDynamicsCompressor();v.connect(c);c.connect(ac.destination);
 // zumbido de fondo muy bajito
 for(const[f,g]of[[55,.035],[82.6,.018],[110.3,.012]]){const o=ac.createOscillator(),k=ac.createGain(),l=ac.createOscillator(),m=ac.createGain();o.frequency.value=f;k.gain.value=g;l.frequency.value=.05+f/2000;m.gain.value=g*.6;l.connect(m);m.connect(k.gain);o.connect(k);k.connect(v);o.start();l.start()}}
 if(ac)b?ac.resume():ac.suspend()}catch{ac=null}}}}
