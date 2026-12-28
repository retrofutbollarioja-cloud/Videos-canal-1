const tx=(x,y,s,q,f='#fff',e='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="800" fill="${f}" ${e}>${q}</text>`;
const fondo=(id,cs)=>`<defs>${lg(id,cs)}</defs>`+bg(`url(#${id})`);
const cdefs=`<defs>${lg('co',[[0,'#fff3d8'],[.55,'#ecc995'],[1,'#b9834c']],.6,1)}${lg('cu',[[0,'#e9c79a'],[1,'#b98455']])}</defs>`;
// concha del caracol del desierto (centro 0,0 radio ~170), boca abajo a la derecha
const concha=(o={})=>cdefs+P('M-170 20 C-178 -90 -96 -176 10 -172 C112 -168 180 -92 176 4 C172 96 104 150 6 150 C-92 150 -164 104 -170 20Z','url(#co)','stroke="#8a5a34" stroke-width="7"')+
 ln('M-158 50 C-120 -60 -20 -128 74 -98 C140 -74 150 20 86 54 C30 82 -40 44 -26 -14 C-16 -56 44 -62 56 -22 C62 6 30 22 16 4','#a86b3c',13)+
 ln('M-140 92 C-70 122 40 134 128 84 M-150 -40 C-116 -118 -30 -154 50 -144','#c98f58',12,'opacity=".7"')+el(-74,-96,40,18,'#fff','opacity=".6" transform="rotate(-38 -74 -96)"')+
 (o.tapa?el(112,112,66,40,'#8a5a34','transform="rotate(-28 112 112)"')+el(112,112,54,30,'#fffaf0','transform="rotate(-28 112 112)"')+ln('M78 128 q34 -22 66 -34','#e2d2b4',6):'');
// caracol entero. s = cuanto asoma (0-1). o: look, boca, blink, gorro, babero
const caracol=(t,s,o={})=>{const k=cl(s,0,1.2),q=6*S(t*5),bx=L(40,250,k),by=L(90,-60,k),oj=o.ojo||1;
 const cu=k<=.02?'':P(`M${L(60,-230,k)} 168 C-120 120 60 110 ${L(90,150,k)} 90 C${L(100,176,k)} 40 ${bx-60} ${by+30} ${bx} ${by} C${bx+76} ${by-10} ${bx+92} ${by+80} ${bx+56} ${by+130} C${bx+30} 150 ${bx+20} 168 ${bx-10} 170Z`,'url(#cu)','stroke="#8a5a34" stroke-width="6" stroke-linejoin="round"');
 const te=k<=.1?'':[-1,1].map(e=>{const x=bx+e*36+q*e*.6,y=by-150*k+(e>0?10:0);return ln(`M${bx+e*22} ${by+26} Q${bx+e*20} ${by-60*k} ${x} ${y}`,'#c9996a',22)+(o.blink?el(x,y,36*oj,36*oj,'#d9ac7c')+ln(`M${x-22} ${y+2} q22 20 44 0`,'#5b3418',9):el(x,y,38*oj,40*oj,'#fff','stroke="#8a5a34" stroke-width="5"')+el(x+(o.lx||0)*12,y+(o.ly||0)*13,19*oj,22*oj,'#24170f')+el(x+(o.lx||0)*12+7,y+(o.ly||0)*13-8,7,7,'#fff'))}).join('');
 return cdefs+cu+te+(k>.5?g(`translate(${bx+14} ${by+62})`,boca(o.boca||'smile',-6,.8,'#5b3418')+mofletes(56,-6,.7)):'')+g(`rotate(${o.rot||0})`,concha({tapa:k<=.02&&!o.sinTapa}))+(o.gorro?g(`translate(${bx} ${by-6})`,''):'')};
// conservador victoriano inventado
const senor=(t,o={})=>P('M-210 620 C-220 330 -130 250 0 250 C130 250 220 330 210 620Z','#3a3568')+P('M-70 262 L0 420 L70 262Z','#fff')+P('M-44 286 L44 286 L30 320 L44 352 L-44 352 L-30 320Z','#e0475a')+
 [-1,1].map(k=>el(k*158,30,34,46,'#f0b48e')).join('')+P('M-155 -90 C-155 -190 155 -190 155 -90 V60 C155 190 80 240 0 240 C-80 240 -155 190 -155 60Z','#ffcfa8')+
 [-1,1].map(k=>P(`M${k*160} -60 C${k*176} 40 ${k*176} 130 ${k*120} 170 C${k*132} 90 ${k*132} 20 ${k*136} -60Z`,'#9a5a34')).join('')+
 R(-196,-150,392,34,17,'#231f45')+R(-128,-370,256,236,18,'#2f2a5a')+R(-128,-190,256,40,0,'#e0475a')+
 ojos(62,-14,1.25,{cb:'#7a4322',brow:4,...o})+`<circle cx="62" cy="-14" r="56" fill="#cfeeff" fill-opacity=".25" stroke="#ffc832" stroke-width="10"/>`+ln('M112 14 Q150 120 120 300','#ffc832',6)+
 el(0,50,30,24,'#f0a47c')+P('M0 78 C-40 60 -110 76 -130 120 C-90 128 -40 130 0 104 C40 130 90 128 130 120 C110 76 40 60 0 78Z','#9a5a34')+(o.boca?boca(o.boca,136,.9):ln('M-24 146 Q0 160 24 146','#7a3a2a',9))+mofletes(106,62,1.1);
const cartela=(x,y,l,s=34)=>g(`translate(${x} ${y})`,R(-s*5.6,-s*1.5,s*11.2,s*(1.3*l.length+1.2),10,'#fff8e2','stroke="#c9a868" stroke-width="5"')+l.map((q,i)=>tx(0,i*s*1.25,s,q,'#4a3524')).join(''));
const reloj=(x,y,s,a,c='#fff',cara='')=>g(`translate(${x} ${y}) scale(${s})`,el(0,0,130,130,'#ffc832')+el(0,0,106,106,c)+Array.from({length:12},(_,i)=>ln(`M${88*S(i*PI/6)} ${-88*C(i*PI/6)} L${98*S(i*PI/6)} ${-98*C(i*PI/6)}`,'#3a2a5a',8)).join('')+ln(`M0 0 L${74*S(a)} ${-74*C(a)}`,'#e0475a',12)+ln(`M0 0 L${50*S(a/12)} ${-50*C(a/12)}`,'#3a2a5a',14)+el(0,0,11,11,'#3a2a5a')+cara);
const A=[
t=>{const c=w(0,'casi'),p=w(0,'pegado'),v=w(0,'vivo'),K=cl((t-c)/1.1),an=1846+Math.floor(K*4),on=t>v-.08,z=B((t-v+.08)/.35),sh=t>v-.55&&!on?7*S(t*60):0;
 return fondo('m0',[[0,'#0d2f3f'],[.55,'#1f6a6c'],[1,'#3c8f7a']])+[0,1,2,3,4,5].map(i=>R(i*200-20,560,10,1500,0,'#0d2f3f','opacity=".25"')).join('')+el(540,1080,640,620,'url(#spot)')+(on?rayos(540,1080,t*6,14,'#ffe07a',.22):'')+
 R(110,700,860,830,24,'#7a4526')+R(140,730,800,770,14,'#a5673c')+R(172,762,736,706,8,'#fbeccb')+Array.from({length:12},(_,i)=>ln(`M190 ${800+i*56} h700`,'#efdcb2',3)).join('')+
 g(`translate(${520+sh} ${1060}) scale(${1.28*(on?1+.05*S(t*20)*Math.exp(-(t-v)*4):1)})`,caracol(t,on?z:0,{ojo:1.15,boca:'grin',lx:S(t*3)*.6,ly:.1,rot:0}))+
 (t<p?'':[[330,1240],[730,1240]].map(([x,y],i)=>g(`translate(${x} ${y}) rotate(${i?-28:28}) scale(${B((t-p)/.25)})`,R(-80,-26,160,52,4,'#fff6c0','opacity=".85" stroke="#d9c47a" stroke-width="3"'))).join(''))+
 cartela(540,1360,['CARACOL DEL DESIERTO','No tocar'],36).replace('x="-201.6','x="-275').replace('width="403.2','width="550')+
 g(`translate(270 740) rotate(-6) scale(${B((t-.35)/.3)})`,R(-125,-70,250,190,18,'#fff')+R(-125,-70,250,58,18,'#e0475a')+tx(0,-28,34,'AÑO')+tx(0,82,80,an,'#3a2a5a'))+
 (on?burst(815,830,(t-v)/.5,'#ffc832')+tag(540,690,'¡Hola!',t,v,{size:76,rot:5}):'')},
t=>{const m=w(1,'Museo'),cr=w(1,'creian'),va=w(1,'vacia'),k=E((t-m+.45)/.5),x=-1300*k;
 const des=g(`translate(${x} 0)`,R(-300,0,1500,2200,0,'url(#d1)')+el(830,800,170,170,'url(#sun)')+el(830,800,78,78,'#fff0b0')+P('M60 1330 L330 880 L600 1330Z','#e2a552')+P('M330 880 L600 1330 L420 1330Z','#b97a37')+P('M500 1330 L660 1070 L820 1330Z','#d3953f')+P('M660 1070 L820 1330 L716 1330Z','#a86b30')+hills(1310,'#f3c069',26,.006,1)+hills(1500,'#e2a048',22,.008,3)+
  g('translate(960 1420)',ln('M0 10 C-20 -120 10 -220 -10 -330','#9a6a3a',34)+[-160,-120,-65,-15,35].map(q=>g(`translate(-10 -330) rotate(${q+4*S(t*2+q)})`,P('M0 0 C50 -46 130 -40 170 20 C120 0 60 6 0 0Z','#4f9a5a'))).join(''))+
  g(`translate(${L(-120,430,cl(t/1.9))} 1490) scale(1.12 ${1.12+.03*S(t*12)})`,caracol(t,1,{lx:.9,boca:'grin'}))+[0,1,2].map(i=>ln(`M${L(-500,40,cl(t/1.9))+i*30} ${1690+i*14} h${160-i*40}`,'#fff4d0',9,'opacity=".6"')).join(''));
 const mus=g(`translate(${x+1300} 0)`,R(-100,0,1400,2200,0,'url(#d2)')+[90,990].map(q=>R(q-60,600,120,1100,0,'#efe2cf')+[-34,0,34].map(d=>R(q+d-5,640,10,1000,5,'#cdb79c')).join('')+R(q-90,580,180,50,8,'#fff3e0')).join('')+
  R(-100,1500,1400,700,0,'#6b3b26')+R(-100,1480,1400,40,0,'#8f5636')+
  g(`translate(330 ${1010+6*S(t*4)}) scale(.96)`,senor(t,{lx:.8,ly:.5,brow:t>va-.1?16:2}))+R(-100,1500,1400,700,0,'#6b3b26')+R(-100,1480,1400,40,0,'#8f5636')+
  g('translate(770 1320) scale(.92)',concha({tapa:1}))+R(560,1460,430,50,8,'#d9c08c')+cartela(775,1600,['Concha nº 47'],38)+
  (t>cr-.1?g(`translate(${L(1300,700,B((t-cr+.1)/.35))} 1060)`,''):'')+
  (t>va-.12?g(`translate(770 1010) rotate(-9) scale(${L(2.4,1,E((t-va+.12)/.18))})`,R(-200,-70,400,140,16,'#fff','fill-opacity=".9" stroke="#e0475a" stroke-width="14"')+tx(0,28,82,'VACÍA','#e0475a')):t>cr-.1?bocadillo(720,850,['Aquí no','hay nadie'],t,cr-.1,{size:56,lado:1}):''));
 return `<defs>${lg('d1',[[0,'#e8743a'],[.45,'#ffc06a'],[.7,'#ffe3a0']])}${lg('d2',[[0,'#5a2440'],[.6,'#a8485a'],[1,'#d98a6a']])}</defs>`+(k<1?des:'')+(k>0?mus:'')},
t=>{const a=w(2,'1850'),q=w(2,'alguien'),m=w(2,'mancha'),c=w(2,'carton'),k=E((t-q+.1)/.5),st=B((t-m+.1)/.5);
 const lx=L(1600,690,k),ly=L(1700,1240,k);const esc=(z)=>R(-400,-420,800,840,10,'#fbeccb')+Array.from({length:14},(_,i)=>ln(`M-380 ${-370+i*56} h760`,'#efdcb2',3)).join('')+(st>0?g(`translate(120 140) scale(${st})`,P('M-120 0 C-130 -60 -60 -84 0 -70 C70 -90 140 -50 124 6 C140 60 60 90 0 74 C-60 92 -132 60 -120 0Z','#b98a4a','opacity=".75"')+P('M-70 0 C-70 -36 -30 -44 6 -38 C50 -44 78 -20 70 8 C70 40 20 46 -8 38 C-50 46 -76 30 -70 0Z','#8f6330','opacity=".7"')):'')+g(`translate(-20 -10) rotate(${t>c?3*S(t*30):0}) scale(1)`,concha({tapa:1}));
 return fondo('m2',[[0,'#1b1746'],[.55,'#4a3a8c'],[1,'#b06a9a']])+el(540,1150,700,600,'url(#spot)')+g('translate(480 1140)',R(-430,-450,860,900,24,'#7a4526')+esc())+
 g(`translate(${lx} ${ly})`,`<clipPath id="lu"><circle r="215"/></clipPath>`+ln('M165 165 L380 400','#4a2a1a',64)+`<circle r="232" fill="#ffc832"/><g clip-path="url(#lu)">${R(-240,-240,480,480,0,'#fbeccb')}${g(`scale(1.75) translate(${-(lx-480)} ${-(ly-1140)})`,esc())}</g><circle r="215" fill="#cfeeff" fill-opacity=".14"/>`+ln('M-150 -90 A176 176 0 0 1 -60 -164','#fff',16,'opacity=".8"'))+
 g(`translate(250 760) rotate(-7) scale(${B((t-a+.1)/.3)})`,R(-165,-80,330,220,20,'#fff')+R(-165,-80,330,66,20,'#e0475a')+tx(0,-32,40,'MARZO')+tx(0,96,106,'1850','#3a2a5a'))+
 (t>m?[0,1,2].map(i=>g(`translate(${620+i*120} ${800-i%2*40+8*S(t*6+i)}) rotate(${(i-1)*12}) scale(${B((t-m-i*.12)/.3)})`,tx(0,0,150,'?','#ffc832','stroke="#3a1a4a" stroke-width="12" paint-order="stroke"'))).join(''):'')},
t=>{const a=w(3,'agua'),y=w(3,'10'),m=w(3,'movio'),f=(t-.1)/(a-.1),en=t>a,on=t>m-.1,K=E((t-y+.3)/(m-y+.2)),cy=en?1310+10*S(t*5):L(620,1310,cl(f)**2);
 const ola=(yy,ph)=>Array.from({length:19},(_,i)=>`L${150+i*43} ${(yy+9*S(i*.9+t*6+ph)).toFixed(1)}`).join(' ');
 return fondo('m3',[[0,'#0c4a66'],[.5,'#2fa3a8'],[1,'#c9f0d8']])+[0,1,2,3,4,5,6,7].map(i=>[0,1,2,3].map(j=>R(i*160-60+j%2*80,600+j*160,146,146,10,'#fff','opacity=".09"')).join('')).join('')+R(-100,1700,1300,600,0,'#8f5636')+R(-100,1690,1300,34,0,'#b9744a')+
 [0,1,2,3].map(i=>{let d='';for(let j=0;j<=12;j++)d+=`${j?'L':'M'}${260+i*180+20*S(j*.7+t*4+i)} ${1190-j*22-20*S(t*2+i)}`;return ln(d,'#fff',18,'opacity=".32"')}).join('')+
 P(`M150 1290 ${ola(1290,2)} L924 1500 H150Z`,'#6fd3ea')+g(`translate(${500} ${cy}) rotate(${en?4*S(t*5):f*200-200}) scale(1.12)`,caracol(t,on?B((t-m+.1)/.4):0,{ojo:1.15,boca:'o',lx:.2,ly:-.2,sinTapa:0}))+
 P(`M150 1370 ${ola(1370,0)} L924 1500 C924 1640 800 1700 540 1700 C280 1700 150 1640 150 1500Z`,'#39b4dc','opacity=".72"')+
 P('M110 1270 H970 C970 1560 860 1720 540 1720 C220 1720 110 1560 110 1270Z','#fff','fill-opacity=".14" stroke="#eafcff" stroke-width="16"')+ln('M180 1360 C190 1500 240 1590 310 1630','#fff',18,'opacity=".7"')+
 (en?Array.from({length:12},(_,i)=>{const u=(t-a)*1.6,v0=(i-5.5)*70;return u<1.3?el(500+v0*u,1290-520*u*(1-u*.75)*(.6+rnd(i)),13,17,'#d6f6ff'):''}).join(''):'')+
 g(`translate(830 850) scale(${B((t-y+.35)/.3)})`,reloj(0,0,1.15,K*PI/3)+P(`M0 0 L0 -90 A90 90 0 0 1 ${90*S(K*PI/3)} ${-90*C(K*PI/3)}Z`,'#ff8a5a','opacity=".5"'))+
 tag(400,840,'10 minutos',t,y-.1,{size:62,rot:-4})+(on?burst(700,1160,(t-m)/.5,'#fff'):'')},
t=>{const e=w(4,'encerrado'),h=w(4,'hasta'),a=w(4,'agua'),on=t>a-.05,dr=1/(1+0);
 return fondo('m4',[[0,'#2a1a5a'],[.45,'#e0764a'],[.7,'#ffc070']])+el(880,730,60,60,'#fff0b0')+hills(1560,'#d08a3e',18,.007,1)+
 g(`translate(540 1140) rotate(${on?2*S(t*24):0})`,cdefs+P('M-430 60 C-450 -230 -240 -440 30 -430 C290 -420 450 -230 440 20 C430 260 260 400 10 400 C-240 400 -410 280 -430 60Z','url(#co)','stroke="#8a5a34" stroke-width="16"')+P('M-370 56 C-384 -190 -206 -370 28 -364 C250 -356 388 -194 380 16 C370 226 220 344 10 344 C-206 344 -356 244 -370 56Z','#4a2a4a')+
  g('translate(330 0)',R(-250,-190,110,92,10,'#7fc0ea','stroke="#8a5a34" stroke-width="10"')+P('M-246 -102 L-206 -150 L-180 -120 L-164 -138 L-144 -102Z','#5aa05a'))+
  R(-300,200,560,40,16,'#8a5a34')+R(-300,20,34,230,14,'#a5673c')+R(-270,120,520,90,26,'#fff')+R(-250,90,150,60,28,'#dfe8ff')+
  g(`translate(-150 60) scale(${1+.02*S(t*3)})`,el(0,20,110,80,'url(#cu)','stroke="#8a5a34" stroke-width="6"')+P('M-52 -44 C-46 -110 -10 -170 40 -210 C34 -150 46 -100 52 -44Z','#3f63d6')+R(-62,-62,124,30,15,'#fff')+el(42,-212,22,22,'#fff')+[-1,1].map(k=>ln(`M${k*76} -20 Q${k*86} -60 ${k*92} -90`,'#c9996a',22)+(on?el(k*96,-104,36,38,'#fff','stroke="#8a5a34" stroke-width="5"')+el(k*96+10,-104,17,20,'#24170f'):el(k*96,-104,32,32,'#d9ac7c')+ln(`M${k*96-20} -102 q20 18 40 0`,'#5b3418',9))).join('')+boca(on?'o':'smile',14,.9,'#5b3418')+mofletes(66,14,.8))+
  P('M-120 130 C-40 84 160 84 262 130 V214 H-120Z','#5a7ae0')+[0,1,2,3,4].map(i=>el(-60+i*70,160+i%2*22,13,13,'#ffc832')).join('')+
  g(`translate(330 90) scale(${B((t-e+.1)/.3)})`,R(-60,-120,110,230,20,'#fff6e2','stroke="#c9a868" stroke-width="8"')+tx(-6,-20,30,'NO','#e0475a')+tx(-6,16,25,'PASAR','#e0475a')))+
 (on?'':[0,1,2].map(i=>{const z=(t*.6+i/3)%1;return tx(500+z*130,1010-z*200,50+z*70,'Z','#fff',`opacity="${(1-z).toFixed(2)}"`)}).join(''))+
 (t>h?Array.from({length:22},(_,i)=>{const z=((t-h)*1.5+rnd(i))%1.2,x=rnd(i+4)*1080;return cl((t-h)*3-rnd(i+9)*1.5)>0?P(`M${x} ${600+z*1100} q24 44 0 56 q-24 -12 0 -56Z`,'#8fe0ff'):''}).join('')+g(`translate(300 ${L(300,720,E((t-h)/.4))})`,el(-90,10,110,64,'#e8f0ff')+el(20,-20,130,86,'#fff')+el(120,16,100,58,'#e8f0ff')):'')+tag(720,1620,'¡Agua!',t,a,{size:74,rot:-5})},
t=>{const d=w(5,'2'),c=w(5,'comiendo'),h=w(5,'col'),n=Math.max(0,Math.floor((t-c+.1)/.28)),mu=t>c-.1;
 return fondo('m5',[[0,'#1f7a5a'],[.5,'#8fd06a'],[1,'#f3f0a0']])+rayos(540,1200,t*2,16,'#fff',.1)+hills(1580,'#5aa04a',16,.008,1)+grass(1620,26,'#3f8a3c',t)+
 g('translate(745 1390)',[[0,0,270,230,'#4f9a4a'],[-120,60,170,150,'#6fb85a'],[120,60,170,150,'#6fb85a'],[0,40,200,180,'#93d070'],[0,60,130,130,'#c4ea96']].map(([x,y,a,b,f],i)=>el(x,y,a,b,f,'stroke="#3f8a3c" stroke-width="5"')).join('')+ln('M0 170 C-10 60 0 -20 0 -90 M-6 90 L-90 10 M6 90 L90 10','#eaffd0',11)+
  Array.from({length:Math.min(n,6)},(_,i)=>el(-270+i%2*50+i*12,-60+i*48,66,56,'#8ecb67')).join(''))+
 g(`translate(300 ${1440+(mu?8*S(t*22):0)}) scale(1.1)`,caracol(t,1,{ojo:1.1,lx:.8,ly:.4,boca:mu&&S(t*22)>0?'o':'grin'})+P('M196 40 Q250 84 306 36 L316 150 Q250 184 190 150Z','#fff','stroke="#e0475a" stroke-width="7"'))+
 (mu?Array.from({length:9},(_,i)=>{const z=(t*1.8+i/9)%1;return P('M0 0 q16 -18 32 0 q-16 18 -32 0Z','#5fae4a',`transform="translate(${600+(rnd(i)-.5)*260*z} ${1340-220*z+360*z*z}) rotate(${i*50+t*200})"`)}).join(''):'')+
 g(`translate(540 850) scale(${B((t-d+.1)/.3)}) rotate(-4)`,R(-240,-105,480,210,40,'#ffc832')+tx(0,36,100,'+2 años','#3a1a4a'))+(t>h?corazon(300,1040-(t-h)*120,.6*B((t-h)/.3)):'')},
t=>{const c=w(6,'cuantas'),a=w(6,'alarmas'),d=w(6,'despiertas'),r=t>a-.1,R0=(i)=>r?10*S(t*60+i*2):0;
 return fondo('m6',[[0,'#141a4a'],[.6,'#3f4a9a'],[1,'#7a6ac0']])+R(640,620,330,360,20,'#0d1238')+el(860,740,48,48,'#fff3c4')+el(880,728,42,42,'#0d1238')+[0,1,2,3,4,5].map(i=>el(680+rnd(i)*240,660+rnd(i+5)*260,4,4,'#fff')).join('')+R(796,620,14,360,0,'#c9a0e0')+R(640,790,330,14,0,'#c9a0e0')+R(624,604,362,392,24,'none','stroke="#c9a0e0" stroke-width="22"')+
 R(-60,980,760,700,50,'#8a4a7a')+R(20,1150,620,300,80,'#eaf0ff')+
 g(`translate(330 ${1270+(r?6*S(t*40):0)}) scale(1.02)`,head({t,glass:1,blink:t<a?1:t<d+.3?.5:0,mouth:r?'flat':'smile',look:[.7,.1],brow:r?-6:0}))+
 P('M-80 1480 C140 1400 520 1400 760 1490 V2200 H-80Z','#e0475a')+[0,1,2,3,4,5].map(i=>corazon(60+i*125,1580+i%2*90,.34,'#ffb0b8')).join('')+
 R(730,1500,420,40,12,'#c98a5a')+R(760,1540,360,600,8,'#a5673c')+R(800,1590,260,120,12,'#8a5030')+
 g('translate(860 1395) scale(.62)',caracol(t,r&&t>d?1:0,{ojo:1.1,lx:-.9,boca:'grin'}))+
 [[640,1120,.62],[840,1170,.72],[480,960,.5],[250,900,.56],[960,1040,.5]].map(([x,y,s],i)=>{const tt=c-.1+i*.13,k=B((t-tt)/.3);return k<=0?'':g(`translate(${x} ${y}) rotate(${R0(i)}) scale(${s*k})`,[-1,1].map(q=>el(q*80,-120,52,40,'#e0475a',`transform="rotate(${q*32} ${q*80} -120)"`)+ln(`M${q*70} 110 L${q*100} 156`,'#ffc832',22)).join('')+reloj(0,0,1,t*2+i)+(r?[-1,1].map(q=>ln(`M${q*170} -60 q${q*30} 50 0 110`,'#fff',14)).join(''):''))}).join('')}
];
