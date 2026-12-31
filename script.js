const $=s=>document.querySelector(s);
document.body.classList.add('locked');
const progress=$('#progressBar'),portrait=$('#portraitWrap'),portraitFrame=portrait?.querySelector('.portrait-frame');
let scrollTick=false;
function onScroll(){
 const max=document.documentElement.scrollHeight-innerHeight;
 progress.style.height=(max>0?scrollY/max*100:0)+'%';
 document.querySelectorAll('.parallax').forEach(el=>{const r=el.parentElement.getBoundingClientRect(),p=(innerHeight-r.top)/(innerHeight+r.height);el.style.transform='translate3d(0,'+((p-.5)*-105)+'px,0) scale(1.18)'});
 if(portrait){const r=portrait.getBoundingClientRect(),center=r.top+r.height/2,delta=(center-innerHeight/2)/innerHeight;const visible=Math.max(0,1-Math.abs(delta)*1.25);portrait.style.transform='translate3d(0,'+(-delta*42)+'px,0) rotateY('+(delta*-7)+'deg) rotateX('+(delta*4)+'deg) scale('+(0.96+visible*.04)+')';portrait.style.filter='brightness('+(0.78+visible*.22)+')';}
 document.querySelectorAll('.scene').forEach(s=>{const r=s.getBoundingClientRect(),p=Math.max(-1,Math.min(1,(innerHeight/2-(r.top+r.height/2))/innerHeight));s.style.setProperty('--scene-progress',p)});
}
addEventListener('scroll',onScroll,{passive:true});addEventListener('resize',onScroll);onScroll();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.14,rootMargin:'0px 0px -4% 0px'});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const countdown=$('#countdown'),midnight=$('#midnight');let countdownStarted=false;
const countObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)&&!countdownStarted){countdownStarted=true;runCountdown()}},{threshold:.45});countObserver.observe(midnight);
function runCountdown(){
 if(reduce){launchParty();return}
 const slot=$('#countNumber');let n=1;
 const next=()=>{slot.textContent=String(n);slot.className='show';setTimeout(()=>{slot.className='fade';setTimeout(()=>{if(n<3){n++;next()}else{slot.textContent='';launchParty()}},520)},850)};
 next();
}
function launchParty(){
 if(midnight.classList.contains('party-on'))return;
 midnight.classList.add('party-on');
 const title=$('#celebrationTitle');
 if(title)title.classList.add('party-on');
 const overline=$('.midnight-overline');
 if(overline)overline.setAttribute('aria-hidden','false');
 startFireworks();
}
const canvas=$('#fireworks'),ctx=canvas.getContext('2d');let particles=[],fireworkFrame=0,fireworksOn=false,lastBurst=0;
function fitCanvas(){const d=Math.min(devicePixelRatio||1,2);canvas.width=canvas.clientWidth*d;canvas.height=canvas.clientHeight*d;ctx.setTransform(d,0,0,d,0,0)}
addEventListener('resize',fitCanvas);fitCanvas();
function burst(x,y,power=1){const hue=34+Math.random()*24;for(let i=0;i<Math.round(165*power);i++){const a=Math.random()*Math.PI*2,s=(1.8+Math.random()*7.8)*power;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:65+Math.random()*55,max:120,r:1.2+Math.random()*2.6,hue})}}
function startFireworks(){if(fireworksOn)return;fireworksOn=true;fitCanvas();const w=canvas.clientWidth,h=canvas.clientHeight;burst(w*.22,h*.3,1.7);burst(w*.78,h*.26,1.8);burst(w*.5,h*.16,1.45);let last=0;function draw(t){if(!fireworksOn)return;const w=canvas.clientWidth,h=canvas.clientHeight;ctx.fillStyle='rgba(8,6,9,.16)';ctx.fillRect(0,0,w,h);if(t-last>360){burst(w*(.08+Math.random()*.84),h*(.08+Math.random()*.55),Math.random()>.68?1.65:1.15);last=t}for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.035;p.vx*=.992;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle='hsl('+p.hue+' 82% 72%)';ctx.shadowBlur=12;ctx.shadowColor='hsl('+p.hue+' 90% 68%)';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();if(p.life<=0)particles.splice(i,1)}ctx.globalAlpha=1;ctx.shadowBlur=0;fireworkFrame=requestAnimationFrame(draw)}fireworkFrame=requestAnimationFrame(draw)}
const welcomeGate=$('#welcomeGate'),welcomePlay=$('#welcomePlay');
const song=new Audio('assets/duina-song.mp3');song.preload='auto';song.loop=false;let songStarted=false;
welcomePlay.addEventListener('click',async()=>{if(songStarted)return;welcomePlay.disabled=true;welcomePlay.style.opacity='.65';try{await song.play();songStarted=true;document.body.classList.remove('locked');welcomeGate.classList.add('leaving');setTimeout(()=>welcomeGate.remove(),950);const soundToggle=$('#soundToggle');if(soundToggle)soundToggle.style.display='none'}catch(error){welcomePlay.disabled=false;welcomePlay.style.opacity='1';console.error('Audio playback failed:',error)}});
if(portrait&&portraitFrame&&matchMedia('(pointer:fine)').matches&&!reduce){portrait.addEventListener('pointermove',e=>{const r=portrait.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;portraitFrame.style.transform='rotateY('+(x*8)+'deg) rotateX('+(-y*7)+'deg) rotate(1deg)'});portrait.addEventListener('pointerleave',()=>portraitFrame.style.transform='rotate(2deg)')}


