import cv2, numpy as np, json
D='/tmp/claude-0/s/014759620131/scratchpad/spill/'
ref=cv2.imread(D+'full_200.png',0)
T=ref[1360:1414,484:604].astype(np.float32)   # KOUB with margin
th,tw=T.shape; c0=np.array([484+tw/2,1360+th/2])  # template centre in ref frame
def rot_tmpl(ang,sc):
    M=cv2.getRotationMatrix2D((tw/2,th/2),ang,sc)
    # expand canvas
    cos,sin=abs(M[0,0]),abs(M[0,1]); W=int(tw*cos+th*sin)+2; H=int(tw*sin+th*cos)+2
    M[0,2]+=W/2-tw/2; M[1,2]+=H/2-th/2
    t=cv2.warpAffine(T,M,(W,H)); mk=cv2.warpAffine(np.ones_like(T),M,(W,H))
    mk=(mk>0.99).astype(np.float32)
    return t,mk
poses={}
prev=None
for n in list(range(126,0,-1)):
    g=cv2.imread(D+'full/%04d.png'%n,0).astype(np.float32)
    if prev is None: angs=np.arange(-6,7,2); scs=[1.0]; cx,cy,r=c0[0],c0[1],120
    else:
        a0,s0,cx,cy=prev; angs=np.arange(a0-12,a0+13,3); scs=np.arange(s0-0.09,s0+0.1,0.03); r=110
    best=(-2,)
    x0,y0=int(max(cx-r-120,0)),int(max(cy-r-120,0)); x1,y1=int(min(cx+r+120,1080)),int(min(cy+r+120,1920))
    S=g[y0:y1,x0:x1]
    for a in angs:
        for s in scs:
            t,mk=rot_tmpl(a,s)
            if t.shape[0]>=S.shape[0] or t.shape[1]>=S.shape[1]: continue
            res=cv2.matchTemplate(S,t,cv2.TM_CCORR_NORMED,mask=mk)
            res=np.nan_to_num(res,nan=-1,posinf=-1,neginf=-1)
            _,mx,_,loc=cv2.minMaxLoc(res)
            if mx>best[0]: best=(mx,a,s,x0+loc[0]+t.shape[1]/2,y0+loc[1]+t.shape[0]/2)
    mx,a,s,px,py=best
    prev=(a,s,px,py); poses[n]=[float(a),float(s),float(px),float(py),float(mx)]
    print(n,round(mx,3),a,round(s,2),round(px),round(py),flush=True)
json.dump(poses,open(D+'poses.json','w'))
