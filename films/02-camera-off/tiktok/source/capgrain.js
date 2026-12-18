// captions
const capChunks=[];for(const s of TL.scenes)for(const l of s.lines){const words=l.caption.split(/\s+/);const chunks=[];let cur=[];
 for(const w of words){cur.push(w);const len=cur.join(' ').length;if(len>22||/[.?!,]$/.test(w)&&len>10){chunks.push(cur.join(' '));cur=[]}}if(cur.length)chunks.push(cur.join(' '));
 const tot=chunks.reduce((a,c)=>a+c.length+4,0);let t=l.t;for(const c of chunks){const d=(c.length+4)/tot*l.dur;capChunks.push([t,t+d,c]);t+=d}}
function caption(t){let txt='';for(const [a,b,c] of capChunks)if(t>=a&&t<b+0.25)txt=c;$('cap').textContent=txt}
const gc=$('grain').getContext('2d');function grain(f){const id=gc.createImageData(540,960);let s=f*9301+49297;for(let i=0;i<id.data.length;i+=4){s=(s*1103515245+12345)&0x7fffffff;const v=(s>>16)&255;id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=255}gc.putImageData(id,0,0)}
