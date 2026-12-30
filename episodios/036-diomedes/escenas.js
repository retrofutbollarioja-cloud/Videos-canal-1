const tx=(x,y,s,q,f='#fff',e='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="800" fill="${f}" ${e}>${q}</text>`;
const fondo=(id,cs)=>`<defs>${lg(id,cs)}</defs>`+bg(`url(#${id})`);
// mapa del estrecho de Bering simplificado (lon,lat); centro en las islas
const RU=[[-184,71],[-180,69],[-176.5,67.7],[-172.5,67],[-169.8,66.1],[-172,65.5],[-172.6,64.4],[-175.7,64.8],[-176.5,65.5],[-178.6,66.2],[-179.6,65.3],[-182.5,64.7],[-180.5,62.6],[-184,62]];
const AL=[[-150,72.5],[-156.6,71.3],[-161.5,70.3],[-166.6,68.4],[-163.6,67.1],[-161.9,66.4],[-164.2,66.6],[-168.1,65.6],[-166.4,64.7],[-161.2,64.5],[-161,63.5],[-164.6,63],[-166,61.7],[-164.8,60.5],[-162,60],[-150,59]];
const px=([a,b])=>[540+(a+168.97)*46.8,1150-(b-65.8)*115];
const co=l=>'M'+l.map(p=>px(p).map(v=>v.toFixed(0)).join(' ')).join(' L')+'Z';
const pais=(l,c,s)=>P(co(l),s,`stroke="${s}" stroke-width="30" stroke-linejoin="round" transform="translate(0 16)"`)+P(co(l),c,'stroke="#fff6d8" stroke-width="10" stroke-linejoin="round"');
const olas=(t,y0=620,n=26,c='#fff')=>Array.from({length:n},(_,i)=>{const x=rnd(i)*1080,y=y0+rnd(i+7)*(1900-y0);return ln(`M${x-34+14*S(t*2+i)} ${y} q20 -18 40 0 q20 18 40 0`,c,7,'opacity=".28"')}).join('');
const casa=(x,y,s,c)=>g(`translate(${x} ${y}) scale(${s})`,R(-34,-50,68,54,4,c)+P('M-44 -48 L0 -92 L44 -48Z','#5a2a4a')+R(-12,-34,24,24,3,'#ffe88a'));
const pdefs=`<defs>${lg('r1',[[0,'#b8a0d0'],[.5,'#8468a8'],[1,'#4c3a74']])}${lg('r2',[[0,'#ffc890'],[.5,'#e08a5a'],[1,'#94483e']])}${lg('mar',[[0,'#3fb0d0'],[1,'#0f4a80']])}${lg('hie',[[0,'#f4fcff'],[1,'#a8d8f0']])}</defs>`;
// isla grande (rusa): meseta morada con gorro de lana. base en y=0, ancho ~560
const grande=(t,o={})=>pdefs+P('M-290 20 C-280 -110 -236 -150 -214 -270 C-200 -350 -120 -372 -20 -366 C90 -374 180 -350 204 -270 C224 -160 276 -110 290 20Z','url(#r1)','stroke="#3a2a5a" stroke-width="10" stroke-linejoin="round"')+ln('M-190 -130 l30 -70 M-236 -30 l24 -60 M186 -100 l-26 -66 M236 -20 l-20 -50','#3a2a5a',9,'opacity=".35"')+
 P('M-214 -270 C-200 -350 -120 -372 -20 -366 C90 -374 180 -350 204 -270 C176 -240 150 -292 112 -262 C76 -232 44 -288 0 -262 C-44 -234 -84 -290 -124 -262 C-160 -238 -190 -250 -214 -270Z','#fff')+
 ojos(84,-160,1.55,{cb:'#2a1a4a',...o})+boca(o.boca||'smile',-78,1.35,'#2a1a4a')+mofletes(158,-82,1.3)+
 (o.gorro===0?'':g('translate(0 -352) rotate(-4)',P('M-140 10 C-140 -150 140 -150 140 10Z','#e0405a')+[-90,-30,30,90].map(x=>ln(`M${x} -8 Q${x*.8} -80 ${x*.3} -104`,'#b02a48',8)).join('')+R(-160,-18,320,58,28,'#fff0f0')+el(0,-124,38,38,'#fff')));
// isla pequeña (EE. UU.): naranja con pueblo y gorra azul
const peque=(t,o={})=>pdefs+P('M-200 20 C-190 -80 -166 -110 -150 -190 C-136 -250 -80 -262 -10 -258 C70 -264 130 -246 146 -186 C160 -110 190 -80 200 20Z','url(#r2)','stroke="#7a3428" stroke-width="10" stroke-linejoin="round"')+
 P('M-150 -190 C-136 -250 -80 -262 -10 -258 C70 -264 130 -246 146 -186 C120 -168 100 -208 70 -186 C40 -166 20 -204 -14 -184 C-46 -166 -70 -206 -98 -184 C-120 -168 -140 -176 -150 -190Z','#fff')+
 (o.casas===0?'':casa(-150,14,.72,'#5ad0c0')+casa(-94,18,.62,'#ffd84a')+casa(150,14,.72,'#ff7a94')+casa(98,18,.6,'#8ab0ff'))+
 ojos(60,-112,1.2,{cb:'#5a2018',...o})+boca(o.boca||'smile',-52,1.05,'#5a2018')+mofletes(114,-56,1)+
 (o.gorro===0?'':g('translate(0 -240) rotate(5)',P('M-96 10 C-96 -110 96 -110 96 10Z','#3a6ae0')+P('M-100 0 C-170 0 -190 26 -190 36 C-120 26 -40 24 96 14 L96 0Z','#2a4aa8')+el(0,-80,13,13,'#ffc832')));
const agua=(y,t,o={})=>pdefs+P(`M-60 ${y} `+Array.from({length:31},(_,i)=>`L${-60+i*40} ${(y+9*S(i*.9+t*4)).toFixed(1)}`).join(' ')+` L1160 2300 H-60Z`,'url(#mar)')+[0,1,2,3].map(j=>Array.from({length:5},(_,i)=>ln(`M${i*250+(j%2)*120-60+16*S(t*2+j)} ${y+90+j*90} q30 -20 60 0 q30 20 60 0`,'#fff',8,'opacity=".28"')).join('')).join('');
const cal=(x,y,s,a,b,c,rot=0)=>g(`translate(${x} ${y}) rotate(${rot}) scale(${s})`,R(-150,-150,300,300,26,'#fff','stroke="#2a1f4a" stroke-width="10"')+P('M-150 -70 V-124 Q-150 -150 -124 -150 H124 Q150 -150 150 -124 V-70Z',c)+[-70,70].map(q=>R(q-9,-180,18,56,9,'#2a1f4a')).join('')+tx(0,-92,46,a)+tx(0,90,170,b,'#2a1f4a'));
const aurora=(t)=>[0,1,2].map(i=>{let d=`M-60 ${700+i*70}`;for(let x=-60;x<=1140;x+=60)d+=` L${x} ${(690+i*80+46*S(x*.006+t*.9+i)).toFixed(0)}`;return ln(d,['#5af0b0','#6ad0ff','#c08aff'][i],56,'opacity=".22"')}).join('');
const reloj=(x,y,s,h,c,o={})=>g(`translate(${x} ${y}) scale(${s})`,el(0,0,206,206,c)+el(0,0,172,172,'#fff')+Array.from({length:12},(_,i)=>ln(`M${142*S(i*PI/6)} ${-142*C(i*PI/6)} L${156*S(i*PI/6)} ${-156*C(i*PI/6)}`,'#2a1f4a',i%3?8:15)).join('')+ln(`M0 0 L${122*S(h*2*PI)} ${-122*C(h*2*PI)}`,'#e0405a',14)+ln(`M0 0 L${84*S(h*PI/6)} ${-84*C(h*PI/6)}`,'#2a1f4a',20)+el(0,0,17,17,'#2a1f4a'));
// morsa inventada con maleta; pies en y=0
const morsa=(t,o={})=>g(`scale(${o.dir||1} 1)`,P('M-150 0 C-190 -190 -110 -330 10 -330 C130 -330 190 -190 160 0Z','#a8705a','stroke="#5a3028" stroke-width="8"')+el(10,-70,100,84,'#c89478')+P('M-140 -6 C-230 -10 -260 -50 -300 -40 C-280 0 -200 30 -130 10Z','#8a5444')+
 ojos(56,-236,1.1,{cb:'#4a241c',...o})+el(-32,-168,52,42,'#e0b498')+el(48,-168,52,42,'#e0b498')+el(8,-200,28,18,'#3a1f1c')+[[-50,-166],[-26,-156],[42,-156],[66,-166]].map(([x,y])=>el(x,y,5,5,'#7a4a3a')).join('')+P('M-34 -136 L-24 -54 L-8 -134Z','#fffbe8')+P('M26 -134 L42 -54 L52 -136Z','#fffbe8')+
 P('M-90 -266 Q8 -400 106 -266 Q8 -300 -90 -266Z','#3a9a8a')+el(8,-346,20,20,'#fff')+g(`translate(180 ${-60+(o.sal||0)})`,ln('M-40 -30 L0 -6','#8a5444',34)+R(-20,0,130,100,16,'#ffc832','stroke="#8a5a14" stroke-width="7"')+ln('M20 0 v-24 h50 v24','#8a5a14',10)+R(-20,40,130,14,0,'#e0405a')));
const A=[
t=>{const ru=w(0,'Rusia'),u=w(0,'Estados'),m=w(0,'menos'),q=w(0,'4'),k=E((t-m+.25)/.45),sus=t>w(0,'estan');
 return fondo('i0',[[0,'#0b3a7a'],[.5,'#1f86b8'],[1,'#58d0d0']])+olas(t)+
 g(`translate(${L(-300,0,B((t+.25)/.4))} 0)`,pais(RU,'#c0587a','#6a2048')+g('translate(180 1050) scale(.9)',ojos(56,-10,1.3,{cb:'#4a1030',lx:.9,ly:.4,brow:sus?20:4})+boca(sus?'o':'smile',44,1.1,'#4a1030')+mofletes(108,42,1.1))+g('translate(190 1190)',tag(0,0,'RUSIA',t,ru-.2,{size:52,rot:-4,fill:'#fff'})))+
 g(`translate(${L(300,0,B((t-u+.4)/.4))} 0)`,pais(AL,'#ffa84a','#a0501e')+g('translate(890 1225) scale(.9)',ojos(56,-10,1.3,{cb:'#6a2f10',lx:-.9,ly:0,brow:sus?20:4})+boca(sus?'o':'smile',44,1.1,'#6a2f10')+mofletes(108,42,1.1))+g('translate(890 1355)',tag(0,0,'EE. UU.',t,u-.1,{size:52,rot:4,fill:'#fff'})))+
 (k<=0?`<circle cx="540" cy="1140" r="${26+8*S(t*8)}" fill="none" stroke="#fff" stroke-width="9"/>`:g(`translate(540 1140) scale(${B((t-m+.25)/.45)})`,`<clipPath id="lup"><circle r="320"/></clipPath><circle r="350" fill="#ffc832" stroke="#7a4a10" stroke-width="10"/><g clip-path="url(#lup)">${R(-340,-340,680,680,0,'#8adcf0')}${el(-140,-190,90,30,'#fff')}${el(170,-230,80,26,'#fff')}${g('translate(-150 90) scale(.62)',grande(t,{lx:.9,brow:10}))}${g('translate(190 90) scale(.62)',peque(t,{lx:-.9,brow:10}))}${g('translate(-540 0)',agua(80,t))}${t>q-.15?ln(`M${-10-(0)} 150 H64`,'#fff',10)+ln('M10 128 L-14 150 L10 172 M44 128 L68 150 L44 172','#fff',10)+tag(27,232,'3,8 km',t,q-.1,{size:58}):''}</g>`))},
t=>{const v=w(1,'vecinas'),gr=w(1,'grande'),r=w(1,'rusa'),p=w(1,'pequena'),e=w(1,'estadounidense'),kg=t>gr-.1&&t<p-.1,kp=t>p-.1;
 return fondo('i1',[[0,'#2a1a6a'],[.45,'#e0607a'],[.68,'#ffc88a']])+el(560,1290,150,150,'url(#sun)')+el(560,1290,80,80,'#fff0b8')+[[160,760],[900,820]].map(([x,y],i)=>g(`translate(${x+20*S(t+i)} ${y})`,el(-40,0,70,24,'#fff')+el(20,-16,70,34,'#fff'),.5)).join('')+
 g(`translate(300 ${L(1900,1450,B((t-.05)/.45))}) scale(${kg?1.02+.05*S((t-gr)*12)*Math.exp(-(t-gr)*3):.94})`,grande(t,{lx:kg?0:.9,ly:0,boca:kg?'grin':t>v&&!kp?'smile':'smile',brow:kg?16:4}))+
 g(`translate(830 ${L(1900,1424,B((t-.25)/.45))}) scale(${kp?1.02+.05*S((t-p)*12)*Math.exp(-(t-p)*3):.94})`,peque(t,{lx:kp?0:-.9,ly:kp?0:-.4,boca:kp?'grin':'smile',brow:kp?16:4}))+
 agua(1430,t)+(t>v-.1&&t<gr?[0,1].map(i=>corazon(560+i*46-20,1150-(t-v)*160-i*50,.4*B((t-v+.1-i*.12)/.25))).join(''):'')+
 tag(300,1580,'RUSIA',t,r-.1,{size:66,rot:-3})+tag(815,1580,'EE. UU.',t,e-.1,{size:60,rot:3})},
t=>{const l=w(2,'linea'),c=w(2,'cambia'),f=w(2,'fecha'),k=E((t-l+.3)/.4),dd=t-l;
 return fondo('i2',[[0,'#0d1a4a'],[.5,'#2f5ab0'],[.75,'#8ad0f0']])+aurora(t)+stars(t,40,900)+
 g('translate(280 1434) scale(.9)',grande(t,{lx:.9,ly:-.2,brow:k>0?22:4,boca:k>0?'o':'smile'}))+g('translate(840 1424) scale(.95)',peque(t,{lx:-.9,ly:-.4,brow:k>0?22:4,boca:k>0?'o':'smile'}))+agua(1430,t)+
 (k>0?ln(`M590 600 V${L(600,1900,k)}`,'#ff4a6a',34,'opacity=".35"')+`<path d="M590 600 V${L(600,1900,k)}" stroke="#fff" stroke-width="16" stroke-dasharray="46 30" stroke-dashoffset="${-t*80}" fill="none"/>`+(k>=1?burst(590,1440,(dd-.1)/.45,'#fff'):''):'')+
 (t>c-.1?[[330,-1],[840,1]].map(([x,s],i)=>{const z=B((t-c+.1-i*.12)/.3),fl=t>f-.1?1-Math.abs(((t-f+.1)*5)%2-1):1;return g(`translate(${x} 850) rotate(${s*5}) scale(${.8*z} ${.8*z*(t<f+.3?Math.max(.1,fl):1)})`,cal(0,0,1,'FECHA',t>f+.05?(i?'4':'5'):'?',i?'#3a6ae0':'#e0405a'))}).join(''):'')},
t=>{const u=w(3,'hoy'),o=w(3,'otra'),m=w(3,'manana'),on=t>m-.12;
 return `<defs>${lg('n1',[[0,'#7a2a7a'],[.5,'#ff8a6a'],[1,'#ffe08a']])}${lg('n2',[[0,'#0d2a6a'],[.5,'#2f7ac8'],[1,'#a0e0f0']])}</defs>`+bg('url(#n2)')+R(-300,-300,890,2520,0,'url(#n1)')+(on?`<clipPath id="iz"><rect x="-300" y="-300" width="890" height="2520"/></clipPath><g clip-path="url(#iz)">${rayos(290,1250,t*5,14,'#fff',.2)}</g>`:'')+
 g(`translate(280 ${1450-(on?Math.abs(S((t-m)*9))*40:0)}) scale(.9)`,grande(t,{lx:on?0:.5,ly:0,brow:on?20:0,boca:on?'grin':'smile'}))+
 g(`translate(840 1424) scale(.95)`,peque(t,{lx:on?-1:0,ly:on?-.5:0,brow:on?24:6,boca:on?'o':'grin',blink:0}))+agua(1430,t)+`<path d="M590 560 V1920" stroke="#fff" stroke-width="16" stroke-dasharray="46 30" stroke-dashoffset="${-t*80}"/>`+
 (t>w(3,'una')-.1?cal(840,880,.88*B((t-w(3,'una')+.1)/.3),'LUNES','4','#3a6ae0',4)+tag(840,1610,'HOY',t,u-.1,{size:70,fill:'#fff'}):'')+(t>o-.1?cal(290,820,.88*B((t-o+.1)/.3),'MARTES','5','#e0405a',-4):'')+(on?tag(290,1610,'MAÑANA',t,m-.1,{size:66})+burst(290,1300,(t-m)/.45,'#fff'):'')},
t=>{const h=w(4,'21'),l=w(4,'llevan'),k=E((t-l)/(h-l+.35)),n=Math.round(21*k);
 return fondo('i4',[[0,'#10204a'],[.6,'#3a6aa8'],[1,'#c8e8f8']])+hills(1640,'#e8f6ff',24,.006,2)+hills(1740,'#fff',18,.009,1)+
 [[290,k*21%12+0,'#e0405a','RUSIA'],[790,12,'#3a6ae0','EE. UU.']].map(([x,hh,c,q],i)=>{const H=i?12:12+21*k;return g(`translate(${x} 1160) rotate(${i?0:(k>0&&k<1?3*S(t*40):0)})`,P('M-90 190 L-120 262 M90 190 L120 262','none')+ln('M-100 180 L-130 262 M100 180 L130 262','#2a1f4a',24)+reloj(0,0,1.02,H,c)+P('M-120 -176 C-100 -300 100 -300 120 -176 Q0 -238 -120 -176Z',c)+R(-136,-206,272,46,23,'#fff')+el(0,-284,30,30,'#fff'))+tag(x,1510,i?'Lunes':k>.2?'Martes':'Lunes',t,.1+i*.1,{size:58,fill:'#fff',rot:i?3:-3})+tx(x,1640,56,q,'#14264f')}).join('')+
 g(`translate(540 770) scale(${1+.12*(k>=1?Math.exp(-(t-h-.35)*5)*Math.abs(S((t-h)*16)):0)})`,tag(0,0,`+${n} horas`,t,.25,{size:90,rot:-3}))+nieve(t,46)},
t=>{const f=w(5,'frio'),c=w(5,'congela'),p=w(5,'Pero'),pr=w(5,'prohibido'),k=E((t-c+.25)/.6),st=t>pr-.15,mx=L(980,770,cl((t-c-.35)/(pr-c-.45)));
 const hielo=k<=0?'':`<clipPath id="hi"><rect x="${590-650*k}" y="1300" width="${1300*k}" height="900"/></clipPath><g clip-path="url(#hi)">${pdefs}${P('M-60 1424 L120 1412 L300 1428 L520 1410 L760 1426 L940 1412 L1160 1424 V2300 H-60Z','url(#hie)')}${ln('M100 1530 l90 40 l60 -30 M520 1500 l-40 70 l70 60 l-20 80 M820 1560 l90 -40 l80 60 M200 1720 l120 -30 l60 60 M700 1740 l120 30','#7ab8dc',8)}${ln('M60 1470 h160 M620 1460 h130 M380 1640 h110','#fff',14)}</g>`;
 return fondo('i5',[[0,'#141a5a'],[.5,'#4a6ac0'],[.75,'#c0e0ff']])+aurora(t)+
 g(`translate(${215+(t>f-.3&&t<p?5*S(t*50):0)} 1440) scale(.74)`,grande(t,{lx:.8,boca:t>f-.3&&t<p?'zig':st?'mal':'smile',brow:st?-10:8}))+g(`translate(${890+(t>f-.3&&t<p?5*S(t*47):0)} 1440) scale(.82)`,peque(t,{lx:-.8,boca:t>f-.3&&t<p?'zig':'smile',brow:8}))+
 (k<1?agua(1430,t*(1-k*.8)):'')+hielo+
 (t>c+.2?g(`translate(${mx+(st?60*E((t-pr+.15)/.2):0)} ${1770-(st?0:Math.abs(S(t*9))*26)}) rotate(${st?10*Math.exp(-(t-pr)*3):0}) scale(.92)`,morsa(t,{dir:-1,lx:.7,ly:st?-.4:0,brow:st?26:8,sal:st?-20*Math.exp(-(t-pr)*4):0})):'')+
 (t>p?g(`translate(440 ${L(300,1780,bounce((t-p)/.55))})`,ln('M-150 0 V-190 M150 0 V-190','#5a3a2a',26)+R(-210,-230,420,84,14,'#fff','stroke="#2a1f4a" stroke-width="8"')+[0,1,2,3].map(i=>P(`M${-190+i*104} -150 l44 -76 h48 l-44 76Z`,'#e0304a')).join('')+el(0,-330,104,104,'#e0304a','stroke="#fff" stroke-width="14"')+R(-68,-348,136,38,8,'#fff')):'')+
 (st?tag(600,790,'¡Ni un paso!',t,pr-.1,{size:68,rot:-3}):t>c&&t<p?tag(560,790,'¡Crac!',t,c,{size:70,rot:4,fill:'#fff'}):'')+nieve(t,cl(t/1.2)*50|0)},
t=>{const v=w(6,'ventana'),y=w(6,'ves'),f=w(6,'futuro'),on=t>f-.15;
 return fondo('i6',[[0,'#3a1a3a'],[.6,'#8a4a4a'],[1,'#c87a5a']])+[0,1,2,3,4,5,6].map(i=>ln(`M-20 ${620+i*200} H1100`,'#3a1a2a',7,'opacity=".3"')).join('')+
 g('translate(540 1010)',R(-450,-340,900,700,30,'#f0c890','stroke="#7a4028" stroke-width="12"')+`<clipPath id="ve"><rect x="-400" y="-290" width="800" height="600" rx="10"/></clipPath><g clip-path="url(#ve)"><defs>${lg('fu',[[0,'#4a1a8a'],[.6,'#e05aa0'],[1,'#ffd08a']])}</defs>${R(-420,-300,840,640,0,'url(#fu)')}${t>y-.1?rayos(0,120,t*6,14,'#fff',.16):''}${g(`translate(-50 ${190-(on?Math.abs(S((t-f)*8))*24:0)}) scale(.86)`,grande(t,{lx:-.3,ly:.4,brow:on?22:6,boca:on?'grin':'smile'}))}${g('translate(-540 0)',agua(170,t))}</g>`+(t<v+.1?'':'')+
  [-1,1].map(s=>{const k=E((t-v+.35)/.45);return R(s<0?-420:420-(L(420,90,k)),-310,L(420,90,k),650,16,'#e0405a')+[0,1,2].map(i=>{const W=L(420,90,k);return R((s<0?-420:420-W)+W*(.18+i*.3),-310,W*.07,650,4,'#a82848')}).join('')}).join('')+R(-470,-350,940,44,22,'#7a4028')+R(-480,340,960,50,14,'#7a4028'))+
 g(`translate(310 ${L(2200,1500,B((t-.05)/.4))}) scale(.86)`,body({arm:14})+head({t,glass:1,look:[.8,-.9],mouth:on?'grin':t>v?'o':'smile',brow:on?16:4}))+
 (on?bocadillo(800,745,['Mañana:','nublado'],t,f-.1,{size:50,lado:1}):'')+(t>y?tag(750,1560,'¡Hola, martes!',t,f+.1,{size:50,rot:-4}):'')}
];
