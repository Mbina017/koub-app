import cv2, numpy as np, glob, os, sys
FR='/tmp/claude-0/s/014759620131/scratchpad/spill/fr'; OUT='/tmp/claude-0/s/014759620131/scratchpad/spill/frp'
os.makedirs(OUT,exist_ok=True)
START=int(sys.argv[1])
ref=cv2.imread('/home/user/koub-app/motion/public/img/cups/ref/0-front.jpg')
rl=cv2.cvtColor(ref,cv2.COLOR_BGR2GRAY).astype(np.float32)
bg=float(np.median(rl[ry0:ry1,rx0:rx1])) if False else None
rx0,rx1,ry0,ry1=427,641,623,857
pad=6
blk=rl[ry0-pad:ry1+pad+1,rx0-pad:rx1+pad+1]
bg=float(np.percentile(blk,50))
alpha=np.clip((blk-bg-10)/(235-bg-10),0,1); alpha[alpha<0.1]=0
tx0,tx1,ty0,ty1=87,253,130,321
sx=(tx1-tx0)/(rx1-rx0); sy=(ty1-ty0)/(ry1-ry0)
W=int(round(alpha.shape[1]*sx)); H=int(round(alpha.shape[0]*sy))
A=cv2.resize(alpha,(W,H),interpolation=cv2.INTER_AREA)
ox=int(round(tx0-pad*sx)); oy=int(round(ty0-pad*sy))
canvasA=np.zeros((450,400),np.float32); canvasA[oy:oy+H,ox:ox+W]=A
m=14; R=(slice(ty0-m,ty1+m),slice(tx0-m,tx1+m))
def plate_of(img):
    sub=img[R].astype(np.float32); h,w=sub.shape[:2]
    band=np.zeros((h,w),bool); b=8; band[:b,:]=band[-b:,:]=band[:,:b]=band[:,-b:]=True
    yy,xx=np.mgrid[0:h,0:w]; yy=yy/h; xx=xx/w
    X=np.stack([np.ones_like(xx),xx,yy,xx*xx,yy*yy,xx*yy],-1)
    out=np.zeros_like(sub)
    for c in range(3):
        coef,*_=np.linalg.lstsq(X[band],sub[...,c][band],rcond=None)
        out[...,c]=X@coef
    noise=np.random.default_rng(0).normal(0,1.6,(h,w,1))
    return out+noise
base=cv2.imread(FR+'/0288.png'); P=plate_of(base)
tc=np.array([226,230,234],np.float32)
files=sorted(glob.glob(FR+'/*.png'))
for i,f in enumerate(files,1):
    img=cv2.imread(f)
    if i<START:
        cv2.imwrite(os.path.join(OUT,os.path.basename(f)),img); continue
    hsv=cv2.cvtColor(img,cv2.COLOR_BGR2HSV)
    hand=(hsv[...,1]<60)&(hsv[...,2]<165)
    hand=cv2.morphologyEx(hand.astype(np.uint8),cv2.MORPH_OPEN,np.ones((11,11),np.uint8))
    n,lab,st,_=cv2.connectedComponentsWithStats(hand)
    keep=np.zeros_like(hand)
    for k in range(1,n):
        if st[k,4]>1500: keep[lab==k]=1
    hand=cv2.dilate(keep,np.ones((9,9),np.uint8))>0
    out=img.astype(np.float32)
    sub=out[R]; Pl=P.copy()
    # match current lighting by border mean
    h,w=sub.shape[:2]; band=np.zeros((h,w),bool); band[:6,:]=band[-6:,:]=band[:,:6]=band[:,-6:]=True
    hb=hand[R]
    ok=band&~hb
    if ok.sum()>50: Pl+= (sub[ok].mean(0)-base[R].astype(np.float32)[ok].mean(0))
    a=canvasA[R][...,None]
    newsub=Pl*(1-a)+tc*a
    fe=np.ones((h,w),np.float32); fe=cv2.copyMakeBorder(np.ones((h-12,w-12),np.float32),6,6,6,6,cv2.BORDER_CONSTANT,value=0); fe=cv2.GaussianBlur(fe,(0,0),3)[...,None]
    blend=sub*(1-fe)+newsub*fe
    sub[~hb]=blend[~hb]
    out[R]=sub
    wgt=min(1.0,(i-START+1)/5.0)
    out=img.astype(np.float32)*(1-wgt)+out*wgt
    cv2.imwrite(os.path.join(OUT,os.path.basename(f)),np.clip(out,0,255).astype(np.uint8))
print('ok',W,H,ox,oy,bg)