/* Gold particle trail: lightweight pointer interaction for touch and desktop. */
const trailCanvas=$('#particleTrail');
if(trailCanvas&&!reduce){
 const trailCtx=trailCanvas.getContext('2d');
 let trailParticles=[],trailW=0,trailH=0,lastTrailPoint=0,trailFrame=0;
 function resizeTrail(){const d=Math.min(devicePixelRatio||1,1.5);trailW=innerWidth;trailH=innerHeight;trailCanvas.width=trailW*d;trailCanvas.height=trailH*d;trailCtx.setTransform(d,0,0,d,0,0)}
 function addTrail(x,y){const now=performance.now();if(now-lastTrailPoint<24)return;lastTrailPoint=now;for(let i=0;i<3;i++){const a=Math.random()*Math.PI*2,sp=.35+Math.random()*1.4;trailParticles.push({x:x+(Math.random()-.5)*8,y:y+(Math.random()-.5)*8,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-.35,life:28+Math.random()*22,max:50,size:.8+Math.random()*1.8})}if(trailParticles.length>180)trailParticles.splice(0,trailParticles.length-180);if(!trailFrame)trailFrame=requestAnimationFrame(drawTrail)}
 function drawTrail(){trailFrame=0;trailCtx.clearRect(0,0,trailW,trailH);for(let i=trailParticles.length-1;i>=0;i--){const p=trailParticles[i];p.x+=p.vx;p.y+=p.vy;p.vy-=.006;p.life--;trailCtx.globalAlpha=Math.max(0,p.life/p.max)*.8;trailCtx.fillStyle='#e7c88f';trailCtx.shadowBlur=9;trailCtx.shadowColor='#d8b77d';trailCtx.beginPath();trailCtx.arc(p.x,p.y,p.size,0,Math.PI*2);trailCtx.fill();if(p.life<=0)trailParticles.splice(i,1)}trailCtx.globalAlpha=1;trailCtx.shadowBlur=0;if(trailParticles.length)trailFrame=requestAnimationFrame(drawTrail)}
 addEventListener('resize',resizeTrail,{passive:true});resizeTrail();
 addEventListener('pointermove',e=>{if(e.pointerType==='mouse'||e.pointerType==='pen'||e.pointerType==='touch')addTrail(e.clientX,e.clientY)},{passive:true});
 addEventListener('pointerdown',e=>addTrail(e.clientX,e.clientY),{passive:true});
}

/* The final letter stays sealed until Dodo opens it. */
const letterShell=$('.letter-shell'),letterSeal=$('#letterSeal');
if(letterShell&&letterSeal){
 letterSeal.addEventListener('click',()=>{
  const opened=letterShell.classList.toggle('opened');
  letterSeal.setAttribute('aria-expanded',String(opened));
  letterSeal.querySelector('.seal-label').textContent=opened?'رسالتج انفتحت':'افتحي رسالتج';
  letterSeal.querySelector('.seal-hint').textContent=opened?'A LETTER, JUST FOR YOU':'TAP TO OPEN';
  if(opened){letterShell.querySelectorAll('.letter-body .reveal').forEach((el,i)=>setTimeout(()=>el.classList.add('visible'),i*110));}
 });
}


