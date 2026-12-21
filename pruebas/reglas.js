// Casos que encontró el revisor. Uso: node pruebas/reglas.js
require("../mundo.js");const W=Mundo;let mal=0;const ok=(n,c)=>{console.log(c?"bien":"MAL",n);if(!c)mal++};
{let v=0,h=0;for(let k=0;k<8;k++){const M=W.nuevo({sol:W.SITIOS.map(s=>s.id)});Object.assign(M.p,{x:0,z:40,y:205});W.paso(M,{},1/60);const j=M.jefe;j.y=208;j.cd=99;Object.assign(M.p,{x:0,z:-28+k*4,y:208,v:46,yaw:0,inv:0,vida:5});W.paso(M,{y:1,dash:true},1/60);for(let i=0;i<55;i++)W.paso(M,{y:1},1/60);v+=M.p.vida===5;h+=j.hp<150}ok(`embestir a Guayota le hace daño (${h}/8) y no a ti (${v}/8)`,v===8&&h===8)}
for(const id of["bosque","faro"])for(const o of W.SITIOS.filter(s=>s.id!==id)){const M=W.nuevo(),s=W.SITIOS.find(q=>q.id===id),va=q=>{Object.assign(M.p,{x:q.x,z:q.z,y:q.y+8,v:0,vida:5,inv:99});for(let i=0;i<240;i++)W.paso(M,{},1/60)};va(s);const a=M.mis?.id;va(o);ok(`${id} a medias deja empezar ${o.id}`,a===id&&M.mis?.id===o.id)}
{const M=W.nuevo(),s=W.SITIOS.find(q=>q.id==="faro");Object.assign(M.p,{x:s.x,z:s.z,y:s.y+8});W.paso(M,{},1/60);Object.assign(M.p,{x:0,z:-60,y:130});W.paso(M,{},1/60);ok("el fuego del cráter se puede coger",M.mis?.lleva===true)}
process.exit(mal?1:0);
