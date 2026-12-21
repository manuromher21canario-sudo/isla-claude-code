// Un robot juega como una persona normal y mide el ritmo. Uso: node pruebas/ritmo.js [atrapadas por segundo]
require("../nucleo.js");const N=globalThis.Nucleo,G=N.nuevo(),ps=+process.argv[2]||1.6,F=s=>(s/60).toFixed(1)+"m";
let t=0,e=0,ult=0,hueco=0,donde=0,pr=0,tb=0;const lin=[];
while(t<4*3600&&!G.fin){t+=.5;N.paso(G,.5);const k=ps*Math.min(2.2,G.f.lluvia*G.f.radio**.5)*.5;N.suma(G,G.mano*1.9*k*(1+G.f.crit*(10*G.f.critX-1)));if(G.f.cometa&&t%(90/G.f.cometa)<.5)N.cometa(G);if(G.f.onda&&G.onda>=1){G.onda=0;N.suma(G,G.mano*1.9*18*G.f.ondaX)}
 // compra lo que antes se amortiza; una compra por segundo como mucho
 if(t%1===0){let b=null,m=1e99;N.MAQ.forEach((q,i)=>{const c=N.precio(G,i),r=c/(G.pm[i]/(G.maq[i]||1)||q.p*G.f.prod*G.glob*G.f.maq[i]);if(c<=G.m*1.0&&r<m){m=r;b=()=>N.compra(G,i)}});
  for(const a of N.ARBOL)if(!G.arb.has(a.id)&&N.abierta(G,a)&&N.costeA(G,a)<=G.m*.9){b=()=>N.aprende(G,a.id);break}
  if(b){b();if(t-ult>hueco){hueco=t-ult;donde=t}ult=t}}
 const x=N.etapa(G);if(x>e){lin.push(`${N.ETAPAS[x].n} ${F(t-tb)}`);e=x}if(x===8){G.fin=true}
 const s=N.gana(G);if(s>=Math.max(3,G.singT*.9)&&t-tb>300&&G.ps*60<G.tot*.12){console.log("universo",G.bangs+1,F(t-tb),lin.join(" · "),"| máquinas",G.maq.join(","),"estrellas",G.arb.size,"| +"+s);lin.length=0;e=0;N.bigbang(G);tb=t;for(const q of N.ETERNAS)N.eterna(G,q.id)}}
console.log("último",lin.join(" · "),"| total",F(t),G.fin?"FIN":"sin acabar",N.fmt(G.tot),"singularidades",G.singT,"| mayor espera sin comprar",Math.round(hueco)+"s en",F(donde));
process.exit(Number.isFinite(G.tot)?0:1);