/* Constellation: stars gather into a shared H + D monogram. */
const starCanvas=$('#constellationCanvas'),starSection=$('#constellation');
if(starCanvas&&starSection&&!reduce){
 const sc=starCanvas.getContext('2d');let sw=0,sh=0,stars=[],starActive=false,starRAF=0;
 function resizeStars(){const d=Math.min(devicePixelRatio||1,1.6),r=starSection.getBoundingClientRect();sw=r.width;sh=r.height;starCanvas.width=sw*d;starCanvas.height=sh*d;sc.setTransform(d,0,0,d,0,0);stars=Array.from({length:115},()=>({x:Math.random()*sw,y:Math.random()*sh,r:.5+Math.random()*1.5,a:.2+Math.random()*.7,phase:Math.random()*6.28,speed:.008+Math.random()*.018}));}
 function drawStars(){sc.clearRect(0,0,sw,sh);const t=performance.now()*.001;stars.forEach((s,i)=>{const pulse=.55+.45*Math.sin(t*s.speed*65+s.phase);sc.globalAlpha=s.a*pulse;sc.fillStyle=i%7===0?'#f2d49a':'#d9d4ca';sc.shadowBlur=i%7===0?12:4;sc.shadowColor='#d8b77d';sc.beginPath();sc.arc(s.x,s.y,s.r,0,Math.PI*2);sc.fill()});sc.globalAlpha=1;sc.shadowBlur=0;
  if(starActive){const cx=sw/2,cy=sh*.53,scale=Math.min(sw*.28,190);sc.save();sc.translate(cx,cy);sc.strokeStyle='rgba(222,190,132,.72)';sc.lineWidth=1.25;sc.shadowBlur=13;sc.shadowColor='#d8b77d';sc.beginPath();sc.moveTo(-scale*.78,-scale*.72);sc.lineTo(-scale*.78,scale*.72);sc.lineTo(-scale*.05,scale*.72);sc.moveTo(-scale*.78,0);sc.lineTo(-scale*.05,0);sc.moveTo(scale*.22,-scale*.72);sc.lineTo(scale*.22,scale*.72);sc.lineTo(scale*.82,scale*.72);sc.lineTo(scale*.82,-scale*.72);sc.lineTo(scale*.22,-scale*.72);sc.stroke();sc.restore();}
  starRAF=requestAnimationFrame(drawStars)}
 const starObserver=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)){starActive=true;if(!starRAF)drawStars()}else starActive=false},{threshold:.2});starObserver.observe(starSection);addEventListener('resize',resizeStars);resizeStars();
}

/* Rose storm: petals stay in the outer gutters so reading remains clear. */
const roseCanvas=document.createElement('canvas');roseCanvas.id='roseStorm';roseCanvas.setAttribute('aria-hidden','true');document.body.appendChild(roseCanvas);
if(!reduce){const rc=roseCanvas.getContext('2d');let rw=innerWidth,rh=innerHeight,petals=[],lastY=scrollY,lastT=performance.now(),roseRAF=0;
 function sizeRoses(){rw=innerWidth;rh=innerHeight;const d=Math.min(devicePixelRatio||1,1.5);roseCanvas.width=rw*d;roseCanvas.height=rh*d;rc.setTransform(d,0,0,d,0,0)}
 function releasePetals(speed){const amount=Math.min(3,Math.max(0,Math.floor(speed/8)));const gutter=Math.max(34,rw*(rw<600?.105:.085));for(let i=0;i<amount;i++){const left=Math.random()>.5;const x=left?Math.random()*gutter:rw-gutter+Math.random()*gutter;petals.push({x,y:-12-Math.random()*rh*.12,vx:(Math.random()-.5)*.45,vy:.7+Math.random()*1.1,rot:Math.random()*6.28,vr:(Math.random()-.5)*.035,size:3.5+Math.random()*3.5,life:150+Math.random()*90,shade:Math.random()})}if(petals.length>26)petals.splice(0,petals.length-26);if(!roseRAF)roseRAF=requestAnimationFrame(drawRoses)}
 function drawRoses(){roseRAF=0;rc.clearRect(0,0,rw,rh);for(let i=petals.length-1;i>=0;i--){const p=petals[i];p.x+=p.vx+Math.sin(p.rot)*.18;p.y+=p.vy;p.rot+=p.vr;p.life--;rc.save();rc.translate(p.x,p.y);rc.rotate(p.rot);rc.globalAlpha=Math.min(1,p.life/65)*.34;rc.fillStyle=p.shade>.5?'#b66a79':'#d5a0a0';rc.beginPath();rc.moveTo(0,-p.size);rc.bezierCurveTo(p.size*1.05,-p.size*.5,p.size*.8,p.size*.8,0,p.size);rc.bezierCurveTo(-p.size*.8,p.size*.8,-p.size*1.05,-p.size*.5,0,-p.size);rc.fill();rc.restore();if(p.life<=0||p.y>rh+25)petals.splice(i,1)}if(petals.length)roseRAF=requestAnimationFrame(drawRoses)}
 addEventListener('scroll',()=>{const now=performance.now(),dy=Math.abs(scrollY-lastY),dt=Math.max(16,now-lastT),speed=dy/dt*16;lastY=scrollY;lastT=now;if(speed>4.5)releasePetals(speed)},{passive:true});addEventListener('resize',sizeRoses);sizeRoses();
}

