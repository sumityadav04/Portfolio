// =============================================================
// Sumit Yadav — Portfolio Script
// Sections: Terminal boot + interactive shell, Scroll reveal,
// Active nav, Progress bar, Back-to-top, Spotlight cursor,
// Project filters, Copy email + toast
// =============================================================

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Terminal boot sequence ---------- */
const termBody = document.getElementById('termBody');
const termInputRow = document.getElementById('termInputRow');
const termInput = document.getElementById('termInput');
const termHint = document.getElementById('termHint');

const bootLines = [
  { type: 'prompt', text: '$ whoami' },
  { type: 'out', text: '> sumit_yadav — B.Tech CSE (AI & ML), ABES Engineering College' },
  { type: 'prompt', text: '$ status' },
  { type: 'out', text: '> seeking Software Development Engineer role' },
  { type: 'prompt', text: '$ load --modules' },
  { type: 'ok', text: '  [OK] python + sql' },
  { type: 'ok', text: '  [OK] computer_vision + ocr' },
  { type: 'ok', text: '  [OK] full_stack_web' },
  { type: 'ok', text: '  [OK] oracle_apex / oracle_ebs' },
  { type: 'prompt', text: '$ echo $READY' },
  { type: 'out', text: '> true' },
];

function lineClass(type){
  return type === 'prompt' ? 'term-prompt' : type === 'ok' ? 'term-ok' : type === 'err' ? 'term-err' : 'term-out';
}

function appendLine(text, type){
  const div = document.createElement('div');
  div.className = 'term-line ' + lineClass(type);
  div.textContent = text;
  termBody.appendChild(div);
  termBody.scrollTop = termBody.scrollHeight;
}

function enableShell(){
  termInputRow.classList.add('ready');
  termHint.textContent = "type 'help' and press enter";
  if(!reduceMotion) termInput.focus({ preventScroll: true });
}

function renderStatic(){
  termBody.innerHTML = bootLines.map(l => `<div class="term-line ${lineClass(l.type)}">${l.text}</div>`).join('');
  enableShell();
}

function typeLines(onDone){
  let li = 0;
  function nextLine(){
    if(li >= bootLines.length){ onDone(); return; }
    const line = bootLines[li];
    const div = document.createElement('div');
    div.className = 'term-line ' + lineClass(line.type);
    termBody.appendChild(div);
    let ci = 0;
    const speed = line.type === 'prompt' ? 28 : 9;
    function typeChar(){
      if(ci < line.text.length){
        div.textContent += line.text[ci];
        ci++;
        setTimeout(typeChar, speed);
      } else {
        li++;
        setTimeout(nextLine, line.type === 'prompt' ? 200 : 110);
      }
    }
    typeChar();
  }
  nextLine();
}

if(termBody){
  if(reduceMotion){ renderStatic(); } else { typeLines(enableShell); }
}

/* ---------- Hero load-in stagger ---------- */
window.addEventListener('DOMContentLoaded', () => {
  requestAnimationFrame(() => {
    document.querySelectorAll('.load-in').forEach(el => el.classList.add('in'));
  });
});

/* ---------- Mobile nav drawer ---------- */
const navToggle = document.getElementById('navToggle');
const navDrawer = document.getElementById('navDrawer');
const navOverlay = document.getElementById('navOverlay');

function closeDrawer(){
  navToggle?.classList.remove('open');
  navDrawer?.classList.remove('open');
  navOverlay?.classList.remove('open');
  navToggle?.setAttribute('aria-expanded', 'false');
}
function toggleDrawer(){
  const isOpen = navDrawer?.classList.toggle('open');
  navToggle?.classList.toggle('open', isOpen);
  navOverlay?.classList.toggle('open', isOpen);
  navToggle?.setAttribute('aria-expanded', String(!!isOpen));
}
navToggle?.addEventListener('click', toggleDrawer);
navOverlay?.addEventListener('click', closeDrawer);
navDrawer?.querySelectorAll('a').forEach(a => a.addEventListener('click', closeDrawer));
document.addEventListener('keydown', (e) => { if(e.key === 'Escape') closeDrawer(); });

/* ---------- 3D tilt cards ---------- */
const supportsHover = window.matchMedia('(hover: hover)').matches;
if(!reduceMotion && supportsHover){
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rotateY = px * 8;
      const rotateX = -py * 8;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
    });
  });

  /* ---------- Magnetic buttons ---------- */
  document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.25;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.35;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => { btn.style.transform = 'translate(0,0)'; });
  });
}

