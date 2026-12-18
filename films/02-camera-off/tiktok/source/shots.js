const DM=[['J. Reyes','hey. you ok?'],['J. Reyes','i get scared being by myself a lot too'],['J. Reyes','want to do the worksheet together? ill go slow']];
function allTiles(state,except={}){for(let i=0;i<24;i++)setTile(i,except[i]||state)}
SH.hook=(t,s)=>{const L=LT('hook');const u=t-s.start;
 for(let i=0;i<24;i++){const on=u>1.4+i*0.11;setTile(i,i===JR?'off':(on?'normal':'blank'))}
 if(t<L[1]-0.2)gridShot(t,0,(t-s.start)/(L[1]-s.start),{from:V(0,0,30),from2:V(0,-1,24)});
 else if(t<L[2]-0.2){gridShot(t,0,(t-L[1]+0.2)/(L[2]-L[1]),{from:V(0,-1,24),from2:V(5.5,-7.5,8),to:V(0,-2,0),to2:V(6.5,-8.4,0)})}
 else if(t<L[3]-0.2){gridShot(t,0,0,{from:V(5.8,-7.6,7.4),to:V(6.5,-8.4,0)});}
 else gridShot(t,0,(t-L[3]+0.2)/(s.end-L[3]),{from:V(4,-6,10),from2:V(0,0,30),to:V(5,-7,0),to2:V(0,0,0)});
 op('stamp',fade(u,0.2,1.5,0.3));$('stamp').textContent='MARCH 23, 2020 — 9:00 AM'};
SH.school=(t,s)=>{const L=LT('school');
 if(t<L[1]-0.2){active=sceneS;const p=(t-s.start)/(L[1]-s.start);seats.forEach((st,i)=>st.rotation.x=Math.sin(t*1.2+i)*0.35);teens.forEach(f=>f.visible=false);car.visible=jaime.visible=false;
  look(vl(V(-1,GY+7,16),V(-4,GY+4.5,9),ease(p)),V(-5,GY+2,-6))}
 else{allTiles('normal',{[JR]:'off'});gridShot(t,0,(t-L[1])/(s.end-L[1]),{from:V(-3,2,20),from2:V(-2,1,17)});op('dim',0.35);
  chatBox('Class chat',[['J. Reyes','good morning room 14'],['J. Reyes','mr bennett your mic is muted lol']],1+(t>L[1]+3.2?1:0));op('chat',fade(t,L[1],s.end,0.3))}};
SH.chat=(t,s)=>{const L=LT('chat');allTiles('april',{[JR]:'off'});const p=(t-s.start)/(s.end-s.start);
 gridShot(t,0,p,{from:V(-4,3,16),from2:V(3,-3,15),to:V(-2,1,0),to2:V(2,-3,0)});op('dim',0.35);
 if(t>=L[1]+2){const lines=[['Dev P','i dont get dividing fractions'],['J. Reyes','flip the second one and multiply'],['J. Reyes','like 1/2 ÷ 1/4 is 1/2 × 4/1'],['J. Reyes','= 2. bc there are 2 quarters in a half'],['Dev P','OH']];
  chatBox('Class chat',lines,Math.min(5,1+Math.floor((t-L[1]-2)/1.4)));op('chat',fade(t,L[1]+2,s.end,0.3))}};
SH.birthday=(t,s)=>{const L=LT('birthday');
 if(t<L[1]-0.2){active=sceneK;const p=(t-s.start)/(L[1]-s.start);look(vl(V(10.5,4.6,7.5),V(9.2,4,6.4),ease(p)),V(6,2.5,5));lucy.userData.up.rotation.x=0.1;lucy.userData.a1.rotation.x=lucy.userData.a2.rotation.x=-0.6;
  op('stamp',fade(t,s.start+0.1,s.start+2.2,0.3));$('stamp').textContent='MAY 8, 2020';$('stamp').style.top='300px'}
 else{const flip=t>L[1]+1.2;for(let i=0;i<24;i++)setTile(i,i===JR?'off':i===LUCY?'cake':(flip?'letter':'normal'));
  const p=(t-L[1])/(s.end-L[1]);gridShot(t,0,p,{from:V(0,0,25),from2:V(0,-1,21)});
  if(t>L[2]+0.5){chatBox('Class chat',[['J. Reyes','!!!!']],1);op('chat',fade(t,L[2]+0.5,s.end,0.3));$('chat').style.top='1500px'}}};
SH.tyler=(t,s)=>{const L=LT('tyler');active=sceneT;const p=(t-s.start)/(s.end-s.start);
 tyler.userData.up.rotation.x=-ease((t-s.start-2)/3)*0.95;tyler.userData.a1.rotation.x=tyler.userData.a2.rotation.x=-1.3;
 if(t<L[1]-0.2)look(vl(V(8,4.6,8),V(6.6,4,6.4),ease(p*1.4)),V(4,2.4,2.6));else look(V(6,3.9,5.6),V(4,2.5,2.2));
 if(t>=L[1]-0.2){chatBox('🔒 Private message',DM,Math.min(3,1+Math.floor((t-L[1]+0.2)/1.5)));op('chat',fade(t,L[1]-0.2,s.end,0.3));op('dim',0.3)}};
