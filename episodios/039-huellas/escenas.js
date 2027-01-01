const tx=(x,y,s,q,f='#fff',e='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="800" fill="${f}" ${e}>${q}</text>`;
const fondo=(id,cs)=>`<defs>${lg(id,cs)}</defs>`+bg(`url(#${id})`);
const SU='M0 -300 C105 -300 148 -205 134 -95 C124 -20 94 20 98 90 C102 200 90 292 0 292 C-90 292 -102 200 -98 90 C-94 20 -124 -20 -134 -95 C-148 -205 -105 -300 0 -300Z';
// La Huella: pisada de bota vista desde arriba, con cara en la punta. o.gasto 0..1 = lo borrada que esta
let nh=0;
const huella=(t,o={})=>{const id='hu'+(nh++%40),q=o.gasto||0,c=o.c||['#565a86','#3c3f68','#a9aed6'];return g('translate(0 0)',
 P(SU,c[2],'transform="translate(9 12) scale(1.1 1.06)"')+P(SU,c[0],`stroke="${c[1]}" stroke-width="12"`)+`<clipPath id="${id}"><path d="${SU}"/></clipPath><g clip-path="url(#${id})" opacity="${(1-q*.75).toFixed(2)}">`+[-268,20,72,124,176,228,280].map(y=>R(-160,y-15,320,28,12,c[1])+R(-160,y+13,320,7,3,c[2],'opacity=".35"')).join('')+'</g>'+
 (q>0?Array.from({length:16},(_,i)=>{const k=cl(q*1.6-i*.05);return el((rnd(i+3)-.5)*230,-240+rnd(i+8)*500,46*k*rnd(i+1)+12*k,30*k*rnd(i+1)+8*k,c[2],'opacity=".85"')}).join(''):'')+
 g('translate(0 -130)',(o.gafas?'':ojos(54,-8,1.15,{cb:'#1f2145',...o}))+boca(o.boca||'smile',58,.95,'#15163a')+mofletes(92,44,.85,'#ff8fa8')+(o.gafas?g(`translate(0 ${o.gafas===2?-60:-8})`,R(-112,-36,98,66,26,'#15163a')+R(14,-36,98,66,26,'#15163a')+ln('M-20 -20 H20','#15163a',14)+ln('M-92 -16 l26 -8 M34 -16 l26 -8','#fff',9,'opacity=".7"')):'')+(o.gafas===2?ojos(54,8,1.1,{cb:'#1f2145',...o}):'')))};
const pisada=(x,y,s,r=0,c='#565a86')=>g(`translate(${x} ${y}) rotate(${r}) scale(${s})`,P(SU,c)+[40,110,180,240].map(a=>R(-80,a,160,22,9,'#8a8fbc')).join(''));
const crater=(x,y,a,b,c='#8d92bd',d='#b9bde0')=>el(x,y+8,a,b,d)+el(x,y,a*.93,b*.88,c);
const suelo=(y,t,a='#a3a8d2',b='#8589b8')=>{return `<defs>${lg('su'+y,[[0,'#c3c7e8'],[.25,a],[1,b]])}</defs>`+hills(y,`url(#su${y})`,16,.009,1)+[[150,90,90,22],[880,70,120,26],[90,420,130,40],[980,480,150,46],[720,720,110,34],[260,760,90,28]].map(q=>crater(q[0],y+q[1],q[2],q[3])).join('')};
const tierra=(x,y,r)=>g(`translate(${x} ${y}) scale(${r/100})`,el(0,0,118,118,'#8ad8ff','opacity=".2"')+el(0,0,100,100,'#3d8fe0')+P('M-70 -50 q40 -40 80 -14 q20 40 -20 66 q-40 30 -60 0 q-20 -20 0 -52Z M30 10 q40 -14 54 14 q-8 44 -40 50 q-30 -20 -14 -64Z','#5fc36a')+ln('M-80 30 q30 -14 60 0 M0 -70 q24 -10 50 4','#fff',10,'opacity=".8"'));
// astronauta con visor dorado, pies en 0,0, alto ~520
const astro=(t,o={})=>{const p=(o.anda||0)*S(t*7);return g(`translate(0 ${-16*Math.abs(p)}) rotate(${p*4})`,
 R(-118,-340,236,230,46,'#8a90b0')+[-1,1].map(s=>g(`translate(${s*52} -130) rotate(${s*p*20})`,R(-44,-10,88,124,34,'#eef0fa')+R(-44,58,88,18,4,'#1fb0a8')+R(-54,92,110,40,20,o.bota||'#5a6088'))).join('')+
 R(-104,-320,208,210,62,'#fff')+R(-104,-206,208,22,0,'#1fb0a8')+R(-50,-286,100,56,12,'#d4d8ec')+el(-24,-258,11,11,'#ff5a6a')+el(8,-258,11,11,'#ffc832')+
 [-1,1].map(s=>g(`translate(${s*104} -290) rotate(${s*(-22)-p*16+(s>0?-(o.br||0):0)})`,R(-32,-10,64,140,30,'#eef0fa')+R(-32,76,64,16,3,'#1fb0a8')+el(0,136,36,34,'#5a6088'))).join('')+
 el(0,-410,136,130,'#fff')+el(0,-404,110,98,'#c98a1f')+el(0,-408,104,92,'#ffc14a')+P('M-84 -440 Q-60 -490 0 -494 Q-40 -470 -56 -426Z','#fff','opacity=".7"')+g('translate(0 -410)',ojos(40,-4,.85,o)+boca(o.boca||'smile',42,.65)))};
const sonda=(t,o={})=>g(`rotate(${4*S(t*2)})`,[-1,1].map(s=>R(s>0?120:-360,-66,240,132,10,'#2f5fd0','stroke="#16306e" stroke-width="8"')+[0,1,2].map(i=>ln(`M${(s>0?180:-300)+i*60} -62 V62`,'#8ab4ff',5)).join('')+ln(`M${s>0?124:-356} 0 h232`,'#8ab4ff',5)+R(s>0?84:-124,-14,44,28,4,'#8a90b0')).join('')+
 R(-96,-110,192,210,30,'#ffd05a','stroke="#9a6a10" stroke-width="9"')+ln('M0 -110 V-170','#9a6a10',10)+el(0,-184,18,18,S(t*9)>0?'#ff5a6a':'#8a2a3a')+ojos(42,-34,1,{cb:'#6a4408',...o})+boca(o.boca||'grin',18,.7)+R(-44,96,88,44,10,'#3a3f60')+el(0,146,40,24,'#10122a')+el(-10,142,12,7,'#8ad8ff'));
const nub=(c,o,t)=>el(-100,20,96,66,c)+el(0,-24,118,98,c)+el(112,20,92,62,c)+R(-160,24,330,62,31,c)+ojos(46,-4,1,o)+(o.sopla?el(0,62,24,20,'#3a1f4c')+[0,1,2].map(i=>{const z=(t*1.8+i/3)%1;return ln(`M${-60+i*60} ${120+z*110} q16 26 0 52 q-16 26 0 52`,'#fff',11,`opacity="${S(z*PI).toFixed(2)}"`)}).join(''):boca(o.boca||'flat',50,.8))+mofletes(92,38,1);
const aspa=(x,y,s,k)=>k<=0?'':g(`translate(${x} ${y}) scale(${s*B(k)})`,ln('M-120 -120 L120 120 M120 -120 L-120 120','#fff',62)+ln('M-120 -120 L120 120 M120 -120 L-120 120','#f0304a',40));
const teles=(t,c,c2,o={})=>ln('M0 60 L-110 420 M0 60 L110 420 M0 60 V420','#4a3050',26)+g(`rotate(${o.r||0})`,R(-130,-90,310,180,36,c,`stroke="${c2}" stroke-width="10"`)+R(170,-116,70,232,20,c2)+R(-196,-52,70,104,16,c2)+g('translate(20 -6)',ojos(50,-14,1.1,{cb:c2,...o})+boca(o.boca||'smile',42,.8,c2)));
const A=[
t=>{const h=w(0,'huellas'),s=w(0,'siguen'),l=w(0,'Luna'),on=t>s-.15,ax=-60+t*330,k=B((t-s+.2)/.4);
 return fondo('a0',[[0,'#0c0a2e'],[.35,'#2a1f6a'],[.6,'#6a4aa8']])+stars(t,60,1000)+tierra(840,800,105+4*S(t*2))+suelo(1090,t)+
 Array.from({length:11},(_,i)=>{const x=-80+i*104;return x<ax-50?pisada(x,1190+(i%2)*46,.15,84):''}).join('')+g(`translate(${ax} 1200) scale(.82)`,astro(t,{anda:1,lx:on?-.8:.6,ly:on?.8:0,brow:10,boca:'grin'}))+
 (on?g(`translate(540 ${1530}) scale(${k*1.12}) rotate(${-10+4*S(t*5)})`,huella(t,{boca:'grin',lx:0,ly:-.3,brow:12}))+burst(540,1480,(t-s)/.5,'#fff'):'')+(t>l-.1?g('translate(835 1640) rotate(-6)',tag(0,0,'¡Aquí sigo!',t,l-.05,{size:48})):'')},
t=>{const v=w(1,'viento'),b=w(1,'borre'),l=w(1,'lluvia'),m=w(1,'limpie');
 return fondo('a1',[[0,'#062a3a'],[.5,'#157a8a'],[.75,'#5ad0c0']])+stars(t,40,900)+suelo(1240,t,'#b8a8d8','#8a78b8')+
 g(`translate(${L(-300,270,B((t-v+.5)/.5))} ${830+14*S(t*3)+(t>b?E((t-b-.1)/.7)*60:0)}) scale(1.2)`,nub(t>b?'#9ab0c0':'#e8f4ff',{sopla:t<b-.1,lx:.5,ly:.8,brow:t>b?-10:12,boca:'mal'},t))+aspa(270,840,1.05,(t-b+.1)/.25)+
 g(`translate(${L(1400,800,B((t-l+.45)/.5))} ${870+14*S(t*3+2)}) scale(1.2)`,(t<m-.1&&t>l?Array.from({length:10},(_,i)=>{const z=(t*1.5+rnd(i))%1;return el(-130+i*28,110+z*260,8,16,'#8ad8ff')}).join(''):'')+nub('#6f7fb0',{lx:-.5,ly:.8,brow:t>m?-10:12,boca:t>m?'mal':'grin'},t))+aspa(800,880,1.05,(t-m+.1)/.25)+
 // toalla, sombrilla y huella de vacaciones
 g('translate(520 1560) rotate(-62)',R(-200,-350,400,700,30,'#ff6a7a')+[-250,-110,30,170,290].map(y=>R(-200,y,400,50,0,'#fff')).join('')+huella(t,{gafas:t>m?2:1,boca:t>m?'grin':'smile',lx:.3,ly:-.5}))+
 g(`translate(900 1640) rotate(${10+2*S(t*2)})`,ln('M0 120 V-240','#fff',16)+P('M-210 -230 C-170 -400 170 -400 210 -230Z','#ffc832')+P('M-70 -230 C-60 -380 60 -380 70 -230Z','#fff'))+(t>m-.05?g('translate(330 1290) rotate(-5)',tag(0,0,'¡Qué paz!',t,m,{size:58})):'')},
t=>{const s=w(2,'sonda'),f=w(2,'fotografió'),c=w(2,'caminitos'),x=L(-400,430,B((t-.15)/1.2)),fl=cl(1-(t-f)/.35)*(t>f?1:0),k=B((t-c+.25)/.45);
 const cam=(n=26)=>Array.from({length:n},(_,i)=>{const u=i/n,X=150+u*800,Y=1230+190*S(u*7)+u*330;return pisada(X+(i%2?16:-16),Y+(i%2?16:-16),.1,90+50*C(u*7),'#4a4a72')}).join('');
 return bg('#9a9cc4')+[[200,800,190,150],[900,980,160,130],[140,1700,200,160],[960,1640,170,140],[560,1020,70,56],[420,1760,90,70],[760,1830,110,80]].map(q=>crater(...q,'#7c7fac','#c6c9ea')).join('')+Array.from({length:30},(_,i)=>el(rnd(i)*1080,700+rnd(i+20)*1200,6+9*rnd(i+4),5+7*rnd(i+4),'#7c7fac')).join('')+cam()+
 el(x+60,1260,300,70,'#3a3a64','opacity=".25"')+P(`M${x-36} 960 L${x+36} 960 L${x+330} 1640 L${x-330} 1640Z`,'#fff3a0',`opacity="${(.16+.1*S(t*9)).toFixed(2)}"`)+
 g(`translate(${x} 810) scale(1.15)`,sonda(t,{ly:.9,lx:t>c?.8:.1,brow:12}))+(fl>0?R(-300,-300,1680,2520,0,'#fff',`opacity="${(fl*.85).toFixed(2)}"`):'')+
 (k>0&&t>c-.25?g(`translate(700 1420) rotate(${7+2*S(t*3)}) scale(${k})`,R(-270,-290,540,620,18,'#fff','stroke="#2a2c55" stroke-width="8"')+R(-236,-256,472,440,10,'#8487b4')+crater(-130,-150,80,56)+crater(150,90,70,50)+Array.from({length:13},(_,i)=>pisada(-190+i*32,70-90*S(i*.55)+(i%2)*18,.07,80,'#2f3058')).join('')+tx(0,272,58,'¡De paseo!','#2a2c55')):'')},
t=>{const e=w(3,'eternas'),n=w(3,'no'),c=w(3,'caen'),p=w(3,'piedrecitas'),ga=w(3,'gastando'),q=.75*E((t-c-.3)/(ga-c)),on=t>n-.05;
 return fondo('a3',[[0,'#2a0a3a'],[.45,'#a0306a'],[.75,'#ff9a6a']])+stars(t,40,900)+(!on?rayos(540,1250,t*4,16,'#ffe07a',.16):'')+suelo(1480,t,'#c8a0c0','#8a6090')+
 g(`translate(540 1290) scale(1.45) rotate(${on?3*S(t*24)*(t>c?1:0):2*S(t*3)})`,huella(t,{gasto:q,c:['#6a4a80','#4a3060','#e0b8d8'],boca:!on?'grin':t>c?'zig':'o',ly:t>c?-.9:on?0:-.4,lx:t>c?S(t*5)*.6:0,brow:on?22:8}))+
 (!on?g(`translate(540 ${800+12*S(t*4)})`,`<ellipse rx="150" ry="40" fill="none" stroke="#ffe07a" stroke-width="26"/>`)+(t>e-.1?g('translate(800 980) rotate(7)',tag(0,0,'¿Eterna?',t,e-.1,{size:54,fill:'#fff'})):''):g(`translate(${540+(t-n)*260} ${800+(t-n)*(t-n)*1100}) rotate(${(t-n)*150})`,`<ellipse rx="150" ry="40" fill="none" stroke="#ffe07a" stroke-width="26"/>`))+
 (on&&t<c+.2?g('translate(800 980) rotate(7)',tag(0,0,'Pues no',t,n,{size:62,fill:'#f0304a',color:'#fff'})):'')+
 (t>c-.1?Array.from({length:34},(_,i)=>{const t0=c-.1+i*.085,u=(t-t0)/.62;if(u<=0||u>1.5)return'';const X=330+rnd(i+5)*420,Y=950+rnd(i+9)*640;if(u<1){const x=X+(1-u)*420,y=Y-(1-u)*1100,r=17+14*rnd(i);return ln(`M${x+20} ${y-50} l46 -120`,'#ffe07a',r*.9,'opacity=".6"')+el(x,y,r,r,'#5a2f20')+el(x-4,y-4,r*.7,r*.7,'#9a5a3a')+(r>22?el(x-7,y,5,6,'#fff')+el(x+7,y,5,6,'#fff'):'')}const z=(u-1)*2;return [0,1,2,3,4].map(j=>el(X+C(j*1.25)*90*z,Y+S(j*1.25)*60*z,15*(1-z),15*(1-z),'#ffe8f4')).join('')}).join(''):'')+
 (t>p-.05&&t<ga?g('translate(290 840) rotate(-6)',tag(0,0,'¡Ay! ¡Ay!',t,p,{size:56})):'')+(t>ga-.1?g('translate(300 840) rotate(-6)',tag(0,0,'¡Que me gasto!',t,ga-.05,{size:46})):'')},
t=>{const c=w(4,'claro'),d=w(4,'decenas'),m=w(4,'millones'),a=t>m-.15,b=t>d-.1&&!a;
 return fondo('a4',[[0,'#0a1440'],[.5,'#2a58a8'],[.8,'#8ad0e8']])+stars(t,50,1000)+el(540,820,120,120,'#f4f0d8')+crater(500,790,26,20,'#d8d2b0','#fff')+crater(580,850,34,26,'#d8d2b0','#fff')+hills(1500,'#2f7a5a',26,.007,2)+hills(1640,'#1f5a48',20,.01,4)+
 g(`translate(${215} ${1180+(b?-16*Math.abs(S(t*10)):0)}) scale(1)`,teles(t,'#ff8a4a','#8a2f14',{r:-14,lx:1,brow:b?14:0,boca:b?'grin':a?'mal':'flat'}))+
 g(`translate(${865} ${1180+(a?-16*Math.abs(S(t*10)):0)}) scale(-1 1)`,teles(t,'#b06af0','#4a1a8a',{r:-14,lx:1,brow:a?14:0,boca:a?'grin':b?'mal':'flat'}))+
 g(`translate(540 ${1580}) scale(.86) rotate(${a?8:b?-8:0})`,huella(t,{lx:a?1:b?-1:S(t*5),ly:-.6,brow:20,boca:a?'grin':'o'}))+
 (t<d-.2?g(`translate(540 1150)`,[-1,0,1].map(i=>tx(i*90,-10*Math.abs(S(t*5+i))+30,130,'?','#ffc832',`stroke="#0a1440" stroke-width="18" paint-order="stroke"`)).join('')):'')+
 (t>d-.1?g(`translate(280 900) rotate(-5) scale(${a?.8:1})`,tag(0,0,'Decenas',t,d-.1,{size:54,fill:'#fff'})+g('translate(20 104)',tag(0,0,'de miles',t,w(4,'miles')-.1,{size:54,fill:'#fff'}))):'')+(a?g('translate(790 950) rotate(6)',tag(0,0,'¡Millones!',t,m-.1,{size:66})):'')},
t=>{const f=w(5,'fregando'),l=w(5,'limpio'),c=w(5,'5'),m=w(5,'minutos'),ax=L(1300,-120,cl((t-c+.35)/1.9)),n=Math.max(0,L(300,0,E((t-l)/(m-l+.5))));
 return fondo('a5',[[0,'#ffb04a'],[.6,'#ffe0a0'],[1,'#ffe0a0']])+R(60,620,330,300,20,'#fff')+R(84,644,282,252,8,'#1a1f5a')+el(250,760,64,64,'#f4f0d8')+crater(235,745,14,10,'#d8d2b0','#fff')+ln('M225 644 V896 M84 770 H366','#fff',12)+R(560,620,620,260,16,'#3f9a9a')+[0,1,2].map(i=>R(584+i*180,646,160,208,10,'#5fc0b8')+el(720+i*180,750,10,10,'#fff')).join('')+
 P('M-50 1180 H1130 V2000 H-50Z','#e8f6ff')+[0,1,2,3,4,5].map(r=>Array.from({length:8},(_,i)=>(i+r)%2?R(-60+i*150,1180+r*130,150,130,0,'#a8d8f0'):'').join('')).join('')+R(-50,1150,1180,40,0,'#c87a3a')+
 (t>l-.2&&t<c+.3?[[240,1330],[760,1290],[920,1560],[480,1700]].map(([x,y],i)=>g(`translate(${x} ${y}) rotate(${t*60}) scale(${.5+.5*S(t*8+i)})`,P('M0 -60 L12 -12 L60 0 L12 12 L0 60 L-12 12 L-60 0 L-12 -12Z','#fff'))).join(''):'')+
 g(`translate(330 1320) scale(.82)`,body({arm:26})+head({t,glass:1,look:[t>c-.1?1:.3,t>c-.1?0:.9],mouth:t>m?'o':t>c?'flat':'grin',brow:t>c?-10:12})+ g(`rotate(${t<c?-14+9*S(t*8):-8} 256 350)`,ln('M256 10 V600','#a8622a',22)+[-60,-30,0,30,60].map(i=>ln(`M256 590 q${i} 40 ${i*1.6} 96`,i%20?'#fff':'#e8e8f8',26)).join(''))+el(256,350,42,32,'#5b3b32'))+
 Array.from({length:9},(_,i)=>{const x=1020-i*124;return x>ax+40?pisada(x,1775+(i%2)*64,.2,-84,'#7a4a2a'):''}).join('')+
 (t>c-.35?g(`translate(${ax} 1815) scale(.95)`,astro(t,{anda:1,lx:-.8,brow:10,boca:'smile',bota:'#7a4a2a'})):'')+
 (t>l-.1?g('translate(720 1010) rotate(4)',tag(0,0,'0'+Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0'),t,l-.1,{size:84,fill:t>m?'#f0304a':'#fff',color:t>m?'#fff':'#2a1f4a'})):'')}
];