/* ---------- Interactive shell commands ---------- */
const COMMANDS = {
  help: () => [
    'available commands:',
    '  about       - who I am',
    '  skills      - tech I work with',
    '  projects    - things I have built',
    '  education   - degrees & certificates',
    '  contact     - how to reach me',
    '  github      - open my GitHub profile',
    '  linkedin    - open my LinkedIn profile',
    '  clear       - clear this terminal',
  ],
  about: () => { scrollToSection('about'); return ['> jumping to about ↴']; },
  skills: () => { scrollToSection('skills'); return ['> jumping to skills ↴']; },
  projects: () => { scrollToSection('projects'); return ['> jumping to projects ↴']; },
  education: () => { scrollToSection('education'); return ['> jumping to education ↴']; },
  contact: () => { scrollToSection('contact'); return ['> jumping to contact ↴']; },
  whoami: () => ['> sumit_yadav — CSE (AI/ML) student, builder of things that see and read'],
  github: () => { window.open('https://github.com/sumityadav04', '_blank', 'noopener'); return ['> opening github.com/sumityadav04']; },
  linkedin: () => { window.open('https://www.linkedin.com/in/sumit-yadav-ociai/', '_blank', 'noopener'); return ['> opening linkedin profile']; },
  email: () => ['> sumit.y04nav@gmail.com'],
  sudo: () => ["> nice try — I only have user privileges on this machine too"],
  clear: () => { termBody.innerHTML = ''; return null; },
};

function scrollToSection(id){
  const el = document.getElementById(id);
  if(el) el.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
}

const history = [];
let historyIndex = -1;

function runCommand(raw){
  const cmd = raw.trim().toLowerCase();
  appendLine('$ ' + raw, 'prompt');
  if(cmd === '') return;
  history.push(raw);
  historyIndex = history.length;
  const handler = COMMANDS[cmd];
  if(!handler){
    appendLine(`> command not found: ${cmd} — type 'help' for a list`, 'err');
    return;
  }
  const out = handler();
  if(out){ out.forEach(line => appendLine(line, 'out')); }
}

if(termInput){
  termInput.addEventListener('keydown', (e) => {
    if(e.key === 'Enter'){
      const val = termInput.value;
      termInput.value = '';
      runCommand(val);
    } else if(e.key === 'ArrowUp'){
      e.preventDefault();
      if(historyIndex > 0){ historyIndex--; termInput.value = history[historyIndex] || ''; }
    } else if(e.key === 'ArrowDown'){
      e.preventDefault();
      if(historyIndex < history.length - 1){ historyIndex++; termInput.value = history[historyIndex] || ''; }
      else { historyIndex = history.length; termInput.value = ''; }
    }
  });
  document.querySelector('.terminal')?.addEventListener('click', () => termInput.focus());
}

/* ---------- Scroll reveal ---------- */
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
revealEls.forEach(el => io.observe(el));

/* ---------- Active nav link on scroll ---------- */
const navLinks = document.querySelectorAll('nav a[data-nav]');
const sections = Array.from(navLinks).map(l => document.querySelector(l.getAttribute('href')));
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      const id = '#' + entry.target.id;
      navLinks.forEach(l => l.classList.toggle('active', l.getAttribute('href') === id));
    }
  });
}, { rootMargin: '-40% 0px -50% 0px' });
sections.forEach(s => s && navObserver.observe(s));

/* ---------- Progress bar, header shrink, back-to-top ---------- */
const progressBar = document.getElementById('progressBar');
const toTop = document.getElementById('toTop');
const header = document.querySelector('header');

function onScroll(){
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = pct + '%';
  toTop.classList.toggle('show', scrollTop > 600);
  header.classList.toggle('scrolled', scrollTop > 40);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
});

/* ---------- Spotlight cursor effect ---------- */
if(!reduceMotion){
  document.querySelectorAll('.spot').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    });
  });
}

/* ---------- Project filters ---------- */
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const match = filter === 'all' || card.dataset.tags.includes(filter);
      card.classList.toggle('hidden', !match);
    });
  });
});

/* ---------- Copy email + toast ---------- */
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg){
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

const copyEmailBtn = document.getElementById('copyEmailBtn');
if(copyEmailBtn){
  copyEmailBtn.addEventListener('click', async () => {
    const email = copyEmailBtn.dataset.email;
    try{
      await navigator.clipboard.writeText(email);
      showToast('Email copied to clipboard');
    } catch(err){
      showToast('Copy failed — ' + email);
    }
  });
}

/* ---------- Keyboard shortcut: "/" focuses terminal input ---------- */
document.addEventListener('keydown', (e) => {
  if(e.key === '/' && document.activeElement !== termInput){
    e.preventDefault();
    scrollToSection('home-terminal');
    termInput?.focus();
  }
});