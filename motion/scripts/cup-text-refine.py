import cv2, numpy as np, json
D='/tmp/claude-0/s/014759620131/scratchpad/spill/'
P=json.load(open(D+'poses.json'))
ref=cv2.imread(D+'full_200.png',0)
T=ref[1360:1414,484:604].astype(np.float32); th,tw=T.shape
def rt(a,s):
    M=cv2.getRotationMatrix2D((tw/2,th/2),a,s)
    c,si=abs(M[0,0]),abs(M[0,1]); W=int(tw*c+th*si)+2; H=int(tw*si+th*c)+2
    M[0,2]+=W/2-tw/2; M[1,2]+=H/2-th/2
    return cv2.warpAffine(T,M,(W,H)),(cv2.warpAffine(np.ones_like(T),M,(W,H))>0.99).astype(np.float32)
out={}
for n in range(76,122):
    a0,s0,cx,cy,_=P[str(n)]
    g=cv2.imread(D+'full/%04d.png'%n,0).astype(np.float32)
    best=(-2,)
    for a in np.arange(a0-4,a0+4.1,1.0):
        for s in np.arange(s0-0.06,s0+0.061,0.015):
            t,mk=rt(a,s)
            x0,y0=int(cx-t.shape[1]/2-30),int(cy-t.shape[0]/2-30)
            S=g[y0:y0+t.shape[0]+60,x0:x0+t.shape[1]+60]
            r=np.nan_to_num(cv2.matchTemplate(S,t,cv2.TM_CCORR_NORMED,mask=mk),nan=-1,posinf=-1,neginf=-1)
            _,mx,_,l=cv2.minMaxLoc(r)
            if mx>best[0]: best=(mx,a,s,x0+l[0]+t.shape[1]/2,y0+l[1]+t.shape[0]/2)
    out[n]=[best[1],best[2],best[3],best[4],best[0]]
    print(n,[round(v,2) for v in out[n]],flush=True)
json.dump({str(k):v for k,v in out.items()},open(D+'poses_fine.json','w'))
