// Mide la dificultad con jugadores torpes. Uso: node pruebas/dificultad.js
// torpeza = segundos que tarda en reaccionar; ninguno embiste para salvarse.
require("../nucleo.js");const N=globalThis.Nucleo;
for(const[nom,ret,emb]of[["bueno",8,.5],["normal",16,.25],["novato",26,0]]){const fin={};let jefeT=0,nj=0;
  for(let s=1;s<=16;s++){const G=N.nuevo(s*3571);let k=0,cola=[];
    while(!["fin","gana"].includes(G.modo)&&k++<30000){if(G.modo==="mejora"){N.elige(G,s%3);continue}
      const p=G.p;let x=(200-p.x)/80,y=(270-p.y)/260,d=false;const o=G.jefe||G.enem.filter(e=>e.x>p.x+30).sort((a,b)=>a.x-b.x)[0];if(o)y+=(o.y-p.y)/70;
      for(const q of[...G.malas,...G.enem]){const a=p.x-q.x,b=p.y-q.y,l=Math.hypot(a,b)||1;if(l<110){x+=a/l*150/l;y+=(b||1)/l*200/l;if(l<46&&N.rnd(G)<emb*.1)d=true}}
      cola.push({x,y,fuego:true,dash:d});N.paso(G,cola.length>ret?cola.shift():{x:0,y:0,fuego:true},1/60);G.ev.length=0;if(G.jefe)jefeT+=1/60}
    if(G.jefe||G.modo==="gana")nj++;const c=G.modo==="gana"?"GANA":G.jefe?"cae en jefe":"cae en zona "+(G.zona+1);fin[c]=(fin[c]||0)+1}
  console.log(nom,JSON.stringify(fin),"jefe:",nj?Math.round(jefeT/nj)+" s":"-")}
