// NÚCLEO: los números del juego. No dibuja nada, así se puede probar sin navegador.
(function(raiz){
const MAQ=[
 {id:"dron",n:"Dron recolector",d:"Barre el polvo cercano",c:15,p:.4},
 {id:"red",n:"Red de polvo",d:"Pesca nubes enteras",c:160,p:3},
 {id:"remol",n:"Remolcador",d:"Arrastra asteroides",c:2200,p:22},
 {id:"ancla",n:"Ancla lunar",d:"Saca lunas de su órbita",c:3.2e4,p:150},
 {id:"boca",n:"Devoraplanetas",d:"Un planeta por bocado",c:4.8e5,p:1050},
 {id:"sifon",n:"Sifón estelar",d:"Bebe estrellas con pajita",c:7.5e6,p:7800},
 {id:"telar",n:"Telar de galaxias",d:"Enrolla galaxias enteras",c:1.3e8,p:6.2e4},
 {id:"motor",n:"Motor del vacío",d:"Se come el espacio mismo",c:2.4e9,p:5.4e5}];
const ETAPAS=[{n:"Mota oscura",m:0},{n:"Tragapolvo",m:600},{n:"Rompelunas",m:2.5e4},{n:"Devoramundos",m:9e5},{n:"Apagaestrellas",m:4e7},{n:"Rey de la galaxia",m:2e9},{n:"Fin de los cúmulos",m:1.2e11},{n:"El último agujero",m:3e13},{n:"Todo el universo",m:1e18}];
// La constelación: cada estrella es una mejora. x,y = sitio en el dibujo; de = estrella anterior
const N=(id,n,d,c,x,y,de,e)=>({id,n,d,c,x,y,de,e});
const ARBOL=[
 N("ini","Horizonte","Todo lo que atrapas a mano vale el doble",40,0,0,null,{mano:2}),
 // arriba: la mano
 N("m1","Campo ancho","Tu campo de atracción es un 35 % más grande",150,0,-1,"ini",{radio:1.35}),
 N("m2","Agarre fuerte","Lo atrapado a mano vale el triple",1800,-.8,-2,"m1",{mano:3}),
 N("m3","Cosecha doble","Aparece un 60 % más de materia",6500,.8,-2,"m1",{lluvia:1.6}),
 N("m4","Campo enorme","Tu campo es un 40 % más grande",1.1e5,-1.6,-3,"m2",{radio:1.4}),
 N("m5","Mano de dios","Lo atrapado a mano vale el cuádruple",3e6,-.8,-3.8,"m4",{mano:4}),
 N("m6","Diluvio","Aparece el doble de materia",9e6,1.6,-3,"m3",{lluvia:1.8}),
 N("m7","Marea eterna","Lo atrapado a mano vale 5 veces más",4e9,.8,-3.8,"m6",{mano:5}),
 // derecha: las máquinas
 N("p1","Motores limpios","Todas las máquinas producen el doble",400,1,0,"ini",{prod:2}),
 N("p2","Enjambre","Los drones producen 6 veces más",3000,2,-.8,"p1",{maq:[0,6]}),
 N("p3","Malla fina","Las redes producen 5 veces más",1.5e4,2,.8,"p1",{maq:[1,5]}),
 N("p4","Tándem","Los remolcadores producen 5 veces más",1.6e5,3,-1.4,"p2",{maq:[2,5]}),
 N("p5","Fusión fría","Todas las máquinas producen el doble",8e5,3,0,"p2",{prod:2}),
 N("p6","Cadena de lunas","Las anclas producen 5 veces más",2.6e6,3,1.4,"p3",{maq:[3,5]}),
 N("p7","Hambre","Los devoraplanetas producen 5 veces más",4.5e7,4,-1,"p5",{maq:[4,5]}),
 N("p8","Supernovas","Los sifones producen 5 veces más",9e8,4,1,"p6",{maq:[5,5]}),
 N("p9","Materia oscura","Todas las máquinas producen el triple",2e10,5,0,"p7",{prod:3}),
 N("p10","Hilo infinito","Los telares producen 5 veces más",1.2e11,5,1.4,"p8",{maq:[6,5]}),
 N("p11","Vacío perfecto","Los motores producen 5 veces más",2.5e12,6,.7,"p9",{maq:[7,5]}),
 // izquierda: la suerte
 N("s1","Ojo atento","10 % de atrapar algo raro que vale 10 veces más",700,-1,0,"ini",{crit:.1}),
 N("s2","Cometas","Pasan cometas dorados: atrápalos",5000,-2,-.8,"s1",{cometa:1}),
 N("s3","Buena estrella","Otro 10 % de atrapar cosas raras",6e4,-2,.8,"s1",{crit:.1}),
 N("s4","Cola larga","Los cometas pasan el doble de a menudo",4e5,-3,-1.4,"s2",{cometa:2}),
 N("s5","Raro de verdad","Lo raro vale 25 veces más, y no 10",7e6,-3,.6,"s3",{critX:2.5}),
 N("s6","Oro puro","Los cometas valen el triple",1.5e8,-4,-.7,"s4",{oro:3}),
 N("s7","Imposible","Otro 15 % de atrapar cosas raras",5e9,-4,1.1,"s5",{crit:.15}),
 // abajo: el tiempo
 N("t1","Onda gravitatoria","Barra espaciadora: te tragas todo lo que se ve",900,0,1,"ini",{onda:1}),
 N("t2","Reloj blando","La onda se carga el doble de rápido",2.2e4,-.8,2,"t1",{ondaV:2}),
 N("t3","Piloto automático","Tu campo caza solo cuando no mueves el ratón",9e4,.8,2,"t1",{auto:1}),
 N("t4","Sueño profundo","Con el juego cerrado produces al 100 %, no al 40 %",1.2e6,1.6,3,"t3",{fuera:1}),
 N("t5","Tsunami","Lo que traga la onda vale 4 veces más",2e7,-1.6,3,"t2",{ondaX:4}),
 N("t6","Dilatación","Todo produce el doble",6e8,-.8,3.8,"t5",{prod:2,mano:2}),
 N("t7","Bucle","La onda se lanza sola",3e10,.8,3.8,"t4",{ondaA:1})];
// Mejoras eternas: se pagan con singularidades y no se pierden con el Big Bang
const ETERNAS=[
 {id:"e1",n:"Memoria",d:"Empiezas cada universo con 10 drones y 5 redes",c:1},
 {id:"e2",n:"Densidad",d:"Todo vale el triple para siempre",c:3},
 {id:"e3",n:"Astrónomo",d:"Las estrellas del árbol cuestan la mitad",c:6},
 {id:"e4",n:"Ganga cósmica",d:"Las máquinas suben de precio más despacio",c:12},
 {id:"e5",n:"Horizonte eterno",d:"Conservas la fila del centro del árbol",c:25},
 {id:"e6",n:"Dios del vacío",d:"Todo vale 10 veces más para siempre",c:60}];
const porId=Object.fromEntries(ARBOL.map(a=>[a.id,a])),INI=["ini","m1","p1","s1","t1"];
const num=v=>Number.isFinite(v)&&v>=0?v:0;
function nuevo(g){g=g||{};const G={m:num(g.m),tot:num(g.tot),max:num(g.max),maq:MAQ.map((_,i)=>Math.floor(num(g.maq?.[i]))),arb:new Set((Array.isArray(g.arb)?g.arb:[]).filter(i=>porId[i])),et:new Set((Array.isArray(g.et)?g.et:[]).filter(i=>ETERNAS.some(e=>e.id===i))),sing:Math.floor(num(g.sing)),singT:Math.floor(num(g.singT)),bangs:Math.floor(num(g.bangs)),t:num(g.t),fin:!!g.fin,onda:num(g.onda)};calc(G);return G}
const guarda=G=>({m:G.m,tot:G.tot,max:G.max,maq:G.maq,arb:[...G.arb],et:[...G.et],sing:G.sing,singT:G.singT,bangs:G.bangs,t:G.t,fin:G.fin,onda:G.onda});
function calc(G){const f=G.f={mano:1,radio:1,lluvia:1,prod:1,crit:0,critX:1,cometa:0,oro:1,onda:0,ondaV:1,ondaX:1,ondaA:0,auto:0,fuera:0,maq:MAQ.map(()=>1)};
 for(const id of G.arb){const e=porId[id].e;for(const k in e){if(k==="maq")f.maq[e.maq[0]]*=e.maq[1];else if(k==="crit")f.crit+=e.crit;else if(["onda","ondaA","auto","fuera"].includes(k))f[k]=1;else if(k==="cometa")f.cometa=Math.max(f.cometa,e.cometa);else f[k]*=e[k]}}
 // cada 25 máquinas iguales, esa máquina dobla
 G.glob=(1+G.singT*.25)*(G.et.has("e2")?3:1)*(G.et.has("e6")?10:1);
 G.pm=MAQ.map((q,i)=>q.p*G.maq[i]*f.maq[i]*2**Math.floor(G.maq[i]/25)*f.prod*G.glob);G.ps=G.pm.reduce((a,b)=>a+b,0);
 G.mano=(1*G.glob+G.ps*.07)*f.mano**.8;return G}
const crece=G=>G.et.has("e4")?1.13:1.15;
function precio(G,i,n=1){const r=crece(G);return MAQ[i].c*r**G.maq[i]*(r**n-1)/(r-1)}
function maximo(G,i){const r=crece(G);return Math.max(0,Math.floor(Math.log(G.m*(r-1)/(MAQ[i].c*r**G.maq[i])+1)/Math.log(r)+1e-9))}
function compra(G,i,n=1){const c=precio(G,i,n);if(!(n>0)||c>G.m)return false;G.m-=c;G.maq[i]+=n;calc(G);return true}
const costeA=(G,a)=>a.c*(G.et.has("e3")?.5:1),abierta=(G,a)=>!a.de||G.arb.has(a.de);
function aprende(G,id){const a=porId[id];if(!a||G.arb.has(id)||!abierta(G,a)||G.m<costeA(G,a))return false;G.m-=costeA(G,a);G.arb.add(id);calc(G);return true}
function suma(G,v){G.m+=v;G.tot+=v;G.max=Math.max(G.max,G.tot)}
// v = tamaño del objeto (1 polvo … 6 grande). Devuelve lo ganado y si fue raro
function atrapa(G,v=1,azar=Math.random(),x=1){const raro=azar<G.f.crit,g=G.mano*v*x*(raro?10*G.f.critX:1);suma(G,g);return{g,raro}}
function cometa(G){const g=Math.max(G.mano*60,G.ps*45)*G.f.oro;suma(G,g);return g}
function paso(G,dt){G.t+=dt;suma(G,G.ps*dt);if(G.f.onda)G.onda=Math.min(1,G.onda+dt/30*G.f.ondaV)}
const etapa=G=>{let i=0;while(i<ETAPAS.length-1&&G.tot>=ETAPAS[i+1].m)i++;return i};
const singGana=G=>Math.max(0,Math.floor(Math.sqrt(G.tot/4e9)*(G.tot>=4e9?1:0)));
const topeS=v=>v>60?Math.floor(60*(v/60)**.45):v; // que un universo enorme no regale miles
const gana=G=>topeS(singGana(G));
function bigbang(G){const s=gana(G);if(s<1)return 0;G.sing+=s;G.singT+=s;G.bangs++;G.m=0;G.tot=0;G.onda=0;G.maq=MAQ.map(()=>0);G.arb=new Set(G.et.has("e5")?INI:[]);if(G.et.has("e1")){G.maq[0]=10;G.maq[1]=5}calc(G);return s}
function eterna(G,id){const e=ETERNAS.find(e=>e.id===id);if(!e||G.et.has(id)||G.sing<e.c)return false;G.sing-=e.c;G.et.add(id);calc(G);return true}
function fuera(G,seg){const s=Math.min(num(seg),8*3600);if(s<60)return 0;const g=G.ps*s*(G.f.fuera?1:.4);suma(G,g);return g}
const SUF=["","K","M","B","T","Qa","Qi","Sx","Sp","Oc","No"];
function fmt(v){if(!(v>=0))return"0";if(v<1000)return v<10&&v%1>.04?v.toFixed(1).replace(".",","):String(Math.floor(v+1e-6));let i=Math.floor(Math.log10(v)/3+1e-9),q=v/1000**i;if(q>=999.5){q/=1000;i++}return i<SUF.length?(q<10?q.toFixed(2):q<100?q.toFixed(1):q.toFixed(0)).replace(".",",")+" "+SUF[i]:v.toExponential(2).replace(".",",")}
raiz.Nucleo={MAQ,ETAPAS,ARBOL,ETERNAS,porId,nuevo,guarda,calc,precio,maximo,compra,costeA,abierta,aprende,suma,atrapa,cometa,paso,etapa,gana,bigbang,eterna,fuera,fmt};
})(globalThis);
