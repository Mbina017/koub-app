import sys,subprocess,re,numpy as np
f=sys.argv[1]
def run(a):return subprocess.run(a,capture_output=True,text=True).stderr
s=run(['ffmpeg','-hide_banner','-i',f,'-af','silencedetect=n=-40dB:d=0.3','-f','null','-'])
print('فراغات صامتة:',re.findall(r'silence_start: ([\d.]+)',s))
c=run(['ffmpeg','-hide_banner','-i',f,'-vf',"select='gt(scene,0.3)',showinfo",'-an','-f','null','-'])
print('قطع مشاهد:',[round(float(x),2) for x in re.findall(r'pts_time:([\d.]+)',c)])
for n,af in [('الكل','anull'),('حدّة >3k','highpass=f=3000'),('بيس <150','lowpass=f=150')]:
  m=re.search(r'mean_volume: ([-\d.]+)',run(['ffmpeg','-hide_banner','-i',f,'-af',af+',volumedetect','-f','null','-']))
  print(n,m.group(1) if m else '?','dB')
a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',f,'-ac','1','-ar','8000','-f','s16le','-'],capture_output=True).stdout,np.int16).astype(float)
k=len(a)//8000;r=20*np.log10(np.sqrt((a[:k*8000].reshape(k,8000)**2).mean(1))/32768+1e-9)
print('قوة كل ثانية:',' '.join(f'{x:.0f}' for x in r))
