Object.assign(C,{blue:0x3a6fd0,locker:0x3a5f9a,gray:0x777a80,conc:0xa8a8a8,hosp:0xe8eef2,win:0x9fc8e8,orange:0xf07a20,black:0x1a1a1a,path:0x9c8b6e,fence:0x8a8a90,mulch:0x8a5a3a,green2:0x48b25b});
const GY=6;
const SH={};const SC={};for(const s of TL.scenes)SC[s.id]=s;const LT=id=>SC[id].lines.map(l=>l.t);
function sceneAt(t){for(const s of TL.scenes)if(t<s.end)return s;return TL.scenes[TL.scenes.length-1]}
let active=null;function look(f,to){camera.position.copy(f);camera.lookAt(to)}
function setCard(html,top,cls='card'){$('cardA').className=cls;$('cardA').style.top=top+'px';$('cardA').innerHTML=html}

// ---------- seated figure with a bendable upper body
function seated(shirt,pants=0x2b3a67,skin=0xd9a77a,hair=0x3a2a1a){const g=new THREE.Group();const up=new THREE.Group();up.position.y=0.75;g.add(up);
 const b=(w,h,d,c,x,y,z,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),fm(c));m.position.set(x,y,z);par.add(m);return m};
 b(.24,.24,.75,pants,-.13,.62,-.37,g);b(.24,.24,.75,pants,.13,.62,-.37,g);b(.24,.6,.24,pants,-.13,.3,-.72,g);b(.24,.6,.24,pants,.13,.3,-.72,g);
 b(.52,.75,.28,shirt,0,.375,0,up);const a1=b(.2,.72,.22,shirt,-.37,.38,0,up),a2=b(.2,.72,.22,shirt,.37,.38,0,up);b(.48,.48,.48,skin,0,1.0,0,up);b(.5,.14,.5,hair,0,1.25,0,up);
 g.userData={up,a1,a2};return g}
function mask(f){const m=new THREE.Mesh(new THREE.BoxGeometry(.42,.2,.06),fm(0xf4f4f4));m.position.set(0,1.68,-.25);f.add(m)}

// ---------- GRID OF TILES
const names=['Dev P','Lucy C','Tyler B','Kayden M','Ava R','Sam T','Maya L','Noah K','Ella S','Owen J','Mia G','Leo W','Zoe H','Eli F','Nora D','Finn A','Ruby O','Max V','Ivy N','Gus E','Lucy C','Cora B','Jack Q','J. Reyes'];
names[1]='Priya S';
const LUCY=20,JR=23;
const LET='HAPPY★BIRTHDAY★LUCY!'.split('');
const roomCols=['#e9c49a','#b9d3e8','#d8c2e0','#c9e0b8','#f0d0a8','#bcc8d8','#e8b8b0','#d0d8c0'];
const skin=['#d9a77a','#8d5a3b','#f1c8a0','#b57e55','#e0b090'];const hair=['#3a2a1a','#111111','#c9a050','#6b3a1a','#222'];
const shirtC=['#d24b4b','#3f7fd6','#48b25b','#e0b030','#9b59d0','#f08a3a','#2fb3b3','#e86aa0'];
function person(g,i,w,h,opt={}){const cx=w/2,by=h;g.fillStyle=shirtC[i%8];g.beginPath();g.roundRect(cx-62,by-70,124,90,30);g.fill();
 g.fillStyle=skin[i%5];g.beginPath();g.arc(cx,by-100,34,0,7);g.fill();g.fillStyle=hair[(i*3)%5];g.beginPath();g.arc(cx,by-112,35,Math.PI,0);g.fill();
 if(opt.wave){g.fillStyle=shirtC[i%8];g.save();g.translate(cx+58,by-60);g.rotate(-0.9+Math.sin(opt.wave*7)*0.5);g.fillRect(-10,-70,20,70);g.fillStyle=skin[i%5];g.beginPath();g.arc(0,-74,13,0,7);g.fill();g.restore()}}
