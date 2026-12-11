let current=null,requestId=0;const $=s=>document.querySelector(s);const safeUrl=u=>{try{const a=new URL(u);return ['https:','http:'].includes(a.protocol)?a.href:null}catch{return null}};
function node(tag,text,cls){const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e}
function renderProjects(projects){const list=$('#project-list');list.replaceChildren();for(const p of projects){const card=node('article',null,'project-card');if(p.image){const image=node('img');image.src=p.image;image.alt=p.title+' website preview';image.loading='lazy';card.append(image)}else card.append(node('div',null,'project-art'));const copy=node('div',null,'project-copy');copy.append(node('h3',p.title),node('p',p.description),node('div',(p.stack||[]).join(' · '),'tags'));const links=node('div',null,'project-links');for(const [label,url] of [['Live project ↗',p.demo_url],['Source code ↗',p.github_url]]){const href=safeUrl(url);if(href){const a=node('a',label);a.href=href;a.target='_blank';a.rel='noopener';links.append(a)}}copy.append(links);card.append(copy);list.append(card)}}
function reset(){requestId++;current=null;$('#about-content').hidden=false;$('#projects-content').hidden=true;document.querySelectorAll('[data-focus]').forEach(b=>b.setAttribute('aria-pressed','false'))}
async function choose(type) {
  if (current === type) {
    reset();
    return;
  }
  current = type;
  const id = ++requestId;
  const isSoftware = type === 'software';
  const status = $('#project-status');
  $('#about-content').hidden = true;
  $('#projects-content').hidden = false;
  document.querySelectorAll('[data-focus]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.focus === type));
  });
  $('#project-title').textContent = isSoftware ? 'Software Engineering Projects' : 'AI Engineering Projects';
  $('#portfolio-link').href = isSoftware ? 'https://elsadev.chanyalew.com/' : 'https://elsiai.chanyalew.com/';
  renderProjects([]);
  status.textContent = 'Loading projects?';
  try {
    const response = await fetch('/api/projects?focus=' + type);
    if (!response.ok) throw new Error('Projects unavailable');
    const { projects } = await response.json();
    if (id !== requestId) return;
    renderProjects(projects);
    status.textContent = projects.length ? '' : 'No projects are published for this focus yet.';
  } catch {
    if (id === requestId) status.textContent = 'Projects are temporarily unavailable. You can explore my portfolio below.';
  }
}
document.querySelectorAll('[data-focus]').forEach(b=>b.addEventListener('click',()=>choose(b.dataset.focus)));$('#back').onclick=reset;$('#about-link').onclick=reset;$('.reset-about').onclick=reset;$('#learn').onclick=()=>{const p=$('.more');p.hidden=!p.hidden;$('#learn').firstChild.textContent=p.hidden?'Learn More ':'Show Less '};
// Pause decorative layers outside the viewport, without running a scroll handler.
if ('IntersectionObserver' in window) {
  const motionObserver = new IntersectionObserver(entries => {
    for (const entry of entries) entry.target.classList.toggle('motion-offscreen', !entry.isIntersecting);
  }, { rootMargin: '60px' });
  document.querySelectorAll('.portrait, .wave').forEach(element => motionObserver.observe(element));
}
try{document.body.classList.toggle('dark',localStorage.getItem('theme')==='dark')}catch{}function themeLabel(){$('#theme').textContent=document.body.classList.contains('dark')?'☀':'☾';$('#theme').setAttribute('aria-label',document.body.classList.contains('dark')?'Switch to light theme':'Switch to dark theme')}themeLabel();$('#theme').onclick=()=>{document.body.classList.toggle('dark');themeLabel();try{localStorage.setItem('theme',document.body.classList.contains('dark')?'dark':'light')}catch{}};
