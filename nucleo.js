// NÚCLEO: las reglas del juego. No dibuja nada, así se puede probar sin navegador.
(function(raiz){
const W=960,H=540;
const TIPOS={
  perro:{hp:2,r:24,pts:50},      // tibicena: avanza ondulando
  roca:{hp:4,r:30,pts:70},       // se parte en dos
  piedra:{hp:1,r:15,pts:25},
  murci:{hp:1,r:18,pts:60},      // se lanza a por ti
  ojo:{hp:5,r:26,pts:120},       // dispara
  brasa:{hp:3,r:20,pts:100}      // explota en círculo al morir
};
const ZONAS=[
  {n:"La costa sin sol",dur:34,cada:1.0,t:["perro","perro","roca","murci"]}
];
const MEJORAS=[];
function nuevo(seed=Date.now()){
  return{t:0,modo:"juego",zona:0,tz:0,sp:1,seed:seed>>>0||1,pts:0,combo:0,comboT:0,luz:0,ev:[],mej:{},opc:[],jefe:null,
    p:{x:180,y:270,vx:0,vy:0,vida:5,max:5,inv:1.5,cd:0,dash:0,dashCd:0,dx:1,dy:0},
    balas:[],malas:[],enem:[],luces:[]};
}
function rnd(G){G.seed=(G.seed*1664525+1013904223)>>>0;return G.seed/4294967296}
function crea(G,tipo,x,y,o={}){const T=TIPOS[tipo];const k=1+G.zona*.22;
  const e={tipo,x,y,r:T.r,hp:Math.ceil(T.hp*k),t:0,y0:y,vx:0,vy:0,f:rnd(G)*6.28,cd:1+rnd(G),golpe:0,...o};G.enem.push(e);return e}
function mala(G,x,y,a,v,r=7){if(G.malas.length<260)G.malas.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r,roz:0})}
function suelta(G,x,y,n){for(let i=0;i<n;i++){const a=rnd(G)*6.28;G.luces.push({x,y,vx:Math.cos(a)*90,vy:Math.sin(a)*90,t:0})}}
function muere(G,e){e.hp=0;G.combo++;G.comboT=2.6;const m=1+Math.min(9,Math.floor(G.combo/6));
  G.pts+=TIPOS[e.tipo].pts*m;G.ev.push({k:"boom",x:e.x,y:e.y,r:e.r});suelta(G,e.x,e.y,e.tipo==="piedra"?1:2);
  if(e.tipo==="roca")for(const s of[-1,1])crea(G,"piedra",e.x,e.y+s*14,{vx:-150,vy:s*85});
  if(e.tipo==="brasa")for(let i=0;i<8;i++)mala(G,e.x,e.y,i*Math.PI/4+.2,150)}
function duele(G){const p=G.p;if(p.inv>0||p.dash>0||G.modo!=="juego")return;p.vida--;p.inv=1.6;G.combo=0;G.malas=G.malas.filter(b=>Math.hypot(b.x-p.x,b.y-p.y)>150);G.ev.push({k:"ay",x:p.x,y:p.y});
  if(p.vida<=0){G.modo="fin";G.ev.push({k:"fin"})}}
function dispara(G){const p=G.p,m=G.mej,n=1+(m.triple||0),d=1+(m.fuerza||0)*.6;
  for(let i=0;i<n;i++){const a=(i-(n-1)/2)*.13;G.balas.push({x:p.x+26,y:p.y+2,vx:Math.cos(a)*720,vy:Math.sin(a)*720,d})}
  p.cd=.17*Math.pow(.8,m.rapido||0);G.ev.push({k:"pio"})}
function aparece(G,Z){const t=Z.t[Math.floor(rnd(G)*Z.t.length)],y=60+rnd(G)*(H-120);
  if(t==="perro"){const n=2+Math.floor(rnd(G)*3);for(let i=0;i<n;i++)crea(G,"perro",W+40+i*62,y,{f:-i*.6})}
  else crea(G,t,W+40,y)}
function mueveEnem(G,e,dt){const p=G.p;e.t+=dt;e.golpe=Math.max(0,e.golpe-dt);const k=1+G.zona*.12;
  switch(e.tipo){
    case"perro":e.x-=165*k*dt;e.y=e.y0+Math.sin(e.t*2.6+e.f)*62;break;
    case"roca":e.x-=95*k*dt;e.y+=Math.sin(e.f)*22*dt;break;
    case"piedra":e.x+=e.vx*dt;e.y+=e.vy*dt;break;
    case"murci":if(e.t<1.1){e.x-=130*dt;e.y=e.y0+Math.sin(e.t*9)*12}else{if(!e.va){e.va=1;const a=Math.atan2(p.y-e.y,p.x-e.x);e.vx=Math.cos(a)*400*k;e.vy=Math.sin(a)*400*k;G.ev.push({k:"chillido"})}e.x+=e.vx*dt;e.y+=e.vy*dt}break;
    case"ojo":e.x+=(e.x>700?-150:-24)*dt;e.y=e.y0+Math.sin(e.t*1.3+e.f)*46;e.cd-=dt;if(e.cd<0&&e.x<W&&e.x>p.x+60){e.cd=1.9/k;mala(G,e.x-20,e.y,Math.atan2(p.y-e.y,p.x-e.x),235*k);G.ev.push({k:"fuego"})}break;
    case"brasa":e.x-=120*k*dt;e.y=e.y0+Math.cos(e.t*1.8+e.f)*90;break;
  }}
