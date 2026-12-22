// Tiburón mirando a la derecha, centrado en 0,0, unos 760 de largo
const shark=(t,o={})=>{const c=S(t*(o.v||6)),bl=o.blink?.08:1,m=o.mouth||'smile';return `<g>`+
 g(`translate(-300 -5) rotate(${c*9}) scale(1 ${1+.05*c})`,P('M40 -30 C-40 -45 -90 -130 -165 -190 C-160 -110 -140 -50 -112 -2 C-135 45 -140 90 -138 130 C-80 100 -30 45 40 32Z','#4d6ea8'))+
 P('M-70 -110 C-50 -200 -10 -250 60 -265 C45 -205 60 -160 100 -118Z','#4d6ea8')+
 P('M345 -20 C300 -125 90 -170 -80 -126 C-200 -94 -285 -42 -335 -12 L-335 14 C-280 46 -180 96 -50 118 C120 142 300 95 345 -20Z','#5f86c4')+
 P('M338 8 C300 100 120 142 -50 118 C-180 96 -280 46 -330 14 C-180 44 40 66 160 44 C240 30 300 20 338 8Z','#e8f1fb')+
 P('M50 60 C40 130 -5 185 -75 212 C-72 160 -80 110 -50 62Z','#4d6ea8')+
 ln('M60 -40 q-18 34 0 70 M96 -44 q-18 36 0 76 M132 -46 q-16 36 0 78','#3f5c8f',9)+
 ln('M-160 -70 C-60 -108 60 -120 150 -110','#86a9dd',12,'opacity=".7"')+
 g(`translate(228 -52) scale(1 ${bl})`,el(0,0,31,34,'#fff')+el(8+(o.lx||0)*9,2+(o.ly||0)*10,18,21,'#1b2140')+el(15+(o.lx||0)*9,-6+(o.ly||0)*10,6,7,'#fff'))+
 ln(`M200 ${-104-(o.brow||0)} q30 -18 62 0`,'#36507f',11)+
 (m=='o'?el(270,48,22,28,'#5a1f3a'):m=='grin'?P('M168 40 Q250 62 318 18 Q290 104 220 98 Q180 90 168 40Z','#5a1f3a')+P('M182 45 l14 22 l14 -18 l14 20 l14 -20 l14 18 l14 -22 l12 16 l12 -26 Q240 62 182 45Z','#fff'):ln('M176 46 Q240 84 314 26','#36507f',11))+
 (o.beard?P(`M170 58 Q250 96 322 34 C340 90 ${318+c*8} 170 ${262+c*14} 226 C${240+c*10} 190 190 150 170 58Z`,'#f3f4fa')+ln(`M205 96 q24 40 44 84 M245 98 q14 34 18 78 M282 82 q4 36 -6 72`,'#c9cfe3',8):'')+
 (o.gls?`<circle cx="234" cy="-50" r="50" fill="#d8f0ff" fill-opacity=".2" stroke="#2a2347" stroke-width="12"/>`+ln('M184 -56 L70 -78','#2a2347',12):'')+
 (o.mono?`<circle cx="234" cy="-50" r="48" fill="#fff" fill-opacity=".15" stroke="#ffc832" stroke-width="12"/>`+ln(`M250 -4 q30 70 ${-20+c*8} 130`,'#ffc832',7):'')+
 (o.hat?g('translate(170 -138) rotate(-3)',R(-78,-150,156,140,12,'#231a3f')+R(-78,-52,156,34,0,'#f2607e')+R(-124,-22,248,30,15,'#231a3f')):'')+`</g>`};
// Árbol simpático; k = crecimiento 0..1; pip = chupete
const arbol=(x,y,s,t,o={})=>g(`translate(${x} ${y}) scale(${s}) rotate(${2*S(t*3)})`,P('M-42 0 C-30 -110 -36 -190 -30 -260 L34 -260 C38 -180 34 -110 48 0Z','#9a6240')+[[0,-400,170,140,'#4d9a56'],[-125,-330,115,95,'#5fae62'],[125,-330,115,95,'#438a50'],[0,-310,160,90,'#57a55c']].map(a=>el(...a)).join('')+
 (o.cara?el(-50,-360,24,27,'#fff')+el(50,-360,24,27,'#fff')+el(-50+(o.lx||0)*9,-358,13,16,'#2a1720')+el(50+(o.lx||0)*9,-358,13,16,'#2a1720')+el(-90,-318,24,15,'#ff8f8f','opacity=".6"')+el(90,-318,24,15,'#ff8f8f','opacity=".6"')+(o.pip?`<circle cx="0" cy="-272" r="24" fill="none" stroke="#ffc832" stroke-width="11"/>`+R(-36,-316,72,32,16,'#f2607e'):ln('M-24 -314 Q0 -290 24 -314','#2a1720',10)):''));
