// Escenas del vídeo 1, como referencia de estilo (tiempos escritos a mano; en los nuevos usar w()).
const A=[
t=>{ // 1
 const f=bounce((t-.15)/1.1),y=L(150,1390,f),sq=t>.55&&t<1.4?.12*Math.abs(S((t-.55)*11))*(1.4-t):0,z=1+.05*t+.2*E((t-2.45)/.35),pk=B((t-1.05)/.4);
 return bg('url(#sky)')+el(800,1010,300,300,'url(#sun)')+hills(1130,'#a8456a',50,.006,1)+hills(1210,'#7d3357',34,.009,3)+P('M-300 1300 Q540 1220 1400 1300 L1400 2300 L-300 2300Z','url(#gr)')+grass(1340,34,'#b8662f',t)+
 g(`translate(540 1250) scale(${z}) translate(-540 -1250)`,
 g(`translate(540 ${L(2300,990,pk)})`,g('scale(1.15)',body()+head({t,look:[0,t<2.45?.9:0],wide:t<2.45?1.25:1,mouth:t<2.45?'o':'flat',brow:t<2.45?26:-4+30*E((t-2.8)/.3),blink:Math.abs(t-2.62)<.06?1:0})))+
 el(540,1650,L(40,190,f),L(8,34,f),'#3a1a22','opacity=".45"')+burst(540,1510,(t-.55)/.5,'#ffe9b8')+cube(540,y+260,135,L(-160,0,E((t-.1)/.6)),1+sq,1-sq)+(t>1.2?stink(540,1330,t):''))+dust(t,'#ffe9b8')},
t=>{ // 2
 const x=L(-120,560,E(t/2.6)),p=t*9*(t<2.6?1:0),bob=8*Math.abs(S(p)),sc=t*70;
 const leg=(lx,ph,c)=>g(`translate(${lx} 95) rotate(${24*S(p+ph)})`,R(-38,-20,76,150,36,c)+el(8,126,48,24,'#4b2f28'));
 return bg('url(#sky2)')+el(250,960,330,330,'url(#sun)')+g(`translate(${-sc*.3} 0)`,P('M330 1200 C370 1060 420 1030 520 1025 L900 1015 C990 1020 1010 1090 1060 1200Z','#c9553f')+ln('M470 1060 l-20 110 M600 1050 l-6 120 M740 1045 l8 125 M880 1050 l22 120','#a03f35',12))+
 hills(1200,'#e08a4e',18,.007,sc*.004)+g(`translate(${-sc*.8} 0)`,tree(160,1320,1)+tree(1010,1290,.8)+tree(1300,1320,1))+P('M-300 1310 L1400 1310 L1400 2300 L-300 2300Z','url(#gr)')+g(`translate(${-sc} 0)`,grass(1360,36,'#b8662f',t))+
 el(x+20,1665,330,34,'#4a2020','opacity=".4"')+
 g(`translate(${x} ${1430-bob}) scale(1.25)`,leg(-150,0,'#5b3b32')+leg(130,2,'#5b3b32')+el(0,0,265,165,'url(#fur)')+el(10,70,190,82,'url(#bel)','opacity=".8"')+el(-258,-10,20,16,'#6d4a3c')+leg(-95,PI,'#7d5746')+leg(185,PI+2,'#7d5746')+
 g(`translate(235 -75) rotate(${3*S(p)}) scale(.78)`,head({t,look:[.5,0],blink:Math.abs(t-1.6)<.07?1:0,mouth:t>2.3?'grin':'smile'})))+
 g(`translate(790 ${1010}) scale(${B((t-.35)/.35)}) rotate(-5)`,R(-190,-58,380,116,58,'#ffc832')+`<text text-anchor="middle" y="24" font-size="68" fill="#3a1a4a" font-weight="800">WOMBAT</text>`)+dust(t,'#fff3c4',14)},
t=>{ // 3 trasero
 const w=6*S(t*8)*(t>1.8?1:0),z=L(1,1.14,E(t/2.8)),k=E((t-1.25)/.6);
 return bg('url(#sky3)')+Array.from({length:40},(_,i)=>el(rnd(i)*1080,rnd(i+9)*1050,2+4*rnd(i+3),2+4*rnd(i+3),'#fff',`opacity="${(.3+.6*S(t*2+i)**2).toFixed(2)}"`)).join('')+hills(1240,'#5c3a86',40,.006,2)+P('M-300 1330 L1400 1330 L1400 2300 L-300 2300Z','url(#gr2)')+el(540,1350,620,560,'url(#spot)')+grass(1390,34,'#4d8a4f',t)+el(540,1745,330,40,'#16283a','opacity=".5"')+
 g(`translate(540 1400) scale(${z}) translate(-540 -1400)`,g('translate(540 1400)',
 g(`translate(0 -345) rotate(${-4+3*S(t*2)}) scale(.95)`,head({t,look:[0,t<1.2?.2:.9],brow:t>1.2?20:0,wide:1.08,mouth:t>1.8?'grin':'flat',blink:Math.abs(t-1.1)<.07?1:0}))+
 g(`rotate(${w})`,[-1,1].map(s=>el(s*150,300,86,44,'#5b3b32')).join('')+P('M0 -190 C210 -190 330 -40 330 110 C330 260 190 320 0 320 C-190 320 -330 260 -330 110 C-330 -40 -210 -190 0 -190Z','url(#fur)')+el(-118,130,170,160,'url(#fur2)')+el(118,130,170,160,'url(#fur2)')+ln('M0 0 Q-10 130 0 275','#5b3b32',14)+el(0,-22,34,26+4*S(t*14),'#5b3b32')+ln('M-190 60 q20 -40 60 -52 M130 8 q40 12 60 52','#d3aa8b',12)))+
 `<circle cx="540" cy="1465" r="375" fill="none" stroke="#ffc832" stroke-width="14" stroke-linecap="round" stroke-dasharray="${2356*k} 3000" transform="rotate(-90 540 1465)"/>`)+
 g(`translate(270 800) scale(${B((t-1.75)/.3)}) rotate(-9)`,R(-185,-62,370,124,62,'#ffc832')+`<text text-anchor="middle" y="22" font-size="60" fill="#3a1a4a" font-weight="800">¡Redondo!</text>`)},
t=>{ // 4 intestino
 const m=E((t-3.9)/1.7),pu=.06*S(t*5.2)*E((t-1.9)/.5),cx=540,cy=1230,N=8;let ring='',shape='';
 const rad=(a,q,r)=>{const n=L(2,9,q);return r/Math.pow(Math.abs(C(a))**n+Math.abs(S(a))**n,1/n)};
 const pt=(a,r)=>`${(cx+C(a)*r).toFixed(1)} ${(cy+S(a)*r).toFixed(1)}`;
 const inner=a=>rad(a,m,L(235,205,m))*(1+pu*C(4*a)*-1),outer=a=>inner(a)+(Math.abs(C(2*a))>.707?96:62);
 const hot=[E((t-2.45)/.25)*(1-E((t-3.3)/.25)),E((t-3.35)/.25)*(1-E((t-4.1)/.25))];
 for(let i=0;i<N;i++){const a0=i*PI/4-PI/8,st=i%2==0;let d='';for(let j=0;j<=16;j++)d+=(j?'L':'M')+pt(a0+j*PI/64,inner(a0+j*PI/64)+14);for(let j=16;j>=0;j--){const a=a0+j*PI/64;d+='L'+pt(a,inner(a)+14+(st?92:58))}
  const h=hot[st?0:1];ring+=P(d+'Z',st?'#7f6bff':'#ff8fa3',`stroke="${h>.05?'#fff':'#5a1c3c'}" stroke-width="${10+10*h}" stroke-linejoin="round"`)}
 for(let j=0;j<=96;j++){const a=j*PI/48;shape+=(j?'L':'M')+pt(a,inner(a)-6)}
 const lab=(x,y,tx,c,tt)=>g(`translate(${x} ${y}) scale(${B((t-tt)/.3)})`,R(-150,-50,300,100,50,c)+`<text text-anchor="middle" y="19" font-size="54" fill="#fff" font-weight="800">${tx}</text>`);
 const ar=t>4.1?[0,1,2,3].map(i=>g(`rotate(${i*90} ${cx} ${cy}) translate(${cx} ${cy-430+26*S(t*7)})`,P('M-34 -50 L34 -50 L34 0 L66 0 L0 62 L-66 0 L-34 0Z','#ffc832'),E((t-4.1)/.3))).join(''):'';
 const wv=i=>{let d='';for(let j=0;j<=40;j++)d+=`${j?'L':'M'}${-60+j*30} ${760+i*170+36*S(j*.35+t*1.4+i)}`;return ln(d,'#ff9a8a',60,'opacity=".12"')};
 return bg('url(#in)')+[0,1,2,3,4,5].map(wv).join('')+dust(t,'#ffc0a8',30)+g(`translate(${cx} ${cy}) scale(${.86*B(t/.45)}) rotate(${6*S(t*.8)*(1-m)}) translate(${-cx} ${-cy})`,ring+P(shape+'Z','#8c5433','stroke="#5e3220" stroke-width="12" stroke-linejoin="round"')+
 (()=>{const f=m;return ln(`M${cx-120} ${cy-60} q30 -40 80 -46 M${cx+40} ${cy+90} q50 0 80 -40 M${cx-90} ${cy+80} l30 14`,'#b5774a',14)+(t<2.0||t>5.4?[-1,1].map(s=>el(cx+s*58,cy-6,24,28*(Math.abs(t%2-1.2)<.07?.1:1),'#fff')+el(cx+s*58+4,cy,13,15,'#2a1720')).join('')+ln(t>5.4?`M${cx-44} ${cy+48} Q${cx} ${cy+100} ${cx+44} ${cy+48}`:`M${cx-26} ${cy+62} Q${cx} ${cy+48} ${cx+26} ${cy+62}`,'#2a1720',12):'')})())+ar+
 lab(240,1650,'Rígidas','#6a55f0',2.5)+lab(840,1650,'Blandas','#f2607e',3.4)},
t=>{ // 5 montaña de cubos
 const n=Math.round(L(1,100,E((t-.15)/1.35)));let cs='';const rows=[];let id=0;const s=50,w=s*.866*2;const pos=[];
 for(let r=0;r<8;r++)for(let c=0;c<16-r;c++)pos.push([540+(c-(15-r)/2)*w*.75,1790-r*s*1.28,r]);
 const vis=Math.round(pos.length*n/100);
 for(let i=0;i<vis;i++){const [x,y]=pos[i];cs+=cube(x,y,s*.84,(rnd(i)-.5)*7)}
 const topR=pos[Math.max(0,vis-1)][2],hy=1790-(topR+E((vis%7)/7))*s*1.28;
 const yy=L(1420,935,E((t-.15)/1.35));
 return bg('url(#sky2)')+el(540,900,420,420,'url(#sun)')+hills(1220,'#e08a4e',30,.007,2)+P('M-300 1400 L1400 1400 L1400 2300 L-300 2300Z','url(#gr)')+grass(1440,24,'#b8662f',t)+
 g(`translate(540 ${yy+6*S(t*10)}) scale(.78)`,body({arm:t>1.5?150:20})+head({t,hat:1,mouth:'grin',look:[0,.4]}))+cs+
 g(`translate(880 720) rotate(8) scale(${B((t-.1)/.3)*(1+.18*S(cl((t-1.5)/.3)*PI))})`,`<circle r="125" fill="#ffc832"/><text text-anchor="middle" y="38" font-size="110" fill="#3a1a4a" font-weight="800">${n}</text>`)+burst(880,720,(t-1.5)/.5,'#fff')},
t=>{ // 6 pizarra
 const q=E((t-3.25)/.35),arg=t>1.35&&t<3.1;const W2=(x,s,o)=>g(`translate(${x} ${1360+(arg?10*S(t*16+s):0)}) scale(${.8*s} .8)`,body({arm:arg?60+30*S(t*13+s*2):10})+head(o));
 const bubble=(x,y,tt,inn)=>g(`translate(${x} ${y}) scale(${B((t-tt)/.3)*(1-q)})`,el(0,0,125,95,'#fff')+P('M-20 80 L10 150 L50 76Z','#fff')+inn);
 return bg('#3a2766')+R(-300,1560,1680,900,0,'#5a3a2c')+R(-300,1548,1680,22,0,'#7a5140')+R(110,610,860,560,30,'#8a5a3c')+R(138,638,804,504,16,'#1f5a50')+
 g(`translate(290 800)`,ln('M-70 -40 L0 -80 L70 -40 L70 45 L0 85 L-70 45Z M-70 -40 L0 0 L70 -40 M0 0 L0 85','#eafff2',9)+ln('M100 0 l60 0 m-22 -20 l22 20 l-22 20','#eafff2',9)+`<text x="215" y="50" font-size="150" fill="#ffc832" font-weight="800">?</text>`)+
 ln('M680 730 h200 M680 785 h140 M680 840 h180','#bfe8d6',9,'opacity=".7"')+
 W2(275,1,{t,glass:1,look:[arg?.9:0,t<1.3?-.9:0],mouth:arg?(S(t*14)>0?'o':'flat'):'smile',brow:arg?18:0})+W2(805,-1,{t:t+1,glass:1,look:[arg?.9:0,t<1.3?-.9:0],mouth:arg?(S(t*14)<0?'o':'flat'):'smile',brow:arg?18:0})+
 bubble(250,1010,1.5,cube(0,48,44))+bubble(830,1010,1.85,ln('M-46 -42 L46 42 M46 -42 L-46 42','#f2607e',20))+
 (q>0?R(-300,-300,1680,2520,0,'#1c1140',`opacity="${.55*q}"`)+g(`translate(540 ${L(2300,1290,B((t-3.25)/.45))}) scale(1.3)`,body({arm:14})+head({t,glass:1,mouth:'grin',brow:14*S(t*6),blink:Math.abs(t-4.5)<.07?1:0}))+g(`translate(540 ${1840}) scale(${B((t-3.6)/.3)})`,cube(0,40,95)):'')}
];
