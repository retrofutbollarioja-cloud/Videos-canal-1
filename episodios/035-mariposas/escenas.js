const tx=(x,y,s,q,f='#fff',e='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="800" fill="${f}" ${e}>${q}</text>`;
const fondo=(id,cs)=>`<defs>${lg(id,cs)}</defs>`+bg(`url(#${id})`);
const mdefs=`<defs>${lg('al',[[0,'#ff9ad0'],[.5,'#e84aa8'],[1,'#8a2fc0']])}${lg('al2',[[0,'#ffd35a'],[1,'#ff7a4a']])}${lg('cp',[[0,'#5a4a9a'],[1,'#2f2560']])}${lg('ho',[[0,'#a8e060'],[1,'#3f9a4a']])}</defs>`;
// ala derecha (la izquierda es la misma en espejo)
const ala=()=>P('M20 10 C60 -190 260 -330 380 -270 C460 -220 400 -30 270 30 C170 70 60 60 20 10Z','url(#al)','stroke="#3a1a5a" stroke-width="14" stroke-linejoin="round"')+
 P('M20 30 C120 30 290 60 310 160 C320 270 210 320 130 250 C70 200 30 110 20 30Z','url(#al2)','stroke="#3a1a5a" stroke-width="14" stroke-linejoin="round"')+
 el(290,-180,52,60,'#fff','opacity=".9"')+el(292,-178,28,34,'#5ad0e8')+el(180,-90,30,38,'#ffd35a')+el(210,170,38,38,'#fff','opacity=".9"')+el(210,170,19,19,'#8a2fc0')+[[372,-120],[350,-66],[300,-14]].map(([x,y])=>el(x,y,11,11,'#fff')).join('');
// boquita de la pata: r = cuanto abre
const pie=(x,y,b,t,i)=>b<=0?el(x,y,24,17,'#2f2560'):g(`translate(${x} ${y}) scale(${1+.25*b})`,el(0,0,40,30,'#2f2560')+P('M-26 -6 Q0 2 26 -6 Q22 22 0 22 Q-22 22 -26 -6Z','#7a1f3a')+el(4*S(t*14+i),20+5*S(t*16+i),13,17,'#ff7a94')+R(-13,-5,26,8,3,'#fff'));
// mariposa de frente. pies: posiciones [x,y] de las 4 patas; b = bocas en las patas; vu = velocidad de aleteo
const mari=(t,o={})=>{const f=(o.abre===undefined?.82:o.abre)+(o.amp===undefined?.16:o.amp)*S(t*(o.vu||8)),pt=o.pies||[[-130,300],[-55,320],[55,320],[130,300]];
 return mdefs+[-1,1].map(s=>g(`translate(0 40) scale(${s*f} 1) rotate(${o.incl||0})`,ala())).join('')+
 pt.map(([x,y],i)=>ln(`M${x>0?34:-34} ${120+(i%3?30:0)} Q${x*1.15} ${(120+y)/2-20} ${x} ${y}`,'#2f2560',17)+pie(x,y+6,o.b||0,t,i)).join('')+
 P('M-46 60 C-60 130 -44 240 0 270 C44 240 60 130 46 60Z','url(#cp)')+[110,155,200].map(y=>ln(`M${-44+(y-110)*.12} ${y} q${44-(y-110)*.12} 18 ${88-(y-110)*.24} 0`,'#8a78d0',10)).join('')+
 [-1,1].map(s=>ln(`M${s*36} -100 Q${s*50} -200 ${s*(112+8*S(t*4+s))} -230`,'#2f2560',13)+el(s*(112+8*S(t*4+s)),-232,20,20,'#ffd35a')).join('')+
 el(0,-20,122,108,'url(#cp)')+el(0,14,96,66,'#8a78d0','opacity=".55"')+ojos(50,-34,1.25,{cb:'#1a1240',...o})+mofletes(88,22,.95,'#ff7ab8')+(o.boca===null?'':boca(o.boca||'smile',28,.95,'#1a1240'))};
const hojaG=(e='')=>P('M-520 20 C-400 -130 -120 -150 140 -110 C320 -84 430 -30 520 30 C420 130 200 190 -60 180 C-280 170 -440 120 -520 20Z','url(#ho)','stroke="#2f7a3c" stroke-width="12"')+ln('M-500 22 C-200 0 200 6 500 32','#e2ffb8',12,'opacity=".8"')+[-300,-150,0,150,300].map(x=>ln(`M${x} 12 l80 -84 M${x} 14 l90 100`,'#e2ffb8',7,'opacity=".6"')).join('')+e;
const gota=(x,y,s,c='#c8f03a')=>g(`translate(${x} ${y}) scale(${s})`,P('M0 -34 C26 -2 28 26 0 30 C-28 26 -26 -2 0 -34Z',c)+el(-8,10,5,9,'#fff','opacity=".7"'));
const flor=(x,y,s,c,t)=>g(`translate(${x} ${y}) scale(${s}) rotate(${4*S(t*2+x)})`,ln('M0 40 C10 200 -10 400 0 700','#3f9a4a',22)+[0,1,2,3,4,5,6,7].map(i=>el(0,-86,40,66,c,`transform="rotate(${i*45})"`)).join('')+el(0,0,58,54,'#ffc832')+el(-14,-14,18,12,'#fff','opacity=".5"'));
const nube=(x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,el(-80,10,90,50,'#fff')+el(10,-20,100,76,'#fff')+el(100,14,80,46,'#fff'),.75);
// oruga inventada, de frente-lado
const oruga=(t,o={})=>[4,3,2,1].map(i=>g(`translate(${-i*92} ${i*10+10*S(t*5+i)})`,el(0,60,20,30,'#ff8a4a')+el(0,0,86,84,i%2?'#ffd84a':'#8fd84a','stroke="#4a8a2a" stroke-width="8"')+el(-10,-30,34,18,'#fff','opacity=".35"'))).join('')+
 g(`translate(0 ${-46+6*S(t*5)}) rotate(${o.rot||0})`,[-1,1].map(s=>ln(`M${s*40} -96 Q${s*56} -160 ${s*82} -172`,'#4a8a2a',14)+el(s*82,-174,20,20,'#ff8a4a')).join('')+el(0,0,132,124,'#a6ea5a','stroke="#4a8a2a" stroke-width="9"')+ojos(52,-16,1.35,{cb:'#2f5a1a',...o})+boca(o.boca||'smile',50,1.05,'#2f5a1a')+mofletes(94,38,1.1));
const A=[
t=>{const s=w(0,'saborean'),p=w(0,'patas'),k=B(cl((t+.12)/.45)),on=t>p-.12,z=on?1+.06*S((t-p)*22)*Math.exp(-(t-p)*4):1;
 return fondo('a0',[[0,'#3a1070'],[.5,'#c8389a'],[1,'#ffb35c']])+rayos(540,1130,t*4,16,'#fff',.09)+mdefs+
 g('translate(540 1640)',P('M0 330 C-260 260 -440 40 -400 -120 C-360 -230 -160 -250 0 -210 C160 -250 360 -230 400 -120 C440 40 260 260 0 330Z','#f2344f','stroke="#a01838" stroke-width="12"')+el(-230,-110,110,46,'#fff','opacity=".3" transform="rotate(-20 -230 -110)"')+Array.from({length:22},(_,i)=>{const x=-320+(i%6)*125+(i%12>5?55:0),y=-110+Math.floor(i/6)*90;return Math.abs(x)<360-y*.8?el(x,y,11,17,'#ffe07a'):''}).join(''))+
 g(`translate(540 ${L(700,1085,k)}) scale(${1.16*z})`,mari(t,{b:on?B((t-p+.12)/.3):0,vu:on?16:9,lx:on?0:S(t*4)*.5,ly:on?1:.4,brow:on?20:6,boca:on?'grin':'smile',pies:[[-190,300],[-75,316],[75,316],[190,300]]}))+
 (on?[[-300,1290,-12],[300,1290,12]].map(([x,y,r],i)=>g(`translate(${540+x} ${y}) rotate(${r})`,tag(0,0,'ñam',t,p+i*.12,{size:52,fill:'#fff'}))).join('')+burst(540,1420,(t-p)/.45,'#ffe07a'):'')+(t>s&&!on?[0,1,2].map(i=>{const q=(t-s)*1.4-i*.15;return q<=0?'':corazon(540+(i-1)*240,1000-q*200,.4*B(q*3))}).join(''):'')},
t=>{const p=w(1,'posan'),h=w(1,'hoja'),n=w(1,'notan'),q=w(1,'sabe'),k=E((t+.05)/(h-.05)),on=t>n-.1,x=L(-250,540,k),y=1010-300*S(k*PI)*.7;
 return fondo('a1',[[0,'#1a5a9a'],[.55,'#6fd0e0'],[1,'#e8f8b0']])+nube(850,700,.9)+nube(180,820,.7)+hills(1640,'#7fc85a',22,.008,1)+grass(1700,24,'#4a9a3c',t)+mdefs+
 ln('M560 1450 C600 1600 560 1800 580 2000','#3f9a4a',44)+g(`translate(540 1420) rotate(${k>=1?3*S((t-h)*12)*Math.exp(-(t-h)*3):0})`,hojaG())+
 g(`translate(${x} ${y+40}) rotate(${(1-k)*16})`,mari(t,{b:on?B((t-n+.1)/.3):0,vu:k<1?26:7,amp:k<1?.35:.12,ly:on?1:.3,lx:k<1?.8:0,blink:on&&t<q?0:0,brow:on?16:4,boca:t>q-.1?'grin':on?'o':'smile'}))+
 (on?[0,1,2,3,4].map(i=>{const z=((t-n)*1.1+i/5)%1;return gota(L([410,470,610,670,390][i],540+[-420,-330,330,420,-250][i],z),1310-z*430,.75*(1-z)+.3,['#c8f03a','#fff','#ffe07a'][i%3])}).join(''):'')+
 (t>q-.15?g('translate(540 700) rotate(-3)',tag(0,0,'¡Sabe a hoja!',t,q-.1,{size:66})):'')},
t=>{const g0=w(2,'golpea'),j=w(2,'jugo'),on=t>g0-.15,T=t*26,pp=i=>on?-Math.max(0,S(T+i*PI))*66:0,sh=on?7*S(t*50):0;
 return fondo('a2',[[0,'#4a1a08'],[.5,'#e0602a'],[1,'#ffd04a']])+rayos(540,1200,t*6,14,'#fff',.1)+mdefs+
 (on?[0,1,2].map(i=>{const z=((t-g0)*2.2+i/3)%1;return `<ellipse cx="540" cy="1450" rx="${300+z*420}" ry="${90+z*140}" fill="none" stroke="#fff" stroke-width="12" opacity="${(.6*(1-z)).toFixed(2)}"/>`}).join(''):'')+
 P('M130 1480 L200 1790 C340 1870 740 1870 880 1790 L950 1480Z','#8a2f1a')+[0,1,2,3,4,5].map(i=>ln(`M${190+i*140} 1530 L${260+i*112} 1810`,'#ffc832',12)).join('')+
 g(`translate(540 ${1440+Math.abs(sh)}) scale(.92 .86)`,hojaG())+
 g(`translate(540 ${1010+sh*.6})`,mari(t,{vu:18,amp:.1,ly:.7,brow:on?-10:8,boca:'grin',pies:[[-210,300+pp(0)],[-80,320+pp(1)],[80,320+pp(0)],[210,300+pp(1)]]})+P('M-124 -66 Q0 -118 124 -66 L120 -36 Q0 -86 -120 -36Z','#e0304a')+P('M118 -62 l70 -22 l-14 40 l40 22 l-92 -4Z','#e0304a'))+
 (on?[['¡TOC!',230,1240,-14],['¡TOC!',860,1200,12]].map(([q,x,y,r],i)=>Math.floor((t-g0+.2)*5)%2==i?g(`translate(${x} ${y}) rotate(${r})`,tx(0,0,96,q,'#fff','stroke="#4a1a08" stroke-width="18" paint-order="stroke" stroke-linejoin="round"')):'').join(''):'')+
 (t>j-.35?Array.from({length:16},(_,i)=>{const u=((t-j+.35)*1.3+rnd(i))%1.1,v=(rnd(i+3)-.5)*1000;return gota(540+v*u,1420-900*u*(1-u)*(.6+rnd(i+8)*.8)+160*u*u,.8+.6*rnd(i+5),'#b8ec3a')}).join(''):'')},
t=>{const b=w(3,'buena'),p=w(3,'poner'),h=w(3,'huevos'),k=E((t-w(3,'es')+.15)/.6),ok=t>b-.1;
 const maceta=(x,c,s)=>g(`translate(${x} 1480)`,ln('M0 160 C-10 60 10 -40 0 -140','#3f8a3c',26)+s+P('M-130 150 H130 L100 400 H-100Z',c)+R(-150,120,300,66,16,c)+R(-150,166,300,20,0,'#000','opacity=".15"'));
 return fondo('a3',[[0,'#0f3a5a'],[.5,'#2f9a9a'],[1,'#c8f0b0']])+R(-60,1840,1300,400,0,'#a5673c')+R(-60,1826,1300,30,0,'#c98a5a')+mdefs+[0,1,2,3].map(i=>R(60+i*260,620,180,1000,20,'#fff','opacity=".07"')).join('')+
 maceta(250,'#7a5ac0',[-130,-80,-30,30,80,130].map((a,i)=>g(`translate(0 ${-60-(i%3)*34}) rotate(${a*.8})`,P('M0 0 L-24 -70 L0 -170 L24 -70Z','#7a9a6a','stroke="#4a6a4a" stroke-width="6"'))).join(''))+
 maceta(760,'#e0704a',g('translate(0 -90) scale(.56)',hojaG())+g('translate(-60 40) rotate(20) scale(.24)',hojaG())+g('translate(80 60) rotate(-24) scale(.24)',hojaG()))+
 (t>.25?g(`translate(250 1750) scale(${B((t-.25)/.25)})`,el(0,0,74,74,'#e0304a')+ln('M-28 -28 L28 28 M28 -28 L-28 28','#fff',20)):'')+
 g(`translate(${L(250,760,k)} ${1140-150*S(k*PI)+(k<=0?-80:0)}) scale(.8)`,mari(t,{b:.6,vu:k>0&&k<1?26:7,amp:k>0&&k<1?.32:.12,lx:k<.1?-.2:0,ly:.8,boca:ok?'grin':k<.1?'mal':'smile',brow:ok?14:k<.1?-6:4}))+
 (ok?g(`translate(760 1750) scale(${B((t-b+.1)/.3)})`,el(0,0,76,76,'#3fb85a')+ln('M-32 2 L-8 28 L34 -24','#fff',20))+burst(760,1300,(t-b)/.45,'#fff'):'')+
 (t>p-.05?[0,1,2,3,4,5,6].map(i=>{const z=B((t-p-i*.1)/.25);return g(`translate(${590+i*56} ${1448-Math.abs(i-3)*-4}) scale(${z})`,el(0,0,24,31,'#fffbe0','stroke="#d8c070" stroke-width="5"')+el(-7,-10,6,9,'#fff')+(t>h+.1?el(-7,0,4,5,'#3a2a5a')+el(7,0,4,5,'#3a2a5a'):''))}).join('')+tag(540,740,'¡Aquí mismo!',t,p,{size:64,rot:-3}):'')},
t=>{const ti=w(4,'tiquismiquis'),so=w(4,'solo'),c=w(4,'ciertas'),pl=w(4,'plantas'),no=t>ti-.5&&t<so,si=t>c-.1,mu=t>pl-.1;
 const plato=(e)=>el(0,40,210,52,'#d8dcef')+el(0,28,210,50,'#fff')+el(0,28,150,32,'#e8ecf8')+e;
 const f1=E((t-ti+.35)/.35),f2=E((t-ti-.35)/.35),k3=B((t-so)/.4);
 const pl1=P('M-90 20 C-120 -40 -60 -110 0 -90 C60 -120 130 -40 90 20Z','#8a5ac0','stroke="#4a2a7a" stroke-width="8"')+tx(0,-16,54,'?','#fff'),pl2=[-50,0,50].map(x=>P(`M${x-26} 20 L${x} -130 L${x+26} 20Z`,'#5a9a8a','stroke="#2a5a5a" stroke-width="7"')).join('');
 return fondo('a4',[[0,'#3a0f3a'],[.5,'#a83a5a'],[1,'#ffb07a']])+[0,1,2,3,4,5,6,7,8].map(i=>R(i*140-40,600,70,1000,0,'#fff','opacity=".05"')).join('')+mdefs+
 [240,840].map(x=>ln(`M${x} 500 V680`,'#ffc832',8)+P(`M${x-80} 760 L${x-40} 680 H${x+40} L${x+80} 760Z`,'#ffc832')+el(x,770,46,16,'#fff8d0')).join('')+
 g('translate(560 1190) scale(1.12)',oruga(t,{lx:no?S(t*16)*.8:.2,ly:no?-.2:.8,blink:no&&t<so-.1?0:0,rot:no?14*S(t*16):0,brow:no?-12:si?18:2,boca:no?'mal':mu?(S(t*24)>0?'o':'grin'):si?'grin':'flat'})+P('M-96 62 Q0 120 96 62 L70 190 Q0 220 -70 190Z','#fff','stroke="#e0476a" stroke-width="8"'))+
 P('M-40 1480 H1120 L1180 2200 H-100Z','#fff')+[0,1,2,3,4,5,6,7].map(i=>[0,1,2,3,4].map(j=>(i+j)%2?'':R(i*150-60,1480+j*120,150,120,0,'#ff8a9a')).join('')).join('')+R(-60,1466,1200,28,0,'#ffd8dc')+
 (f1<1?g(`translate(${540-900*f1} ${1530-200*S(f1*PI)}) rotate(${-60*f1})`,plato(pl1)):'')+(f1>.6&&f2<1?g(`translate(${540+900*f2} ${L(1900,1530,B((f1-.6)/.4))-200*S(f2*PI)}) rotate(${60*f2})`,plato(pl2)):'')+
 (t>so?g(`translate(540 ${L(2100,1530,k3)})`,plato(g(`translate(0 -40) scale(${mu?.3*(1-.5*cl((t-pl)/.6)):.3})`,hojaG()))):'')+
 (no?g(`translate(850 900) rotate(${10*S(t*12)})`,tag(0,0,'¡No!',t,ti-.4,{size:80,fill:'#e0304a',color:'#fff'})):'')+(si?tag(820,900,'¡Esta sí!',t,c-.1,{size:62,rot:6,fill:'#5ac85a',color:'#fff'}):'')},
t=>{const s=w(5,'saca'),e=w(5,'enrollada'),pj=w(5,'pajita'),op=E((t-e-.15)/(pj-e-.1)),show=B((t-s)/.35),beb=t>pj-.05;
 // trompa: se integra la curvatura; op desenrolla
 let a=L(.9,1.42,op),x=0,y=0,pts=['0 0'];const N=110,LG=600;for(let i=0;i<N;i++){const u=i/N,st=LG/N*L(1.25,1,op);a+=(1-op)*st/(100*(1-.86*u))+op*.006*S(u*PI*2);x+=C(a)*st;y+=S(a)*st;pts.push(`${x.toFixed(1)} ${y.toFixed(1)}`)}
 const d='M'+pts.join(' L');
 return fondo('a5',[[0,'#0a4a5a'],[.5,'#2ab0a0'],[1,'#fff0a0']])+rayos(540,1000,t*2,14,'#fff',.08)+[[120,1560,.7,'#ff8ac0'],[960,1600,.8,'#8a9aff'],[230,1800,.6,'#fff']].map(f=>flor(...f,t)).join('')+mdefs+
 ln('M600 1590 C616 1800 600 1950 610 2100','#3f9a4a',40)+
 g('translate(600 1560)',[-70,-40,40,70].map(r=>g(`rotate(${r}) translate(0 -20)`,P('M0 120 C-90 40 -80 -120 0 -190 C80 -120 90 40 0 120Z','#ff5a8a','stroke="#b02a5a" stroke-width="8"'))).join('')+el(0,-30,150,46,'#7a1f4a')+el(0,-22,128,34,'#ffd84a')+(beb?el(0,-22,100*(1-.4*cl((t-pj)/.6)),24*(1-.3*cl((t-pj)/.6)),'#ffb01a'):''))+
  g('translate(540 880) scale(1.2)',mari(t,{vu:9,amp:.12,ly:beb?.9:.6,lx:.1,blink:beb?.0:0,brow:beb?20:6,boca:t<s?'smile':null,pies:[[-150,270],[-80,320],[80,320],[150,270]]}))+
 (show>0?g(`translate(560 960) scale(${show})`,ln(d,'#3a1a5a',42)+ln(d,'#ff9ad0',28)+`<path d="${d}" fill="none" stroke="#fff" stroke-width="28" stroke-dasharray="16 44" stroke-dashoffset="${beb?t*160:0}"/>`+el(0,0,30,24,'#1a1240')):'')+
 (beb?tag(830,1400,'¡Slurp!',t,pj,{size:64,rot:8,fill:'#fff'}):'')},
t=>{const p=w(6,'pisar'),z=w(6,'pizza'),r=w(6,'rica'),up=t<z-.05?Math.max(0,S(cl((t-p+.3)/(z-p+.25))*PI))*130:0,sq=t>z?Math.exp(-(t-z)*4)*S((t-z)*24):0;
 return fondo('a6',[[0,'#7a1a1a'],[.5,'#e8603a'],[1,'#ffd890']])+[0,1,2,3,4,5,6,7].map(i=>[0,1,2].map(j=>(i+j)%2?'':R(i*150-60,1600+j*150,150,150,0,'#fff','opacity=".28"')).join('')).join('')+rayos(540,1100,t*2,14,'#fff',.07)+mdefs+
 el(540,1720,480,140,'#7a3a1a','opacity=".5"')+el(540,1690,470,140,'#d98a3e')+el(540,1672,430,118,'#ffd35a')+Array.from({length:9},(_,i)=>el(540+330*C(i*.7+.3)*(i%2?1:.86),1672+84*S(i*.7+.3),50,20,'#d8342f')+el(530+330*C(i*.7+.3)*(i%2?1:.86),1667+84*S(i*.7+.3),14,6,'#ff8a70')).join('')+[0,1,2,3,4].map(i=>P('M0 0 q30 -22 60 0 q-30 22 -60 0Z','#4a9a3a',`transform="translate(${260+i*120} ${1610+i%2*110}) rotate(${i*40})"`)).join('')+
 g(`translate(540 ${1190-up*.55}) scale(${.88*(1+.05*sq)} ${.88*(1-.07*sq)}) `,body({arm:t>z?60:22})+head({t,glass:1,look:[t>r-.3?.5:0,t>r-.3?-.3:1],mouth:t>r-.2?'grin':t>z?'o':'flat',brow:t>z?14:2}))+
 (t>z?Array.from({length:12},(_,i)=>{const u=(t-z)*1.5,v=(i-5.5)*95;return u<1?el(540+v*u,1620-560*u*(1-u)*(.7+rnd(i)*.6)+60*u,15,15,i%3?'#d8342f':'#ffe07a'):''}).join('')+burst(540,1640,(t-z)/.45,'#fff'):'')+
 g(`translate(860 ${900+14*S(t*4)}) scale(.46)`,mari(t,{vu:14,amp:.2,lx:-.6,ly:.6,brow:10,boca:'grin',b:.4,pies:[[-120,270],[-50,290],[50,290],[120,270]]}))+
 (t>r-.3?g('translate(335 800)',tag(0,0,'¡Le falta sal!',t,r-.25,{size:50,rot:-5,fill:'#fff'})):'')}
];
