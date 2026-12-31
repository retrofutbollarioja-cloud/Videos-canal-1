const tx=(x,y,s,q,f='#fff',e='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="800" fill="${f}" ${e}>${q}</text>`;
const fondo=(id,cs)=>`<defs>${lg(id,cs)}</defs>`+bg(`url(#${id})`);
const mx=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(L(parseInt(a.substr(i,2),16),parseInt(b.substr(i,2),16),cl(k))).toString(16).padStart(2,'0')).join('');
// colores de la dama: k=0 cobre nuevo, k=1 verde
const col=k=>({a:mx('#d9793c','#6fc2a4',k),b:mx('#f2a86a','#a6e3c8',k),c:mx('#a9502a','#3f8f7c',k),d:mx('#6e2f1a','#1f5a50',k)});
const llama=(t,s=1)=>g(`scale(${s*(1+.05*S(t*11))} ${s*(1+.1*S(t*9))})`,P('M0 10 C-60 0 -56 -60 -20 -100 C-18 -70 0 -76 6 -130 C40 -90 62 -20 0 10Z','#ffb52e')+P('M0 4 C-30 0 -28 -34 -4 -62 C8 -40 30 -16 0 4Z','#fff3c4'));
// cabeza con corona, radio ~120, centro 0,0
const cara=(t,q,o={})=>[-66,-44,-22,0,22,44,66].map(r=>g(`rotate(${r})`,P('M-17 -118 L0 -252 L17 -118Z',q.b,`stroke="${q.d}" stroke-width="7" stroke-linejoin="round"`))).join('')+
 P('M-118 -30 C-150 40 -140 110 -104 134 L104 134 C140 110 150 40 118 -30Z',q.c,`stroke="${q.d}" stroke-width="8"`)+
 P('M-112 -40 C-112 -140 112 -140 112 -40 C114 60 70 128 0 128 C-70 128 -114 60 -112 -40Z',q.a,`stroke="${q.d}" stroke-width="8"`)+
 P('M-122 -56 C-90 -146 90 -146 122 -56 C70 -84 -70 -84 -122 -56Z',q.b,`stroke="${q.d}" stroke-width="8" stroke-linejoin="round"`)+[-72,-36,0,36,72].map(x=>R(x-8,-106+Math.abs(x)*.2,16,20,5,q.d)).join('')+
 ojos(48,-8,1.05,{cb:q.d,...o})+ln('M0 6 q-14 34 2 38',q.c,9)+boca(o.boca||'smile',68,.8,q.d)+mofletes(82,44,.9,'#ff7a6a');
// dama entera, pies en 0,0, alto ~1000 con la antorcha
const dama=(t,k,o={})=>{const q=col(k),st=`stroke="${q.d}" stroke-width="9" stroke-linejoin="round"`,ab=o.brazo||0;return g(`rotate(${o.incl||0})`,
 g(`translate(-120 -400) rotate(${ab+2*S(t*2.4)})`,P('M-44 20 L-96 -250 L-24 -262 L56 -30Z',q.a,st)+P('M-54 -30 C-110 0 -90 110 -10 120 L70 10 L36 -70Z',q.b,st)+el(-60,-268,42,36,q.b,st)+R(-82,-330,44,90,10,q.c,st)+P('M-120 -372 H0 L-24 -326 H-96Z',q.b,st)+g('translate(-60 -372)',o.sinllama?'':llama(t)))+
 P('M-130 -430 C-60 -470 60 -470 130 -430 C170 -300 200 -120 214 0 L-214 0 C-200 -120 -170 -300 -130 -430Z',q.a,st)+
 [-130,-64,4,70,134].map((x,i)=>ln(`M${x*.5} -330 C${x*.7} -220 ${x*1.1} -120 ${x*1.2} -24`,i%2?q.b:q.c,13)).join('')+
 P('M-134 -424 C-60 -330 70 -250 196 -214 L204 -120 C40 -170 -90 -270 -150 -360Z',q.b,st)+
 g('translate(150 -250) rotate(10)',R(-56,-100,126,176,12,q.b,st)+[-60,-30,0,30].map(y=>ln(`M-28 ${y} H42`,q.c,9)).join('')+el(-50,30,44,30,q.a,st))+
 g(`translate(0 ${-540+3*S(t*3)}) rotate(${o.cab||0})`,cara(t,q,o)))};
