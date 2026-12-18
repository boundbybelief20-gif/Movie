import json, sys
sys.path.insert(0,'.')
from scenes import SCENES
d=json.load(open('vo/durs.json'))
HEAD={'hook':1.6,'reunion':0.4}
TAIL={'hook':1.0,'tyler':1.4,'hospital':1.2,'reunion':1.6,'end':12.0}
EXTRA={('hook',0):0.9,('hook',1):1.2,('hook',2):0.6,('birthday',0):0.6,('birthday',1):2.2,('tyler',0):0.8,('tyler',1):2.6,('nobody',1):0.8,('dev',1):0.6,('dev',2):0.6,('hospital',0):1.6,('jaime',0):1.0,('jaime',1):0.6,('jaime',2):0.8,('reunion',0):1.0,('reunion',1):2.4}
GAP=0.5
t=0; tl=[]
for s in SCENES:
  st=t; t+=HEAD.get(s['id'],0.5); lines=[]
  for i,l in enumerate(s['lines']):
    f=f"vo/{s['id']}_{i}.wav"; dur=d[f]
    cap=s.get('captions',{}).get(i,l)
    lines.append(dict(t=round(t,3),dur=round(dur,3),file=f,text=l,caption=cap))
    t+=dur+GAP+EXTRA.get((s['id'],i),0)
  t+=TAIL.get(s['id'],0.6)
  tl.append(dict(id=s['id'],start=round(st,3),end=round(t,3),lines=lines))
json.dump(dict(total=round(t,3),scenes=tl),open('timeline.json','w'),indent=1)
for s in tl: print(s['id'],s['start'],s['end'])
print('TOTAL',t)
