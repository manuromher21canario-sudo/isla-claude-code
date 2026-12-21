// Un robot juega el mundo abierto entero. Uso: node pruebas/isla.js [semillas]
require("../mundo.js");const W=globalThis.Mundo,h=Math.hypot;let mal=0;
for(let s=1;s<=(+process.argv[2]||3);s++){const M=W.nuevo();M.r=W.azar(s*977);let k=0,caidas=0;const hitos=[];
 while(!M.fin&&k++<60*1500){const p=M.p,o=M.jefe?{x:M.jefe.x+Math.sin(M.t*.35)*95,z:M.jefe.z+Math.cos(M.t*.35)*95,y:M.jefe.y+18*Math.sin(M.t)}:W.objetivo(M);
  let x=0,y=0,q=0,f=false,d=false;if(o){const cerca=M.mis&&["malpais","cumbre"].includes(M.mis.id);const mira=M.jefe&&k%240<150?M.jefe:o,a=Math.atan2(-(mira.x-p.x),-(mira.z-p.z))-p.yaw,g=Math.atan2(Math.sin(a),Math.cos(a)),D=h(mira.x-p.x,mira.z-p.z);
   x=Math.max(-1,Math.min(1,-g*2));y=Math.abs(g)<.6?(D<14&&!cerca?.35:cerca&&D<45?-.4:1):.25;if(M.jefe&&D<70)y=-.5;
   const al=Math.max(o.y+(cerca?14:0),D>60?W.suelo(p.x-Math.sin(p.yaw)*45,p.z-Math.cos(p.yaw)*45)+14:0);q=Math.max(-1,Math.min(1,(al-p.y)/6));f=!!(M.enem.length||M.jefe);
   d=[...M.fuego,...M.enem].some(b=>h(b.x-p.x,b.y-p.y,b.z-p.z)<11)}
  W.paso(M,{x,y,s:q,fuego:f,dash:d},1/60);for(const e of M.ev){if(e.k==="sol")hitos.push(M.sol.size+":"+Math.round(M.t)+"s");if(e.k==="fin")caidas++;if(e.k==="jefe")hitos.push("jefe:"+Math.round(M.t)+"s")}M.ev.length=0;
  if(![p.x,p.y,p.z,p.v,p.vida].every(Number.isFinite)){console.log("NÚMERO ROTO",k);mal++;break}}
 console.log("partida",s,M.fin?"GANADA":"SIN ACABAR en "+(M.mis?.id||"-"),Math.round(M.t)+"s",hitos.join(" "),"caídas",caidas,"plumas",M.plu.size);if(!M.fin)mal++}
process.exit(mal?1:0);
