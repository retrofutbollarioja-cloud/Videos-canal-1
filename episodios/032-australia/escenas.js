const tx=(x,y,s,q,f='#fff',e='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="800" fill="${f}" ${e}>${q}</text>`;
const fondo=(id,cs)=>`<defs>${lg(id,cs)}</defs>`+bg(`url(#${id})`);
// Silueta de Australia (lon,lat simplificados). auD(k): k px por grado; ancho = 35.9k
const AU=[[142.5,-10.7],[143.5,-14],[145.3,-15],[146,-18.5],[148.5,-20.2],[150.8,-23.2],[153.2,-25],[153.6,-28.6],[152.5,-32.3],[151,-34.2],[150,-37.2],[147.5,-38],[146.3,-39],[144.7,-38.2],[143.5,-38.8],[141,-38],[139.7,-36.5],[138.2,-35.6],[138.1,-33.2],[137,-35.2],[135.8,-34.8],[135.2,-33.5],[134,-32.7],[131.2,-31.5],[128.8,-31.7],[125.5,-32.5],[123.7,-33.9],[120,-33.9],[118,-35],[115.1,-34.3],[115.7,-32],[114.2,-28],[113.3,-26],[113.7,-22.6],[116.7,-20.6],[119.5,-20],[121.5,-19],[122.2,-17.2],[123.7,-16.8],[124.5,-15.5],[126.8,-14],[128.2,-14.9],[129.6,-14.9],[130.7,-12.4],[132.6,-11.5],[136.7,-12.2],[135.5,-14.8],[139.2,-17.4],[140.8,-17.4],[141.7,-14]];
const TAS=[[144.7,-40.7],[148.3,-40.9],[147.9,-43],[146.8,-43.6],[145.3,-42.5]];
const auD=(k,l=AU)=>'M'+l.map(([a,b])=>`${((a-133.45)*.89*k).toFixed(1)} ${(-(b+25.5)*k).toFixed(1)}`).join(' L')+'Z';
const adefs=`<defs>${lg('au',[[0,'#ffb04a'],[.6,'#f0803a'],[1,'#c9522e']])}<radialGradient id="lu" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="#fffdf2"/><stop offset=".6" stop-color="#dcdbe6"/><stop offset="1" stop-color="#8f90b4"/></radialGradient></defs>`;
// Australia de ancho W con cara opcional
const aus=(W,o={})=>{const k=W/35.9;return adefs+g(`translate(0 ${W*.022})`,P(auD(k)+auD(k,TAS),'#7a2f22',`stroke="#7a2f22" stroke-width="${W*.03}" stroke-linejoin="round"`))+P(auD(k)+auD(k,TAS),'url(#au)',`stroke="#ffe0a0" stroke-width="${W*.013}" stroke-linejoin="round"`)+
 g(`scale(${W/600})`,el(-120,-60,60,20,'#ffd08a','opacity=".5"')+el(60,-90,40,14,'#ffd08a','opacity=".5"')+P('M170 60 q50 -60 70 10 q-10 60 -50 90 q-40 -40 -20 -100Z','#7fb04a','opacity=".7"')+(o.cara===0?'':ojos(80,-10,1.25,{cb:'#6b2418',brow:8,...o})+boca(o.boca||'grin',46,1.15)+mofletes(150,46,1.2,'#ff5a4a')))};
// Luna de radio r con cara; giro desplaza los crateres (se nota que es una bola)
const CR=[[-.62,-.35,.16],[-.2,-.66,.12],[.5,-.52,.17],[.72,.1,.12],[-.75,.25,.13],[-.35,.62,.17],[.32,.7,.12],[1.2,-.2,.18],[1.5,.4,.14],[-1.3,.05,.2],[-1.6,-.5,.12],[1.9,.05,.16]];
const luna=(r,o={})=>adefs+el(0,0,r*1.16,r*1.16,'#fff8d8','opacity=".14"')+`<circle r="${r}" fill="url(#lu)"/>`+CR.map(([x,y,s])=>{let u=((x+(o.giro||0)+2)%4+4)%4-2;if(Math.abs(u)>=1.0)return'';const h=Math.sqrt(1-y*y),a=S(u*PI/2)*h,c=C(u*PI/2);return el(a*r*.96,y*r,s*r*Math.max(.08,c),s*r*.85,'#a9aac6','opacity=".75"')+el(a*r*.96+s*r*.12*c,y*r+s*r*.12,s*r*.8*Math.max(.08,c),s*r*.66,'#c3c4da','opacity=".9"')}).join('')+
 (o.cara===0?'':g(`scale(${r/260}) translate(${(o.cx||0)} 0)`,ojos(82,-24,1.4,{cb:'#4a4a78',brow:6,...o})+boca(o.boca||'smile',44,1.25,'#4a4a78')+mofletes(158,44,1.2,'#ff9fb4')));
// canguro inventado, de perfil mirando a la derecha; alto ~520, pies en y=0
const canguro=(t,o={})=>{const f='#d98f55',d='#b56f3c';return g(`scale(${o.dir||1} 1)`,ln(`M-70 -90 C-170 -60 -210 ${-10+12*S(t*6)} -300 ${-40+26*S(t*6)}`,d,46)+
 P('M-120 -120 C-130 -230 -40 -330 30 -340 C90 -340 110 -270 90 -180 C76 -90 20 -50 -40 -50 C-90 -50 -116 -80 -120 -120Z',f)+P('M20 -300 C80 -290 90 -220 70 -150 C56 -100 20 -80 -6 -90 C40 -150 40 -230 20 -300Z','#f6d3a4')+
 el(-50,-110,82,66,d)+ln(`M-50 -70 L${-20+(o.salto||0)*-40} -20 L${80-(o.salto||0)*60} ${-14+(o.salto||0)*30}`,d,34)+
 ln(`M60 -270 Q${110+(o.mano||0)*10} -250 ${130+(o.mano||0)*30} ${-226-(o.mano||0)*110}`,f,28)+el(130+(o.mano||0)*30,-226-(o.mano||0)*110,20,20,d)+
 g(`translate(70 -400) rotate(${4*S(t*4)})`,[-1,1].map(e=>g(`translate(${-20+e*30} -56) rotate(${e*14-8+4*S(t*7+e)})`,el(0,-54,22,68,f)+el(3,-50,11,48,'#f7b7a0'))).join('')+el(0,0,84,72,f)+el(56,22,62,42,'#e8a96e')+el(108,8,19,15,'#3a2229')+g('translate(16 -8)',el(0,-6,24,28,'#fff')+el(8+(o.lx||0)*6,-4+(o.ly||0)*8,14,17,'#24170f')+el(13+(o.lx||0)*6,-11+(o.ly||0)*8,5,5,'#fff'))+(o.boca=='o'?el(76,46,14,16,'#5a1f2c'):ln('M44 42 Q74 62 98 40','#6b3a22',8))))};
const flecha=(x,y,d,s)=>g(`translate(${x} ${y}) scale(${d*s} ${s})`,P('M0 -26 H70 V-62 L140 0 L70 62 V26 H0Z','#ffc832','stroke="#3a1a4a" stroke-width="8" stroke-linejoin="round"'));
// cinta metrica horizontal de x0 a x1
const cinta=(x0,x1,y)=>{let m='';for(let x=x0+16,i=0;x<x1-6;x+=22,i++)m+=ln(`M${x} ${y-26} v${i%5?18:32}`,'#5a3a10',5);return R(x0,y-28,Math.max(0,x1-x0),56,6,'#ffd84a','stroke="#b98414" stroke-width="5"')+m};
const mil=n=>n<1000?`${n}`:`${n}`;
const planeta=(x,y,r,c,d)=>el(x,y,r,r,c)+el(x-r*.3,y-r*.3,r*.4,r*.24,'#fff','opacity=".25"')+(d?ln(`M${x-r*1.7} ${y+r*.4} Q${x} ${y+r*1.1} ${x+r*1.7} ${y-r*.4}`,d,r*.2):'');
const A=[
t=>{const m=w(0,'mas'),l=w(0,'Luna'),k=B((t+.1)/.4),kl=B((t-l+.55)/.4),r=290,W=r*2*1.151,q=t>l-.05;
 return fondo('e0',[[0,'#0b0f3a'],[.55,'#3a2a8c'],[1,'#a04a9c']])+stars(t,60,1900)+rayos(540,1300,t*3,14,'#ffb04a',.09)+planeta(950,720,46,'#6fe0c8','#c8fff0')+
 [-1,1].map(s=>ln(`M${540+s*r} 700 V1660`,'#fff',7,`stroke-dasharray="6 26" opacity="${(.8*cl((t-m)/.3)).toFixed(2)}"`)).join('')+
 g(`translate(540 ${890+8*S(t*3)}) scale(${.8+.2*kl})`,luna(r*.999,{ly:.95,lx:0,boca:q?'o':'flat',brow:q?26:-6}))+
 g(`translate(540 ${L(2200,1400,k)}) rotate(${3*S(t*5)}) scale(${t>m?1+.05*S(t*14)*Math.exp(-(t-m)*3):1})`,aus(W,{ly:-.9,lx:.2,boca:'grin'}))+(q?burst(540,1400,(t-l)/.45,'#ffc832'):'')},
t=>{const n=w(1,'3476'),k0=w(1,'kilometros'),l=w(1,'lado'),K=E((t-n+.1)/(k0-n+.3)),r=330,x1=L(540-r,540+r,K),N=Math.round(3476*K);
 return fondo('e1',[[0,'#071f4a'],[.6,'#17619a'],[1,'#58c0c4']])+stars(t,60,1900)+planeta(130,1500,60,'#ff8a7a','#ffd0b0')+planeta(980,640,34,'#ffc832')+
 g(`translate(540 ${1130+6*S(t*3)}) rotate(${K>0&&K<1?2*S(t*30):0})`,luna(r,{ly:.7,lx:L(-1,1,K),boca:K>0&&K<1?'grin':'smile',brow:K>0&&K<1?22:8}))+
 cinta(540-r,x1,1370)+R(x1-10,1318,110,104,24,'#e0475a','stroke="#7a1f34" stroke-width="7"')+el(x1+45,1370,28,28,'#fff')+
 [-1,1].map(s=>ln(`M${540+s*r} 1180 V1440`,'#ffc832',9,`opacity="${s<0||K>=1?1:0}"`)).join('')+
 g(`translate(${x1+30} ${1640-Math.abs(S(t*9))*(K>0&&K<1?60:8)}) scale(.62)`,'')+
 tag(540,720,K<=0?'¿Cuánto mide?':`${N} km`,t,.15,{size:K<=0?70:104,rot:-3})+(K>=1?burst(540,720,(t-k0-.2)/.45,'#fff'):'')+
 [0,1,2].map(i=>t>l-.1?flecha(540+(i-1)*150-60,1540,S(t*8)>0?1:1,.8*B((t-l-i*.07)/.25)):'').join('')},
t=>{const c=w(2,'casi'),n=w(2,'4000'),K=E((t-.1)/(n-.1+.3)),W=880,x0=540-W/2,x1=L(x0,x0+W,K),N=Math.min(4000,Math.round(4000*K/50)*50);
 return fondo('e2',[[0,'#0a5a8a'],[.5,'#1fa3c4'],[1,'#7fe0d0']])+Array.from({length:22},(_,i)=>{const x=rnd(i)*1080,y=620+rnd(i+7)*1250;return ln(`M${x-30+14*S(t*2+i)} ${y} q18 -16 36 0 q18 16 36 0`,'#fff',7,'opacity=".28"')}).join('')+
 g('translate(540 1190)',aus(W,{lx:L(-.9,.9,K),ly:-.6,boca:'grin'}))+cinta(x0,x1,1490)+
 g(`translate(${x1-40} ${1466-Math.abs(S(K*PI*4))*90}) scale(.38)`,canguro(t,{mano:.4,salto:Math.abs(S(K*PI*4)),lx:.5}))+
 g(`translate(${540} 720) rotate(-3) scale(${B((t-.05)/.3)})`,(q=>R(-300,-85,600,170,85,'#ffc832')+tx(0,34,K>=1?70:104,q,'#3a1a4a'))(`${K>=1?'casi ':''}${N} km`))+(K>=1?burst(540,720,(t-n-.3)/.4,'#fff'):'')},
t=>{const d=w(3,'delante'),a=w(3,'asomaria'),o=w(3,'dos'),r=340,W=r*2*1.151,k=E((t-.05)/(d+.1)),on=t>a-.1;
 return fondo('e3',[[0,'#1a0b3a'],[.55,'#6a2a8c'],[1,'#ff7a8a']])+stars(t,60,1900)+rayos(540,1120,t*2,18,'#fff',.05)+
 g('translate(540 1010)',luna(r,{ly:t<d?-.2:.9,lx:0,brow:on?26:6,boca:'o'}))+[-1,1].map(s=>on?ln(`M${540+s*r} 760 V1700`,'#fff',8,'stroke-dasharray="6 26"'):'').join('')+
 g(`translate(${L(-600,540,B(k))} 1410) rotate(${(1-k)*-14})`,aus(W,{lx:on?S(t*7):.3,ly:0,boca:'grin'}))+
 (on?[-1,1].map(s=>{const z=B((t-(s<0?a:o)+.1)/.3);return z<=0?'':flecha(540+s*(W/2+12+6*S(t*10)),1400,s,z*.72)+tag(540+s*(s<0?330:300),1190,s<0?'¡Aquí!':'¡Y aquí!',t,(s<0?a:o)-.05,{size:54,rot:s*5,fill:'#fff'})}).join(''):'')},
t=>{const tr=w(4,'truco'),b=w(4,'bola'),on=t>b-.15,u=t-b+.15,y=on?1060+260*(1-Math.abs(C(u*4.4)))*0+ -Math.abs(S(u*5))*170+170:1130+8*S(t*3);
 return fondo('e4',[[0,'#0c3a4a'],[.5,'#1f9a8a'],[1,'#ffe08a']])+[0,1,2,3,4,5,6].map(i=>P(`M${i*180-90} 560 h90 v1140 h-90Z`,'#fff','opacity=".07"')).join('')+el(540,1700,620,150,'#5a2a6a')+el(540,1680,620,150,'#8a4a9c')+el(540,1610,on?260-60*Math.abs(S(u*5)):230,40,'#5a2a6a','opacity=".5"')+
 g(`translate(540 ${on?y+140:y+160}) scale(${on?1+.06*C(u*10):1} ${on?1-.06*C(u*10):1})`,luna(300,{giro:t*(on?1.6:.35),cx:0,lx:on?S(t*5):.4,boca:on?'grin':'smile',brow:on?18:-2,blink:!on&&t>tr&&t<tr+.25?1:0})+
 g(`translate(0 ${-270}) rotate(${on?8*S(u*10):-8})`,R(-190,-20,380,40,20,'#1c1436')+R(-120,-230,240,220,14,'#2c2054')+R(-120,-70,240,42,0,'#e0475a')))+
 (t>tr-.1?Array.from({length:9},(_,i)=>{const a=i*2*PI/9+t,z=B((t-tr-i*.03+.1)/.3);return P('M0 -34 L9 -9 L34 0 L9 9 L0 34 L-9 9 L-34 0 L-9 -9Z','#ffe07a',`transform="translate(${540+440*C(a)} ${1130+400*S(a)}) scale(${z*(.7+.3*S(t*8+i))})"`)}).join(''):'')},
t=>{const p=w(5,'pelaras'),n=w(5,'naranja'),pi=w(5,'piel'),c=w(5,'cabrian'),v=w(5,'5'),pel=E((t-p+.1)/(n-p+.5)),k=E((t-pi+.15)/.45);
 const suelto=Array.from({length:40},(_,i)=>{const z=i/39;return [210*S(z*9+.6)*(1-.25*z)+0,z*620]});
 const pts=[[290,975],[790,975],[290,1275],[790,1275],[540,1555]];
 return fondo('e5',[[0,'#3a0f4a'],[.5,'#c8486a'],[1,'#ffb35c']])+rayos(540,1200,t*2,14,'#fff',.06)+
 (k<1?g(`translate(540 ${L(960,-500,k)})`,luna(270,{lx:0,ly:.8,brow:24,boca:'o'})+`<clipPath id="pe"><circle r="276"/></clipPath><g clip-path="url(#pe)">${[0,1,2,3].map(i=>pel*4>i?P(`M-290 ${-210+i*120} Q0 ${-120+i*120} 290 ${-210+i*120} L290 ${-140+i*120} Q0 ${-50+i*120} -290 ${-140+i*120}Z`,'#ffb04a',`opacity="${cl(pel*4-i)*.9}"`):'').join('')}</g>`+ojos(85,-24,1.45,{cb:'#4a4a78',brow:24,ly:.8})+boca('o',46,1.3)+
  g('translate(150 170)',ln('M'+suelto.slice(0,Math.max(2,Math.floor(pel*40))).map(([x,y])=>`${x} ${y}`).join(' L'),'#8f90b4',74)+ln('M'+suelto.slice(0,Math.max(2,Math.floor(pel*40))).map(([x,y])=>`${x} ${y}`).join(' L'),'#e6e5ee',58)+suelto.slice(0,Math.max(2,Math.floor(pel*40))).filter((_,i)=>i%5==2).map(([x,y])=>el(x,y,17,13,'#b4b5cf')).join(''))):'')+
 (k>0?g(`translate(540 ${L(2300,1265,B(k))}) scale(${1+.01*S(t*6)} 1.08)`,P('M-500 -330 C-420 -470 -190 -400 0 -440 C200 -470 440 -440 500 -300 C540 -160 480 -60 510 90 C540 270 470 440 270 430 C100 420 -60 460 -250 440 C-460 440 -540 280 -500 100 C-470 -40 -540 -200 -500 -330Z','#e6e5ee','stroke="#8f90b4" stroke-width="16"')+[[-420,-120,50],[-60,-350,44],[430,-60,50],[20,370,42],[-440,360,36],[440,360,38],[-20,-190,34]].map(([x,y,r])=>el(x,y,r,r*.8,'#b4b5cf')).join('')):'')+
 (t>c-.15?pts.map(([x,y],i)=>{const z=B((t-L(c-.1,v+.05,i/4))/.28);return z<=0?'':g(`translate(${x} ${y}) scale(${z}) rotate(${3*S(t*5+i)})`,aus(440,{lx:S(t*3+i),boca:'grin'}))+g(`translate(${x+150} ${y-110}) scale(${z})`,el(0,0,40,40,'#3a1a4a')+tx(0,18,50,i+1))}).join(''):'')+(t>v?tag(540,735,'¡Casi 5!',t,v+.1,{size:80,rot:-4}):'')},
t=>{const g0=w(6,'gana'),a=w(6,'Australia'),s=w(6,'solo'),p=w(6,'perfil'),on=t>s-.2;
 return fondo('e6',[[0,'#0f1a5a'],[.5,'#3f6ad0'],[1,'#a0e0f0']])+(on?'':rayos(400,1000,t*3,14,'#ffc832',.16))+stars(t,24,1000)+Array.from({length:26},(_,i)=>R(rnd(i)*1080,(rnd(i+5)*1400+t*260)%1400+560,16,26,4,['#ffc832','#e0475a','#6ff0c0','#fff'][i%4],`transform="rotate(${i*40+t*90} ${rnd(i)*1080} ${(rnd(i+5)*1400+t*260)%1400+560})"`)).join('')+
 R(90,1130,520,1100,20,'#ffc832')+tx(350,1270,130,'1','#3a1a4a')+R(610,1260,400,1000,20,'#d8d9ea')+tx(810,1370,110,'2','#3a1a4a')+
 g(`translate(350 ${915-(t>a&&!on?Math.abs(S(t*9))*40:0)})`,aus(500,{lx:.8,ly:on?.2:-.2,boca:'grin'})+g(`translate(0 -235) scale(${B((t-g0+.1)/.3)})`,P('M-90 0 L-110 -100 L-50 -52 L0 -130 L50 -52 L110 -100 L90 0Z','#ffc832','stroke="#b97a14" stroke-width="8" stroke-linejoin="round"')+el(0,-34,15,15,'#e0475a')))+
 g(`translate(810 1105)`,luna(155,{giro:0,lx:-.9,ly:on?0:.4,boca:on?'grin':'mal',brow:on?16:-8}))+
 g(`translate(330 ${L(2300,1480,B((t-s+.25)/.4))}) scale(.86)`,body({arm:16})+head({t,glass:1,look:[.6,-.6],mouth:'grin',brow:12})+g('translate(505 80) rotate(6)',R(-230,-90,460,170,22,'#fff','stroke="#3a1a4a" stroke-width="10"')+tx(0,-14,56,'¡Solo de','#3a1a4a')+tx(0,50,56,'perfil!','#e0475a')))}
];
