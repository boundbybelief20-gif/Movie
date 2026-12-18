import sys, json, re, os, soundfile as sf, numpy as np
from kokoro_onnx import Kokoro
d=sys.argv[1]; voice=sys.argv[2] if len(sys.argv)>2 else 'af_heart'; speed=float(sys.argv[3]) if len(sys.argv)>3 else 0.95
sys.path.insert(0,d); from scenes import SCENES
K=Kokoro(os.environ.get('KOKORO_MODEL','kokoro-v1.0.onnx'),os.environ.get('KOKORO_VOICES','voices-v1.0.bin'))
REP=[('4:12','four twelve'),('3:58','three fifty-eight'),('4:03','four oh three'),('4:09','four oh nine'),('9 p.m.','nine p m'),('10:15','ten fifteen'),('2:00','two'),('1:00','one o\'clock'),("J.'s","Jay's"),('J. ','Jay '),('J.','Jay.')]
out={}
for s in SCENES:
  for i,l in enumerate(s['lines']):
    t=l
    for a,b in REP: t=t.replace(a,b)
    a,sr=K.create(t,voice=voice,speed=speed,lang='en-us')
    a=np.concatenate([a,np.zeros(int(sr*0.15))])
    f=f"vo/{s['id']}_{i}.wav"; sf.write(os.path.join(d,f),a,sr,subtype='PCM_16'); out[f]=len(a)/sr
json.dump(out,open(os.path.join(d,'vo/durs.json'),'w'),indent=1); print(d,sum(out.values()))