function paso(G,inp,dt){
  if(G.modo!=="juego")return;
  const p=G.p,m=G.mej,Z=ZONAS[G.zona];G.t+=dt;G.tz+=dt;
  // Pío
  let ix=inp.x||0,iy=inp.y||0;const l=Math.hypot(ix,iy);if(l>1){ix/=l;iy/=l}
  p.inv=Math.max(0,p.inv-dt);p.dashCd=Math.max(0,p.dashCd-dt);
  if(inp.dash&&p.dashCd<=0){p.dash=.2;p.dashCd=.95*Math.pow(.75,m.pluma||0);p.dx=l>.1?ix/(Math.min(1,l)):1;p.dy=l>.1?iy/(Math.min(1,l)):0;G.ev.push({k:"dash",x:p.x,y:p.y})}
  if(p.dash>0){p.dash-=dt;p.vx=p.dx*900;p.vy=p.dy*900;if(p.dash<=0){p.vx*=.3;p.vy*=.3;p.inv=Math.max(p.inv,.12)}}
  else{const s=1-Math.exp(-14*dt);p.vx+=(ix*340-p.vx)*s;p.vy+=(iy*340-p.vy)*s}
  p.x=Math.max(30,Math.min(W-40,p.x+p.vx*dt));p.y=Math.max(30,Math.min(H-34,p.y+p.vy*dt));
  p.cd-=dt;if(inp.fuego&&p.cd<=0)dispara(G);
  if(G.combo&&(G.comboT-=dt)<=0)G.combo=0;
  // aparecen enemigos
  if(!G.jefe&&G.tz<Z.dur){G.sp-=dt;if(G.sp<=0){G.sp=Z.cada*(.75+rnd(G)*.5)*(1-.3*G.tz/Z.dur);aparece(G,Z)}}
  // balas de Pío
  for(const b of G.balas){b.x+=b.vx*dt;b.y+=b.vy*dt;
    for(const e of G.enem)if(e.hp>0&&Math.hypot(e.x-b.x,e.y-b.y)<e.r+7){b.x=9999;e.hp-=b.d;e.golpe=.09;G.ev.push({k:"toc",x:e.x-e.r,y:b.y});if(e.hp<=0)muere(G,e);break}}
  G.balas=G.balas.filter(b=>b.x<W+20&&b.y>-20&&b.y<H+20);
  // enemigos
  for(const e of[...G.enem]){mueveEnem(G,e,dt);if(e.hp>0&&Math.hypot(e.x-p.x,e.y-p.y)<e.r+13){if(p.dash>0){if(!e.dg||G.t-e.dg>.3){e.dg=G.t;e.hp-=2+2*(m.pico||0);e.golpe=.1;if(e.hp<=0)muere(G,e)}}else duele(G)}}
  G.enem=G.enem.filter(e=>e.hp>0&&e.x>-90&&e.y>-140&&e.y<H+140&&e.x<W+420);
  // balas enemigas: rozarlas sin que te den suma luz
  for(const b of G.malas){b.x+=b.vx*dt;b.y+=b.vy*dt;const d=Math.hypot(b.x-p.x,b.y-p.y);
    if(d<b.r+10){if(p.dash<=0&&p.inv<=0){duele(G);b.x=-999}}
    else if(d<b.r+30&&!b.roz){b.roz=1;G.pts+=15;G.ev.push({k:"roce",x:p.x,y:p.y})}}
  G.malas=G.malas.filter(b=>b.x>-30&&b.x<W+30&&b.y>-30&&b.y<H+30);
  // luz del sol
  const im=95+75*(m.iman||0);
  for(const c of G.luces){c.t+=dt;const d=Math.hypot(p.x-c.x,p.y-c.y)||1;
    if(d<im||c.va){c.va=1;const v=430+c.t*60;c.x+=(p.x-c.x)/d*v*dt;c.y+=(p.y-c.y)/d*v*dt}else{c.vx*=1-2.5*dt;c.vy*=1-2.5*dt;c.x+=(c.vx-55)*dt;c.y+=c.vy*dt}
    if(d<24){c.x=-999;G.luz++;G.pts+=10;G.ev.push({k:"luz",x:p.x,y:p.y});if(G.luz%45===0&&p.vida<p.max){p.vida++;G.ev.push({k:"vida",x:p.x,y:p.y})}}}
  G.luces=G.luces.filter(c=>c.x>-30&&c.t<12);
  if(G.modo==="juego"&&!G.jefe&&G.tz>Z.dur&&!G.enem.length)acabaZona(G);
}
function acabaZona(G){G.malas=[];G.modo="gana";G.ev.push({k:"zona"})}
raiz.Nucleo={W,H,TIPOS,ZONAS,MEJORAS,nuevo,paso,crea,rnd,mala,suelta};
})(typeof globalThis!=="undefined"?globalThis:window);
