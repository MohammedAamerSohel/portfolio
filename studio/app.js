const viewer = document.querySelector('#viewer');
const media = document.querySelector('#media');
for (const link of document.querySelectorAll('.studio-preview')) {
 link.addEventListener('click', event => {
  if (!viewer.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  const isVideo = link.dataset.preview === 'video';
  const item = document.createElement(isVideo ? 'video' : 'img');
  item.src = link.href;
  if (isVideo) {
   item.className = 'studio-video-player';
   item.controls = true;
   item.playsInline = true;
   item.preload = 'metadata';
   item.poster = link.dataset.poster;
   item.setAttribute('aria-label', link.dataset.title);
  } else item.alt = link.dataset.alt;
  document.querySelector('#dialog-title').textContent = link.dataset.title;
  media.replaceChildren(item); viewer.showModal();
  if (isVideo) item.play().catch(() => {});
 });
}
document.querySelector('#close').addEventListener('click', () => viewer.close());
viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
viewer.addEventListener('close', () => { media.replaceChildren(); });
const stage = document.querySelector('.stage');
const roleText = document.querySelector('#role-text');
const roles = ['AI content creator', 'AI filmmaker', 'Social strategist'];
let visible = true;
let roleIndex = 0;
let timer;
function updateMotion() {
  clearInterval(timer);
  stage.classList.toggle('motion-paused', !visible || document.hidden);
  if (!visible || document.hidden) {

    return;
  }
  timer = setInterval(() => {
    roleIndex = (roleIndex + 1) % roles.length;
    roleText.textContent = roles[roleIndex];
    roleText.classList.remove('swap');
    void roleText.offsetWidth;
    roleText.classList.add('swap');
  }, 3000);
}
document.addEventListener('visibilitychange', updateMotion);
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; updateMotion(); }).observe(stage);
updateMotion();
const opening=document.querySelector('.opening');
const intro=stage.querySelector('.stage-copy'), about=stage.querySelector('.scene-about'), services=stage.querySelector('.scene-services');
const cue=stage.querySelector('.stage-work');
const clamp01=x=>Math.max(0,Math.min(1,x));
const ramp=(p,a,b)=>{const t=clamp01((p-a)/(b-a));return t*t*(3-2*t);};
function scrollDistance(section,child){return Math.max(1,section.offsetHeight-child.offsetHeight);}
function updatePage(){
  const p=clamp01(-opening.getBoundingClientRect().top/scrollDistance(opening,stage));
  const turn=ramp(p,.04,.29),wide=ramp(p,.46,.70);
  const aboutFade=turn*(1-ramp(p,.46,.60));
  stage.style.setProperty('--turn',String(turn));stage.style.setProperty('--wide',String(wide));
  stage.style.setProperty('--intro-opacity',String(1-ramp(p,.04,.19)));
  stage.style.setProperty('--about-opacity',String(aboutFade));stage.style.setProperty('--services-opacity',String(wide));
  intro.inert=p>.18;about.inert=aboutFade<.5;services.inert=wide<.5;
  cue.href=p<.19?'#about':p<.62?'#services':'#career';
  cue.textContent=p<.19?'Scroll to About me':p<.62?'What I do':'Career & experience';
}
let pending=false;
function schedulePage(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;updatePage();});}
window.addEventListener('scroll',schedulePage,{passive:true});window.addEventListener('resize',schedulePage);
updatePage();
