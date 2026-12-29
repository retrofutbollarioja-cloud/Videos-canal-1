const tx=(x,y,s,q,f='#fff',e='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="800" fill="${f}" ${e}>${q}</text>`;
const fondo=(id,cs)=>`<defs>${lg(id,cs)}</defs>`+bg(`url(#${id})`);
const ddefs=`<defs>${lg('dg',[[0,'#7fa6d8'],[.55,'#5b82bd'],[1,'#4468a3']])}${lg('dv',[[0,'#8fd0c8'],[.55,'#5aa9a8'],[1,'#3f8790']])}${lg('dl',[[0,'#b9a2e6'],[.55,'#8f78cc'],[1,'#6d59ab']])}</defs>`;
// delfin de perfil mirando a la derecha, ~640 de largo. o: c(olor), lx,ly, ab(re boca 0-1), blink, brow, gr(rande ojo), nada
const delf=(t,o={})=>{const c=o.c||'dg',osc={dg:'#3d5f98',dv:'#357a83',dl:'#5f4c9b'}[c],q=S(t*(o.v||4))*10,ab=o.ab||0,e=o.ojo||1,bl=o.blink||0;
 return ddefs+g(`translate(-288 22) rotate(${q*1.6})`,P('M20 -22 C-50 -34 -80 -92 -134 -118 C-140 -62 -122 -22 -92 4 C-122 36 -136 84 -120 134 C-74 104 -40 44 24 26Z',osc))+
 P('M-40 -128 C-44 -196 -92 -232 -146 -234 C-120 -196 -122 -150 -130 -104Z',osc)+
 (ab>.02?g(`rotate(${ab*20} 190 40)`,P('M170 34 C220 34 280 28 306 34 C312 52 260 72 200 74 C170 74 150 60 170 34Z','#dfeaf7','stroke="#c3d4ea" stroke-width="4"'))+P(`M190 24 L300 20 L${296-ab*10} ${36+ab*50} L200 60Z`,'#7a2436')+el(244,44+ab*16,34,12,'#f07f86',`transform="rotate(${ab*14} 244 44)"`):'')+
 P('M-306 0 C-200 -92 -60 -150 84 -140 C172 -132 220 -88 230 -30 C262 -22 312 -8 316 14 C316 32 262 38 214 40 C150 110 -110 124 -306 44Z',`url(#${c})`)+
 P('M214 40 C150 110 -90 122 -250 62 C-110 74 60 70 130 26 C160 10 190 30 214 40Z','#eaf2fb')+
 P('M-210 -52 C-90 -118 20 -128 100 -118 C10 -104 -90 -84 -190 -34Z','#fff','opacity=".18"')+
 (ab>.02?'':ln('M306 20 C260 34 220 36 184 22 Q172 14 166 0',osc,8))+el(118,18,34,20,'#ff8fa0','opacity=".55"')+
 (bl>.8?ln('M108 -40 q32 22 64 0',osc,11):el(140,-44,42*e,46*e*(1-bl),'#fff')+el(140+(o.lx||0)*15,-44+(o.ly||0)*15,24*e,28*e*(1-bl),'#1f1a2a')+el(149+(o.lx||0)*15,-55+(o.ly||0)*15,9*e,9*e*(1-bl),'#fff'))+(o.brow===undefined?'':ln(`M104 ${-104-o.brow} q36 -22 70 2`,osc,11))+
 g(`translate(30 62) rotate(${-q*1.4})`,P('M34 0 C22 66 -20 118 -84 132 C-74 78 -56 34 -32 0Z',osc))+(o.extra||'')};
// silbidos: cada tipo es una "firma" distinta. k = cuanto se ha dibujado
const F=[u=>-62*S(u*PI*3)*(1-u*.35),u=>{const z=(u*4)%1;return 60-120*(z<.5?z*2:2-z*2)},u=>u<.3?50:u<.55?-10:u<.8?-60:20,u=>-70*S(u*PI)+26*S(u*PI*9)];
const CO=['#ff9d1e','#e0475a','#8f5fe0','#2fa77a'];
const firma=(x,y,s,i,k=1,wd=16)=>{let d='';const n=48;for(let j=0;j<=n*cl(k);j++)d+=`${j?'L':'M'}${(-150+300*j/n).toFixed(1)} ${F[i](j/n).toFixed(1)}`;return d?g(`translate(${x} ${y}) scale(${s})`,ln(d,CO[i],wd)):''};
const globo=(x,y,s,i,t,tt,o={})=>{const d=o.lado||1;return t<tt?'':g(`translate(${x} ${y}) scale(${s*B((t-tt)/.3)}) rotate(${3*S(t*4+i)})`,P(`M${-d*70} 80 L${-d*(o.px||150)} 190 L${-d*10} 96Z`,'#fff')+R(-205,-115,410,220,90,'#fff')+firma(0,-4,1,i,(t-tt)/.5))};
const mar=(t,id,cs)=>fondo(id,cs)+[0,1,2,3,4].map(i=>P(`M${80+i*230+30*S(t*.6+i)} 500 L${-140+i*250+60*S(t*.5+i)} 2000 H${70+i*250+60*S(t*.5+i)} L${170+i*230+30*S(t*.6+i)} 500Z`,'#fff','opacity=".07"')).join('');
const suelo=(t,c1='#e8c98a',c2='#cda566')=>hills(1660,c2,20,.007,2)+hills(1730,c1,16,.009,0)+[[90,1700,'#ff7a8a'],[960,1690,'#ffb03a'],[830,1740,'#c77ae0']].map(([x,y,c],i)=>[-50,-20,10,40].map(a=>ln(`M${x} ${y} q${a*.4+6*S(t*2+i)} -60 ${a*1.5+10*S(t*2+i)} ${-130+Math.abs(a)}`,c,20)).join('')).join('');
const peces=(t,y,c,n=5)=>Array.from({length:n},(_,i)=>{const x=1250-((t*150+i*90+rnd(i+y)*60)%1500);return g(`translate(${x} ${y+rnd(i+3)*110+10*S(t*4+i)}) scale(.8)`,el(0,0,34,20,c)+P('M28 0 L62 -20 V20Z',c)+el(-16,-5,6,6,'#fff')+el(-17,-5,3,3,'#1f1a2a'))}).join('');
const altavoz=(x,y,s,on,t)=>g(`translate(${x} ${y}) scale(${s*(on?1+.05*S(t*40):1)})`,R(-95,-130,190,260,34,'#2b2f55')+R(-95,-130,190,40,20,'#444a80')+el(0,34,70,70,'#ffc832')+el(0,34,52,52,'#2b2f55')+el(0,34,24,24,'#ffc832')+el(0,-62,24,24,'#8d95d0')+el(0,-62,11,11,'#2b2f55'));
const ondas=(x,y,t,c,d=1)=>[0,1,2].map(i=>{const q=(t*1.3+i/3)%1,r=110+q*210;return ln(`M${x+d*r*.72} ${y-r*.69} A${r} ${r} 0 0 ${d>0?1:0} ${x+d*r*.72} ${y+r*.69}`,c,15,`opacity="${(1-q).toFixed(2)}"`)}).join('');
const A=[
t=>{const n=w(0,'nombre'),s=w(0,'silbido'),on=t>s-.05,k=B(t/.55),x=L(-500,520,k);
 return mar(t,'a0',[[0,'#0c2f7a'],[.5,'#1f86c4'],[1,'#5fd0d6']])+el(540,1150,620,520,'url(#spot)','opacity=".5"')+(on?rayos(620,1130,t*3,16,'#fff',.1):'')+peces(t,740,'#ffc832')+suelo(t)+
 g(`translate(${x} ${1160+18*S(t*2.4)}) rotate(${-8+4*S(t*2.4)}) scale(1.36)`,delf(t,{ab:on?.75+.25*S(t*24):0,lx:.4,ly:on?-.4:.1,brow:on?14:4,ojo:1.08}))+
 g(`translate(330 1490) rotate(${-7+2*S(t*3)}) scale(${B((t-n+.1)/.35)})`,R(-265,-150,530,300,40,'#e0475a')+tx(0,-84,50,'ME LLAMO')+R(-235,-56,470,180,18,'#fff')+(on?firma(0,34,1.25,0,(t-s)/.6,17):tx(0,60,90,'?','#c9cfe0')))+
 (on?ondas(850,1080,t,'#fff'):'')+(on?burst(330,1500,(t-s)/.5,'#ffc832'):'')+bubbles(t,14)},
t=>{const c=w(1,'crea'),p=w(1,'pequeno'),d=w(1,'distinto'),de=w(1,'demas'),on=t>c-.05,m=E((t-d+.35)/.4);
 return mar(t+4,'a1',[[0,'#3a2a86'],[.5,'#3f78c8'],[1,'#7fe0c8']])+suelo(t,'#f0d59a','#d9b070')+
 g(`translate(${L(400,330,m)} ${L(1220,900,m)+14*S(t*3)}) scale(${L(1.25,.8,m)}) rotate(${-6+3*S(t*3)})`,delf(t,{v:7,ojo:1.3,ab:on&&t<d?.6+.3*S(t*22):0,lx:.5,ly:-.3,brow:8,extra:P('M-10 -148 C0 -214 110 -218 134 -128 Q60 -164 -10 -148Z','#ffc832')+R(100,-150,96,22,11,'#f0a818',' transform="rotate(20 100 -150)"')+el(58,-204,17,17,'#e0475a')}))+
 globo(L(760,790,m),L(790,800,m),L(1.15,.95,m),0,t,c-.05)+
 [[1,'dv',1210,d-.15],[2,'dl',1510,d+.25]].map(([i,cc,y,tt])=>{const k=B((t-tt)/.4);return t<tt?'':g(`translate(${L(-400,330,k)} ${y+14*S(t*3+i*2)}) scale(.8) rotate(${-4+3*S(t*3+i)})`,delf(t+i,{c:cc,ab:.5+.3*S(t*22+i),lx:.5,ly:-.2}))+globo(790,y-90,.95,i,t,tt+.15)}).join('')+
 tag(330,1500,'Bebé',t,t<d-.35?p-.1:1e9,{size:56,rot:-6})+bubbles(t+3,14)},
t=>{const c=w(2,'copiaron'),s=w(2,'silbidos'),p=w(2,'pusieron'),a=w(2,'agua'),k=E((t-p+.1)/(a-p+.15)),q=6*S(t*2),yy=L(1010,1480,k),on=t>a-.05;
 let ol='M-60 1090';for(let x=-60;x<=1140;x+=40)ol+=`L${x} ${(1090+14*S(x*.012+t*3)).toFixed(1)}`;
 return fondo('a2',[[0,'#2b5fc0'],[.4,'#8fd4f2'],[.56,'#ffe9b8']])+el(890,740,150,150,'url(#sun)')+el(890,740,62,62,'#fff0b0')+[0,1].map(i=>g(`translate(${(200+i*560+t*26)%1250} ${650+i*70}) scale(.8)`,el(0,0,110,44,'#fff')+el(50,-28,70,48,'#fff')+el(-50,-18,58,40,'#fff'),.85)).join('')+
 g(`translate(400 ${1010+q}) rotate(${q*.35})`,
  g('translate(-40 -190) scale(.86)',P('M-120 230 C-120 110 -70 86 0 86 C70 86 120 110 120 230Z','#f7f9ff')+P('M-34 88 L0 150 L34 88Z','#2fa77a')+el(0,-10,108,114,'#c98a62')+P('M-116 -20 C-130 -160 130 -160 116 -20 C90 -80 20 -92 -20 -84 C-70 -80 -100 -56 -116 -20Z','#2f2233')+el(104,-86,48,46,'#2f2233')+ojos(42,-10,.85,{lx:t<p?.9:.4,ly:t<p?.7:1,cb:'#2f2233',brow:t>c?10:2})+`<g fill="#d8f3ff" fill-opacity=".3" stroke="#39406a" stroke-width="10"><circle cx="-42" cy="-10" r="40"/><circle cx="42" cy="-10" r="40"/></g>`+boca(t>s?'grin':'smile',50,.65))+
  g('translate(150 -76)',R(-120,-140,240,160,14,'#2b2f55')+R(-104,-124,208,128,6,'#eaf6ff')+firma(0,-58,.6,t<s?0:t<s+.35?1:2,t<c?0:t<s?(t-c)/.4:1,22)+R(-140,18,280,20,10,'#8d95d0'))+
  P('M-380 -50 H360 L290 90 H-300Z','#e0475a')+P('M-380 -50 H360 L346 -20 H-366Z','#fff')+tx(-40,58,46,'EL OREJAS'))+
 P(ol+'L1140 2300 L-60 2300Z','#1f7fc0')+P(ol.replace(/1090/,'1090')+'L1140 2300 L-60 2300Z','url(#sea)','opacity=".55"')+ln(ol,'#eafaff',12)+suelo(t)+
 ln(`M885 ${840+q} V${yy-100}`,'#2b2f55',10)+ln(`M715 ${960+q} V${840+q} H885`,'#8a3a2a',18)+altavoz(885,yy,.8,on,t)+(on?ondas(885,yy+30,t,'#ffc832',-1):'')+
 g(`translate(${L(-300,250,E((t-c)/1.2))} 1420) scale(.7) rotate(-3)`,delf(t,{lx:.8,brow:12,ojo:1.15}))+tag(250,650,'Copia',t,c-.05,{size:62,rot:-5})},
t=>{const d=w(3,'desconocido'),n=w(3,'caso'),s=w(3,'suyo'),c=w(3,'contestaba'),mio=t>s-.1,on=t>c-.1,k=B((t-s+.1)/.4);
 return mar(t+8,'a3',mio?[[0,'#0c3a7a'],[.5,'#22a0b8'],[1,'#a0ecc0']]:[[0,'#1a2358'],[.5,'#3a5f98'],[1,'#7aa0b8']])+(on?rayos(620,1180,t*4,16,'#fff',.12):'')+suelo(t)+
 altavoz(170,1000,1,1,t)+ln('M170 -100 V870','#2b2f55',10)+ondas(180,1020,t,mio?CO[0]:CO[1])+
 globo(530,790,.95,mio?0:1,t,mio?s-.1:d-.3,{px:170})+
 g(`translate(${620+(on?8*S(t*30):0)} ${1370-(on?90*Math.abs(S((t-c)*7)):0)+12*S(t*2)}) scale(-1.3 1.3) rotate(${on?-12:0})`,delf(t,{v:on?12:2,blink:mio?0:t>d+.4?.55:.2,lx:mio?.7:-.8,ly:mio?-.4:.2,brow:mio?18:-2,ojo:mio?1.25:1,ab:on?.8+.2*S(t*24):0}))+
 (mio?'':g(`translate(${L(-300,250,E((t-.1)/.5))} 1530) rotate(-5)`,R(-170,-120,340,240,8,'#fff8e6')+tx(0,-66,48,'EL ATÚN','#3a2a4a')+R(-146,-44,130,130,4,'#c9d2e6')+[0,1,2,3,4].map(i=>R(6,-40+i*28,140,12,6,'#b9b2a6')).join('')+el(-80,20,42,22,'#6a8fc0')+P('M-46 20 L-22 2 V38Z','#6a8fc0')))+
 (t>n-.1&&!mio?tag(780,1080,'Ni caso',t,n-.1,{size:66,rot:6,fill:'#fff'}):'')+
 (on?globo(330,1580,.95,0,t,c-.05,{px:-150}).replace('L150 190','L190 -190')+burst(250,1330,(t-c)/.5,'#ffc832')+tag(810,1010,'¡Soy yo!',t,c+.05,{size:66,rot:6}):'')+bubbles(t+6,12)},
t=>{const m=w(4,'memoria'),r=w(4,'reconocio'),c=w(4,'companera'),v=w(4,'20'),n=Math.round(20*cl((t-r)/(v+.15-r))),k=B((t-m+.1)/.4),on=t>v;
 return mar(t+12,'a4',[[0,'#4a1f6a'],[.5,'#c0558a'],[1,'#ffb88a']])+suelo(t,'#f7d9a6','#e0a878')+
 (k>0?[[330,1235,26],[400,1165,38]].map(([x,y,q])=>el(x,y,q*k,q*k,'#fff')).join('')+g(`translate(590 880) scale(${k})`,[[-270,40,150,130],[-120,-90,190,150],[130,-90,200,150],[280,40,150,130],[110,120,230,140],[-120,120,220,130]].map(([x,y,a,b])=>el(x,y,a,b,'#fff')).join('')+el(0,20,300,170,'#fff')+
  g(`translate(0 10) rotate(-3)`,R(-250,-150,500,310,14,'#fff6dc','stroke="#d9b070" stroke-width="8"')+R(-226,-126,452,240,8,'#8fdcf0')+
   g(`translate(-96 14) scale(.36) rotate(${4*S(t*4)})`,delf(t,{ojo:1.35,lx:.5}))+(t>r-.1?g(`translate(110 0) scale(${-.32*B((t-r+.1)/.3)} ${.32*B((t-r+.1)/.3)}) rotate(${4*S(t*4+1)})`,delf(t+1,{c:'dl',ojo:1.35,lx:.5,ab:.4})):tx(120,40,120,'?','#fff'))+tx(0,148,28,'Verano en Florida','#8a5a34'))):'')+
 g(`translate(420 ${1360+14*S(t*2.4)}) scale(1.15) rotate(-6)`,delf(t,{lx:.3,ly:-.9,brow:t>r?14:4,ojo:1.12,blink:Math.abs(t-r+.25)<.09?1:0,ab:on?.45:0}))+
 (t>r?[0,1,2,3].map(i=>{const z=((t-r)*.5+i*.25)%1;return corazon(690+i*70+20*S(t*3+i),1330-z*150,.26+.1*i%.2,'#ff4f74',`opacity="${(1-z).toFixed(2)}"`)}).join(''):'')+
 g(`translate(850 1580) rotate(5) scale(${.85*B((t-r+.05)/.3)*(on?1+.08*S((t-v)*14)*Math.exp(-(t-v)*4):1)})`,R(-170,-120,340,250,26,'#fff')+R(-170,-120,340,76,26,'#e0475a')+tx(0,-64,46,'AÑOS')+tx(0,94,140,n,'#3a2a5a'))+(on?burst(850,1580,(t-v)/.5,'#ffc832'):'')+bubbles(t+9,10)},
t=>{const a=w(5,'acuerdas'),n=w(5,'nombre'),v=w(5,'vecino'),k=E((t-.15)/.4);
 return fondo('a5',[[0,'#1f5a5a'],[.5,'#4fa58a'],[1,'#8fd0a0']])+Array.from({length:10},(_,i)=>R(i*120-20,560,56,1000,0,'#fff','opacity=".07"')).join('')+R(-50,1560,1200,600,0,'#a5673c')+R(-50,1550,1200,26,0,'#7a4526')+
 R(560,690,470,870,16,'#6b3b26')+R(590,720,410,840,8,'#ffdf9a')+el(800,820,70,40,'#fff','opacity=".5"')+g('translate(700 900)',R(-60,-60,120,100,8,'#8f5636')+R(-48,-48,96,76,4,'#8fdcf0')+el(0,-8,24,13,'#5b82bd'))+
 `<clipPath id="pu">${R(330,720,670,840,8,'#000')}</clipPath><g clip-path="url(#pu)">`+g(`translate(${L(1150,800,k)} ${1290+8*S(t*4)}) scale(-1 1) rotate(-16) scale(.92)`,delf(t,{lx:.8,ly:.3,brow:8,ab:t<a?.4+.3*S(t*20):0,extra:''}))+'</g>'+
 g(`scale(${1-.82*k} 1)`,k<1?R(590/(1-.82*k),720,410,840,8,'#c9743f')+el(960/(1-.82*k),1150,18,18,'#ffc832'):'')+tx(800,672,54,'2º B','#ffe9b8')+
 g(`translate(270 ${1330+5*S(t*3)}) scale(.98)`,g('scale(.86) translate(0 -20)',body({arm:10}))+head({t,glass:1,look:[t>a?-.6+.9*S(t*4):.9,t>a?-.7:-.1],brow:t>a?14:4,mouth:t>v?'grin':t>a?'flat':'smile',blink:0}))+
 (t>a?[['¿Pepe?',250,760,a],['¿Paco?',420,900,a+.3],['¿Atún?',190,1010,n+.1]].map(([q,x,y,tt],i)=>t<tt?'':g(`translate(0 ${6*S(t*4+i)})`,tag(x,y,q,t,tt,{size:54,rot:i%2?4:-5,fill:i==2?'#fff':'#ffc832'}))).join('')+[0,1].map(i=>P(`M${90+i*370} ${1180+60*((t*1.2+i*.5)%1)} q20 36 0 46 q-20 -10 0 -46Z`,'#9fe4ff')).join(''):'')+
 bocadillo(760,880,t>v?['¡Que soy','el del 2º!']:['¡Hola,','vecino!'],t,t>v?v:.35,{size:46,lado:-1})}
];