SH.nobody=(t,s)=>{const L=LT('nobody');
 if(t<L[1]-0.2){const u=(t-s.start)/(L[1]-s.start);for(let i=0;i<24;i++){const k=(i*7)%23;setTile(i,i===JR?(u>0.92?'blank':'off'):(u>0.1+k*0.035?'blank':'normal'))}gridShot(t,0,u,{from:V(0,0,22),from2:V(0,0,27)});
  if(u>0.55){chatBox('Class chat',[['J. Reyes','thank you room 14. this was the best class ive ever had']],1);op('chat',fade(t,s.start+(L[1]-s.start)*0.55,L[1]-0.2,0.3))}}
 else if(t<L[2]-0.2){active=sceneH;const p=(t-L[1]+0.2)/(L[2]-L[1]);crowdH.forEach(c=>{const z=((c.z0+c.dir*c.sp*t)%40+40)%40;c.f.position.set(c.x,0.5,z);c.f.rotation.y=c.dir>0?0:Math.PI;walkPose(c.f,t*6*c.sp+c.z0)});
  dev.position.set(4,0.5,4+p*8);dev.rotation.y=Math.sin(t*1.3)*0.6;walkPose(dev,t*5);look(V(4,2.6,dev.position.z-4),V(4,1.6,dev.position.z+6));
  if(t>L[1]+3.6){setCard('SEARCH: REYES, J.\n\n<span style="color:#ff6a6a">No student found.</span>',560);op('cardA',fade(t,L[1]+3.6,L[2]-0.2,0.3))}}
 else{allTiles('normal',{[JR]:'off'});gridShot(t,0,(t-L[2])/(s.end-L[2]),{from:V(6,-8,6),from2:V(6,-8,3.5),to:V(6.5,-8.4,0)});op('dim',0.2)}};
SH.dev=(t,s)=>{const L=LT('dev');active=sceneD;const p=(t-s.start)/(s.end-s.start);devTeen.userData.a1.rotation.x=devTeen.userData.a2.rotation.x=-1.2;
 look(vl(V(8,4.8,7.5),V(6.4,4.2,5.6),ease(p)),V(5,2.8,1.4));
 if(t<L[2]-0.2){op('stamp',fade(t,s.start+0.1,s.start+1.8,0.3));$('stamp').textContent='SPRING 2024';$('stamp').style.top='300px';
  if(t>s.start+2){const lines=[['[10:15] J. Reyes','brb','c'],['[10:15] J. Reyes','brb sorry','c'],['[10:16] J. Reyes','brb 5 min','c'],['[2:00] J. Reyes','brb','c'],['[11:32] J. Reyes','sorry if you hear beeping, its not me lol','y']];
   chatBox('9,214 messages · exported',lines,t<L[1]?4:5);op('chat',fade(t,s.start+2,L[2]-0.2,0.3));op('dim',0.3)}}
 else{op('dim',0.5);op('drawing',fade(t,L[2]-0.2,s.end,0.35));$('drawing').style.transform=`rotate(-2deg) scale(${1+(t-L[2])*0.012})`}};
SH.hospital=(t,s)=>{const L=LT('hospital');active=sceneP;const u=t-s.start;rotor.rotation.y=t*22;
 heli.position.set(lerp(-40,0,ease(u/9)),GY+24+0.9+lerp(26,0.9,ease(u/9)),-3+lerp(-20,0,ease(u/9)));heli.rotation.y=Math.PI/2*(1-ease(u/9));
 look(vl(V(34,GY+40,40),V(24,GY+34,30),ease(u/(s.end-s.start))),V(0,GY+22,-3));
 if(t>L[1]+0.5){setCard('"J.\'s family asked me for one thing:<br>don\'t tell the other kids."<br><br><span style="color:#aaa">— Mr. Bennett</span>',420,'card quote');op('cardA',fade(t,L[1]+0.5,s.end,0.35))}
 if(u<2.2){op('drawing',fade(u,-1,2.2,0.6))}};
