const {sc,W,end}=D;
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),L=(a,b,k)=>a+(b-a)*k,S=Math.sin,C=Math.cos,PI=Math.PI;
const E=x=>{x=cl(x);return x*x*(3-2*x)},B=x=>{x=cl(x);const c=2.2;return 1+(c+1)*(x-1)**3+c*(x-1)**2};
const bounce=x=>{x=cl(x);const n=7.5625,d=2.75;if(x<1/d)return n*x*x;if(x<2/d)return n*(x-=1.5/d)*x+.75;if(x<2.5/d)return n*(x-=2.25/d)*x+.9375;return n*(x-=2.625/d)*x+.984375};
const g=(tr,s,o=1)=>`<g transform="${tr}" opacity="${o}">${s}</g>`;
const el=(x,y,a,b,f,e='')=>`<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${e}/>`;
const P=(d,f,e='')=>`<path d="${d}" fill="${f}" ${e}/>`;
const ln=(d,c,w,e='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${e}/>`;
const R=(x,y,w,h,r,f,e='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`;
const rnd=i=>{const v=S(i*127.1+3.3)*43758.5453;return v-Math.floor(v)};
const lg=(id,st,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o,c])=>`<stop offset="${o}" stop-color="${c}"/>`).join('')}</linearGradient>`;
const defs=`<defs>${lg('sky',[[0,'#1c1140'],[.38,'#6a2a78'],[.62,'#e8596a'],[.8,'#ffb35c']])}${lg('sky2',[[0,'#17204f'],[.35,'#315a9e'],[.62,'#ff9d7a'],[.75,'#ffd98a']])}${lg('sky3',[[0,'#120d33'],[.5,'#3b2a7d'],[1,'#8a4fa8']])}${lg('in',[[0,'#2a0d2e'],[.5,'#8f2c52'],[1,'#e8685c']])}${lg('gr',[[0,'#d98a3d'],[1,'#8a4327']])}${lg('gr2',[[0,'#7fae55'],[1,'#2f5d45']])}${lg('fur',[[0,'#a87f63'],[1,'#6d4a3c']])}${lg('fur2',[[0,'#b98f71'],[1,'#7d5746']])}${lg('bel',[[0,'#d7b292'],[1,'#b98d70']])}${lg('sea',[[0,'#0d1547'],[.4,'#1c4f9c'],[.75,'#2a93b8'],[1,'#1d5f7d']])}${lg('top',[[0,'#120a2c'],[1,'#120a2c00']])}<radialGradient id="sun"><stop offset="0" stop-color="#fff3c4"/><stop offset=".45" stop-color="#ffd884"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient><radialGradient id="spot"><stop offset="0" stop-color="#ffe9b8" stop-opacity=".75"/><stop offset="1" stop-color="#ffe9b8" stop-opacity="0"/></radialGradient></defs>`;
const bg=f=>R(-300,-300,1680,2520,0,f);
// cubo isometrico centrado en su base
const cube=(x,y,s,rot=0,sx=1,sy=1)=>{const h=s*.5,w=s*.866;return g(`translate(${x} ${y}) scale(${sx} ${sy}) rotate(${rot} 0 ${-s})`,
 `<g stroke-linejoin="round" stroke-width="${s*.16}">${P(`M0 ${-s} L${-w} ${-s-h} L0 ${-2*s} L${w} ${-s-h}Z`,'#b5774a','stroke="#b5774a"')}${P(`M0 0 L${-w} ${-h} L${-w} ${-s-h} L0 ${-s}Z`,'#8c5433','stroke="#8c5433"')}${P(`M0 0 L${w} ${-h} L${w} ${-s-h} L0 ${-s}Z`,'#693a26','stroke="#693a26"')}</g>`+
 ln(`M${-w*.55} ${-s*.62} l${s*.22} ${s*.12} M${-w*.7} ${-s*1.05} l${s*.16} ${s*.09} M${w*.3} ${-s*.6} l${s*.24} ${-s*.13}`,'#4e2a1c',s*.05,'opacity=".6"')+ln(`M${-w*.4} ${-s*1.52} L0 ${-s*1.74}`,'#dba377',s*.07))};
// cabeza de frente, radio ~200
const head=(o={})=>{const {look=[0,0],wide=1,blink=0,brow=0,mouth='smile',glass=0,hat=0,t=0}=o;const e=s=>{const x=s*92,y=-18;
 return el(x,y,30*wide,Math.max(3,34*wide*(1-blink)),'#fff')+(blink>.8?'':el(x+look[0]*11,y+look[1]*13,19,22*(1-blink),'#2a1720')+el(x+look[0]*11+7,y+look[1]*13-8,7,7*(1-blink),'#fff'))+ln(`M${x-30} ${-72-brow*(s>0?1:.3)} q30 -20 60 0`,'#4b2f28',11)};
 return [-1,1].map(s=>g(`translate(${s*128} -150) rotate(${s*(22+3*S(t*5))})`,el(0,0,50,68,'#7d5746')+el(0,8,27,42,'#e39a92'))).join('')+
 P('M0 -185 C130 -185 215 -110 215 5 C215 120 120 172 0 172 C-120 172 -215 120 -215 5 C-215 -110 -130 -185 0 -185Z','url(#fur2)')+el(0,82,128,82,'url(#bel)')+ln('M-34 -168 l8 34 M0 -174 l0 36 M34 -168 l-8 34','#8a6350',9)+e(-1)+e(1)+
 el(-150,62,34,22,'#ff7d7d','opacity=".45"')+el(150,62,34,22,'#ff7d7d','opacity=".45"')+
 P('M-62 28 C-62 -6 62 -6 62 28 C62 66 26 80 0 80 C-26 80 -62 66 -62 28Z','#3a2229')+el(-20,20,17,8,'#7a5660')+
 (mouth=='o'?el(0,122,24,28,'#5a1f2c')+el(0,136,14,10,'#f07f86'):mouth=='grin'?P('M-58 98 Q0 118 58 98 Q44 154 0 154 Q-44 154 -58 98Z','#5a1f2c')+R(-22,105,44,20,6,'#fff'):mouth=='flat'?ln('M-34 116 L34 110','#4b2f28',10):ln('M0 80 L0 100 M-46 98 Q-24 124 0 102 Q24 124 46 98','#4b2f28',10))+
 (glass?`<g fill="#bfe6ff" fill-opacity=".22" stroke="#20243f" stroke-width="13"><circle cx="-92" cy="-16" r="60"/><circle cx="92" cy="-16" r="60"/></g>`+ln('M-32 -20 Q0 -36 32 -20 M-152 -24 L-200 -44 M152 -24 L200 -44','#20243f',13):'')+
 (hat?P('M-150 -140 C-150 -270 150 -270 150 -140Z','#ffc832')+R(-184,-152,368,34,17,'#f0a818')+R(-24,-250,48,104,20,'#ffe07a'):'')};
const body=(o={})=>el(0,300,230,215,'url(#fur)')+el(0,325,140,160,'url(#bel)')+[-1,1].map(s=>el(s*120,500,72,36,'#5b3b32')+ln(`M${s*120-28} 512 v14 M${s*120} 514 v14 M${s*120+28} 512 v14`,'#2f1c1a',9)).join('')+(o.arms===0?'':[-1,1].map(s=>g(`translate(${s*190} 215) rotate(${s*-(o.arm||12)})`,el(0,70,48,96,'#7d5746')+el(0,150,40,26,'#5b3b32'))).join(''));
const hills=(y,c,a,f,ph)=>{let d=`M-300 2300 L-300 ${y}`;for(let x=-300;x<=1400;x+=40)d+=` L${x} ${(y+a*S(x*f+ph)+a*.4*S(x*f*2.3+ph)).toFixed(1)}`;return P(d+' L1400 2300Z',c)};
const dust=(t,c,n=26)=>Array.from({length:n},(_,i)=>el(rnd(i)*1080+20*S(t+i),(rnd(i+50)*1700-t*(18+30*rnd(i+9))+1700)%1700+100,3+5*rnd(i+7),3+5*rnd(i+7),c,`opacity="${(.25+.35*S(t*2+i)**2).toFixed(2)}"`)).join('');
const grass=(y,n,c,t)=>Array.from({length:n},(_,i)=>{const x=rnd(i+20)*1200-60,yy=y+rnd(i+77)*620,s=.7+(yy-y)/700,w=6*S(t*2+i);return ln(`M${x} ${yy} q${-8*s} ${-26*s} ${-20*s+w} ${-42*s} M${x} ${yy} q${2*s} ${-30*s} ${4*s+w} ${-58*s} M${x} ${yy} q${10*s} ${-22*s} ${24*s+w} ${-38*s}`,c,7*s)}).join('');
const burst=(x,y,k,c)=>k<=0||k>=1?'':Array.from({length:12},(_,i)=>{const a=i*PI/6,r=L(120,300,E(k));return ln(`M${x+C(a)*r} ${y+S(a)*r} L${x+C(a)*(r+60*(1-k))} ${y+S(a)*(r+60*(1-k))}`,c,14*(1-k))}).join('');
const stink=(x,y,t)=>[-1,0,1].map(i=>{let d='';for(let j=0;j<=10;j++)d+=`${j?'L':'M'}${x+i*70+16*S(j*.8+t*5+i)} ${y-j*15}`;return ln(d,'#d6f08a',12,'opacity=".75"')}).join('');
const tree=(x,y,s)=>g(`translate(${x} ${y}) scale(${s})`,ln('M0 0 C-10 -120 20 -200 0 -320 M4 -190 C50 -230 70 -270 90 -330 M0 -230 C-40 -270 -60 -290 -80 -340','#e8d3c0',26)+el(0,-380,130,70,'#5f8f5a')+el(100,-345,90,52,'#4d7d52')+el(-95,-350,95,55,'#73a263'));
// w(escena, 'palabra', n) = segundo (dentro de esa escena) en que la voz dice la palabra (n = 0 la primera vez)
const nrm=x=>x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]/g,'');
const w=(e,p,n=0)=>{const l=W.flat().filter(x=>x[2]==e&&nrm(x[0])==nrm(p));if(!l[n])throw new Error('palabra no encontrada: '+e+' '+p);return l[n][1]-sc[e]};
const dur=e=>(e+1<sc.length?sc[e+1]:end)-sc[e];
// pastilla amarilla con texto (aparece con rebote en tt)
const tag=(x,y,tx,t,tt,o={})=>{const s=o.size||60,W=tx.length*s*.66+80;return g(`translate(${x} ${y}) scale(${B((t-tt)/.3)}) rotate(${o.rot||0})`,R(-W/2,-s,W,s*2,s,o.fill||'#ffc832')+`<text text-anchor="middle" y="${s*.36}" font-size="${s}" fill="${o.color||'#3a1a4a'}" font-weight="800">${tx}</text>`)};
const stars=(t,n=40,h=1050)=>Array.from({length:n},(_,i)=>el(rnd(i)*1080,rnd(i+9)*h,2+4*rnd(i+3),2+4*rnd(i+3),'#fff',`opacity="${(.3+.6*S(t*2+i)**2).toFixed(2)}"`)).join('');
const bubbles=(t,n=22)=>Array.from({length:n},(_,i)=>{const r=6+16*rnd(i+4),y=2000-((rnd(i+31)*2000+t*(90+90*rnd(i+8)))%2000);return `<circle cx="${rnd(i)*1080+16*S(t*2+i)}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".12" stroke="#fff" stroke-opacity=".5" stroke-width="4"/>`}).join('');
function cap(t){let i=-1;chunks.forEach((c,k)=>{if(t>=c[0][1]-.04)i=k});if(i<0)return'';const c=chunks[i];let k=0;c.forEach((w,j)=>{if(t>=w[1]-.04)k=j});
 const cv=cap.x||(cap.x=document.createElement('canvas').getContext('2d'));cv.font='800 88px Montserrat';const sp=36,ws=c.map(w=>cv.measureText(w[0]).width),tot=ws.reduce((a,b)=>a+b)+sp*(c.length-1);const f=Math.min(1,900/tot);let x=-tot/2,s='',hi='';
 c.forEach((w,j)=>{const on=j==k,p=on?B((t-w[1]+.04)/.12):1;if(on)hi=R(x-20,-78,ws[j]+40,112,28,'#ffc832',`transform="translate(${x+ws[j]/2} -22) scale(${.85+.15*p}) translate(${-x-ws[j]/2} 22)"`);s+=`<text x="${x}" font-size="88" font-weight="800" fill="${on?'#2a1040':'#fff'}" ${on?'':'stroke="#1c1140" stroke-width="14" paint-order="stroke" stroke-linejoin="round"'}>${w[0]}</text>`;x+=ws[j]+sp});
 return g(`translate(540 470) scale(${f})`,hi+s)}

