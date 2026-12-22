"""Uso: python3 estudio/hacer.py episodios/NNN-nombre voz | escuchar | fotos [t1 t2 ...] | video"""
import sys,os,json,subprocess,re,shutil
import numpy as np,soundfile as sf
AQUI=os.path.dirname(os.path.abspath(__file__));EP=os.path.abspath(sys.argv[1]);CMD=sys.argv[2]
TMP='/tmp/estudio/'+os.path.basename(EP);os.makedirs(TMP,exist_ok=True);MOD=os.path.expanduser('~/.cache/estudio');os.makedirs(MOD,exist_ok=True)
G=json.load(open(EP+'/guion.json'))
def bajar(grupo,n):
  if not os.path.isdir(f'{MOD}/{n}'):
    subprocess.run(['curl','-fsSL','-o',f'{MOD}/{n}.tbz',f'https://github.com/k2-fsa/sherpa-onnx/releases/download/{grupo}/{n}.tar.bz2'],check=True);subprocess.run(['tar','xjf',f'{MOD}/{n}.tbz','-C',MOD],check=True);os.remove(f'{MOD}/{n}.tbz')
  return f'{MOD}/{n}'
def escuchar():   # transcribe la narracion para detectar palabras mal dichas
  import sherpa_onnx as so
  from scipy.signal import resample_poly
  from math import gcd
  w=bajar('asr-models','sherpa-onnx-whisper-small')+'/small-';R=so.OfflineRecognizer.from_whisper(encoder=w+'encoder.int8.onnx',decoder=w+'decoder.int8.onnx',tokens=w+'tokens.txt',language='es',num_threads=os.cpu_count() or 2)
  d=json.load(open(TMP+'/t.json'));v,sr=sf.read(TMP+'/voz.wav');b=d['sc']+[d['end']];g=gcd(16000,sr)
  for i,ph in enumerate(G['escenas']):
    x=resample_poly(v[int(b[i]*sr):int(b[i+1]*sr)],16000//g,sr//g).astype(np.float32);S=R.create_stream();S.accept_waveform(16000,np.concatenate([np.zeros(4000,np.float32),x,np.zeros(8000,np.float32)]));R.decode_stream(S);print(i,'GUION:',' '.join(ph));print('  SE OYE:',S.result.text.strip())
def voz():
  import sherpa_onnx as so
  d=bajar('tts-models','sherpa-onnx-supertonic-3-tts-int8-2026-05-11')+'/'
  T=so.OfflineTts(so.OfflineTtsConfig(model=so.OfflineTtsModelConfig(supertonic=so.OfflineTtsSupertonicModelConfig(duration_predictor=d+'duration_predictor.int8.onnx',text_encoder=d+'text_encoder.int8.onnx',vector_estimator=d+'vector_estimator.int8.onnx',vocoder=d+'vocoder.int8.onnx',tts_json=d+'tts.json',unicode_indexer=d+'unicode_indexer.bin',voice_style=d+'voice.bin'),num_threads=os.cpu_count() or 2)))
  def habla(p):   # VOZ DEL CANAL (elegida por Illan): Supertonic 3, sid 5, velocidad 1.08. No cambiar.
    c=so.GenerationConfig();c.sid=5;c.speed=1.08;c.num_steps=16;c.extra={'lang':'es'};return np.array(T.generate(p,c).samples)
  pr=G.get('pronunciar',{});limpio=lambda x:x.strip('¿?¡!.,:;…')
  dice=lambda x:x.replace(limpio(x),pr[limpio(x)]) if limpio(x) in pr else x
  sr=T.sample_rate;out=[np.zeros(int(.25*sr))];t=.25;W=[];sc=[]
  for i,ph in enumerate(G['escenas']):
    sc.append(0 if i==0 else t-.12)
    for j,p in enumerate(ph):
      ws=p.split();hab=[dice(x) for x in ws];x=habla(' '.join(hab))
      k=np.where(abs(x)>.012)[0];x=x[max(0,k[0]-700):k[-1]+2200];d=len(x)/sr;L=[len(limpio(h))+1.6 for h in hab];c=t;ch=[];n=0
      for q,l in zip(ws,L):
        if ch and n+len(q)>19:W.append(ch);ch=[];n=0
        ch.append([q,round(c,3),i]);n+=len(q)+1;c+=(d-.05)*l/sum(L)
      W.append(ch);gap=int((.26 if j==len(ph)-1 else .12)*sr);out+=[x,np.zeros(gap)];t+=(len(x)+gap)/sr
  out.append(np.zeros(int(.9*sr)));v=np.concatenate(out);v=v/abs(v).max()*.85;sf.write(TMP+'/voz.wav',v,sr)
  json.dump(dict(sc=sc,W=W,end=len(v)/sr),open(TMP+'/t.json','w'),ensure_ascii=False)
  print('duracion',round(len(v)/sr,1));print('escenas',[round(s,2) for s in sc]);print(' | '.join(' '.join(f'{q[0]}@{q[1]}' for q in c) for c in W))
def pagina():
  open(TMP+'/p.html','w').write('<!doctype html><meta charset=utf8><style>body{margin:0;background:#000}svg{display:block;font-family:Montserrat}</style><svg id=s width=1080 height=1920 viewBox="0 0 1080 1920" xmlns="http://www.w3.org/2000/svg"></svg><script>const D='+open(TMP+'/t.json').read()+';'+open(AQUI+'/lib.js').read()+open(EP+'/escenas.js').read()+'</script>')
def abrir(p):
  b=p.chromium.launch(executable_path=shutil.which('google-chrome') or shutil.which('chromium'),args=['--no-sandbox']);g=b.new_page(viewport=dict(width=1080,height=1920));err=[];g.on('pageerror',lambda e:err.append(str(e)));g.goto('file://'+TMP+'/p.html');g.evaluate("document.fonts.load('800 88px Montserrat')")
  if err:sys.exit('ERROR JS: '+err[0])
  return b,g
def fotos(ts):
  from playwright.sync_api import sync_playwright
  pagina();d=json.load(open(TMP+'/t.json'))
  if not ts:
    b=d['sc']+[d['end']];ts=[b[i]+(b[i+1]-b[i])*k for i in range(len(b)-1) for k in(.3,.65,.95)]
  with sync_playwright() as p:
    b,g=abrir(p)
    for i,t in enumerate(ts):g.evaluate(f'draw({t})');g.screenshot(path=f'{TMP}/f{i:02d}.jpg',type='jpeg',quality=90)
    b.close()
  n=len(ts);c=min(6,n);subprocess.run(['ffmpeg','-v','error','-y','-i',TMP+'/f%02d.jpg','-vf',f"select='lt(n,{n})',scale=400:-1,tile={c}x{-(-n//c)}",'-frames:v','1',TMP+'/hoja.jpg'],check=True);print(TMP+'/hoja.jpg',[round(t,2) for t in ts])
def sonido():
  from scipy.signal import resample_poly,butter,lfilter
  sr=44100;d=json.load(open(TMP+'/t.json'));v,sv=sf.read(TMP+'/voz.wav');v=v if sv==sr else resample_poly(v,sr,sv);N=len(v);m=np.zeros(N+sr*2);fx=np.zeros(N+sr*2);num=int(re.match(r'\d+',os.path.basename(EP))[0]);rg=np.random.default_rng(num);PI2=2*np.pi
  def add(b,t,x):
    i=int(max(0,t)*sr);n=max(0,min(len(x),len(b)-i));b[i:i+n]+=x[:n]
  def pl(f,l=.5,a=1):
    t=np.arange(int(l*sr))/sr;return a*np.exp(-t*8)*(np.sin(PI2*f*t)+.35*np.sin(PI2*2*f*t)*np.exp(-t*8)+.2*np.sin(PI2*4*f*t)*np.exp(-t*25))*np.minimum(1,t*400)
  tr=[0,2,-2,3,-3,5][num%6];hz=lambda n:440*2**((n+tr-69)/12);b=60/122/2
  prog=[[(48,[60,64,67,72]),(45,[57,60,64,69]),(41,[57,60,65,69]),(43,[59,62,67,71])],[(45,[57,60,64,69]),(41,[57,60,65,69]),(48,[60,64,67,72]),(43,[59,62,67,71])],[(48,[60,64,67,72]),(41,[57,60,65,69]),(45,[57,60,64,69]),(43,[59,62,67,71])]][num%3]
  pat=[[0,2,1,3,2,1,3,2],[0,1,2,3,2,3,1,2],[3,2,1,0,1,2,3,1]][num//3%3];k=0;t=0
  while t<N/sr-1.2:
    c=prog[(k//8)%4];add(m,t,pl(hz(c[1][pat[k%8]]),.6,.5))
    if k%4==0:add(m,t,pl(hz(c[0]),.7,.9))
    if k%4==2:add(m,t,.12*rg.normal(size=2200)*np.exp(-np.arange(2200)/350))
    t+=b;k+=1
  def pop(f=500,a=.5):
    t=np.arange(int(.13*sr))/sr;return a*np.sin(PI2*(f*t+f*3*t*t))*np.exp(-t*28)
  def aire():
    n=int(.36*sr);x=rg.normal(size=n)*np.sin(np.linspace(0,np.pi,n))**2;B,A=butter(2,[500/22050,3000/22050],'band');return .5*lfilter(B,A,x)
  def golpe():
    t=np.arange(int(.3*sr))/sr;return .9*np.sin(PI2*(95*t-90*t*t))*np.exp(-t*14)
  for x in d['sc'][1:]:add(fx,x,aire())
  nr=lambda x:re.sub(r'[^\wáéíóúñü]','',x.lower())
  for s in G.get('sfx',[]):   # {"escena":0,"palabra":"arboles","n":0,"mas":0.0,"tipo":"pop|golpe|aire|ding|subida"}
    l=[q for c in d['W'] for q in c if q[2]==s['escena'] and nr(q[0])==nr(s['palabra'])]
    if not l:sys.exit(f'sfx: palabra no encontrada {s}')
    t=l[s.get('n',0)][1]+s.get('mas',0);k=s['tipo']
    if k=='pop':add(fx,t,pop(s.get('tono',500)))
    elif k=='golpe':add(fx,t,golpe())
    elif k=='aire':add(fx,t,aire())
    elif k=='ding':add(fx,t,pl(1047,.8,.35));add(fx,t+.08,pl(1319,.8,.35))
    elif k=='subida':[add(fx,t+i*.08,pop(380+i*45,.22)) for i in range(12)]
  m=m[:N];fx=fx[:N];m/=abs(m).max();e=np.ones(N);e[-int(.7*sr):]=np.linspace(1,0,int(.7*sr));o=v*.95+m*.13*e+fx*.3;sf.write(TMP+'/mezcla.wav',np.stack([o,o],1)/max(1,abs(o).max()/.95),sr)
def trozo(a,z,o):
  from playwright.sync_api import sync_playwright
  with sync_playwright() as p:
    b,g=abrir(p);f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-c:v','mjpeg','-framerate','30','-i','-','-vf','scale=in_range=pc:out_range=tv,format=yuv420p','-c:v','libx264','-crf','18','-preset','veryfast','-threads','1',f'{TMP}/tmp_{o}.mp4'],stdin=subprocess.PIPE)
    for n in range(a,z):g.evaluate(f'draw({n/30})');f.stdin.write(g.screenshot(type='jpeg',quality=92))
    f.stdin.close();assert f.wait()==0;os.rename(f'{TMP}/tmp_{o}.mp4',f'{TMP}/{o}.mp4');b.close()
def video():
  pagina();sonido();N=int(json.load(open(TMP+'/t.json'))['end']*30);k=os.cpu_count() or 2;k=min(k,4);c=[N*i//k for i in range(k+1)]
  ps=[subprocess.Popen([sys.executable,os.path.abspath(__file__),EP,'_trozo',str(c[i]),str(c[i+1]),f'p{i}']) for i in range(k)]
  if any(p.wait() for p in ps):sys.exit('fallo al dibujar')
  open(TMP+'/l.txt','w').write(''.join(f'file p{i}.mp4\n' for i in range(k)));os.makedirs(AQUI+'/../videos',exist_ok=True);o=os.path.abspath(AQUI+'/../videos/'+os.path.basename(EP)+'.mp4')
  subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-i',TMP+'/l.txt','-i',TMP+'/mezcla.wav','-map','0:v','-map','1:a','-c:v','copy','-af','loudnorm=I=-14:TP=-1.5','-ar','44100','-c:a','aac','-b:a','192k','-shortest','-movflags','+faststart',o],check=True)
  print(o);subprocess.run(['ffprobe','-v','error','-show_entries','format=duration,size:stream=codec_name,width,height,nb_frames','-of','csv',o])
if CMD=='voz':voz()
elif CMD=='fotos':fotos([float(x) for x in sys.argv[3:]])
elif CMD=='video':video()
elif CMD=='escuchar':escuchar()
elif CMD=='_trozo':trozo(int(sys.argv[3]),int(sys.argv[4]),sys.argv[5])
