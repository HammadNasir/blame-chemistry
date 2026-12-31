"""Voices an episode and works out when each word is said.

    python voice.py ../episodes/ep002      script.json -> voice.wav + timeline.json

Uses Kokoro (open source, runs on this PC, no account). Voice files live in engine/models.
"""
import json, re, sys
from pathlib import Path
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from scipy.signal import resample_poly

here = Path(__file__).resolve().parent
ep = Path(sys.argv[1]).resolve()
S = json.loads((ep / "script.json").read_text(encoding="utf-8"))
kk = Kokoro(str(here / "models/kokoro-v1.0.onnx"), str(here / "models/voices-v1.0.bin"))
SR = 48000
L = [(l["id"], l["say"], l["show"]) for l in S["lines"]]
if L[-1][0] != "end": sys.exit("ERROR: the last line must have the id 'end'")
for i, say, show in L:
    if show.count("*") % 2: sys.exit(f"ERROR: line {i} has an odd number of * marks")
gap = lambda n: 0 if n == 0 else (.42 if L[n][0][0] != L[n - 1][0][0] else .14)   # a longer breath when the scene letter changes
t=.15;clips={};parts=[];words=[]
for n_,(i,dev,rom) in enumerate(L):
    a,r0=kk.create(dev,voice=S.get('voice','af_heart'),speed=S.get('speed',1.08),lang='en-us');a=resample_poly(a,SR//r0,1);a=a/np.sqrt(np.mean(a[np.abs(a)>.01]**2))*.12
    e=np.convolve(np.abs(a),np.ones(480)/480,'same');k=np.where(e>.008)[0]
    a=a[max(0,k[0]-800):k[-1]+2800].copy();f=np.linspace(1,0,1800);a[-1800:]*=f
    t+=gap(n_);d=len(a)/SR;clips[i]=[round(t,3),round(t+d,3)];parts.append((t,a))
    # silences inside clip anchor chunk groups ending with punctuation
    e=np.convolve(np.abs(a),np.ones(960)/960,'same')<.008
    sil=[];s=None
    for n,q in enumerate(e):
        if q and s is None:s=n
        if not q and s is not None:
            if n-s>.09*SR and s>.2*SR:sil.append((s/SR,n/SR))
            s=None
    chunks=[];hl=False
    for c in rom.split('|'):
        ws=[]
        for w in c.split():
            st=w.startswith('*');en=w.rstrip('.,!?:').endswith('*') or w.endswith('*')
            if st:hl=True
            ws.append([w.replace('*',''),hl])
            if en:hl=False
        chunks.append(ws)
    phr=[[]]
    for ci,c in enumerate(chunks):
        for w in c:
            phr[-1].append((ci,w[0],w[1]))
            if re.search(r'[,.?!]$',w[0]) and (ci,w)!=(len(chunks)-1,c[-1]):phr.append([])
    phr=[p for p in phr if p]
    # naive boundaries, snapped to nearest silence
    tot=sum(len(w[1])+1 for p in phr for w in p);acc=0;b=[(0,0)]
    for p in phr[:-1]:
        acc+=sum(len(w[1])+1 for w in p);x=acc/tot*d
        c=min(sil,key=lambda s:abs((s[0]+s[1])/2-x),default=None)
        b.append(c if c and abs((c[0]+c[1])/2-x)<.7 and c[0]>b[-1][1] else (x,x))
    b.append((d,d));out=[[] for _ in chunks]
    for j,p in enumerate(phr):
        s,en=b[j][1],b[j+1][0];n=sum(len(w[1])+1 for w in p);x=s
        for ci,w,h in p:
            out[ci].append([w,h,round(t+x,3)]);x+=(len(w)+1)/n*(en-s)
    words+=[o for o in out if o]
    print(i,clips[i],len(sil),[ (o[0][0],o[0][2]) for o in out]);t+=d
total=round(t+1.3,2)
v=np.zeros(int(total*SR)+1)
for s,a in parts:n=int(s*SR);v[n:n+len(a)]+=a
sf.write(ep/'voice.wav',v,SR)
(ep/'timeline.json').write_text(json.dumps(dict(clips=clips,chunks=words,total=total)),encoding='utf-8')
print('total',total,'s')
if not 25<=total<=59: print('WARNING: aim for 30-55 seconds')
