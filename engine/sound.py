"""Music and sound effects, all made in code (nothing is sampled, so there is nothing to license).

    python sound.py ../episodes/ep002      voice.wav + timeline.json + cues.json -> mix.wav + mix.m4a
"""
import json, sys
from pathlib import Path
import numpy as np, soundfile as sf
from scipy.signal import butter, sosfilt
ep=Path(sys.argv[1]).resolve()
SR=48000;D=json.loads((ep/'timeline.json').read_text());Q=json.loads((ep/'cues.json').read_text());c=D['clips'];T=D['total'];N=int(T*SR)
rng=np.random.default_rng(3)
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],'band',fs=SR,output='sos'),x)
def add(b,t,x,g=1):
    n=int(t*SR);
    if n<0 or n>=len(b):return
    m=min(len(x),len(b)-n);b[n:n+m]+=x[:m]*g
tt=lambda d:np.arange(int(d*SR))/SR
def pluck(f,d=.5):t=tt(d);return (np.sin(2*np.pi*f*t)+.45*np.sin(2*np.pi*3.93*f*t)*np.exp(-t*30)+.2*np.sin(2*np.pi*2*f*t))*np.exp(-t*8)*np.minimum(1,t*400)
def dha():t=tt(.4);return np.sin(2*np.pi*(78*t+ 3.2*(1-np.exp(-t*22))))*np.exp(-t*9)
def na():t=tt(.14);return (np.sin(2*np.pi*410*t)+.6*np.sin(2*np.pi*828*t))*np.exp(-t*38)+.25*bp(rng.normal(size=len(t)),1500,5000)*np.exp(-t*90)
def shk():t=tt(.07);return bp(rng.normal(size=len(t)),5000,11000)*np.exp(-t*60)
m=np.zeros(N);beat=60/124
sc=[0,2,4,7,9,12,14,16];root=293.66
mel=[0,None,4,3,2,None,3,None, 1,None,3,2,1,None,0,None, 0,None,4,5,4,None,3,None, 2,3,2,1,0,None,None,None]
bass=[0,0,-3,-5]
i=0;t=0
while t<T:
    s=i%16;b=i//16
    if s in(0,6,10):add(m,t,dha(),.8)
    if s in(3,4,8,11,12,14):add(m,t,na(),.22 if s%4 else .32)
    if s%2==0:add(m,t,shk(),.10)
    k=mel[i//2%32] if i%2==0 else None
    if k is not None:add(m,t,pluck(root*2**(sc[k]/12)),.26);add(m,t+.012,pluck(root*2*2**(sc[k]/12),.3),.07)
    if s%8==0:add(m,t,pluck(root/2*2**(bass[b%4]/12),.9),.3)
    i+=1;t+=beat/4
drop=Q['starts'][1]
def kick():t=tt(.28);return np.sin(2*np.pi*(52*t+7*(1-np.exp(-t*38))))*np.exp(-t*13)
def clap():t=tt(.16);return bp(rng.normal(size=len(t)),1100,4200)*np.exp(-t*32)
# hook runs on a light groove, then the beat drops as the answer starts; last scene lifts again
lvl=np.where(np.arange(N)/SR<drop,.55,1.0);lvl=np.convolve(lvl,np.ones(2400)/2400,'same');m*=lvl
q=drop;n=0
while q<T-1.2:
    add(m,q,kick(),.95)
    if n%2:add(m,q,clap(),.75)
    add(m,q+beat/2,shk(),.32)
    if n%8==7:
        for z in range(4):add(m,q+z*beat/4,na(),.35+.1*z)
    q+=beat;n+=1
fx=np.zeros(N)
def riser(d=1.0):t=tt(d);return (bp(rng.normal(size=len(t)),900,6500)*.6+.5*np.sin(2*np.pi*(260*t+240*t*t/d)))*(t/d)**2.2
def hit():t=tt(.7);return np.sin(2*np.pi*(46*t+6*(1-np.exp(-t*20))))*np.exp(-t*6)+.3*bp(rng.normal(size=len(t)),2500,9000)*np.exp(-t*8)
def chop():t=tt(.16);return bp(rng.normal(size=len(t)),900,6000)*np.exp(-t*55)+.9*np.sin(2*np.pi*150*t)*np.exp(-t*35)
def whoosh(d=.5):
    t=tt(d);x=rng.normal(size=len(t));e=np.sin(np.pi*t/d)**2;a=bp(x,400,1400);b=bp(x,1500,5000);k=t/d;return (a*(1-k)+b*k)*e
def pop(f=520):t=tt(.12);return np.sin(2*np.pi*(f*t+f*3*t*t))*np.exp(-t*30)
def ding():t=tt(1.1);return sum(np.sin(2*np.pi*f*t)*a for f,a in((1318,1),(2637,.4),(3951,.2)))*np.exp(-t*5)
def crash():t=tt(.5);return bp(rng.normal(size=len(t)),200,3500)*np.exp(-t*9)
def spray():t=tt(1.1);return bp(rng.normal(size=len(t)),2500,9000)*np.exp(-t*3.5)*np.minimum(1,t*60)
def bell():t=tt(.9);return sum(np.sin(2*np.pi*f*t) for f in(1750,2210,3300))/3*np.exp(-t*2)*(.5+.5*np.sign(np.sin(2*np.pi*13*t)))
def blip(f0=1100):t=tt(.18);return np.sin(2*np.pi*(f0*t-1800*t*t))*np.exp(-t*20)

FX=dict(chop=chop,whoosh=whoosh,pop=pop,ding=ding,crash=crash,spray=spray,bell=bell,blip=blip,riser=riser,hit=hit)
for z in Q['starts'][1:]:add(fx,z-.04,whoosh(),.38)
add(fx,drop-1.0,riser(),.3);add(fx,drop,hit(),.7)
z=Q['starts'][-1];add(fx,z-.6,riser(.6),.22);add(fx,z,hit(),.5)
fo=next((x[2] for ch in D['chunks'] for x in ch if x[2]>=c['end'][0] and 'follow' in x[0].lower()),c['end'][0]+1)+.5
add(fx,fo,pop(600),.4);add(fx,fo+.05,ding(),.14)
for e in Q['fx']:
    if e[1] not in FX:raise SystemExit(f'ERROR: unknown sound {e[1]}. Known: {", ".join(FX)}')
    add(fx,e[0],FX[e[1]](*e[3:4]),e[2])
v,_=sf.read(ep/'voice.wav');v=v[:N];v=np.pad(v,(0,N-len(v)))
v=sosfilt(butter(2,85,'high',fs=SR,output='sos'),v)
v=v+.35*sosfilt(butter(1,3000,'high',fs=SR,output='sos'),v)
e=np.sqrt(np.convolve(v*v,np.ones(960)/960,'same'))+1e-5;th=.06;gn=np.where(e>th,(th/e)**.45,1);gn=np.convolve(gn,np.ones(480)/480,'same');v=v*gn
v/=np.abs(v).max();v=np.tanh(v*1.7)/np.tanh(1.7)*.8
env=np.convolve(np.abs(v),np.ones(4800)/4800,'same');k=np.clip(env/.05,0,1);k=np.convolve(k,np.ones(9600)/9600,'same')
m/=np.abs(m).max();mus=m*(.34-.2*k)
fade=np.ones(N);n=int(.9*SR);fade[-n:]=np.linspace(1,0,n)**1.3
mix=v+mus*fade+fx*.55*(1-.35*k)*fade
sf.write(ep/'mix.wav',np.stack([mix,mix],1)*.8,SR)

import subprocess
subprocess.run(['ffmpeg','-y','-loglevel','error','-i',str(ep/'mix.wav'),'-c:a','aac','-b:a','256k',str(ep/'mix.m4a')],check=True)   # small copy for the repository
print('mix.wav and mix.m4a written')
