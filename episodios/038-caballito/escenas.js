const tx=(x,y,s,q,f='#fff',e='')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="800" fill="${f}" ${e}>${q}</text>`;
const fondo=(id,cs)=>`<defs>${lg(id,cs)}</defs>`+bg(`url(#${id})`);
const PAPA={a:'#ffb52e',b:'#ffe08a',d:'#a8501a',f:'#ff7a4a'},MAMA={a:'#c86af0',b:'#efc0ff',d:'#5a1f8a',f:'#ff7ac0'};
const CR=[PAPA,{a:'#5ad0c0',b:'#c0fff0',d:'#1a6a70',f:'#ffe07a'},{a:'#ff8ab0',b:'#ffd8e4',d:'#a02a5a',f:'#ffe07a'},{a:'#8ab4ff',b:'#dce8ff',d:'#2a4a9a',f:'#ffb52e'}];
// caballito mirando a la derecha. Cabeza en (0,-260). p=panza 0..1.4, o.enr = cuanto enrosca la cola
const cab=(t,c,o={})=>{const p=o.p||0,en=o.enr===undefined?1:o.enr,N=70;let a=PI/2+.42,x=-26,y=-190,T=[];
 for(let i=0;i<=N;i++){const u=i/N,r=u<.32?L(66,92,E(u/.32)):u<.62?L(92,40,E((u-.32)/.3)):L(40,13,(u-.62)/.38);T.push([x,y,r]);a+=u<.3?-.024:u<.5?.022:-(.028+.19*en*Math.pow((u-.5)/.5,1.5));a+=.006*S(t*3+u*5);x+=C(a)*11.5;y+=S(a)*11.5}
 const st=`stroke="${c.d}" stroke-width="9" stroke-linejoin="round"`,al=S(t*22)*8;
 return P(`M-86 -110 C${-180+al} -150 ${-196-al} -20 -96 10Z`,c.f,st)+[0,1,2].map(i=>ln(`M-94 ${-84+i*32} L${-146+al*(i-1)*.5} ${-92+i*30}`,c.d,5,'opacity=".5"')).join('')+
  T.map(q=>el(q[0].toFixed(1),q[1].toFixed(1),q[2]+8,q[2]+8,c.d)).join('')+T.map(q=>el(q[0].toFixed(1),q[1].toFixed(1),q[2],q[2],c.a)).join('')+
  T.filter((q,i)=>i%6==3&&i<64).map(q=>el(q[0]+q[2]*.3,q[1],q[2]*.5,Math.max(3,q[2]*.09),c.b,'opacity=".85"')).join('')+
  (p>0?g(`translate(44 20) scale(${1+.03*S(t*6)})`,el(p*44,p*14,60+92*p,74+80*p,c.b,st)+el(p*44-20-p*30,p*14-34-p*34,16+12*p,12+8*p,'#fff','opacity=".7"')+(o.raja?ln(`M${p*44-44} ${-46-p*52} q44 ${22+(o.raja>1?50:0)} 88 0`,c.d,9):'')):'')+
  g(`translate(0 -260) rotate(${o.cab||0})`,
   [-1,0,1,2].map(i=>P(`M${-64+i*34} ${-84+Math.abs(i)*8} l${-6+i*6} ${-62+Math.abs(i-.5)*14} l${36-i*3} 44Z`,c.f,st)).join('')+
   P('M60 -8 L214 14 C236 -4 256 6 256 36 C256 66 234 74 212 58 L60 76Z',c.a,st)+(o.boca=='o'?el(246,36,13,24,'#5a1f2c'):ln('M236 44 q14 10 20 -4',c.d,8))+
   el(0,0,116,104,c.a,st)+el(20,26,70,50,c.b,'opacity=".45"')+
   g('translate(16 0)',ojos(46,-14,1.15,{cb:c.d,...o})+(o.pest?[-1,1].map(s=>ln(`M${s*46+s*26} -38 l${s*20} -16 M${s*46+s*32} -22 l${s*24} -6`,c.d,8)).join(''):'')+mofletes(78,34,.95,'#ff6a7a'))+
   (o.risa?P('M-14 40 Q20 58 54 40 Q48 78 20 78 Q-8 78 -14 40Z','#5a1f2c'):'')+
   (o.flor?g('translate(-66 -84)',[0,1,2,3,4].map(i=>el(0,-24,16,24,'#fff',`transform="rotate(${i*72+t*20})"`)).join('')+el(0,0,14,14,'#ffc832')):''))+
  (o.lazo?g('translate(40 -146)',P('M0 0 L-52 -32 V32Z','#2f6ae0','stroke="#1a2f7a" stroke-width="7" stroke-linejoin="round"')+P('M0 0 L52 -32 V32Z','#2f6ae0','stroke="#1a2f7a" stroke-width="7" stroke-linejoin="round"')+el(0,0,15,17,'#1a2f7a')):'')};
const cria=(x,y,s,i,t,o={})=>g(`translate(${x} ${y}) scale(${o.izq?-s:s} ${s}) rotate(${o.r||0})`,cab(t+i,CR[i%4],{enr:1,...o}));
// cria ligera para cuando salen muchas
const mini=(x,y,s,i,t)=>{const c=CR[i%4];return g(`translate(${x} ${y}) rotate(${20*S(t*6+i)}) scale(${i%2?-s:s} ${s})`,ln('M0 0 C-26 40 -20 70 6 90 C30 106 40 80 22 76',c.d,34)+ln('M0 0 C-26 40 -20 70 6 90 C30 106 40 80 22 76',c.a,22)+ln('M14 -14 H66',c.d,30)+ln('M14 -14 H64',c.a,18)+el(0,-18,42,38,c.d)+el(0,-18,36,32,c.a)+el(10,-22,17,19,'#fff')+el(14,-21,9,11,'#1f1a2a'))};
const huevo=(x,y,s=1)=>el(x,y,20*s,24*s,'#ff8a4a','stroke="#b8431a" stroke-width="5"')+el(x-6*s,y-8*s,5*s,8*s,'#fff','opacity=".8"');
const alga=(x,y,h,c,t,an=30)=>{let d='';for(let j=0;j<=12;j++)d+=`${j?'L':'M'}${(x+S(j*.55+t*1.6+x)*j*2.6).toFixed(1)} ${(y-j*h/12).toFixed(1)}`;return ln(d,c,an)};
const coral=(x,y,s,c)=>g(`translate(${x} ${y}) scale(${s})`,ln('M0 0 V-190 M0 -70 C-60 -80 -80 -120 -84 -180 M0 -100 C60 -110 74 -140 78 -220 M-70 -120 L-120 -150 M66 -150 L112 -176',c,34)+[[0,-190],[-84,-180],[78,-220],[-120,-150],[112,-176]].map(([a,b])=>el(a,b,22,22,c)).join(''));
const fondoMar=(t,c1='#ffe0a0',c2='#e8b870')=>hills(1660,c1,24,.007,.6)+hills(1770,c2,18,.011,2)+[0,1,2,3,4,5].map(i=>el(80+i*190,1800+(i%3)*30,16,9,'#c8924a','opacity=".5"')).join('');
const luzMar=(t)=>[0,1,2,3].map(i=>P(`M${120+i*260+30*S(t+i)} -100 h110 l${160+i*10} 1700 h-330Z`,'#fff','opacity=".07"')).join('');
const estrella=(x,y,s,o={})=>g(`translate(${x} ${y}) scale(${s})`,P(Array.from({length:10},(_,i)=>{const r=i%2?52:120,a=-PI/2+i*PI/5;return (i?'L':'M')+(C(a)*r).toFixed(1)+' '+(S(a)*r).toFixed(1)}).join(' ')+'Z','#ff6a5a','stroke="#ff6a5a" stroke-width="34" stroke-linejoin="round"')+ojos(28,-10,.7,o)+boca(o.boca||'smile',22,.5));
const A=[
t=>{const p=w(0,'papá'),z=w(0,'luz'),k=B((t+.1)/.5),on=t>p-.1;
 return fondo('a0',[[0,'#1a1a6a'],[.45,'#1f78c8'],[1,'#5ae0d8']])+luzMar(t)+rayos(540,1150,t*3,14,'#fff',.05)+bubbles(t,18)+alga(110,1800,620,'#2f9a6a',t)+alga(960,1800,760,'#2f9a6a',t)+alga(900,1800,520,'#5ac87a',t)+fondoMar(t)+coral(180,1730,1.1,'#ff6a8a')+estrella(900,1700,.8,{lx:-.8,ly:-.8,brow:on?20:4,boca:on?'o':'smile'})+
 g(`translate(${490} ${L(1500,1180,k)+16*S(t*3)}) scale(${1.45*(on?1+.05*S((t-p)*18)*Math.exp(-(t-p)*3):1)})`,cab(t,PAPA,{p:1,raja:1,lazo:1,lx:on?.1:S(t*4)*.8,ly:on?.9:0,brow:on?20:6,risa:on,boca:'x'}))+
 (on?burst(600,1230,(t-p)/.5,'#fff')+g('translate(810 1540) rotate(-6)',tag(0,0,'¡El papá!',t,p,{size:66})):'')+(t>z-.2?[0,1,2,3].map(i=>{const q=((t-z+.2)*.9+i*.25)%1;return corazon(680+90*S(i*2+t*2),1180-q*380,.42*S(q*PI))}).join(''):'')},
t=>{const h=w(1,'huevos'),b=w(1,'bolsa'),q=w(1,'barriga'),n=cl((t-h)/(q-h));
 const vuelo=Array.from({length:14},(_,i)=>{const u=(t-h+.35-i*.16)/.65;if(u<=0||u>=1)return'';return huevo(L(655,440,u)+14*S(i*3+t*9),L(1190,1375,u)-120*S(u*PI)*.4,1.1)}).join('');
 return fondo('a1',[[0,'#3a0f5a'],[.5,'#b0489a'],[1,'#ffc0a0']])+luzMar(t)+bubbles(t,14)+coral(960,1720,1.3,'#ff7a4a')+coral(90,1740,1,'#ffd35a')+fondoMar(t,'#ffb8a0','#e08a80')+
 g(`translate(300 ${1330+10*S(t*3)}) scale(1.15)`,cab(t,PAPA,{p:.35+.55*n,raja:t<q?2:1,lazo:1,lx:.7,ly:t>q?.9:-.7,brow:14,risa:t>q-.1}))+
 g(`translate(${L(1300,830,B((t+.1)/.5))} ${1060+14*S(t*3+1)}) scale(-1.1 1.1)`,cab(t+1,MAMA,{pest:1,flor:1,lx:-.7,ly:.8,brow:8,risa:1}))+vuelo+
 (t>b-.1?g('translate(300 760) rotate(-5)',tag(0,0,'Bolsa',t,b,{size:66})):'')+(t>b-.1?ln('M300 1090 C200 1180 230 1300 330 1360','#ffc832',14,'opacity="0"'):'')+
 (t>q-.1?g('translate(560 1590) rotate(4)',tag(0,0,'¡Todos dentro!',t,q,{size:56,fill:'#fff'}))+burst(410,1350,(t-q)/.45,'#fff'):'')},
t=>{const a=w(2,'2'),c=w(2,'semanas'),v=w(2,'vez'),gd=w(2,'gordo'),n=t<a?1:t<w(2,'4')?2:t<c?3:4,p=.45+.25*E((t-.2)/1.4)+.75*E((t-v+.1)/(gd-v+.35));
 return fondo('a2',[[0,'#0a4a4a'],[.5,'#1fa08a'],[1,'#d0f090']])+luzMar(t)+bubbles(t,16)+[60,190,900,1010].map((x,i)=>alga(x,1800,560+i*90,i%2?'#4ac070':'#1f8a5a',t,34)).join('')+fondoMar(t,'#e8e0a0','#c0b070')+
 g('translate(540 720)',[1,2,3,4].map((i)=>g(`translate(${-330+(i-1)*220} 0) scale(${n>=i?1+.12*Math.max(0,S((t-[0,a,w(2,'4'),c][i-1])*9))*(n==i?1:0):.9})`,R(-92,-86,184,172,26,n>=i?'#fff':'#ffffff55')+R(-92,-86,184,50,26,n>=i?'#e0476a':'#e0476a66')+tx(0,-50,26,'SEMANA','#fff')+tx(0,54,90,i,n>=i?'#3a1a4a':'#ffffff88'))).join(''))+
 g(`translate(${430-30*p} ${1350+10*S(t*3)}) scale(1.14) rotate(${-4*p})`,cab(t,PAPA,{p,raja:1,lazo:1,lx:.4,ly:t>v?1:.3,brow:t>gd?22:6,boca:t>gd-.1?'o':'x',blink:0}))+
 (t>v?[0,1,2].map(i=>{const u=((t-v)*1.4+i/3)%1;return el(300-60*i+u*-30,900+u*120+i*20,12,18,'#dff8ff',`opacity="${(1-u).toFixed(2)}"`)}).join(''):'')+(t>gd-.1?g('translate(790 1610) rotate(-5)',tag(0,0,'¡Uf!',t,gd,{size:76,fill:'#fff'})):'')},
t=>{const m=w(3,'mañana'),b=w(3,'bailan'),c=w(3,'cola'),d=E((t-b+.3)/.6),sw=d*S((t-b)*6),k=E((t-.1)/1.2);
 const lum=.5+.5*S(t*8);
 return fondo('a3',[[0,'#ff8a6a'],[.35,'#ffd08a'],[.7,'#6ad8e0'],[1,'#2a90c0']])+el(540,800,420,420,'url(#sun)')+luzMar(t)+luzMar(t+2)+bubbles(t,18)+coral(110,1740,1.2,'#e0509a')+coral(980,1740,1.2,'#8a5ae0')+fondoMar(t)+
 (d>0?[0,1,2,3,4,5].map(i=>{const u=((t-b)*.7+i/6)%1;return g(`translate(${160+i*152} ${1560-u*760}) rotate(${16*S(t*4+i)}) scale(${S(u*PI)})`,el(0,0,26,20,'#fff')+ln('M22 -4 V-96 q30 10 34 44','#fff',11))}).join(''):'')+
 g(`translate(540 ${1200-40*Math.abs(sw)}) rotate(${sw*9})`,
  g(`translate(${L(-300,-196,d)} 0) scale(1.05) rotate(${-15*d})`,cab(t,d>.5?{...PAPA,a:lum>.5?'#ffc84a':'#ff9a2e'}:PAPA,{p:.8,raja:1,lazo:1,lx:.8,brow:14,risa:d>.5,enr:L(1,.72,d)}))+
  g(`translate(${L(760,196,k*.86+.14*d)} 0) scale(-1.05 1.05) rotate(${-15*d})`,cab(t+.5,d>.5?{...MAMA,a:lum>.5?'#d88aff':'#b84ae8'}:MAMA,{pest:1,flor:1,lx:.8,brow:14,risa:1,enr:L(1,.72,d)})))+
 (t<b?tag(540,730,'¡Buenos días!',t,m,{size:62,rot:-3}):'')+(t>c-.1?corazon(540,960,1.1*B((t-c+.1)/.3)*(1+.08*S(t*12))):'')},
t=>{const p=w(4,'pum'),s=w(4,'salir'),m=w(4,'1000'),on=t>p-.05,pn=on?L(1.35,.35,E((t-p)/1.6)):1.3+.08*S(t*30),num=Math.round(1000*E((t-p)/(m-p+.1))),sh=on?9*S(t*70)*Math.exp(-(t-p)*2.4):4*S(t*50);
 return fondo('a4',[[0,'#4a0a4a'],[.5,'#e0486a'],[1,'#ffd05a']])+rayos(520,1330,t*8,16,'#fff',.12)+fondoMar(t,'#ffd890','#e8a860')+
 g(`translate(${300+sh} 1330) scale(1.2) rotate(${on?-8:0})`,cab(t,PAPA,{p:pn,raja:on?2:1,lazo:1,lx:.8,ly:.5,brow:26,boca:'o'}))+
 (on?Array.from({length:70},(_,i)=>{const t0=p+i*.022,u=(t-t0)/1.5;if(u<=0)return'';const an=-1.45+2.1*rnd(i+2),r=(380+720*rnd(i+11))*(1-Math.pow(1-cl(u),2.2));return mini(420+C(an)*r,1360+S(an)*r+20*S(t*4+i),.55+.5*rnd(i+5),i,t)}).join('')+burst(420,1350,(t-p)/.5,'#fff'):'')+
 (t>s-.1?g('translate(500 720) rotate(-3)',tag(0,0,(num>=990?'1000':num)+' crías',t,s,{size:92})):on?g(`translate(560 730) rotate(-6) scale(${B((t-p+.05)/.25)})`,tx(0,40,170,'¡PUM!','#ffe07a','stroke="#4a0a4a" stroke-width="26" paint-order="stroke" stroke-linejoin="round"')):'')},
t=>{const q=w(5,'va'),em=w(5,'embarazados'),o=w(5,'otra'),d=w(5,'día'),du=t<q-.25,n=E((t-em)/(d-em)),h=E((t-em+.3)/(d-em+.3));
 return fondo('a5',[[0,'#14205a'],[.5,'#3a58b8'],[1,'#90c8f0']])+luzMar(t)+bubbles(t,14)+alga(60,1800,700,'#1f8a7a',t,34)+alga(1010,1800,640,'#1f8a7a',t,34)+fondoMar(t,'#d8d8f0','#a8a8d8')+
 // concha-cama
 g('translate(360 1660)',P('M-290 0 C-300 -170 -150 -250 0 -250 C150 -250 300 -170 290 0 C200 70 -200 70 -290 0Z','#ff9ac0','stroke="#a83a6a" stroke-width="10"')+[-.8,-.4,0,.4,.8].map(a=>ln(`M0 40 L${a*300} ${-232+Math.abs(a)*90}`,'#ffd0e0',11)).join(''))+
 g(`translate(${330} ${1330+(du?6*S(t*2.4):10*S(t*4))}) scale(1.12) rotate(${du?-10:0})`,cab(t,PAPA,{p:.12+.8*n,raja:n>0&&n<1?2:1,lazo:1,blink:du?1:0,lx:.7,ly:t>d?.8:0,brow:du?0:t<em?26:12,boca:!du&&t<em?'o':'x',risa:t>d-.1}))+
 (du?['z','Z','Z'].map((c,i)=>{const u=(t*.7+i/3)%1;return tx(480+u*120+i*10,1000-u*220,60+u*50,c,'#fff',`opacity="${S(u*PI).toFixed(2)}"`)}).join(''):'')+
 (!du?g(`translate(${L(1350,840,B((t-q+.25)/.45))} ${1130+12*S(t*3)}) scale(-1.02 1.02)`,cab(t+1,MAMA,{pest:1,flor:1,lx:-.7,ly:.4,brow:14,risa:1})):'')+
 (n>0&&n<1?Array.from({length:12},(_,i)=>{const u=(t-em-i*.14)/.6;return u>0&&u<1?huevo(L(680,440,u),L(1240,1370,u)-60*S(u*PI),1.05):''}).join(''):'')+
 (!du&&t<em-.1?g('translate(400 740) rotate(-4)',tag(0,0,'¡Hola, cariño!',t,q-.1,{size:58,fill:'#fff'})):'')+
 (t>em-.1?g(`translate(165 770) scale(${B((t-em+.1)/.3)})`,el(0,0,128,128,'#fff','stroke="#ffc832" stroke-width="18"')+[0,3,6,9].map(i=>g(`rotate(${i*30})`,R(-6,-108,12,24,5,'#3a1a4a'))).join('')+g(`rotate(${240+h*270})`,R(-9,-66,18,76,9,'#3a1a4a'))+g(`rotate(${h*3240})`,R(-6,-96,12,106,6,'#e0476a'))+el(0,0,14,14,'#3a1a4a')):'')+
 (t>o-.05?g('translate(830 1600) rotate(-5)',tag(0,0,'¡Otra vez!',t,o,{size:62})):'')},
t=>{const f=w(6,'papá'),p=w(6,'pañales'),c=w(6,'comprando');
 const pan=(x,y,r=0)=>g(`translate(${x} ${y}) rotate(${r})`,P('M-78 -34 H78 C74 14 40 40 22 44 H-22 C-40 40 -74 14 -78 -34Z','#fff','stroke="#8ab0d8" stroke-width="7" stroke-linejoin="round"')+R(-78,-34,34,18,6,'#8ad0ff')+R(44,-34,34,18,6,'#8ad0ff')+corazon(0,2,.16));
 return fondo('a6',[[0,'#0f5a8a'],[.5,'#3ac0d0'],[1,'#d8fff0']])+luzMar(t)+bubbles(t,20)+coral(980,1720,1.2,'#ff6a8a')+fondoMar(t)+
 [[130,800],[330,700],[560,770],[760,690],[950,800],[70,1010],[1000,1000]].map(([x,y],i)=>mini(x+24*S(t*2+i),y+18*C(t*2.4+i),1.05,i,t)).join('')+
 g(`translate(300 ${1300+12*S(t*3)}) scale(1.12)`,cab(t,PAPA,{p:.9,raja:1,lazo:1,lx:.8,ly:t>c?.1:0,brow:t>p-.2?26:12,boca:t>p-.2?'o':'x',risa:t<c}))+
 g('translate(800 1400) scale(.74)',body({arm:18})+head({t,glass:1,look:[-.9,t>c?-.2:0],mouth:'grin',brow:12})+ln('M212 -20 C262 -20 262 -180 256 -300','#ff7a4a',26)+ln('M256 -300 V-330','#fff',26))+
 (t>c-.15?[0,1,2,3,4].map(i=>{const k=bounce((t-c+.15-i*.1)/.4);return k<=0?'':pan(570+8*S(i*2),L(600,1690-i*76,k),4*S(i*3))}).join(''):'')+
 (t<c-.1?g('translate(740 1130) rotate(-3)',tag(0,0,'¡Enhorabuena!',t,f-.2,{size:54})):g('translate(740 1130) rotate(3)',tag(0,0,'¡Solo faltan 995!',t,p,{size:48})))}
];
