/* === JS Block 1 === */
// Cursor
const cur = document.getElementById('cur'), curR = document.getElementById('curR');
let mx=0,my=0;
document.addEventListener('mousemove',e=>{mx=e.clientX;my=e.clientY;cur.style.left=mx+'px';cur.style.top=my+'px';});
setInterval(()=>{curR.style.left=mx+'px';curR.style.top=my+'px';},80);

// Progress bar
window.addEventListener('scroll',()=>{
  const p=(window.scrollY/(document.body.scrollHeight-window.innerHeight))*100;
  document.getElementById('pbar').style.width=p+'%';
});

// Scroll reveal
const rvEls=document.querySelectorAll('.rv,.rvs');
const io=new IntersectionObserver(e=>{e.forEach(x=>{if(x.isIntersecting)x.target.classList.add('on');});},{threshold:0.1});
rvEls.forEach(el=>io.observe(el));

// Nav dots
const sIds=['sec-0','sec-1','sec-2','sec-3','sec-4','sec-5'];
const dots=document.querySelectorAll('.nav-dot');
const sEls=sIds.map(id=>document.getElementById(id));
dots.forEach((d,i)=>{d.addEventListener('click',()=>sEls[i]?.scrollIntoView({behavior:'smooth'}));});
const so=new IntersectionObserver(e=>{
  e.forEach(x=>{
    if(x.isIntersecting){const i=sIds.indexOf(x.target.id);if(i>=0){dots.forEach(d=>d.classList.remove('active'));dots[i]?.classList.add('active');}}
  });
},{threshold:0.35});
sEls.forEach(el=>el&&so.observe(el));

// Theme toggle
function toggleTheme(){
  const h=document.documentElement;
  const dark=h.getAttribute('data-theme')==='dark';
  h.setAttribute('data-theme',dark?'light':'dark');
  document.getElementById('tico').textContent=dark?'🌙':'☀️';
  document.getElementById('tlbl').textContent=dark?'Night':'Day';
}

// Language toggle
function toggleLang(){
  const h=document.documentElement;
  const isHi=h.getAttribute('data-lang')==='hi';
  h.setAttribute('data-lang',isHi?'en':'hi');
  h.setAttribute('lang',isHi?'en':'hi');
  document.getElementById('lbl').textContent=isHi?'हिन्दी':'English';
}