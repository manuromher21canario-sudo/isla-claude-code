// Juega partidas solo, sin navegador. Uso: node pruebas/partida.js [cuántas]
require("../nucleo.js");const N=globalThis.Nucleo,n=+process.argv[2]||30,r={};let mal=0;
for(let s=1;s<=n;s++){const G=N.nuevo(s*7919);let k=0,max=0;
  while(!["fin","gana"].includes(G.modo)&&k<60*600){k++;
    if(G.modo==="mejora"){N.elige(G,s%G.opc.length);continue}
    const p=G.p;let fx=(200-p.x)/80,fy=(270-p.y)/260;const obj=G.jefe||G.enem.filter(e=>e.x>p.x+30).sort((a,b)=>a.x-b.x)[0];if(obj)fy+=(obj.y-p.y)/70;
    let pel=0;for(const q of[...G.malas,...G.enem]){const dx=p.x-q.x,dy=p.y-q.y,d=Math.hypot(dx,dy)||1;if(d<120){fx+=dx/d*160/d;fy+=(dy||1)/d*220/d;if(d<48)pel=1}}
    N.paso(G,{x:fx,y:fy,fuego:true,dash:pel},1/60);G.ev.length=0;max=Math.max(max,G.enem.length+G.malas.length);
    for(const v of[p.x,p.y,p.vida,G.pts])if(!Number.isFinite(v)){console.log("NÚMERO ROTO",s,k);mal++;break}}
  const c=k>=36000?"ATASCADA":G.modo+" z"+(G.zona+1);if(c==="ATASCADA")mal++;(r[c]??=[]).push(Math.round(G.t))}
for(const k in r)console.log(k,r[k].length,"partidas, media",Math.round(r[k].reduce((a,b)=>a+b)/r[k].length),"s");process.exit(mal?1:0);