const pede=(x,y,s=1)=>g(`translate(${x} ${y}) scale(${s})`,P('M-240 0 H240 L280 500 H-280Z','#cdb594')+R(-270,-16,540,52,8,'#e6d2b0')+R(-120,110,240,150,10,'#a78e6c')+[-70,0,70].map(a=>R(a-18,130,36,110,18,'#6e5a44')).join('')+ln('M-262 330 H262','#a78e6c',10));
const agua=(y,t,c='#2a78b8',c2='#9adcf2')=>hills(y,c,14,.012,t*1.6)+[0,1,2,3,4,5,6,7,8].map(i=>{const x=(rnd(i)*1300+t*60)%1300-100,yy=y+60+rnd(i+5)*380;return ln(`M${x} ${yy} q30 -20 60 0 q30 20 60 0`,c2,9,'opacity=".6"')}).join('');
const sky=(c,y=1500)=>[0,1,2,3,4,5,6,7,8,9].map(i=>{const h=150+(i*97)%230,x=-40+i*118;return R(x,y-h,104,h+200,6,c)+[0,1,2].map(j=>[0,1].map(m=>R(x+20+m*40,y-h+26+j*50,22,28,4,'#ffe07a',`opacity="${(i+j+m)%3?.8:.2}"`)).join('')).join('')}).join('');
const nub=(x,y,s,c='#fff',e='')=>g(`translate(${x} ${y}) scale(${s})`,el(-90,14,90,58,c)+el(0,-24,110,88,c)+el(105,14,86,54,c)+R(-150,14,310,56,28,c)+e);
const brillo=(x,y,s,t)=>g(`translate(${x} ${y}) rotate(${t*50}) scale(${s*(.6+.4*S(t*7+x))})`,P('M0 -60 L12 -12 L60 0 L12 12 L0 60 L-12 12 L-60 0 L-12 -12Z','#fff'));
const moneda=(r,t,o={},c='#e88a4a')=>el(0,12,r,r,'#8a3f1f')+el(0,0,r,r,c)+`<circle r="${r*.82}" fill="none" stroke="#ffc79a" stroke-width="${r*.06}"/>`+el(-r*.4,-r*.45,r*.2,r*.1,'#fff','opacity=".7" transform="rotate(-35 '+(-r*.4)+' '+(-r*.45)+')"')+(o.lisa?'':ojos(r*.34,-r*.08,r/170,{cb:'#6e2f1a',...o})+boca(o.boca||'grin',r*.3,r/170,'#6e2f1a'));
const vecino=(x,y,c,p,pl,t,txt,i)=>g(`translate(${x} ${y-26*Math.abs(S(t*9+i))})`,ln('M70 60 L96 -170','#8a5a36',16)+g(`translate(96 -230) rotate(${7*S(t*10+i)})`,R(-104,-66,208,124,16,'#fff','stroke="#2a1f33" stroke-width="7"')+tx(0,22,60,txt,'#e0304a'))+R(-104,80,208,420,80,c)+ln('M-80 140 L-128 20',c,48)+el(-130,6,28,28,p)+el(70,70,28,28,p)+el(0,0,98,100,p)+P('M-104 -6 C-116 -132 116 -132 104 -6 C70 -66 -70 -66 -104 -6Z',pl)+ojos(38,2,.85,{ly:-.8,lx:x<540?.4:-.4,brow:-14})+boca(S(t*13+i)>0?'o':'mal',46,.75));
const A=[
t=>{const n=w(0,'no'),v=w(0,'verde'),k=1-E((t-v+.15)/.5),on=t>n-.1;
 return fondo('a0',[[0,'#2a1a6a'],[.45,'#c8488a'],[.75,'#ffb35c']])+el(820,1130,260,260,'url(#sun)')+sky('#4a2a6a',1520)+agua(1500,t)+pede(540,1560,.95)+
 g(`translate(540 1570) scale(${L(.7,1.0,B((t+.15)/.5))})`,dama(t,k,{look:0,lx:on?0:S(t*4)*.7,brow:on?22:6,boca:on?(t>v+.35?'grin':'o'):'smile',cab:on?5*S((t-n)*20)*Math.exp(-(t-n)*3):0}))+
 (t>v-.1?burst(540,1050,(t-v)/.5,'#fff')+[[250,900],[830,830],[800,1290],[300,1260]].map(([x,y])=>brillo(x,y,.9,t)).join(''):'')+
 (on&&t<v?g('translate(800 760) rotate(7)',tag(0,0,'¿Eh?',t,n,{size:70,fill:'#fff'})):'')+(t>v?g('translate(770 740) rotate(6)',tag(0,0,'¡Era así!',t,v+.2,{size:62})):'')},
t=>{const a=w(1,'1886'),c=w(1,'cobre'),m=w(1,'moneda'),k=B((t-m+.15)/.4);
 const fue=(x,y,t0,co)=>{const u=((t+t0)*.8)%1;return Array.from({length:14},(_,i)=>{const an=i*PI/7,r=E(u)*210;return el(x+C(an)*r,y+S(an)*r+60*u*u,11*(1-u)+3,11*(1-u)+3,co,`opacity="${(1-u).toFixed(2)}"`)}).join('')};
 return fondo('a1',[[0,'#0f1a50'],[.6,'#3a4aa8'],[1,'#8a9ae0']])+stars(t,30,900)+fue(200,820,0,'#ffe07a')+fue(880,760,.6,'#ff8ab0')+fue(760,1000,.9,'#8af0d0')+sky('#1f2560',1540)+agua(1520,t,'#1f4f9c')+pede(400,1600,.85)+
 g(`translate(400 1610) scale(.9)`,dama(t,0,{lx:t>m?1:0,ly:t>m?.2:-.2,brow:16,boca:'grin'}))+
 [[180,980],[610,1000],[560,1420],[230,1480]].map(([x,y],i)=>t>c-.1?brillo(x,y,.95,t+i):'').join('')+
 g('translate(300 690) rotate(-5)',tag(0,0,'1886',t,a,{size:82}))+
 (k>0?g(`translate(830 ${1290-10*S(t*6)}) scale(${k}) rotate(${10*S(t*4)})`,moneda(180,t,{lx:-1,brow:10})):'')},
t=>{const a=w(2,'aire'),l=w(2,'lluvia'),m=w(2,'mar'),u=w(2,'unos'),v=w(2,'toda'),k=E((t-l)/(v-l)),an=Math.round(30*cl((t-u+.1)/(v-u)));
 const ola=E((t-m+.2)/.5);
 return fondo('a2',[[0,'#26365a'],[.5,'#5f86a8'],[1,'#b8d8e0']])+sky('#46607f',1540)+pede(560,1580,.9)+g('translate(560 1590) scale(.84)',dama(t,k,{blink:t<l&&t>a?.5:0,lx:t<l?-.6:0,ly:t>l&&t<u?-.9:0,brow:t>v?20:-4,boca:t>v?'grin':t>l?'zig':'flat',sinllama:t>l&&t<v,incl:t>a&&t<l?3*S(t*14):0}))+
 (t>a-.2?[0,1,2,3].map(i=>{const z=((t-a+.2)*1.3+i*.25)%1;return ln(`M${-100+z*1100} ${900+i*150} q70 -50 140 0 q70 50 140 0`,'#fff',14,`opacity="${(.8*S(z*PI)).toFixed(2)}"`)}).join(''):'')+
 (t>l-.2?Array.from({length:46},(_,i)=>{const z=(t*1.6+rnd(i+3))%1,x=rnd(i)*1140-20;return ln(`M${x-z*60} ${780+z*1000} l-12 44`,'#c8f0ff',8,'opacity=".75"')}).join('')+g(`translate(0 ${L(-300,0,B((t-l+.3)/.4))})`,nub(270,740,1.25,'#5a6a8a')+nub(840,700,1.35,'#6f80a2',ojos(46,-6,.95,{lx:-.6,ly:.6,brow:-8})+boca('grin',40,.8))):'')+
 agua(1600-ola*130*(1+.15*S(t*5)),t*2,'#2a78b8')+(ola>0?[0,1,2,3,4].map(i=>ln(`M${i*240-60+30*S(t*3)} ${1610-ola*130} q60 -90 130 -20 q-50 -20 -60 40`,'#e8fbff',14)).join(''):'')+
 (t>u-.1?g('translate(290 1720)',tag(0,0,'+'+an+' años',t,u,{size:78})):'')+(t>v-.05?g('translate(850 1330) rotate(8)',tag(0,0,'¡Verde!',t,v,{size:66,fill:'#6fc2a4',color:'#123f38'}))+burst(560,1050,(t-v)/.5,'#d8ffef'):'')},
t=>{const a=w(3,'1906'),p=w(3,'pintarla'),e=w(3,'enfadó'),ge=w(3,'gente'),no=t>ge-.15,k=B((t-ge+.2)/.4);
 return fondo('a3',[[0,'#5a1a3a'],[.5,'#e0605a'],[1,'#ffd08a']])+rayos(540,1000,t*3,14,'#fff',.08)+
 g('translate(400 1200) scale(1.55)',cara(t,col(.6),{lx:.9,ly:no?.8:0,brow:no?18:-8,boca:no?'grin':'zig'}))+
 g(`translate(${no?L(850,1010,E((t-ge)/.8)):L(1300,850,B((t-a+.2)/.5))} ${1050+(no?6*S(t*40):0)})`,ln('M-60 130 V1000 M90 130 V1000'+[0,1,2,3,4,5].map(i=>`M-60 ${220+i*120} H90`).join(''),'#8a5a36',18)+R(-80,60,190,230,60,'#fff')+R(-52,150,134,150,24,'#3a78c8')+el(10,-20,92,94,'#f0c49a')+P('M-86 -44 C-76 -150 96 -150 106 -44Z','#fff')+R(-104,-54,130,20,10,'#e0304a')+ojos(36,-6,.85,{lx:no?0:-1,ly:no?.9:0,brow:no?22:4})+boca(no?'o':'smile',44,.7)+
  g(`translate(-70 120) rotate(${no?10:-26+16*S(t*9)})`,ln('M0 0 L-90 -20','#fff',44)+R(-190,-36,110,22,8,'#8a5a36')+R(-240,-70,56,90,8,'#d0d4e0')+R(-290,-76,60,102,14,'#ff5ab0'))+g('translate(120 190)',P('M-50 0 H50 L38 100 H-38Z','#aeb6c8')+el(0,0,50,16,'#ff5ab0')))+
 (t>p-.1&&!no?[0,1,2].map(i=>el(560+i*26,1160+i*40+((t-p)*160+i*30)%90,16,22,'#ff5ab0')).join(''):'')+
 g('translate(270 700) rotate(-5)',tag(0,0,'1906',t,a,{size:80}))+
 (no?g(`translate(0 ${L(700,0,k)})`,[['#4fb0e8','#f3cfa8','#5a3a22'],['#ffc832','#a86f4a','#20182a'],['#8a5ac0','#f0c49a','#c8602a'],['#5fc36a','#7a4a30','#20182a']].map((q,i)=>vecino(120+i*255,1600+(i%2)*50,...q,t,'¡NO!',i)).join('')):'')},
t=>{const c=w(4,'capa'),p=w(4,'protege'),d=w(4,'debajo'),k=B((t-c+.15)/.45),on=t>p-.2;
 return fondo('a4',[[0,'#1a2a5a'],[.5,'#3f78a8'],[1,'#8ad0d8']])+nub(260,730,1.1,'#5a6a8a')+nub(820,700,1.3,'#6f80a2',ojos(46,-6,.95,{ly:1,lx:-.4,brow:-14})+boca(on?'mal':'grin',40,.8))+
 Array.from({length:26},(_,i)=>{const z=(t*1.5+rnd(i+3))%1.25,x=60+rnd(i)*960,y0=1200;const f=z<1?[x,800+z*(y0-800)]:[x+(rnd(i+9)-.5)*500*(z-1)*2,y0-900*(z-1)*(1.25-z)*4];return g(`translate(${f[0]} ${f[1]})`,P('M0 -34 C22 -4 24 22 0 26 C-24 22 -22 -4 0 -34Z','#bdeaff'))}).join('')+
 R(-60,1360,1200,900,0,'#d9793c')+R(-60,1360,1200,44,0,'#f2a86a')+[0,1,2,3,4,5,6].map(i=>brillo(120+i*150,1700+(i%2)*110,.35,t+i)).join('')+
 g('translate(540 1520) scale(1.5)',ojos(64,0,1.15,{cb:'#6e2f1a',ly:-.7,lx:0,brow:on?14:-6,blink:t>d?1:0})+boca(on?'smile':'zig',50,.9,'#6e2f1a')+mofletes(120,44,1.1,'#ff7a5a'))+
 g(`translate(540 ${L(600,1290,k)})`,R(-620,-90,1240,190,60,'#6fc2a4','stroke="#1f5a50" stroke-width="12"')+R(-600,-76,1200,34,17,'#a6e3c8')+[-440,-300,300,440].map((x,i)=>el(x,30+(i%2)*16,34,16,'#3f8f7c','opacity=".6"')).join('')+ojos(56,-6,1.1,{cb:'#1f5a50',ly:-.9,brow:-16})+boca(on?'grin':'flat',44,.85,'#1f5a50')+[-1,1].map(s=>g(`translate(${s*200} 0) rotate(${s*(-20+6*S(t*8))})`,ln(`M0 0 L${s*70} -90`,'#6fc2a4',40)+el(s*76,-104,34,34,'#a6e3c8','stroke="#1f5a50" stroke-width="8"'))).join(''),k>0?1:0)+
 (on?g('translate(540 960) rotate(-4)',tag(0,0,'¡De aquí no pasas!',t,p,{size:58})):'')},
t=>{const pi=w(5,'piel'),f=w(5,'fina'),m=w(5,'2'),j=w(5,'juntas'),k=bounce((t-m+.35)/.5),k2=bounce((t-m-.05)/.5),z=E((t-pi+.2)/.6);
 const canto=(y,h,s)=>g(`translate(0 ${y})`,R(-190,-h/2,380,h,16,'#e88a4a','stroke="#6e2f1a" stroke-width="9"')+Array.from({length:17},(_,i)=>ln(`M${-168+i*21} ${-h/2+12} V${h/2-12}`,'#a9502a',6)).join(''));
 return fondo('a5',[[0,'#2a104a'],[.5,'#7a3aa0'],[1,'#ff9a8a']])+rayos(540,1300,t*3,14,'#fff',.08)+
 g('translate(540 1070) scale(1.4)',cara(t,col(1),{lx:.7,ly:1,brow:t>f?22:4,boca:t>f?'o':'smile'}))+
 R(-60,1560,1300,800,0,'#4a2060')+R(-60,1560,1300,26,0,'#7a4a98')+
 g(`translate(${L(-600,260,z)} 1500)`,R(-420,-60,640,120,6,'#d9793c','stroke="#6e2f1a" stroke-width="9"')+R(-420,-60,640,24,6,'#6fc2a4')+tx(-20,26,58,'su piel','#fff'))+
 (k>0?g(`translate(800 ${L(700,1530,k)})`,canto(0,58)):'')+(k2>0?g(`translate(800 ${L(600,1470,k2)})`,canto(0,58)):'')+
 (t>m+.2?ln('M500 1439 H590 M500 1560 H590 M545 1450 V1550','#ffe07a',10):'')+
 g(`translate(${640+40*S(t*2)} ${1330+16*C(t*2)}) scale(${B((t-f+.2)/.4)}) rotate(-20)`,R(-18,150,36,190,18,'#3a1a4a')+el(0,0,160,160,'#bfe6ff','opacity=".28"')+`<circle r="160" fill="none" stroke="#ffc832" stroke-width="24"/>`+ln('M-90 -60 Q-50 -110 10 -110','#fff',16,'opacity=".8"'),t<m-.05?1:0)+
 (t>j-.25?g('translate(800 1360) rotate(5)',tag(0,0,'¡Y ya!',t,j-.2,{size:70})):'')},
t=>{const v=w(6,'vieja'),a=w(6,'abrigo'),k=B((t-w(6,'Lleva')+.1)/.45),q=col(1);
 return fondo('a6',[[0,'#17306a'],[.5,'#4a90c8'],[1,'#d8f0f8']])+nieve(t,40)+sky('#35528a',1560)+R(-60,1560,1300,800,0,'#eef6ff')+
 g(`translate(370 1640) scale(1.12)`,dama(t,1,{lx:t>a-.3?.8:-.2,brow:k>0?18:-10,boca:k>0?'grin':'mal'})+
  (k>0?g(`translate(0 -160) scale(${k} ${k*.86})`,P('M-150 -200 C-60 -250 60 -250 150 -200 C210 -60 236 100 240 220 L-240 220 C-236 100 -210 -60 -150 -200Z','#2f9a7c','stroke="#123f38" stroke-width="10"')+ln('M0 -190 V210','#123f38',9)+[-90,0,90,170].map(y=>el(34,y,17,17,'#ffc832','stroke="#123f38" stroke-width="5"')).join('')+[-1,1].map(s=>R(s*130-50,60,100,84,16,'#267f66','stroke="#123f38" stroke-width="7"')).join('')+Array.from({length:9},(_,i)=>el(-160+i*40,-196-26*S(i/8*PI),40,38,'#e8fff4')).join('')+Array.from({length:11},(_,i)=>el(-240+i*48,222,34,28,'#e8fff4')).join('')):''))+
 g('translate(820 1390) scale(.72)',body({arm:16})+g('rotate(4)',[-60,-36,-12,12,36,60].map(r=>g(`rotate(${r})`,P('M-20 -170 L0 -290 L20 -170Z','#ffc832','stroke="#c98a10" stroke-width="6"'))).join('')+head({t,glass:1,look:[-.9,-.4],mouth:t>a-.2?'grin':'smile',brow:12})+ln('M-160 -128 Q0 -200 160 -128','#ffc832',30))+g('translate(232 300) rotate(12)',P('M-46 0 H46 L0 150Z','#d99a4a')+el(0,-20,58,52,'#ff9ab8')+el(0,-70,42,38,'#fff3d8')))+
 (t>v-.1&&k<=0?g('translate(770 710) rotate(5)',tag(0,0,'¿Vieja yo?',t,v,{size:58,fill:'#fff'})):'')+(t>a-.1?g('translate(770 710) rotate(5)',tag(0,0,'¡Qué estilo!',t,a,{size:58})):'')}
];