/* The final cinematic blackout is deliberately user-triggered. */
const finalButton=$('#finalButton'),finalScene=$('#finalScene');
if(finalButton&&finalScene){finalButton.addEventListener('click',()=>{finalScene.classList.add('finale-on');finalButton.disabled=true;finalButton.setAttribute('aria-hidden','true');const blackout=$('#finalBlackout');if(blackout)blackout.setAttribute('aria-hidden','false');});}


/* Duplicate each row once for a seamless CSS marquee. */
document.querySelectorAll('#filmReel .film-track').forEach(track=>{
 if(track.dataset.loopReady==='true')return;
 const originalCards=Array.from(track.children);
 originalCards.forEach(card=>{
  const clone=card.cloneNode(true);
  clone.setAttribute('aria-hidden','true');
  clone.querySelectorAll('img').forEach(img=>{img.loading='eager';img.decoding='async';});
  track.appendChild(clone);
 });
 track.dataset.loopReady='true';
});


/* Touch to reveal: each memory clears on tap and stays revealed. */
document.querySelectorAll('.reveal-memory').forEach(card=>{
 card.addEventListener('click',()=>{
  const opened=card.classList.toggle('is-revealed');
  card.setAttribute('aria-pressed',String(opened));
  const hint=card.querySelector('.reveal-copy i');
  if(hint)hint.textContent=opened?'هاي الذكرى صارت واضحة ♥':'المسي حتى تنكشف الذكرى';
 });
});


/* FLOATING MEMORY CARDS + RESPONSIVE DEVICE TILT + ROSE/GOLD TRAILS. */
const wallWrap=$('#photoWall'),wallInner=$('#photoWallInner'),motionButton=$('#motionEnable'),motionStatus=$('#motionStatus');
const revealGrid=document.querySelector('.reveal-grid');
const revealCards=[...document.querySelectorAll('.reveal-memory')];
let deviceX=0,deviceY=0,targetX=0,targetY=0,wallListening=false,motionRAF=0;
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
function applyMotion(){
 deviceX+=(targetX-deviceX)*.095;
 deviceY+=(targetY-deviceY)*.095;
 revealCards.forEach((card,i)=>{
  const depth=[1,1.22,.88][i]||1;
  card.style.setProperty('--device-x',(deviceY*depth*1.35).toFixed(2)+'px');
  card.style.setProperty('--device-y',(deviceX*depth*1.1).toFixed(2)+'px');
  card.style.setProperty('--device-rotate',(deviceY*depth*.42).toFixed(2)+'deg');
 });
 if(wallWrap){
  wallWrap.style.setProperty('--wall-x',(-deviceX*.62)+'deg');
  wallWrap.style.setProperty('--wall-y',(deviceY*.78)+'deg');
 }
 motionRAF=requestAnimationFrame(applyMotion);
}
if(revealCards.length||wallWrap)applyMotion();
function handleOrientation(e){
 if(e.gamma==null||e.beta==null)return;
 /* Larger response, with neutral position calibrated for a phone held naturally. */
 targetY=clamp(e.gamma*1.05,-24,24);
 targetX=clamp((e.beta-35)*.9,-20,20);
}
async function enableMotion(){
 try{
  if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){
   const permission=await DeviceOrientationEvent.requestPermission();
   if(permission!=='granted'){if(motionStatus)motionStatus.textContent='ما حصلنا إذن الحركة، بس الصور تبقى تطير وحدها.';return}
  }
  if(typeof DeviceOrientationEvent!=='undefined'){
   addEventListener('deviceorientation',handleOrientation,{passive:true});wallListening=true;
   if(motionStatus)motionStatus.textContent='هسه الذكريات تطير ويا ميلان الآيفون ✦';
   if(motionButton){motionButton.textContent='حركة الآيفون مفعّلة ✓';motionButton.disabled=true}
  }else if(motionStatus)motionStatus.textContent='هذا الجهاز ما يدعم مستشعر الميلان، الحركة التلقائية واللمس شغّالين.';
 }catch(error){if(motionStatus)motionStatus.textContent='ما حصلنا إذن الحركة، بس الحركة التلقائية واللمس شغّالين.'}
}
motionButton?.addEventListener('click',enableMotion,{once:true});
if(wallWrap){
 wallWrap.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'&&wallListening)return;
  const r=wallWrap.getBoundingClientRect();
  targetX=clamp(((e.clientY-r.top)/r.height-.5)*-32,-20,20);
  targetY=clamp(((e.clientX-r.left)/r.width-.5)*38,-24,24);
 },{passive:true});
 wallWrap.addEventListener('pointerleave',()=>{if(!wallListening){targetX=0;targetY=0}});
}

