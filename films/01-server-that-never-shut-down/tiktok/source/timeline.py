import json, sys
sys.path.insert(0,'.')
from scenes import SCENES
d=json.load(open('vo/durs.json'))
HEAD={'hook':0.3,'reunion':0.4,'hut':0.8}
TAIL={'hook':0.8,'signs':1.6,'beds':2.2,'reunion':1.8,'end':13.0,'desk':1.6}
EXTRA={('menu',1):1.2,('menu',2):1.0,('hut',1):0.8,('hut',2):1.4,('logs',3):0.6,('signs',1):1.0,('signs',3):1.4,('signs',6):0.8,('beds',1):0.8,('reunion',1):0.8,('reunion',2):1.2,('city',2):0.4}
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
