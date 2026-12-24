import argparse,numpy as np,scipy.io.wavfile as w
p=argparse.ArgumentParser();p.add_argument('--dur',type=float,required=True);p.add_argument('--hits',default='')
p.add_argument('--key',default='Em');p.add_argument('--bpm',type=float,default=100);p.add_argument('--out',nargs=2,default=['fx.wav','bed.wav'])
a=p.parse_args();sr=48000;t=np.arange(int(sr*a.dur))/sr;rng=np.random.default_rng(1)
def hz(m):return 440*2**((m-69)/12)
def add(buf,st,sig):
  i=int(st*sr);j=min(len(buf),i+len(sig))
  if j>i:buf[i:j]+=sig[:j-i]
def boof(v):u=np.arange(int(.45*sr))/sr;f=45+(110+20*v)*np.exp(-u*28);return .9*np.sin(2*np.pi*np.cumsum(f)/sr)*np.exp(-u*9)+.15*rng.standard_normal(len(u))*np.exp(-u*60)
def tick(v):u=np.arange(int(.06*sr))/sr;return .5*np.sin(2*np.pi*(2400+300*v)*u)*np.exp(-u*90)
def pop(v):u=np.arange(int(.15*sr))/sr;return .5*np.sin(2*np.pi*(600+200*v)*u*(1+3*u))*np.exp(-u*30)
def low(v):u=np.arange(int(.8*sr))/sr;return .8*np.sin(2*np.pi*(38+12*np.exp(-u*6))*u)*np.exp(-u*4)
def note(v):u=np.arange(int(.35*sr))/sr;f=hz(76+2*v);return .35*(np.sin(2*np.pi*f*u)+.3*np.sin(4*np.pi*f*u))*np.exp(-u*10)
K={'boof':boof,'tick':tick,'pop':pop,'low':low,'note':note};fx=np.zeros_like(t);cnt={}
for h in filter(None,a.hits.split(',')):
  s,k=h.split(':');cnt[k]=cnt.get(k,0)+1;add(fx,float(s),K[k](cnt[k]%4))
root={'C':48,'D':50,'E':52,'F':53,'G':55,'A':57,'B':59}[a.key[0]];mi=a.key.endswith('m')
deg=[(0,3,7),(8,0,3),(3,7,10),(10,2,5)] if mi else [(0,4,7),(9,0,4),(5,9,0),(7,11,2)]
beat=60/a.bpm;bar=4*beat;bed=np.zeros_like(t)
for i in range(int(a.dur/bar)+1):
  s=i*bar;ch=[root+d+(12 if d<deg[i%4][0] else 0) for d in deg[i%4]];m=(t>=s)&(t<s+bar+1);tt=t[m]-s
  env=np.minimum(1,tt/.6)*np.exp(-np.maximum(0,tt-bar)/.4)
  bed[m]+=env*.5*np.sin(2*np.pi*hz(ch[0]-12)*tt)
  for x in ch:bed[m]+=env*.18*(np.sin(2*np.pi*hz(x+12)*tt)+.3*np.sin(2*np.pi*hz(x+12)*1.003*tt))
  for j in range(8):add(bed,s+j*beat/2,.12*np.sin(2*np.pi*hz(ch[j%3]+24)*np.arange(int(.5*sr))/sr)*np.exp(-np.arange(int(.5*sr))/sr*9))
for b in np.arange(0,a.dur,beat):
  u=np.arange(int(.3*sr))/sr;add(bed,b,.35*np.sin(2*np.pi*(50+60*np.exp(-u*30))*u)*np.exp(-u*12))
  u=np.arange(int(.05*sr))/sr;add(bed,b+beat/2,.05*rng.standard_normal(len(u))*np.exp(-u*80))
bed*=np.minimum(1,t/1.5)*np.minimum(1,(a.dur-t)/1.5)
for x,o in [(fx,a.out[0]),(bed,a.out[1])]:
  x/=max(1e-9,np.abs(x).max());w.write(o,sr,(x*.9*32767).astype(np.int16))
print('ok',a.out)
