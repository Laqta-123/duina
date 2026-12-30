const $=s=>document.querySelector(s);
document.body.classList.add('locked');
const progress=$('#progressBar');
function onScroll(){const max=document.documentElement.scrollHeight-innerHeight;progress.style.height=(max>0?scrollY/max*100:0)+'%';document.querySelectorAll('.parallax').forEach(el=>{const r=el.parentElement.getBoundingClientRect();el.style.transform='translate3d(0,'+((r.top-innerHeight/2)*-.16)+'px,0) scale(1.12)'})}
addEventListener('scroll',onScroll,{passive:true});onScroll();
const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.16,rootMargin:'0px 0px -5% 0px'});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const countdown=$('#countdown');
let countdownStarted=false;
const countObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)&&!countdownStarted){countdownStarted=true;const nums=[...countdown.children];nums.forEach((n,i)=>setTimeout(()=>n.classList.add('show'),i*850));setTimeout(()=>startFireworks(),2500)}},{threshold:.45});
countObserver.observe($('#midnight'));
const canvas=$('#fireworks'),ctx=canvas.getContext('2d');let particles=[],fireworkFrame=0,fireworksOn=false;
function fitCanvas(){const d=Math.min(devicePixelRatio||1,2);canvas.width=canvas.clientWidth*d;canvas.height=canvas.clientHeight*d;ctx.setTransform(d,0,0,d,0,0)}
addEventListener('resize',fitCanvas);fitCanvas();
function burst(x,y){const hue=32+Math.random()*22;for(let i=0;i<65;i++){const a=Math.random()*Math.PI*2,s=1.2+Math.random()*4.2;particles.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:50+Math.random()*35,max:85,r:1+Math.random()*1.7,hue})}}
function startFireworks(){if(fireworksOn||reduce)return;fireworksOn=true;let last=0;function draw(t){if(!fireworksOn)return;const w=canvas.clientWidth,h=canvas.clientHeight;ctx.fillStyle='rgba(8,6,9,.17)';ctx.fillRect(0,0,w,h);if(t-last>1000){burst(w*(.18+Math.random()*.64),h*(.15+Math.random()*.48));last=t}for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx;p.y+=p.vy;p.vy+=.025;p.vx*=.992;p.life--;ctx.globalAlpha=Math.max(0,p.life/p.max);ctx.fillStyle='hsl('+p.hue+' 72% 74%)';ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();if(p.life<=0)particles.splice(i,1)}ctx.globalAlpha=1;fireworkFrame=requestAnimationFrame(draw)}fireworkFrame=requestAnimationFrame(draw)}
// Fairuz track is streamed from the hosted YouTube video; no audio file is copied into the repository.
const welcomeGate=$('#welcomeGate'),welcomePlay=$('#welcomePlay'),musicDock=$('#musicDock');
let songStarted=false;
welcomePlay.addEventListener('click',()=>{
  if(songStarted)return;
  songStarted=true;
  const frame=document.createElement('iframe');
  frame.title='فيروز - خذني يا حبيبي';
  frame.src='https://www.youtube-nocookie.com/embed/qhZKARiUGH0?autoplay=1&playsinline=1&controls=1&rel=0&modestbranding=1';
  frame.allow='autoplay; encrypted-media; picture-in-picture; web-share';
  frame.referrerPolicy='strict-origin-when-cross-origin';
  frame.allowFullscreen=true;
  musicDock.appendChild(frame);
  document.body.classList.remove('locked');
  welcomeGate.classList.add('leaving');
  setTimeout(()=>welcomeGate.remove(),950);
  $('#soundLabel').textContent='FAIRUZ PLAYING';
  $('#soundToggle').setAttribute('aria-label','مشغل أغنية فيروز');
});
const portrait=$('#portraitWrap');if(matchMedia('(pointer:fine)').matches&&!reduce){portrait.addEventListener('pointermove',e=>{const r=portrait.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;portrait.querySelector('.portrait-frame').style.transform='rotateY('+(x*7)+'deg) rotateX('+(-y*6)+'deg) rotate(1deg)'});portrait.addEventListener('pointerleave',()=>portrait.querySelector('.portrait-frame').style.transform='rotate(2deg)')}
