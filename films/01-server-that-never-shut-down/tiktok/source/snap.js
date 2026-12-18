const {chromium}=require('playwright');
(async()=>{
 const times=process.argv.slice(2).map(Number);
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:1080,height:1920}});
 p.on('console',m=>console.log('console:',m.text()));p.on('pageerror',e=>console.log('ERR',e.message));
 await p.goto('http://localhost:8765/index.html');await p.waitForFunction('window.READY',{timeout:120000});
 for(const t of times){const t0=Date.now();await p.evaluate(t=>renderAt(t,1),t);
  await p.screenshot({path:`shots/t${t}.jpg`,type:'jpeg',quality:80,clip:{x:0,y:0,width:1080,height:1920}});console.log(t,Date.now()-t0,'ms')}
 await b.close()})();