const mar=(t,y,c)=>{let d=`M-300 2300 L-300 ${y}`;for(let x=-300;x<=1400;x+=30)d+=` L${x} ${(y+16*S(x*.012+t*2.2)).toFixed(1)}`;return P(d+' L1400 2300Z',c)};
const algas=(t)=>[90,190,850,960,1040].map((x,i)=>{let d=`M${x} 1950`;for(let j=1;j<=9;j++)d+=`L${x+20*S(j*.8+t*2+i)*j/5} ${1950-j*(26+6*(i%3))}`;return ln(d,i%2?'#2f8f7a':'#3fae86',26)}).join('');
const dino=(t)=>g('translate(0 0)',P('M-250 10 C-330 -10 -400 -50 -450 -20 C-400 40 -320 80 -230 90Z','#6fa04c')+[-150,-60,70,150].map((x,i)=>R(x-32,70,66,150,26,i%2?'#5c8a40':'#6fa04c')).join('')+el(-30,10,250,130,'#7fb558')+el(-20,60,190,70,'#b9dc8a')+P('M130 -40 C190 -150 190 -260 210 -350 L290 -330 C290 -230 280 -90 200 60Z','#7fb558')+g(`translate(255 -350) rotate(${4*S(t*3)})`,el(20,0,96,62,'#7fb558')+el(78,16,44,34,'#91c768')+el(20,-14,19,21,'#fff')+el(25,-13,10,12,'#22301a')+ln('M56 34 Q84 48 108 26','#3c5a2a',9))+[-150,-70,10,90].map(x=>el(x,-80+Math.abs(x+30)*.12,22,15,'#5c8a40')).join(''));
const A=[
t=>{ const a=w(0,'árboles'),si=w(0,'Sí'),z=1+.12*E((t-si)/.4),x=L(-620,470,B((t-.1)/.9));
 return bg('url(#sea)')+[0,1,2,3].map(i=>P(`M${120+i*260} -50 L${230+i*260} -50 L${60+i*300} 1900 L${-160+i*300} 1900Z`,'#bfe9ff','opacity=".07"')).join('')+bubbles(t)+P('M-300 1790 Q300 1720 700 1790 T1400 1770 L1400 2300 L-300 2300Z','#d9b071')+algas(t)+
 g(`translate(540 1200) scale(${z}) translate(-540 -1200)`,g(`translate(${x} ${1130+14*S(t*3)}) rotate(${-3+2*S(t*2)}) scale(1.12)`,shark(t,{beard:1,gls:1,mouth:'smile',lx:t>a?.8:0,ly:t>a?1:0,brow:t>si?22:0,blink:Math.abs(t-si-.45)<.07}))+
 (t>a-.15?arbol(805,1800,.92*B((t-a+.1)/.35),t,{cara:1,pip:1,lx:-1}):''))+
 tag(270,800,'Abuelo',t,w(0,'antiguos'),{rot:-7})+tag(880,1350,'Bebé',t,a+.15,{rot:6,fill:'#ff8fa3',size:50})},
t=>{ const ap=w(1,'aparecieron'),an=w(1,'años'),k=E((t-ap)/(an-ap)),n=Math.round(450*k);
 return bg('url(#sea)')+bubbles(t+3,30)+[0,1,2].map(i=>g(`translate(${L(1300,-500,((t*.10+i*.36)%1))} ${1480+i*120}) scale(${.5+.1*i})`,el(0,0,90,52,['#ffb35c','#ff8fa3','#a98bff'][i])+P('M-76 0 L-150 -48 L-138 0 L-150 48Z',['#e8913a','#e56c84','#8467e0'][i])+el(44,-10,14,15,'#fff')+el(48,-9,7,8,'#222'))).join('')+P('M-300 1800 Q300 1740 700 1810 T1400 1780 L1400 2300 L-300 2300Z','#8a6f8f')+algas(t+1)+
 // pariente primitivo y tiburón
 g(`translate(${L(-300,300,E(t/1.6))} ${1480+12*S(t*3+1)}) scale(.52)`,shark(t+1,{mouth:'o',v:8}))+
 g(`translate(${L(-700,520,E((t-.25)/1.5))} ${1130+14*S(t*2.6)}) scale(1.08)`,shark(t,{beard:1,mouth:t>an?'grin':'smile',brow:t>ap?16:0}))+
 burst(540,735,(t-an)/.5,'#fff')+(t>ap-.1?g(`translate(540 735) scale(${B((t-ap+.1)/.3)*(1+.14*S(cl((t-an)/.35)*PI))})`,R(-345,-82,690,164,82,'#ffc832')+`<text text-anchor="middle" y="27" font-size="78" fill="#3a1a4a" font-weight="800">${n} millones</text>`):'')},
t=>{ const so=w(2,'solo'),mu=w(2,'musgos'),pl=w(2,'plantas'),z=L(1,1.32,E((t-mu+.25)/.6));
 return bg('url(#sky)')+el(250,980,300,300,'url(#sun)')+hills(1120,'#8a3f63',60,.006,1)+hills(1230,'#6a3152',40,.01,4)+
 g(`translate(540 1650) scale(${z}) translate(-540 -1650)`,P('M-300 1400 Q500 1320 1400 1400 L1400 2300 L-300 2300Z','#9c6a4a')+[[180,1520,120,60],[880,1480,150,80],[640,1880,170,70],[120,1850,130,70]].map(a=>el(a[0],a[1],a[2],a[3],'#7b5140')+el(a[0]-20,a[1]-16,a[2]*.7,a[3]*.5,'#96664e')).join('')+
 [180,880,640,120,420,560].map((x,i)=>{const y=[1482,1420,1836,1806,1600,1700][i],k=B((t-mu-i*.05)/.3);return g(`translate(${x} ${y}) scale(${k})`,[-60,-20,24,62].map((q,j)=>el(q,0,34,22,j%2?'#7fbf5a':'#5fa04a')).join(''))}).join('')+
 [330,450,740,800,240].map((x,i)=>{const k=B((t-pl-i*.06)/.3);return g(`translate(${x} ${[1720,1560,1640,1760,1650][i]}) scale(${k}) rotate(${5*S(t*3+i)})`,ln('M0 0 L0 -60 M0 -40 L-24 -84 M0 -40 L24 -84','#a7dc6e',11)+el(-24,-88,11,11,'#ffc832')+el(24,-88,11,11,'#ffc832')+el(0,-66,11,11,'#ffc832'))}).join(''))+
 // señal de árbol prohibido
 (t<mu+.1?g(`translate(560 1180) scale(${B((t-w(2,'no'))/.35)*(1-E((t-mu+.2)/.25))})`,`<circle r="235" fill="#fff"/>`+g('translate(0 175) scale(.62)',arbol(0,0,1,t))+`<circle r="235" fill="none" stroke="#f2435f" stroke-width="40"/>`+ln('M-160 -160 L160 160','#f2435f',40)):'')+
 tag(560,1130,'Solo centímetros',t,pl+.1,{rot:-4})+dust(t,'#ffe9b8',18)},
t=>{ const ta=w(3,'tardaron'),m=w(3,'más'),k=E((t-ta)/(m-ta)),x=L(170,880,k);
 return bg('url(#sky2)')+el(800,930,330,330,'url(#sun)')+hills(1200,'#e08a4e',26,.007,2)+P('M-300 1330 L1400 1330 L1400 2300 L-300 2300Z','url(#gr2)')+grass(1380,20,'#5f9a55',t)+
 (k>.02?arbol(770,1470,1.12*k*(1+.05*S(cl((t-m)/.4)*PI*2)),t,{cara:k>.6,lx:-.7}):'')+mar(t,1560,'#2a7fb8')+mar(t+1,1620,'#1f69a3')+
 g(`translate(330 ${1490+10*S(t*3)}) scale(.82)`,shark(t,{beard:1,gls:1,lx:1,ly:-.7,brow:12,blink:t>ta&&S(t*2.4)>.93}))+mar(t+2,1625,'#1f69a3cc')+
 R(120,1760,840,34,17,'#0f2f55')+R(120,1760,Math.max(34,x-120),34,17,'#ffc832')+el(x,1777,36,36,'#fff')+el(x,1777,22,22,'#f2607e')+
 tag(330,800,`+${Math.round(60*k)} millones`,t,ta,{size:58})+(t>m?burst(770,1060,(t-m)/.5,'#fff'):'')+dust(t,'#fff3c4',12)},
t=>{ const di=w(4,'dinosaurios'),ta=w(4,'también'),de=w(4,'desaparecer'),f=cl((t-ta)/(de+.12-ta)),fl=cl(1-(t-de-.12)/.45)*(t>de+.12?1:0),gone=t>de+.18,sh=gone?18*S(t*70)*cl(1-(t-de)/.6):0;
 return g(`translate(${sh} ${sh*.6})`,bg(gone?'url(#sky3)':'url(#sky)')+(gone?stars(t,40,1000):el(240,960,280,280,'url(#sun)'))+P('M560 1230 L780 900 L870 900 L1120 1230Z','#5a2f52')+P('M745 952 L780 900 L870 900 L905 952 L860 930 L825 960 L790 930Z','#ff8a4a')+hills(1220,gone?'#3c2a5c':'#7d3357',30,.008,2)+P('M240 1480 C300 1330 900 1310 1180 1400 L1180 1700 L240 1700Z',gone?'#3f5a4a':'#5f9a55')+
 (gone?'':g(`translate(680 ${L(1750,1240,B((t-w(4,'llegar')+.1)/.5))}) scale(1.05)`,dino(t)))+
 (gone?g(`translate(690 1400) scale(${B((t-de-.2)/.3)})`,[0,1,2].map(i=>el(-70+i*70,-30-20*Math.abs(S(t*2+i))-i*8,70,52,'#8d86a8','opacity=".85"')).join('')):'')+
 (f>0&&!gone?g(`translate(${L(-150,640,f*f)} ${L(420,1250,f*f)}) rotate(-45)`,P('M-60 -40 L-20 -420 L0 -120 L30 -360 L60 -40Z','#ffb35c','transform="rotate(-8)"')+el(0,0,78,72,'#6b4436')+el(-22,-14,18,14,'#4b2f28')+el(26,20,14,11,'#4b2f28')):'')+
 mar(t,1560,'#2a6fa8')+g(`translate(330 ${1590+12*S(t*3)}) scale(.95)`,shark(t,{beard:1,gls:1,lx:1,ly:-1,mouth:gone?'o':'smile',brow:gone?26:6}))+mar(t+2,1700,'#1c5288dd'))+R(0,0,1080,1920,0,'#fff',`opacity="${fl.toFixed(2)}"`)+(gone&&t>de+.45?tag(330,1190,'¿Otra vez solo?',t,de+.45,{rot:-5,size:44}):'')},
t=>{ const tr=w(5,'trátalo'),us=w(5,'usted'),bow=E((t-us+.05)/.25)*(1-E((t-us-.75)/.3));
 return bg('url(#sea)')+el(540,1150,640,560,'url(#spot)','opacity=".6"')+bubbles(t+5,26)+P('M-300 1720 Q300 1660 700 1730 T1400 1700 L1400 2300 L-300 2300Z','#d9b071')+algas(t+2)+
 g(`translate(${L(-600,400,E((t-.1)/1.3))} ${1165+14*S(t*2.6)}) scale(1.08)`,shark(t,{beard:1,mono:1,hat:t>tr-.05,lx:.7,ly:.8,mouth:t>us?'grin':'smile',brow:t>tr?18:4}))+
 g(`translate(800 ${L(2300,1560,B((t-.7)/.5))}) scale(.68) rotate(${-16*bow} 0 500)`,body({arm:t>tr?40:12})+g(`translate(0 ${70*bow})`,head({t,glass:1,look:[-.9,-.5],mouth:t>us?'grin':'o',blink:bow>.5?.9:0})))+
 burst(540,690,(t-tr)/.5,'#fff')+tag(540,690,'Don Tiburón',t,tr,{rot:-3,size:62})}
];
