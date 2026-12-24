import cv2, numpy as np, glob, os
D='/tmp/claude-0/s/014759620131/scratchpad/spill/'
FL=D+'fl'; OUT=D+'flp'; os.makedirs(OUT,exist_ok=True)
ref=cv2.imread('/home/user/koub-app/motion/public/img/cups/ref/0-front.jpg',0).astype(np.float32)
rx0,rx1,ry0,ry1=427,641,623,857; pad=6
blk=ref[ry0-pad:ry1+pad+1,rx0-pad:rx1+pad+1]
bg=float(np.percentile(blk,50)); alpha=np.clip((blk-bg-10)/(235-bg-10),0,1); alpha[alpha<0.1]=0
alpha=np.rot90(alpha,1).copy()  # text 'up' points left
# target bbox (crop coords: crop origin 300,1050)
tx0,tx1,ty0,ty1=452-300,642-300,1172-1050,1388-1050
# rotated: width corresponds to ref height, height to ref width
sx=(tx1-tx0)/(ry1-ry0); sy=(ty1-ty0)/(rx1-rx0)
W=int(round(alpha.shape[1]*sx)); H=int(round(alpha.shape[0]*sy))
A=cv2.resize(alpha,(W,H),interpolation=cv2.INTER_AREA)
ox=int(round(tx0-pad*sx)); oy=int(round(ty0-pad*sy))
CA=np.zeros((450,500),np.float32); CA[oy:oy+H,ox:ox+W]=A
m=16; R=(slice(ty0-m,ty1+m),slice(tx0-m,tx1+m))
tc=np.array([214,218,222],np.float32)
def fit(sub,valid):
    h,w=sub.shape[:2]; band=np.zeros((h,w),bool); b=8
    band[:b,:]=band[-b:,:]=band[:,:b]=band[:,-b:]=True; band&=valid
    yy,xx=np.mgrid[0:h,0:w]; yy=yy/h; xx=xx/w
    X=np.stack([np.ones_like(xx),xx,yy,xx*xx,yy*yy,xx*yy],-1); out=np.zeros_like(sub)
    for c in range(3):
        coef,*_=np.linalg.lstsq(X[band],sub[...,c][band],rcond=None); out[...,c]=X@coef
    return out+np.random.default_rng(1).normal(0,1.6,(h,w,1))
END=81; FADE0=75
for i,f in enumerate(sorted(glob.glob(FL+'/*.png')),1):
    img=cv2.imread(f)
    if i>END: break
    hsv=cv2.cvtColor(img,cv2.COLOR_BGR2HSV); H_,S,V=[hsv[...,k].astype(int) for k in range(3)]
    coffee=(S>135)&(H_<30)
    coffee=cv2.morphologyEx(coffee.astype(np.uint8),cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    n2,lab2,st2,_=cv2.connectedComponentsWithStats(coffee); ck=np.zeros_like(coffee)
    for k in range(1,n2):
        if st2[k,4]>400: ck[lab2==k]=1
    coffee=cv2.dilate(ck,np.ones((3,3),np.uint8))>0
    hand=(S<60)&(V<165); hand=cv2.morphologyEx(hand.astype(np.uint8),cv2.MORPH_OPEN,np.ones((11,11),np.uint8))
    n,lab,st,_=cv2.connectedComponentsWithStats(hand); keep=np.zeros_like(hand)
    for k in range(1,n):
        if st[k,4]>1500: keep[lab==k]=1
    hand=cv2.dilate(keep,np.ones((9,9),np.uint8))>0
    protect=coffee|hand
    out=img.astype(np.float32); sub=out[R].copy(); pr=protect[R]
    plate=fit(sub,~pr)
    a=CA[R][...,None]; new=plate*(1-a)+tc*a
    h,w=sub.shape[:2]
    fe=cv2.copyMakeBorder(np.ones((h-20,w-20),np.float32),10,10,10,10,cv2.BORDER_CONSTANT,value=0); fe=cv2.GaussianBlur(fe,(0,0),5)[...,None]
    bl=sub*(1-fe)+new*fe
    pe=cv2.GaussianBlur(pr.astype(np.float32),(0,0),1.5)[...,None]
    sub=bl*(1-pe)+sub*pe
    out[R]=sub
    wgt=1.0 if i<FADE0 else max(0.0,(END-i)/(END-FADE0))
    out=img.astype(np.float32)*(1-wgt)+out*wgt
    cv2.imwrite(os.path.join(OUT,os.path.basename(f)),np.clip(out,0,255).astype(np.uint8))
print('ok',W,H,ox,oy)
