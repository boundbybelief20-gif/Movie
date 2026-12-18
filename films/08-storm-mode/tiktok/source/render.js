const {chromium}=require('playwright');const fs=require('fs');
const [a,b]=process.argv.slice(2).map(Number);const FPS=30;
(async()=>{
 const br=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await br.newPage({viewport:{width:1080,height:1920}});
 p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('http://localhost:8766/index.html');await p.waitForFunction('window.READY',{timeout:120000});
 for(let f=a;f<b;f++){const fn=`frames/f${String(f).padStart(5,'0')}.jpg`;if(fs.existsSync(fn))continue;
  await p.evaluate(([t,f])=>renderAt(t,f),[f/FPS,f]);
  await p.screenshot({path:fn,type:'jpeg',quality:88,clip:{x:0,y:0,width:1080,height:1920}});
  if(f%300===0)console.log(a,'at',f,new Date().toISOString())}
 await br.close();console.log('DONE',a,b)})();
