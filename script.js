const $=s=>document.querySelector(s);
const opening=$('#opening'),memory=$('#memory'),letter=$('#letter');
const universe=$('#universe'),u=universe.getContext('2d');
let stars=[],raf=0;
function resize(){const d=Math.min(devicePixelRatio||1,2);universe.width=innerWidth*d;universe.height=innerHeight*d;universe.style.width=innerWidth+'px';universe.style.height=innerHeight+'px';u.setTransform(d,0,0,d,0,0);stars=Array.from({length:Math.min(150,Math.floor(innerWidth/7))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:Math.random()*1.4+.25,a:Math.random()*.65+.15,s:Math.random()*.012+.003,p:Math.random()*6.28}));}
function sky(){u.clearRect(0,0,innerWidth,innerHeight);for(const s of stars){s.p+=s.s;u.globalAlpha=s.a*(.65+.35*Math.sin(s.p));u.fillStyle='#f4dfbd';u.beginPath();u.arc(s.x,s.y,s.r,0,Math.PI*2);u.fill()}u.globalAlpha=1;raf=requestAnimationFrame(sky)}
resize();sky();addEventListener('resize',resize);
function show(from,to){from.classList.add('leaving');setTimeout(()=>{from.classList.add('hidden');from.classList.remove('leaving');to.classList.remove('hidden');to.classList.add('arriving');window.scrollTo({top:0,behavior:'smooth'});setTimeout(()=>to.classList.remove('arriving'),1100)},650)}
$('#enter').addEventListener('click',()=>show(opening,memory));
$('#continue').addEventListener('click',()=>show(memory,letter));
$('#again').addEventListener('click',()=>{letter.classList.add('hidden');memory.classList.add('hidden');opening.classList.remove('hidden');opening.classList.add('arriving');window.scrollTo({top:0,behavior:'smooth'});setTimeout(()=>opening.classList.remove('arriving'),1000)});
const card=$('#photoCard'),stage=$('#photoStage');
if(matchMedia('(pointer:fine)').matches){stage.addEventListener('pointermove',e=>{const r=stage.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.transform=`rotateX(${-y*9}deg) rotateY(${x*11}deg) translateY(-5px)`;card.style.setProperty('--mx',((x+.5)*100)+'%');card.style.setProperty('--my',((y+.5)*100)+'%')});stage.addEventListener('pointerleave',()=>{card.style.transform='rotateX(0) rotateY(0) translateY(0)'})}
