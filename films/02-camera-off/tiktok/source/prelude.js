import * as THREE from 'three';
const TL = await (await fetch('timeline.json')).json();
await document.fonts.load('52px VT'); await document.fonts.load('40px Hand'); await document.fonts.load('900 66px Inter'); await document.fonts.load('800 44px Inter'); await document.fonts.load('500 44px Inter');
const $=id=>document.getElementById(id);
const W=1080,H=1920,SCALE=0.6667;
const renderer=new THREE.WebGLRenderer({canvas:$('gl'),antialias:false,preserveDrawingBuffer:true});
renderer.setPixelRatio(1);renderer.setSize(Math.round(W*SCALE),Math.round(H*SCALE),false);renderer.outputColorSpace=THREE.SRGBColorSpace;
const camera=new THREE.PerspectiveCamera(55,W/H,0.1,600);
let seed=11;const rnd=()=>{seed=(seed*16807)%2147483647;return (seed-1)/2147483646};
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x));const ease=x=>{x=clamp(x);return x*x*(3-2*x)};const lerp=(a,b,p)=>a+(b-a)*p;
const V=(x,y,z)=>new THREE.Vector3(x,y,z);const vl=(a,b,p)=>V(lerp(a.x,b.x,p),lerp(a.y,b.y,p),lerp(a.z,b.z,p));
const fade=(t,a,b,f=0.4)=>clamp(Math.min((t-a)/f,(b-t)/f));
function noiseTex(){const c=document.createElement('canvas');c.width=c.height=16;const g=c.getContext('2d');for(let i=0;i<16;i++)for(let j=0;j<16;j++){const v=200+Math.floor(rnd()*55);g.fillStyle=`rgb(${v},${v},${v})`;g.fillRect(i,j,1,1)}
 g.fillStyle='rgba(0,0,0,.25)';g.fillRect(0,15,16,1);g.fillRect(15,0,1,16);const t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;t.colorSpace=THREE.SRGBColorSpace;return t}
const NT=noiseTex();
const C={grass:0x5a9a3a,dirt:0x7a5634,stone:0x8a8a8a,plank:0xb08850,log:0x6b4a2a,brick:0x9c4a3a,white:0xe6e6e0,leaves:0x3d7a2a,sand:0xd8c88a,road:0x55555a,water:0x3a5f9a,
 roofR:0x8a3a34,roofG:0x4a4a52,roofB:0x3a4a6a,sidW:0xd8d4c8,sidY:0xe0cf8a,sidB:0x8fb0c8,sidG:0x9ab08a,glass:0x2a3040,lit:0xff4030,warm:0xffd27a,wallI:0xd9d2c0,floor:0xa98458,steel:0x9aa0a8,red:0xc4161c,cork:0xb98b5a,yellow:0xf0c030,dark:0x2a2a30};
const GLOW=new Set(['lit','warm']);
class Layer{constructor(){this.m=new Map()}set(x,y,z,t){this.m.set(x+','+y+','+z,t)}del(x,y,z){this.m.delete(x+','+y+','+z)}
 build(){const g=new THREE.Group();const solid=[],glow=[];for(const [k,t] of this.m){const p=k.split(',').map(Number);(GLOW.has(t)?glow:solid).push([p,t])}
  const box=new THREE.BoxGeometry(1,1,1);const mk=(arr,mat)=>{if(!arr.length)return;const im=new THREE.InstancedMesh(box,mat,arr.length);const o=new THREE.Object3D();const col=new THREE.Color();
   arr.forEach(([p,t],i)=>{o.position.set(p[0]+.5,p[1]+.5,p[2]+.5);o.updateMatrix();im.setMatrixAt(i,o.matrix);col.setHex(C[t]);if(!GLOW.has(t))col.multiplyScalar(0.92+rnd()*0.16);im.setColorAt(i,col)});g.add(im)};
  mk(solid,new THREE.MeshLambertMaterial({map:NT}));mk(glow,new THREE.MeshBasicMaterial({map:NT}));return g}}
function boxFill(L,x0,y0,z0,x1,y1,z1,t){for(let x=x0;x<=x1;x++)for(let y=y0;y<=y1;y++)for(let z=z0;z<=z1;z++)L.set(x,y,z,t)}
const figMat={};const fm=h=>figMat[h]||(figMat[h]=new THREE.MeshLambertMaterial({color:h,map:NT}));
function figure(shirt,pants=0x2b3a67,skin=0xd9a77a,hair=0x3a2a1a,sc=1){const g=new THREE.Group();const b=(w,h,d,c,x,y,z,par=g)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),fm(c));m.position.set(x,y,z);par.add(m);return m};
 const hip1=new THREE.Group(),hip2=new THREE.Group();hip1.position.set(-.13,.75,0);hip2.position.set(.13,.75,0);g.add(hip1,hip2);b(.24,.75,.24,pants,0,-.375,0,hip1);b(.24,.75,.24,pants,0,-.375,0,hip2);
 b(.52,.75,.28,shirt,0,1.125,0);const a1=b(.2,.72,.22,shirt,-.37,1.13,0),a2=b(.2,.72,.22,shirt,.37,1.13,0);b(.48,.48,.48,skin,0,1.75,0);b(.5,.14,.5,hair,0,2.0,0);
 g.scale.setScalar(sc);g.userData={hip1,hip2,a1,a2};return g}
function walkPose(f,ph){const s=Math.sin(ph)*0.6;f.userData.hip1.rotation.x=s;f.userData.hip2.rotation.x=-s;f.userData.a1.rotation.x=-s;f.userData.a2.rotation.x=s}
function sitPose(f,k){f.userData.hip1.rotation.x=f.userData.hip2.rotation.x=-1.5*k}
const shirts=[0xd24b4b,0x3f7fd6,0x48b25b,0xe0b030,0x9b59d0,0xf08a3a,0x2fb3b3,0xe86aa0,0x7a8b99,0xffffff];
function glowSprite(col,size){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');const gr=g.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,col);gr.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=gr;g.fillRect(0,0,64,64);
 const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c),blending:THREE.AdditiveBlending,depthWrite:false,transparent:true}));s.scale.set(size,size,1);return s}
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}