function drawTile(i,state,w=256,h=192,tw=0){const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');
 if(state==='off'||state==='blank'){g.fillStyle=state==='off'?'#050505':'#1c1e22';g.fillRect(0,0,w,h);if(state==='blank'){g.fillStyle='#444';g.beginPath();g.arc(w/2,h/2,30,0,7);g.fill()}}
 else{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,roomCols[i%8]);gr.addColorStop(1,'#6a5a4a');g.fillStyle=gr;g.fillRect(0,0,w,h);
  g.fillStyle='rgba(255,255,255,.25)';g.fillRect(20+(i*37)%150,18,46,58);
  if(state==='april'&&i%4===1){g.fillStyle=['#ff6a8a','#6ab0ff','#ffe14d'][i%3];g.fillRect(150-(i*23)%100,14,60,44)}
  person(g,i,w,h,{wave:tw});
  if(state==='april'&&i%7===3){g.fillStyle='#e08a3a';g.beginPath();g.ellipse(w/2+10,h-18,40,18,0,0,7);g.fill();g.beginPath();g.arc(w/2+48,h-30,14,0,7);g.fill()}
  if(state==='letter'){g.fillStyle='#fffdf2';g.save();g.translate(w/2,h/2+18);g.rotate(((i*7)%5-2)*0.04);g.fillRect(-70,-62,140,124);g.fillStyle=['#e23','#26c','#1a8a3a','#c60','#82c'][i%5];g.font='bold 104px Hand';g.textAlign='center';g.textBaseline='middle';g.fillText(LET[i<20?i:(i===21?'!':'♥')]||'♥',0,6);g.restore()}
  if(state==='cake'){g.fillStyle='#f6c';g.fillRect(w/2-22,h-40,44,26);g.fillStyle='#fff';g.fillRect(w/2-3,h-62,6,22);g.fillStyle='#ffb000';g.beginPath();g.arc(w/2,h-68,7,0,7);g.fill()}
 }
 g.fillStyle='rgba(0,0,0,.55)';g.fillRect(6,h-30,g.measureText?Math.max(90,names[i].length*13+16):100,24);g.fillStyle='#fff';g.font='bold 18px Inter';g.fillText(names[i],14,h-12);
 return c}
const sceneG=new THREE.Scene();sceneG.background=new THREE.Color(0x07080c);sceneG.fog=new THREE.Fog(0x07080c,30,70);
const tiles=[];const texCache={};
function tileTex(i,state){const k=i+':'+state;if(!texCache[k]){const t=new THREE.CanvasTexture(drawTile(i,state));t.colorSpace=THREE.SRGBColorSpace;texCache[k]=t}return texCache[k]}
const gridGroup=new THREE.Group();sceneG.add(gridGroup);
for(let i=0;i<24;i++){const r=Math.floor(i/4),c=i%4;const m=new THREE.Mesh(new THREE.BoxGeometry(4,3,.15),[fm(0x222222),fm(0x222222),fm(0x222222),fm(0x222222),new THREE.MeshBasicMaterial({map:tileTex(i,'off')}),fm(0x222222)]);
 m.position.set((c-1.5)*4.35,(2.5-r)*3.35,0);gridGroup.add(m);const gl=glowSprite('rgba(255,210,150,.25)',7);gl.position.set(m.position.x,m.position.y,-.4);gridGroup.add(gl);tiles.push({m,gl,state:'',z:(rnd()-.5)*1.2})}
const dust=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.Float32BufferAttribute(Array.from({length:900},()=>(rnd()-.5)*60),3)),new THREE.PointsMaterial({color:0x8899bb,size:.08}));sceneG.add(dust);
let jWave=null;
function setTile(i,state,tw){const T=tiles[i];if(state==='wave'){if(!jWave){jWave=new THREE.CanvasTexture(drawTile(i,'normal'));jWave.colorSpace=THREE.SRGBColorSpace}
  const c=drawTile(i,'normal',256,192,tw);jWave.image=c;jWave.needsUpdate=true;T.m.material[4].map=jWave;T.gl.visible=true;return}
 if(T.state!==state){T.m.material[4].map=tileTex(i,state);T.state=state}T.gl.visible=state!=='off'&&state!=='blank'}
function gridShot(t,base,p,opt={}){active=sceneG;tiles.forEach((T,i)=>{T.m.position.z=T.z+Math.sin(t*0.7+i)*0.15});gridGroup.rotation.y=Math.sin(t*0.15)*0.12+(opt.rot||0);
 const from=opt.from||V(0,0,25),to=opt.to||V(0,0,0);look(vl(from,opt.from2||from,ease(p)),vl(to,opt.to2||to,ease(p)))}

