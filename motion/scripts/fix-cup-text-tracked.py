import cv2, numpy as np, os
D='/tmp/claude-0/s/014759620131/scratchpad/spill/'
FR=D+'fr'; OUT=D+'frp'
ref=cv2.imread('/home/user/koub-app/motion/public/img/cups/ref/0-front.jpg',0).astype(np.float32)
rx0,rx1,ry0,ry1=427,641,623,857; pad=6
blk=ref[ry0-pad:ry1+pad+1,rx0-pad:rx1+pad+1]
bg=float(np.percentile(blk,50)); alpha=np.clip((blk-bg-10)/(235-bg-10),0,1); alpha[alpha<0.1]=0
tx0,tx1,ty0,ty1=87,253,130,321
sx=(tx1-tx0)/(rx1-rx0); sy=(ty1-ty0)/(ry1-ry0)
W=int(round(alpha.shape[1]*sx)); H=int(round(alpha.shape[0]*sy))
A=cv2.resize(alpha,(W,H),interpolation=cv2.INTER_AREA)
ox0=int(round(tx0-pad*sx)); oy0=int(round(ty0-pad*sy))
tmpl=cv2.imread(FR+'/0200.png',0)[120:175,80:262].astype(np.float32); REF=(82,120)
tc=np.array([226,230,234],np.float32); m=14
def fit(sub,valid):
    h,w=sub.shape[:2]; band=np.zeros((h,w),bool); b=8
    band[:b,:]=band[-b:,:]=band[:,:b]=band[:,-b:]=True; band&=valid
    yy,xx=np.mgrid[0:h,0:w]; yy=yy/h; xx=xx/w
    X=np.stack([np.ones_like(xx),xx,yy,xx*xx,yy*yy,xx*yy],-1); out=np.zeros_like(sub)
    for c in range(3):
        coef,*_=np.linalg.lstsq(X[band],sub[...,c][band],rcond=None); out[...,c]=X@coef
    return out+np.random.default_rng(2).normal(0,1.6,(h,w,1))
S0,S1=101,126
for i in range(S0,S1+1):
    f=FR+'/%04d.png'%i; img=cv2.imread(f); g=img[...,0]*0+cv2.cvtColor(img,cv2.COLOR_BGR2GRAY)
    r=cv2.matchTemplate(g.astype(np.float32),tmpl,cv2.TM_CCOEFF_NORMED);_,mx,_,loc=cv2.minMaxLoc(r)
    dx,dy=loc[0]-REF[0],loc[1]-REF[1]
    hsv=cv2.cvtColor(img,cv2.COLOR_BGR2HSV)
    hand=((hsv[...,1]<60)&(hsv[...,2]<165)).astype(np.uint8)
    hand=cv2.morphologyEx(hand,cv2.MORPH_OPEN,np.ones((11,11),np.uint8))
    n,lab,st,_=cv2.connectedComponentsWithStats(hand); keep=np.zeros_like(hand)
    for k in range(1,n):
        if st[k,4]>1500: keep[lab==k]=1
    hand=cv2.dilate(keep,np.ones((9,9),np.uint8))>0
    CA=np.zeros(g.shape,np.float32)
    oy,ox=oy0+dy,ox0+dx
    CA[max(oy,0):oy+H,max(ox,0):ox+W]=A[max(-oy,0):,max(-ox,0):][:CA[max(oy,0):oy+H,max(ox,0):ox+W].shape[0],:CA[max(oy,0):oy+H,max(ox,0):ox+W].shape[1]]
    R=(slice(max(ty0+dy-m,0),ty1+dy+m),slice(max(tx0+dx-m,0),tx1+dx+m))
    out=img.astype(np.float32); sub=out[R].copy(); hb=hand[R]
    plate=fit(sub,~hb); a=CA[R][...,None]; new=plate*(1-a)+tc*a
    h,w=sub.shape[:2]
    fe=cv2.copyMakeBorder(np.ones((h-12,w-12),np.float32),6,6,6,6,cv2.BORDER_CONSTANT,value=0); fe=cv2.GaussianBlur(fe,(0,0),3)[...,None]
    bl=sub*(1-fe)+new*fe
    he=cv2.GaussianBlur(hb.astype(np.float32),(0,0),1.5)[...,None]
    sub=bl*(1-he)+sub*he; out[R]=sub
    wgt=min(1.0,(i-S0+1)/4.0)
    out=img.astype(np.float32)*(1-wgt)+out*wgt
    cv2.imwrite(OUT+'/%04d.png'%i,np.clip(out,0,255).astype(np.uint8))
    print(i,round(mx,2),dx,dy)
