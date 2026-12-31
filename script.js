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