// ---------- SCHOOL / PLAYGROUND (day)
const L1=new Layer();const R=60;
for(let x=-R;x<=R;x++)for(let z=-R;z<=R;z++){L1.set(x,GY-1,z,'dirt');const lot=x>14&&x<34&&z>4&&z<24;L1.set(x,GY,z,lot?'road':(Math.abs(x)<3&&z>-6&&z<30)?'path':'grass')}
for(let x=-22;x<=22;x++)for(let z=-28;z<=-12;z++)for(let y=GY+1;y<=GY+8;y++){if(x===-22||x===22||z===-28||z===-12){let tt='brick';if(y%3===0&&(x+z)%3===0&&x>-22&&x<22)tt='win';L1.set(x,y,z,tt)}}
boxFill(L1,-23,GY+9,-29,23,GY+9,-11,'roofG');for(let y=GY+1;y<=GY+3;y++){L1.del(-1,y,-12);L1.del(0,y,-12);L1.del(1,y,-12);L1.set(-1,y,-12,'red');L1.set(1,y,-12,'red')}
for(let x=-30;x<=30;x++){L1.set(x,GY+1,-6,'fence');if(x%3===0)L1.set(x,GY+2,-6,'fence')}
// playground: mulch area, slide
boxFill(L1,-26,GY,2,-8,GY,16,'mulch');boxFill(L1,-12,GY+1,4,-10,GY+4,6,'blue');for(let i=0;i<5;i++)L1.set(-9-i,GY+4-i,5,'red');
for(let i=0;i<40;i++){const x=Math.floor(rnd()*120-60),z=Math.floor(rnd()*120-60);if(Math.abs(x)<36&&z>-34&&z<30)continue;for(let y=1;y<=4;y++)L1.set(x,GY+y,z,'log');boxFill(L1,x-2,GY+4,z-2,x+2,GY+5,z+2,'leaves');boxFill(L1,x-1,GY+6,z-1,x+1,GY+6,z+1,'leaves')}
const sceneS=new THREE.Scene();sceneS.add(L1.build());sceneS.background=new THREE.Color(0x9ccfff);sceneS.fog=new THREE.Fog(0xcfe6ff,60,200);
sceneS.add(new THREE.HemisphereLight(0xd8ecff,0x5a4a3a,1.1));{const d=new THREE.DirectionalLight(0xfff2d8,1.8);d.position.set(40,80,30);sceneS.add(d)}
const banner=new THREE.Mesh(new THREE.PlaneGeometry(9,1.6),new THREE.MeshLambertMaterial({map:canvasTex(768,136,(g,w,h)=>{g.fillStyle='#fff';g.fillRect(0,0,w,h);g.fillStyle='#1c4fa0';g.font='bold 72px Inter';g.textAlign='center';g.fillText('WE MISS YOU, HAWKS!',w/2,96)}),side:THREE.DoubleSide}));
banner.position.set(-4,GY+3.6,-5.4);sceneS.add(banner);
// swings
const swingSet=new THREE.Group();{const p=(x,y,z,w,h,d)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),fm(0x8a8a90));m.position.set(x,y,z);swingSet.add(m)};p(-6,2,0,.25,4,.25);p(6,2,0,.25,4,.25);p(0,4,0,12.2,.25,.25)}
const seats=[];for(const x of [-3.5,0,3.5]){const s=new THREE.Group();const ch=new THREE.Mesh(new THREE.BoxGeometry(.06,3,.06),fm(0x444444));ch.position.y=-1.5;s.add(ch);const st=new THREE.Mesh(new THREE.BoxGeometry(1,.15,.5),fm(0x222222));st.position.y=-3;s.add(st);s.position.set(x,4,0);swingSet.add(s);seats.push(s)}
swingSet.position.set(-17,GY+1,12);sceneS.add(swingSet);
// reunion: teens with signs, car, Jaime
const teens=[];const SIGN='HI★JAIME'.split('');
for(let i=0;i<20;i++){const f=figure(shirts[i%10],[0x2b3a67,0x333333,0x5a4a3a][i%3],[0xd9a77a,0x8d5a3b,0xf1c8a0,0xb57e55][i%4],[0x3a2a1a,0x111111,0xc9a050,0x6b3a1a][i%4]);
 const row=i<8?0:1;const k=row?i-8:i;const x=row?(k-5.5)*1.05:(k-3.5)*1.25,z=row?3.2:5;f.position.set(x,GY+1,z+8);f.rotation.y=0;f.userData.a1.rotation.x=f.userData.a2.rotation.x=-1.2;
 if(i<8){const sg=new THREE.Mesh(new THREE.PlaneGeometry(1.1,1.1),[]);const front=new THREE.MeshLambertMaterial({map:canvasTex(128,128,(g,w,h)=>{g.fillStyle='#fffdf2';g.fillRect(0,0,w,h);g.fillStyle=['#e23','#26c','#1a8a3a','#c60'][i%4];g.font='bold 100px Hand';g.textAlign='center';g.textBaseline='middle';g.fillText(SIGN[i],64,70)})});
  const sgm=new THREE.Mesh(new THREE.BoxGeometry(1.1,1.1,.04),[fm(0xeeeeee),fm(0xeeeeee),fm(0xeeeeee),fm(0xeeeeee),fm(0xeeeeee),front]);sgm.position.set(0,1.6,-.75);f.add(sgm);f.userData.sign=sgm}
 sceneS.add(f);teens.push(f)}