// cara generica: ojos separados d, altura y, escala s; o={lx,ly,blink,brow,cb}
const ojos=(d,y,s,o={})=>[-1,1].map(k=>((o.blink||0)>.8?ln(`M${k*d-26*s} ${y} q${26*s} ${16*s} ${52*s} 0`,o.cb||'#2a1f33',9*s):el(k*d,y,30*s,34*s*(1-(o.blink||0)),'#fff')+el(k*d+(o.lx||0)*11*s,y+(o.ly||0)*12*s,17*s,20*s*(1-(o.blink||0)),'#1f1a2a')+el(k*d+(o.lx||0)*11*s+6*s,y+(o.ly||0)*12*s-7*s,6*s,6*s,'#fff'))+(o.brow===undefined?'':ln(`M${k*d-28*s} ${y-(50+o.brow)*s} q${28*s} ${-18*s} ${56*s} 0`,o.cb||'#2a1f33',10*s))).join('');
const boca=(m,y,s,c='#2a1f33',x=0)=>g(`translate(${x} 0)`,m=='o'?el(0,y+8*s,20*s,25*s,'#5a1f2c'):m=='grin'?P(`M${-50*s} ${y} Q0 ${y+16*s} ${50*s} ${y} Q${38*s} ${y+52*s} 0 ${y+52*s} Q${-38*s} ${y+52*s} ${-50*s} ${y}Z`,'#5a1f2c'):m=='mal'?ln(`M${-34*s} ${y+22*s} Q0 ${y-14*s} ${34*s} ${y+22*s}`,c,10*s):m=='zig'?ln(`M${-44*s} ${y+8*s} l${18*s} ${-14*s} l${18*s} ${16*s} l${18*s} ${-16*s} l${18*s} ${16*s} l${16*s} ${-12*s}`,c,9*s):m=='flat'?ln(`M${-30*s} ${y+10*s} L${30*s} ${y+10*s}`,c,10*s):ln(`M${-36*s} ${y} Q0 ${y+36*s} ${36*s} ${y}`,c,10*s));
const mofletes=(d,y,s,c='#ff8f8f')=>[-1,1].map(k=>el(k*d,y,28*s,18*s,c,'opacity=".55"')).join('');
const rayos=(x,y,t,n=14,c='#fff',op=.06)=>Array.from({length:n},(_,i)=>{const a=i*2*PI/n+t*.12,b=a+PI/n;return P(`M${x} ${y} L${x+1700*C(a)} ${y+1700*S(a)} L${x+1700*C(b)} ${y+1700*S(b)}Z`,c,`opacity="${op}"`)}).join('');
const nieve=(t,n=40)=>Array.from({length:n},(_,i)=>el(rnd(i)*1140-30+26*S(t*1.3+i),(rnd(i+31)*1960+t*(110+90*rnd(i+8)))%1960,5+7*rnd(i+4),5+7*rnd(i+4),'#fff',`opacity="${(.45+.5*rnd(i+6)).toFixed(2)}"`)).join('');
const bocadillo=(x,y,l,t,tt,o={})=>{const s=o.size||40,W=Math.max(...l.map(q=>q.length))*s*.31+60,H=l.length*s*.62+36,d=o.lado||1;return t<tt?'':g(`translate(${x} ${y}) scale(${B((t-tt)/.3)})`,el(0,0,W,H,'#fff')+P(`M${-d*W*.55} ${H*.6} L${-d*W*.95} ${H+60} L${-d*W*.1} ${H*.85}Z`,'#fff')+l.map((q,i)=>`<text text-anchor="middle" y="${(i-(l.length-1)/2)*s*1.12+s*.35}" font-size="${s}" fill="#2a1f4a" font-weight="800">${q}</text>`).join(''))};
const corazon=(x,y,s,c='#f2435f',e='')=>g(`translate(${x} ${y}) scale(${s})`,P('M0 60 C-110 -10 -90 -90 -40 -90 C-14 -90 0 -66 0 -50 C0 -66 14 -90 40 -90 C90 -90 110 -10 0 60Z',c)+el(-42,-54,14,18,'#fff','opacity=".55" transform="rotate(-30 -42 -54)"'),1,e);
const chunks=W;
function draw(t){let i=0;sc.forEach((s,k)=>{if(t>=s)i=k});const lt=t-sc[i];let h=defs;
 if(i&&lt<.34){const r=E(lt/.34)*1250;h+=A[i-1](t-sc[i-1])+`<clipPath id="c"><circle cx="540" cy="1200" r="${r}"/></clipPath><g clip-path="url(#c)">${A[i](lt)}</g><circle cx="540" cy="1200" r="${r}" fill="none" stroke="#ffc832" stroke-width="26"/>`}else h+=A[i](lt);
 h+=R(0,0,1080,760,0,'url(#top)','opacity=".8"')+cap(t);document.getElementById('s').innerHTML=h}
