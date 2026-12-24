import cv2, numpy as np, json, os, sys
D='/tmp/claude-0/s/014759620131/scratchpad/spill/'; OUT=D+'fullp3'; os.makedirs(OUT,exist_ok=True)
poses={int(k):v for k,v in json.load(open(D+'poses.json')).items()}
N=len(os.listdir(D+'full'))
# smooth poses: static lying 1..80 -> median; static upright >=118 -> pose 126
arr=np.array([poses[n][:4] for n in range(1,127)])
lyM=np.median(arr[0:80],0); upM=np.median(arr[117:126],0)
from scipy.ndimage import gaussian_filter1d
F=json.load(open(D+'poses_fine.json'))
seq=np.array([lyM]*40+[F[str(n)][:4] for n in range(81,118)]+[upM]*40,np.float64)
sm=seq.copy()
for j,sg in enumerate([1.6,3.0,1.4,1.4]): sm[:,j]=gaussian_filter1d(seq[:,j],sg,mode='nearest')
def pose(n):
    if n<=78: return lyM
    if n>=121: return upM
    return sm[40+(n-81)]
A=np.load('/tmp/claude-0/s/014759620131/scratchpad/sleeve/design_alpha.npy')
# design text block (origin 4500,950 crop): x147..772 y83..815 ; frame200 bbox x467..633 y1080..1271
dx0,dx1,dy0,dy1=147,772,83,815; fx0,fx1,fy0,fy1=467,633,1080,1271
sx=(fx1-fx0)/(dx1-dx0); sy=(fy1-fy0)/(dy1-dy0)
# keep only text block region of design alpha
At=np.zeros_like(A); At[dy0-20:dy1+20,dx0-20:dx1+20]=A[dy0-20:dy1+20,dx0-20:dx1+20]
# pre-scale design by 2x frame scale for quality
k=2.0
As=cv2.resize(At,None,fx=sx*k,fy=sy*k,interpolation=cv2.INTER_AREA)
# As pixel (u,v) -> frame200: x=fx0+(u/k - dx0*sx), y=fy0+(v/k - dy0*sy)
B=np.array([[1/k,0,fx0-dx0*sx],[0,1/k,fy0-dy0*sy],[0,0,1]])
# KOUB layer
kx0,kx1,ky0,ky1=242,656,1479,1590; gx0,gx1,gy0,gy1=498,590,1372,1402
ksx=(gx1-gx0)/(kx1-kx0); ksy=(gy1-gy0)/(ky1-ky0)
Ak=np.zeros_like(A); Ak[ky0-15:ky1+15,kx0-15:kx1+15]=A[ky0-15:ky1+15,kx0-15:kx1+15]
Aks=cv2.resize(Ak,None,fx=ksx*k,fy=ksy*k,interpolation=cv2.INTER_AREA)
Bk=np.array([[1/k,0,gx0-kx0*ksx],[0,1/k,gy0-ky0*ksy],[0,0,1]])
kcorn=np.array([[gx0-12,gy0-10,1],[gx1+12,gy0-10,1],[gx1+12,gy1+10,1],[gx0-12,gy1+10,1]]).T
c_ref=upM[2:4]
def P(n):
    a,s,px,py=pose(n)
    M=cv2.getRotationMatrix2D((float(c_ref[0]),float(c_ref[1])),float(a),float(s))
    M=np.vstack([M,[0,0,1]]); M[0,2]+=px-c_ref[0]; M[1,2]+=py-c_ref[1]
    return M
corners=np.array([[fx0-110,fy0-90,1],[fx1+110,fy0-90,1],[fx1+110,fy1+60,1],[fx0-110,fy1+60,1]]).T
for n in range(1,N+1):
    img=cv2.imread(D+'full/%04d.png'%n)
    M=P(n); MA=(M@B)[:2]
    a=cv2.warpAffine(As,MA,(1080,1920),flags=cv2.INTER_LINEAR)
    a=np.maximum(a,cv2.warpAffine(Aks,(M@Bk)[:2],(1080,1920),flags=cv2.INTER_LINEAR))
    reg=np.zeros((1920,1080),np.uint8)
    cv2.fillConvexPoly(reg,(M@corners)[:2].T.astype(np.int32),1)
    cv2.fillConvexPoly(reg,(M@kcorn)[:2].T.astype(np.int32),1)
    hsv=cv2.cvtColor(img,cv2.COLOR_BGR2HSV); H_,S,V=[hsv[...,i].astype(int) for i in range(3)]
    hand=((((H_>=70)&(H_<=140)&(V<150))|(V<32))).astype(np.uint8)
    hand=cv2.morphologyEx(hand,cv2.MORPH_OPEN,np.ones((5,5),np.uint8))
    hand=cv2.morphologyEx(hand,cv2.MORPH_CLOSE,np.ones((7,7),np.uint8))
    nn,lab,st,_=cv2.connectedComponentsWithStats(hand); hk=np.zeros_like(hand)
    for i in range(1,nn):
        if st[i,4]>1500: hk[lab==i]=1
    hand=cv2.dilate(hk,np.ones((3,3),np.uint8))
    cof=((S>135)&(H_<30)).astype(np.uint8); cof=cv2.morphologyEx(cof,cv2.MORPH_OPEN,np.ones((3,3),np.uint8))
    nn,lab,st,_=cv2.connectedComponentsWithStats(cof); ck=np.zeros_like(cof)
    for i in range(1,nn):
        if st[i,4]>400: ck[lab==i]=1
    cof=cv2.dilate(ck,np.ones((3,3),np.uint8))
    if n>95: cof[:]=0
    prot=((hand|cof)>0)
    L=cv2.cvtColor(img,cv2.COLOR_BGR2GRAY).astype(np.float32)
    med=cv2.medianBlur(img,41); ml=cv2.cvtColor(med,cv2.COLOR_BGR2GRAY).astype(np.float32)
    brown=((H_>=3)&(H_<=28)&(S>35)&(S<190)&(V>35)&(V<175)).astype(np.uint8)
    brown=cv2.morphologyEx(brown,cv2.MORPH_CLOSE,np.ones((25,25),np.uint8))
    brown=cv2.erode(brown,np.ones((9,9),np.uint8))
    reg=reg&brown
    old=((L>ml+9)&(reg>0)&~prot).astype(np.uint8)
    strokes=img[old>0]
    tc=np.percentile(strokes,92,axis=0).astype(np.float32) if len(strokes)>200 else np.array([226,230,234],np.float32)
    tc=np.maximum(tc,180)
    oldd=cv2.dilate(old,np.ones((11,11),np.uint8))&(~prot).astype(np.uint8)
    clean=cv2.inpaint(img,oldd,7,cv2.INPAINT_TELEA).astype(np.float32)
    aa=(a*(~prot))[...,None]
    pe=cv2.GaussianBlur(prot.astype(np.float32),(0,0),0.8)
    aa=a[...,None]*(1-pe[...,None])
    out=clean*(1-aa)+tc*aa
    # restore protected pixels
    pp=pe[...,None]*(reg[...,None]>0)
    out=out*(1-pp)+img.astype(np.float32)*pp
    cv2.imwrite(OUT+'/%04d.png'%n,np.clip(out,0,255).astype(np.uint8))
print('done')