const car=new THREE.Group();{const b=(w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),fm(c));m.position.set(x,y,z);car.add(m)};b(2,1,4.2,0x3a6fd0,0,.8,0);b(1.8,.8,2.2,0x2a4fa0,0,1.6,.2);b(1.7,.6,.05,0x9fc8e8,0,1.65,-.93);for(const [x,z] of [[-1,-1.4],[1,-1.4],[-1,1.4],[1,1.4]])b(.3,.7,.7,0x111111,x,.35,z)}
sceneS.add(car);const jaime=figure(0x2fb3b3,0x333333,0xb57e55,0x111111);sceneS.add(jaime);

// ---------- KITCHEN (Lucy)
function roomScene(w,d,h,wallC,floorC,bg=0){const s=new THREE.Scene();const L=new Layer();boxFill(L,0,0,0,w,0,d,floorC);for(let x=0;x<=w;x++)for(let y=1;y<=h;y++){L.set(x,y,0,wallC);L.set(x,y,d,wallC)}for(let z=0;z<=d;z++)for(let y=1;y<=h;y++){L.set(0,y,z,wallC);L.set(w,y,z,wallC)}s.userData.L=L;s.background=new THREE.Color(bg);return s}
const sceneK=roomScene(12,10,6,'sidY','floor');{const L=sceneK.userData.L;for(const [y,z] of [[3,3],[3,4],[4,3],[4,4]]){L.del(12,y,z);L.set(12,y,z,'win')}sceneK.add(L.build());
 const tb=new THREE.Mesh(new THREE.BoxGeometry(4,.2,3),fm(0xc9a06a));tb.position.set(6,2.2,5);sceneK.add(tb);for(const [x,z] of [[4.2,3.7],[7.8,3.7],[4.2,6.3],[7.8,6.3]]){const l=new THREE.Mesh(new THREE.BoxGeometry(.15,1.4,.15),fm(0x6b4a2a));l.position.set(x,1.4,z);sceneK.add(l)}
 const lap=new THREE.Mesh(new THREE.BoxGeometry(1.3,.85,.06),[fm(0x333333),fm(0x333333),fm(0x333333),fm(0x333333),new THREE.MeshBasicMaterial({map:canvasTex(256,170,(g,w,h)=>{g.fillStyle='#111';g.fillRect(0,0,w,h);for(let i=0;i<12;i++){g.fillStyle=roomCols[i%8];g.fillRect(6+(i%4)*62,6+Math.floor(i/4)*54,58,50)}})}),fm(0x333333)]);
 lap.position.set(6,2.75,3.9);lap.rotation.y=0;sceneK.add(lap);const lb=new THREE.Mesh(new THREE.BoxGeometry(1.3,.06,.9),fm(0x333333));lb.position.set(6,2.33,4.3);sceneK.add(lb);
 const cake=new THREE.Mesh(new THREE.CylinderGeometry(.22,.18,.3,10),fm(0xff77bb));cake.position.set(7.1,2.45,5.2);sceneK.add(cake);const cg=glowSprite('rgba(255,190,80,1)',.9);cg.position.set(7.1,2.85,5.2);sceneK.add(cg);
 sceneK.add(new THREE.HemisphereLight(0xfff0d8,0x554433,1.0));const d=new THREE.DirectionalLight(0xffd8a0,1.8);d.position.set(30,10,5);sceneK.add(d)}
const lucy=seated(0xe86aa0,0x2b3a67,0xf1c8a0,0x111111);lucy.position.set(6,1.0,6.0);lucy.rotation.y=Math.PI;sceneK.add(lucy);
const chairK=new THREE.Mesh(new THREE.BoxGeometry(1,.15,1),fm(0x8a6236));chairK.position.set(6,1.65,6.1);sceneK.add(chairK);