/* A soft stream of tiny rose petals and champagne sparks follows the floating cards. */
if(revealGrid&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
 const trail=document.createElement('canvas');trail.className='memory-petal-trail';trail.setAttribute('aria-hidden','true');revealGrid.appendChild(trail);
 const tctx=trail.getContext('2d');let tw=0,th=0,petals=[],lastEmit=0,trailRAF=0;
 function fitMemoryTrail(){const r=revealGrid.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,1.5);tw=r.width;th=r.height;trail.width=tw*d;trail.height=th*d;tctx.setTransform(d,0,0,d,0,0)}
 function emitMemoryPetals(){
  const now=performance.now();
  if(now-lastEmit>85){
   lastEmit=now;
   revealCards.forEach((card,i)=>{
    const r=card.getBoundingClientRect(),g=revealGrid.getBoundingClientRect();
    const x=r.left-g.left+r.width*(.2+Math.random()*.6);
    const y=r.top-g.top+r.height*(.15+Math.random()*.7);
    petals.push({x,y,vx:(Math.random()-.5)*1.1-deviceY*.025,vy:.35+Math.random()*.8,rot:Math.random()*6.28,vr:(Math.random()-.5)*.045,size:2.2+Math.random()*3.5,life:55+Math.random()*50,max:105,rose:Math.random()>.52});
   });
   if(petals.length>130)petals.splice(0,petals.length-130);
  }
 }
 function drawMemoryTrail(){
  trailRAF=0;tctx.clearRect(0,0,tw,th);emitMemoryPetals();
  for(let i=petals.length-1;i>=0;i--){
   const p=petals[i];p.x+=p.vx;p.y+=p.vy;p.rot+=p.vr;p.life--;
   tctx.save();tctx.translate(p.x,p.y);tctx.rotate(p.rot);tctx.globalAlpha=Math.max(0,p.life/p.max)*.65;
   if(p.rose){
    tctx.fillStyle='#c9828d';tctx.beginPath();tctx.moveTo(0,-p.size);tctx.bezierCurveTo(p.size*1.2,-p.size*.5,p.size*.8,p.size*.8,0,p.size);tctx.bezierCurveTo(-p.size*.8,p.size*.8,-p.size*1.2,-p.size*.5,0,-p.size);tctx.fill();
   }else{
    tctx.fillStyle='#f0d39b';tctx.shadowBlur=9;tctx.shadowColor='#d8b77d';tctx.beginPath();tctx.arc(0,0,p.size*.45,0,Math.PI*2);tctx.fill();
   }
   tctx.restore();if(p.life<=0||p.y>th+20)petals.splice(i,1);
  }
  trailRAF=requestAnimationFrame(drawMemoryTrail);
 }
 fitMemoryTrail();addEventListener('resize',fitMemoryTrail,{passive:true});drawMemoryTrail();
}