SH.jaime=(t,s)=>{const L=LT('jaime');active=sceneP;rotor.rotation.y=0;heli.position.set(0,GY+24.9+0.9,-3);heli.rotation.y=0;const p=(t-s.start)/(s.end-s.start);
 look(vl(V(-30,GY+18,40),V(-22,GY+22,30),ease(p)),V(0,GY+18,-3));op('dim',0.35);
 if(t<L[1]-0.2){$('phone').innerHTML='<div class="h">Room 14 💬</div><div class="b">hi room 14. its jaime. jaime reyes.</div><div class="b">sorry it took me so long</div>';op('phone',fade(t,s.start+0.2,L[1]-0.2,0.3))}
 else{const q=[['"I was waiting for a heart transplant. I kept my camera off so you wouldn\'t see the tubes and the monitors. With it off, I was just J."',L[1]-0.2,L[2]-0.2],
  ['"The beeping was my heart monitor. The day I helped Tyler, I was scared too. You guys were the best part of it."',L[2]-0.2,L[3]-0.2],
  ['JULY 2020<br><span style="color:#ffe14d">Jaime gets a new heart.</span>',L[3]-0.2,s.end]];
  for(const [h,a,b] of q)if(t>=a&&t<b){setCard(h+(b!==s.end?'<br><br><span style="color:#aaa">— Jaime Reyes</span>':''),430,b===s.end?'card':'card quote');op('cardA',fade(t,a,b,0.35));if(b===s.end)$('cardA').style.cssText+=';text-align:center;font:900 64px/1.3 Inter;background:none;border:none'}}};
SH.reunion=(t,s)=>{const L=LT('reunion');active=sceneS;teens.forEach(f=>f.visible=true);car.visible=jaime.visible=true;seats.forEach((st,i)=>st.rotation.x=Math.sin(t*0.8+i)*0.15);
 const cp=ease((t-s.start-0.5)/4);car.position.set(24,GY+0,lerp(40,14,cp));car.rotation.y=0;
 const jp=clamp((t-s.start-5)/((L[1]-s.start)-5+3));jaime.visible=t>s.start+5;jaime.position.set(lerp(22,0,ease(jp)),GY+1,lerp(15,17,jp));jaime.rotation.y=jp<1?Math.PI/2:0;walkPose(jaime,jp<1?t*5:0);
 const flip=clamp((t-L[1]-0.3)/0.5);teens.forEach(f=>{if(f.userData.sign){f.userData.sign.rotation.y=Math.PI*(1-ease(flip))}});
 teens.forEach(f=>f.rotation.y=Math.PI);
 op('stamp',fade(t,s.start+0.1,s.start+2.4,0.3));$('stamp').textContent='SEPTEMBER 20, 2025 — 1:00 PM';$('stamp').style.top='300px';
 if(t<L[1])look(vl(V(16,GY+9,34),V(10,GY+6,28),ease((t-s.start)/(L[1]-s.start))),V(4,GY+1.5,14));
 else if(t<L[2])look(vl(V(1.2,GY+3.8,22),V(1.2,GY+3.5,21),ease((t-L[1])/(L[2]-L[1]))),V(0,GY+2.2,11));
 else look(vl(V(1.2,GY+3.5,21),V(0,GY+22,34),ease((t-L[2])/(s.end-L[2]))),vl(V(0,GY+2.4,11),V(0,GY,10),ease((t-L[2])/(s.end-L[2]))))};
SH.end=(t,s)=>{const u=t-s.start;for(let i=0;i<24;i++)setTile(i,i===JR?(u>0.8?'wave':'off'):'normal',u);if(u>0.4&&u<0.8)setTile(JR,Math.floor(u*20)%2?'blank':'off');
 gridShot(t,0,clamp(u/4),{from:V(0,0,25),from2:V(6,-8.4,5.5),to:V(0,0,0),to2:V(6.5,-8.4,0)});
 if(u>4.4&&u<6.2){op('stamp',fade(u,4.4,6.2,0.3));$('stamp').textContent='CAMERA ON';$('stamp').style.top='820px';$('stamp').style.font='900 110px Inter';op('dim',fade(u,4.2,6.4,0.3))}
 if(u>=6.2){op('dim',1);if(u<9.4){setCard('This story is fiction.<br><span style="color:#ffe14d">The feeling is real.</span>',740);$('cardA').style.cssText+=';text-align:center;font:900 66px/1.25 Inter;background:none;border:none';op('cardA',fade(u,6.3,9.4,0.35))}
  else{setCard('[JUNE 12, 2020] J. Reyes: thank you room 14. this was the best class ive ever had\n\n<span style="color:#ffe14d">[SEPT 20, 2025] Jaime: still is</span>',640);$('cardA').style.cssText+=';background:none;border:none';op('cardA',fade(u,9.5,14.2,0.35))}}};
window.renderAt=function(t,frame){resetOv();$('cardA').style.cssText='';$('cardA').className='card';$('stamp').style.cssText='';$('chat').style.top='';
 const s=sceneAt(t);SH[s.id](t,s);camera.updateProjectionMatrix();caption(t);
 const fb=Math.min(1,(t-s.start)/0.25,(s.end-t)/0.25);$('dim').style.opacity=Math.max(+$('dim').style.opacity,1-clamp(fb));if(t<0.05)$('dim').style.opacity=1;
 grain(frame||0);renderer.render(active,camera);return true};
window.READY=true;