// ---------- TYLER'S ROOM (dark)
const sceneT=roomScene(10,9,6,'wallI','floor');{const L=sceneT.userData.L;sceneT.add(L.build());
 for(let i=0;i<6;i++){const b=new THREE.Mesh(new THREE.PlaneGeometry(2.4,.12),new THREE.MeshBasicMaterial({color:0xffe0b0}));b.position.set(9.45,2.6+i*.32,4.5);b.rotation.y=-Math.PI/2;sceneT.add(b)}
 const dk=new THREE.Mesh(new THREE.BoxGeometry(3,.15,1.4),fm(0x8a6236));dk.position.set(4,2.2,2);sceneT.add(dk);
 const lap=new THREE.Mesh(new THREE.BoxGeometry(1.2,.8,.05),[fm(0x333333),fm(0x333333),fm(0x333333),fm(0x333333),new THREE.MeshBasicMaterial({color:0xbfd8ff}),fm(0x333333)]);lap.position.set(4,2.75,1.5);lap.rotation.y=Math.PI;sceneT.add(lap);
 const lg=glowSprite('rgba(150,190,255,.6)',3);lg.position.set(4,2.8,1.8);sceneT.add(lg);
 sceneT.add(new THREE.HemisphereLight(0x5060a0,0x151515,0.45));const p=new THREE.PointLight(0x9fc0ff,6,7);p.position.set(4,3,2.6);sceneT.add(p);const sl=new THREE.DirectionalLight(0xffd0a0,0.6);sl.position.set(20,6,4);sceneT.add(sl)}
const tyler=seated(0x7a8b99,0x333333,0x8d5a3b,0x111111);tyler.position.set(4,1.0,3.3);sceneT.add(tyler);

// ---------- HALLWAY (middle school)
const sceneH=roomScene(8,40,6,'wallI','floor');{const L=sceneH.userData.L;for(let z=1;z<40;z++)for(let y=1;y<=4;y++){L.set(1,y,z,'locker');L.set(7,y,z,'locker')}sceneH.add(L.build());
 sceneH.add(new THREE.HemisphereLight(0xffffff,0x666666,1.1));for(let z=5;z<40;z+=8){const p=new THREE.PointLight(0xfff4e0,8,12);p.position.set(4,5.5,z);sceneH.add(p)}sceneH.fog=new THREE.Fog(0xcccccc,14,38);sceneH.background=new THREE.Color(0xcccccc)}
const crowdH=[];for(let i=0;i<26;i++){const f=figure(shirts[i%10],[0x2b3a67,0x333333,0x5a4a3a][i%3],[0xd9a77a,0x8d5a3b,0xf1c8a0,0xb57e55][i%4],[0x3a2a1a,0x111111,0xc9a050,0x6b3a1a][i%4],0.95);mask(f);sceneH.add(f);crowdH.push({f,x:2.4+rnd()*3.2,z0:rnd()*40,dir:rnd()<.5?1:-1,sp:.8+rnd()*.6})}
const dev=figure(0x3f7fd6,0x333333,0x8d5a3b,0x111111,0.95);mask(dev);sceneH.add(dev);

// ---------- DEV'S ROOM 2024
const sceneD=roomScene(10,9,6,'sidB','floor');{const L=sceneD.userData.L;sceneD.add(L.build());
 const dk=new THREE.Mesh(new THREE.BoxGeometry(4,.15,1.6),fm(0x6b4a2a));dk.position.set(5,2.2,1.6);sceneD.add(dk);
 const cb=new THREE.Mesh(new THREE.BoxGeometry(3,2,.1),fm(0xb98b5a));cb.position.set(5,4.3,.65);sceneD.add(cb);
 for(let i=0;i<9;i++){const p=new THREE.Mesh(new THREE.PlaneGeometry(.5,.62),new THREE.MeshLambertMaterial({color:i%3?0xffffff:0xfff59a}));p.position.set(3.8+(i%5)*.55,3.7+Math.floor(i/5)*.8+rnd()*.2,.72);p.rotation.z=rnd()*.3-.15;sceneD.add(p)}
 const lap=new THREE.Mesh(new THREE.BoxGeometry(1.3,.85,.05),[fm(0x333333),fm(0x333333),fm(0x333333),fm(0x333333),new THREE.MeshBasicMaterial({color:0xdde8ff}),fm(0x333333)]);lap.position.set(5,2.75,1.3);lap.rotation.y=Math.PI;sceneD.add(lap);
 for(let i=0;i<6;i++){const p=new THREE.Mesh(new THREE.BoxGeometry(.6,.02,.8),fm(0xffffff));p.position.set(3.6+rnd()*.6,2.3+i*.02,1.9);p.rotation.y=rnd()*.4;sceneD.add(p)}
 const lamp=glowSprite('rgba(255,200,120,1)',3);lamp.position.set(6.6,3.4,1.4);sceneD.add(lamp);const lp=new THREE.PointLight(0xffc070,14,9);lp.position.set(6.6,3.4,1.8);sceneD.add(lp);
 sceneD.add(new THREE.HemisphereLight(0xffe0c0,0x332211,0.55))}
