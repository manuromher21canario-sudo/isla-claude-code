// SONIDO: efectos y música hechos con código (nada descargado).
{let ac=null,vol=null,on=true,mus=-1,rel=null,paso=0,prox=0;
const nota=(f,t,d,tipo="triangle",g=.12,f2)=>{if(!ac||!on)return;const o=ac.createOscillator(),v=ac.createGain();o.type=tipo;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+.008);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(vol);o.start(t);o.stop(t+d+.02)};
let rui=null;const golpe=(t,d,f,g)=>{if(!ac||!on)return;if(!rui){rui=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const a=rui.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}const s=ac.createBufferSource(),q=ac.createBiquadFilter(),v=ac.createGain();s.buffer=rui;q.type="lowpass";q.frequency.setValueAtTime(f,t);q.frequency.exponentialRampToValueAtTime(60,t+d);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(q);q.connect(v);v.connect(vol);s.start(t);s.stop(t+d)};
const F={pio:t=>nota(1500+Math.random()*200,t,.06,"sine",.035,2300),toc:t=>nota(320,t,.05,"square",.02),boom:t=>{golpe(t,.35,1400,.3)},ay:t=>{nota(420,t,.3,"sawtooth",.12,90);golpe(t,.2,700,.2)},luz:t=>nota(1200+Math.random()*500,t,.09,"sine",.05),dash:t=>golpe(t,.22,3500,.16),roce:t=>nota(1900,t,.07,"sine",.05,2600),
 pluma:t=>[784,988,1319].forEach((f,i)=>nota(f,t+i*.06,.18,"sine",.09)),aro:t=>[659,988].forEach((f,i)=>nota(f,t+i*.07,.2,"triangle",.12)),pollito:t=>[1800,2300,1900].forEach((f,i)=>nota(f,t+i*.08,.07,"sine",.07)),mision:t=>[392,523,659].forEach((f,i)=>nota(f,t+i*.1,.3,"triangle",.12)),falla:t=>[392,330,262].forEach((f,i)=>nota(f,t+i*.14,.25,"triangle",.1)),fuego:t=>golpe(t,.3,1800,.12),dispara:t=>nota(240,t,.25,"sawtooth",.05,110),ladra:t=>nota(180,t,.14,"sawtooth",.07,90),chillido:t=>nota(1700,t,.18,"sawtooth",.03,700),
 vida:t=>[523,784].forEach((f,i)=>nota(f,t+i*.08,.2,"sine",.1)),sitio:t=>[523,659].forEach((f,i)=>nota(f,t+i*.12,.4,"sine",.06)),premio:t=>[523,659,784,1047].forEach((f,i)=>nota(f,t+i*.09,.3,"triangle",.13)),
 rugido:t=>{nota(95,t,1.1,"sawtooth",.22,38);golpe(t,1,500,.35)},fin:t=>[440,370,294,220].forEach((f,i)=>nota(f,t+i*.16,.4,"triangle",.13))};
[262,330,392,523].forEach((f,i)=>F["eco"+i]=t=>{nota(f*2,t,.55,"sine",.13);nota(f,t,.7,"triangle",.09)});
F.moneda=t=>{nota(988,t,.07,"square",.025);nota(1319,t+.05,.16,"square",.025)};F.rayo=t=>{golpe(t,.7,5000,.35);nota(70,t,.6,"sawtooth",.12,35)};F.grito=t=>{nota(300,t,.5,"sawtooth",.12,1200);golpe(t,.6,3000,.3)};F.compra=t=>[659,880,1175].forEach((f,i)=>nota(f,t+i*.06,.2,"triangle",.11));F.no=t=>nota(150,t,.14,"square",.04,110);
F.zona=F.premio;F.jefe=F.rugido;F.sol=F.gana=t=>[523,659,784,1047,1319,1568].forEach((f,i)=>nota(f,t+i*.11,.6,"triangle",.14));
const ult={};
// música: arpegio suave de cuerda sobre un bajo; con jefe se acelera y se oscurece
const MEL=[[0,7,12,16,19,16,12,7],[-3,4,9,12,16,12,9,4],[-7,0,5,9,12,9,5,0],[-5,2,7,11,14,11,7,2]];
// San Borondón: más lenta y misteriosa
const MEL2=[[0,7,10,14,17,14,10,7],[-4,3,8,12,15,12,8,3],[-2,5,10,14,17,14,10,5],[-7,0,3,8,12,8,3,0]];
function sigue(){if(!ac||!on||mus<0||ac.state!=="running")return;const jefe=mus>=9,p=jefe?.15:mus===1?.33:.27;if(prox<ac.currentTime)prox=ac.currentTime+.05;while(prox<ac.currentTime+.35){const c=(mus===1?MEL2:MEL)[(paso>>4)%4],i=paso%8,b=jefe?196:262,n=c[i]-(jefe&&(i===3||i===4)?1:0);if(jefe||paso%2===0||(paso*7)%5<2)nota(b*2**(n/12),prox,.5,"triangle",.045);if(i===0)nota(b/4*2**(c[0]/12),prox,p*7,"sine",.1);if(jefe&&i%4===0)golpe(prox,.12,220,.3);paso++;prox+=p}}
globalThis.Sonido={toca(k){if(!ac||!on||!F[k])return;const t=ac.currentTime;if(t-(ult[k]??-1)<.05)return;ult[k]=t;F[k](t)},
 enciende(b){on=b;try{if(b&&!ac){ac=new(globalThis.AudioContext||globalThis.webkitAudioContext)();vol=ac.createGain();const c=ac.createDynamicsCompressor();vol.connect(c);c.connect(ac.destination);vol.gain.value=.8}if(ac){if(b)ac.resume();else ac.suspend()}}catch{ac=null}if(!rel)rel=setInterval(sigue,120)},
 get mudo(){return on&&(!ac||ac.state!=="running")},
 musica(z){mus=z}}}
