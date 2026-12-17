import subprocess, json, wave, sys, os
sys.path.insert(0,'.')
from scenes import SCENES
P=os.environ.get('PIPER','piper')
M=os.environ.get('VOICE','en-us-ryan-high.onnx')
out={}
for s in SCENES:
  for i,l in enumerate(s['lines']):
    f=f"vo/{s['id']}_{i}.wav"
    subprocess.run([P,'-m',M,'-f',f,'--length_scale','1.08','--sentence_silence','0.35'],input=l.encode(),capture_output=True,check=True)
    w=wave.open(f); out[f]=w.getnframes()/w.getframerate()
json.dump(out,open('vo/durs.json','w'),indent=1)
print(sum(out.values()))