const devTeen=seated(0x48b25b,0x333333,0x8d5a3b,0x111111);devTeen.position.set(5,1.0,2.9);sceneD.add(devTeen);

// ---------- HOSPITAL (sunrise)
const LP=new Layer();for(let x=-40;x<=40;x++)for(let z=-40;z<=40;z++){LP.set(x,GY-1,z,'dirt');LP.set(x,GY,z,(Math.abs(z-14)<3)?'road':'grass')}
for(let x=-10;x<=10;x++)for(let z=-10;z<=4;z++)for(let y=GY+1;y<=GY+22;y++)if(x===-10||x===10||z===-10||z===4){LP.set(x,y,z,(y%3===0&&(x+z)%2===0)?'win':'hosp')}
boxFill(LP,-10,GY+23,-10,10,GY+23,4,'conc');
for(let dx=-3;dx<=3;dx++)for(let dz=-3;dz<=3;dz++){}
const HP=[[-2,-2],[-2,-1],[-2,0],[-2,1],[-2,2],[2,-2],[2,-1],[2,0],[2,1],[2,2],[-1,0],[0,0],[1,0]];for(const [a,b] of HP)LP.set(a,GY+24,b-3,'white');boxFill(LP,-5,GY+23,-8,5,GY+23,2,'dark');for(const [a,b] of HP)LP.set(a,GY+23,b-3,'white');
for(let lv=0;lv<5;lv++)for(let x=14;x<=30;x++)for(let z=-10;z<=4;z++){if(lv===0||true){LP.set(x,GY+1+lv*3,z,'conc')}if((x===14||x===30)&&(z%4===0))for(let y=1;y<3;y++)LP.set(x,GY+1+lv*3+y,z,'conc')}
const sceneP=new THREE.Scene();sceneP.add(LP.build());sceneP.background=new THREE.Color(0xf0b890);sceneP.fog=new THREE.Fog(0xf3c8a0,40,160);
sceneP.add(new THREE.HemisphereLight(0xffd8b0,0x4a3a3a,1.0));{const d=new THREE.DirectionalLight(0xffb070,1.8);d.position.set(-60,30,40);sceneP.add(d)}
const sunS=glowSprite('rgba(255,220,150,1)',30);sunS.position.set(-90,30,-60);sceneP.add(sunS);
const heli=new THREE.Group();{const b=(w,h,d,c,x,y,z)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),fm(c));m.position.set(x,y,z);heli.add(m);return m};b(1.6,1.4,3,0xf07a20,0,0,0);b(.3,.3,3,0xf07a20,0,.3,2.8);b(.2,.9,.6,0xf07a20,0,.6,4.2);b(1.4,.7,.05,0x9fc8e8,0,.2,-1.52);b(.15,.2,2.6,0x333333,-.6,-.85,0);b(.15,.2,2.6,0x333333,.6,-.85,0)}
const rotor=new THREE.Group();{const a=new THREE.Mesh(new THREE.BoxGeometry(7,.06,.3),fm(0x222222));const b2=a.clone();b2.rotation.y=Math.PI/2;rotor.add(a,b2)}rotor.position.y=.9;heli.add(rotor);sceneP.add(heli);
// hospital window interior view for Jaime quotes (just the exterior at sunrise)

// ---------- overlays
const ovIds=['cardA','chat','stamp','drawing','search','phone','count'];
function resetOv(){ovIds.forEach(i=>$(i).style.opacity=0);$('dim').style.opacity=0}
const op=(id,v)=>$(id).style.opacity=v;
function chatBox(title,lines,n){$('chat').innerHTML=`<div class="h">${title}</div>`+lines.slice(0,n).map(([w,m,cls])=>`<div class="m ${cls||''}"><b>${w}</b> ${m}</div>`).join('')}
