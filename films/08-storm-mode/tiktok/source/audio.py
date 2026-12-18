import json, wave, numpy as np
TL=json.load(open('timeline.json')); SR=44100; N=int((TL['total']+0.5)*SR)
vo=np.zeros(N)
def rd(f):
    w=wave.open(f); sr=w.getframerate(); x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768.0
    t=np.arange(int(len(x)*SR/sr))/SR; return np.interp(t,np.arange(len(x))/sr,x)
for s in TL['scenes']:
    for l in s['lines']:
        x=rd(l['file']); i=int(l['t']*SR); vo[i:i+len(x)]+=x[:N-i]
vo/= max(1e-6,np.abs(vo).max()); vo*=0.85
t=np.arange(N)/SR
# pad: chords
def hz(m): return 440*2**((m-69)/12)
prog=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]]  # Am F C G
pad=np.zeros(N); L=6.0
for k in range(int(N/SR/L)+1):
    ch=prog[k%4]; a=int(k*L*SR); b=min(N,int((k+1)*L*SR+1.5*SR)); tt=np.arange(b-a)/SR
    env=np.minimum(1,tt/1.5)*np.minimum(1,np.maximum(0,(L+1.5-tt)/1.5))
    for m in ch+[ch[0]-12]:
        f=hz(m); pad[a:b]+=env*(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*2*f*tt+0.3)+0.15*np.sin(2*np.pi*f*1.003*tt))
# soft plucks (music-box) every 1.5s on chord tones
pl=np.zeros(N); rng=np.random.default_rng(3)
for k in range(int(N/SR/1.5)):
    ch=prog[int(k*1.5/L)%4]; m=ch[rng.integers(3)]+12; a=int(k*1.5*SR); n=min(N-a,int(2.5*SR)); tt=np.arange(n)/SR
    pl[a:a+n]+=np.exp(-tt*2.2)*np.sin(2*np.pi*hz(m)*tt)*(rng.random()*0.5+0.5)
mus=pad/np.abs(pad).max()*0.16+pl/np.abs(pl).max()*0.10
# duck under VO
envv=np.convolve(np.abs(vo),np.ones(4410)/4410,'same'); duck=1-0.55*np.clip(envv*12,0,1)
endS=[s for s in TL['scenes'] if s['id']=='siren'][0]['lines'][1]['t']-3
swell=1+1.6*np.clip((t-endS-1.5)/3,0,1)*np.clip((endS+10.5-t)/2,0,1)
mus*=duck*swell
mus*=np.clip(t/2,0,1)*np.clip((TL['total']-t)/1.5,0,1)
KS=[sc for sc in TL['scenes'] if sc['id']=='kitchen'][0]['start']
mus*=0.25+0.75*np.clip((t-KS)/3,0,1)
# thunder
def LT(i): return [x['t'] for x in [sc for sc in TL['scenes'] if sc['id']==i][0]['lines']]
sid={sc['id']:sc for sc in TL['scenes']}
rng2=np.random.default_rng(5)
for at in [LT('hook')[3]+0.4, sid['town']['start']+3.5, LT('timeline')[0]+3.2, sid['tornado']['start']+2.2]:
    a0=int(at*SR); n=int(3.5*SR); nz=rng2.standard_normal(n); k=np.ones(400)/400
    nz=np.convolve(np.convolve(nz,k,'same'),k,'same'); tt=np.arange(n)/SR
    mus[a0:a0+n]+=0.9*nz/np.abs(nz).max()*np.exp(-tt*1.3)*np.minimum(1,tt/0.05)
# siren wind-up
st=LT('siren')[1]+0.5; a0=int(st*SR); n=int(7*SR); tt=np.arange(n)/SR
fr=420+380*np.clip(tt/2.5,0,1)+18*np.sin(2*np.pi*5*tt); ph=2*np.pi*np.cumsum(fr)/SR
mus[a0:a0+n]+=0.16*np.sin(ph)*np.clip(tt/1.0,0,1)*np.clip((7-tt)/2,0,1)
out=vo+mus; out/=max(1,np.abs(out).max()/0.95)
w=wave.open('mix.wav','w'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
print('ok',N/SR)
