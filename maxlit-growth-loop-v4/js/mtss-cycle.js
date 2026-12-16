/* MaxLiteracy Assessment & MTSS cycle (v4)
   An interactive version of the "Assessment & MTSS Cycle" slide.
   All positions are in the 1135 x 740 space of the SVG's viewBox.
   DRAFT COPY: about, who, when and the overview need the program team's sign-off. */

/* shape: circle = assessment, box = instruction, bar = Program Assessments */
const STEPS = [
  { group: 'Tier 1', sub: 'Core Instruction for All' },
  { key:'screening', shape:'circle', x:110, y:350, w:180, h:180, big:true, tiers:[1,2,3],
    name:'Universal Screening & Growth Monitoring',
    about:'Every student is screened at set points in the year. Results show who is on track and who may need more support, and the same measures track growth over time.',
    who:'All students', when:'Beginning, middle and end of year' },
  { key:'core', shape:'box', x:360, y:350, w:220, h:180, tiers:[1], tier:'Tier 1',
    name:'Collaborative Core Time', desc:'Core instruction with embedded assessment',
    about:'Whole-class core instruction for every student. Checks for understanding are built into the lessons, so teachers see how the class is doing as they teach.',
    who:'All students (Tier 1)', when:'Daily' },
  { key:'winn', shape:'box', x:640, y:350, w:220, h:180, tiers:[1,2], tier:'Tiers 1 & 2',
    name:'WINN Time', desc:'Small group lessons aligned to daily core',
    about:'“What I Need Now” time. Students work in small groups on lessons that line up with that day’s core instruction, giving extra practice or extension.',
    who:'Tier 1 and Tier 2 students', when:'Daily, after core' },
  { key:'flex', shape:'box', x:920, y:350, w:220, h:180, tiers:[1], tier:'Tier 1',
    name:'End-of-Unit Flex Days & Assessments',
    about:'At the end of each unit, flex days are used to reteach, review or extend, and unit assessments measure what students learned. Results feed back into screening and planning for the next unit.',
    who:'All students', when:'End of each unit' },
  { key:'program', shape:'bar', x:640, y:147, w:780, h:56, tiers:[1],
    name:'Program Assessments', desc:'inform every Tier 1 step',
    about:'The program’s built-in assessments inform all three Tier 1 parts of the cycle: core time, small groups and end-of-unit decisions.',
    who:'All students', when:'Throughout each unit' },
  { group: 'Tiers 2 & 3', sub: 'Support path for students who need more' },
  { key:'diagnostic', shape:'circle', x:360, y:640, w:146, h:146, tiers:[3],
    name:'Diagnostic Skills Assessment',
    about:'Students flagged by screening take a diagnostic to pinpoint which specific skills need work. The results decide which intervention lessons they get.',
    who:'Students flagged by screening', when:'As needed' },
  { key:'intervention', shape:'box', x:640, y:640, w:220, h:180, tiers:[2,3], tier:'Tiers 2 & 3',
    name:'WINN Time Intervention', desc:'Skill-specific lessons + quick checks',
    about:'Targeted and intensive support from the Support & Acceleration Lesson Bank: skill-specific lessons, each with a quick check to see whether the skill is in place.',
    who:'Tier 2 and Tier 3 students', when:'During WINN Time' },
  { key:'progress', shape:'circle', x:920, y:640, w:146, h:146, tiers:[3],
    name:'Ongoing Progress Monitoring',
    about:'Frequent, brief checks show whether intervention is working. Results adjust the intervention plan and inform end-of-unit decisions.',
    who:'Students receiving intervention', when:'Every 1–3 weeks' }
];

/* shown in the panel until a step is selected */
const OVERVIEW = [
  'The top row is the core cycle every student goes through, left to right from screening, then the purple loop returns to screening for the next unit. Program assessments inform every core step.',
  'The bottom row is the support path: students flagged by screening get a diagnostic, targeted intervention and progress monitoring, which feeds back into end-of-unit decisions. Tier 2 small groups connect the two rows.'
];
const DRAFT_NOTE = 'Descriptions are draft copy, to be edited to match program language.';

/* d = line, heads = [tip x, tip y, angle]. Two heads = a two-way arrow. */
const ARROWS = [
  { from:'screening', to:'core',  t:1, d:'M203 350H234', heads:[[247,350,0]] },
  { from:'core', to:'winn',       t:1, d:'M473 350H514', heads:[[527,350,0]] },
  { from:'winn', to:'flex',       t:1, d:'M753 350H794', heads:[[807,350,0]] },
  { from:'flex', to:'screening',  t:1, d:'M1033 350H1090Q1120 350 1120 320V70Q1120 40 1090 40H140Q110 40 110 70V243', heads:[[110,257,90]] },
  { from:'program', to:'core',    t:1, d:'M360 178V243', heads:[[360,257,90]] },
  { from:'program', to:'winn',    t:1, d:'M640 178V243', heads:[[640,257,90]] },
  { from:'program', to:'flex',    t:1, d:'M920 178V243', heads:[[920,257,90]] },
  { from:'screening', to:'diagnostic', t:3, dots:true, d:'M122 446C135 562 190 638 264 640', heads:[[284,640,0]] },
  { from:'diagnostic', to:'intervention', t:3, d:'M436 640H514', heads:[[527,640,0]] },
  { from:'intervention', to:'winn', t:2, dots:true, d:'M624 542V464', heads:[[624,443,-90]] },
  { from:'winn', to:'intervention', t:3, dots:true, d:'M656 448V526', heads:[[656,547,90]] },
  { from:'intervention', to:'progress', t:3, d:'M766 640H831', heads:[[844,640,0],[753,640,180]] },
  { from:'progress', to:'flex',   t:3, d:'M920 564V456', heads:[[920,443,-90]] }
];
const LABELS = [
  { t:1, x:640, y:40, text:'Repeats every unit' },
  { t:3, x:350, y:520, text:'Support path for students who need more' }
];

/* Tier filters: the arrows of that color, the steps at both ends of them, and
   Universal Screening (every student). Listed in path order for the stacked layout. */
const PATHS = {
  1: ['screening','core','winn','flex','program'],
  2: ['screening','intervention','winn'],
  3: ['screening','diagnostic','intervention','progress','flex','winn']
};
/* order of the walk-through for all tiers; with a tier picked it follows PATHS */
const WALK = ['screening','core','winn','flex','diagnostic','intervention','progress','program'];

const NODES = STEPS.filter(s => s.key);
const byKey = k => NODES.find(s => s.key === k);
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c]);
/* keep "Tiers 2 & 3" together */
const nb = s => esc(s).replace(/ &amp; (\d)/g, '&nbsp;&amp;&nbsp;$1');

const map = document.getElementById('map'), lines = document.getElementById('lines');
const info = document.getElementById('info'), status = document.getElementById('srStatus');
const prevBtn = document.getElementById('prev'), nextBtn = document.getElementById('next');
const filterBtns = [...document.querySelectorAll('.filter button')];
const narrow = matchMedia('(max-width:999px)');
let view = 'all', sel = null;

/* ---------- build once ---------- */
const W = 1135, H = 740;
const pct = (v, of) => (v / of * 100).toFixed(3) + '%';
STEPS.forEach(s => {
  if (s.group) {                       /* headings: only shown in the stacked layout */
    const h = document.createElement('p');
    h.className = 'grp';
    h.innerHTML = '<b>' + nb(s.group) + '</b> ' + esc(s.sub);
    map.appendChild(h); return;
  }
  const b = document.createElement('button');
  b.type = 'button'; b.dataset.key = s.key;
  b.className = 'step step--' + s.shape + (s.big ? ' step--big' : '');
  b.style.cssText = 'left:' + pct(s.x, W) + ';top:' + pct(s.y, H) + ';width:' + pct(s.w, W) + ';height:' + pct(s.h, H);
  b.innerHTML =
    (s.tier ? '<span class="step__tier">' + nb(s.tier) + '</span>' : '') +
    '<span class="step__name">' + nb(s.name) + '</span>' +
    (s.desc ? ' <span class="step__desc">' + nb(s.desc) + '</span>' : '');
  map.appendChild(b);
});
LABELS.forEach(l => {
  const p = document.createElement('p');
  p.className = 'lbl'; p.dataset.t = l.t; p.textContent = l.text;
  p.style.cssText = 'left:' + pct(l.x, W) + ';top:' + pct(l.y, H);
  map.appendChild(p);
});
lines.innerHTML = ARROWS.map((a, i) =>
  '<g class="arrow' + (a.dots ? ' is-dots' : '') + '" data-i="' + i + '" data-t="' + a.t + '">' +
  '<path d="' + a.d + '"' + (a.dots ? '' : ' pathLength="1"') + '/>' +
  a.heads.map(h => '<polygon points="0,0 -19,-12 -19,12" transform="translate(' + h[0] + ' ' + h[1] + ') rotate(' + h[2] + ')"/>').join('') +
  '</g>').join('');

/* ---------- state ---------- */
const inView = s => view === 'all' || PATHS[view].includes(s.key);
const arrowInView = a => view === 'all' || a.t === +view;
const touches = (a, k) => a.from === k || a.to === k;
const walk = () => view === 'all' ? WALK : PATHS[view];

function render() {
  map.querySelectorAll('.step').forEach(b => {
    const s = byKey(b.dataset.key), on = s.key === sel;
    b.classList.toggle('is-sel', on);
    b.classList.toggle('is-out', !inView(s));            /* stacked layout hides these */
    b.setAttribute('aria-pressed', String(on));
  });
  map.querySelectorAll('.grp').forEach(g => g.classList.toggle('is-out', view !== 'all'));
  map.querySelectorAll('.lbl').forEach(l => l.classList.toggle('is-out', view !== 'all' && l.dataset.t !== view));
  lines.querySelectorAll('.arrow').forEach(g => {
    const a = ARROWS[g.dataset.i];
    g.classList.toggle('is-out', !arrowInView(a) || (!!sel && !touches(a, sel)));
  });
  filterBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
  const i = walk().indexOf(sel);
  nextBtn.textContent = !sel ? 'Walk through' : i === walk().length - 1 ? 'Start over' : 'Next step';
  if (i <= 0 && document.activeElement === prevBtn) nextBtn.focus();
  prevBtn.disabled = i <= 0;
  renderInfo();
}

/* stacked layout: put the steps in path order, with an arrow only where the
   diagram really has one between a step and the next */
const home = [...map.querySelectorAll('.grp, .step')];
function order() {
  const keep = document.activeElement;
  const path = view === 'all' ? home : PATHS[view].map(k => map.querySelector('[data-key="' + k + '"]'));
  path.concat(home.filter(el => !path.includes(el))).forEach(el => map.appendChild(el));
  path.forEach((el, i) => {
    const next = path[i + 1];
    const a = next && ARROWS.find(a => a.from === el.dataset.key && a.to === next.dataset.key && arrowInView(a));
    el.classList.toggle('has-next', !!a);
    el.classList.toggle('is-two-way', !!a && a.heads.length === 2);
    if (a) el.dataset.next = a.t;
  });
  if (map.contains(keep)) keep.focus({ preventScroll: true });
}

/* the panel. Links are read straight from ARROWS, so they always match the picture. */
function links(k, dir) {
  const out = new Set();
  ARROWS.filter(arrowInView).forEach(a => {
    const two = a.heads.length === 2;
    if (dir === 'to') { if (a.from === k) out.add(a.to); else if (two && a.to === k) out.add(a.from); }
    else if (a.to === k) out.add(a.from); else if (two && a.from === k) out.add(a.to);
  });
  return [...out];
}
const linkList = (title, keys) => keys.length
  ? '<h3>' + title + '</h3><div class="info__links">' + keys.map(k =>
      '<button type="button" data-go="' + k + '">' + nb(byKey(k).name) + '</button>').join('') + '</div>' : '';
function renderInfo() {
  const s = sel && byKey(sel);
  info.classList.toggle('is-open', !!s);
  info.innerHTML = !s
    ? '<h2>How the cycle works</h2>' + OVERVIEW.map(p => '<p>' + esc(p) + '</p>').join('') + linkList('Start with', [walk()[0]]) +
      '<p class="info__note">' + esc(DRAFT_NOTE) + '</p>'
    : '<p class="info__tags">' + s.tiers.map(t => '<span data-t="' + t + '">Tier ' + t + '</span>').join('') + '</p>' +
      '<h2>' + nb(s.name) + '</h2><p>' + esc(s.about) + '</p>' +
      '<h3>Who</h3><p>' + esc(s.who) + '</p><h3>When</h3><p>' + esc(s.when) + '</p>' +
      linkList('Comes from', links(sel, 'from')) + linkList('Leads to', links(sel, 'to')) +
      '<button type="button" class="info__clear">Back to overview</button>';
  placeInfo();
}
/* beside (or under) the diagram. stacked: right under the step that was tapped */
function placeInfo() {
  if (narrow.matches && sel) map.querySelector('[data-key="' + sel + '"]').after(info);
  else map.after(info);
}

function select(k) {
  sel = k;
  if (!inView(byKey(sel))) { view = 'all'; order(); }    /* a greyed step opens all tiers */
  render();
  status.textContent = byKey(sel).name + ' selected';
}
function clearSel() {
  const b = map.querySelector('[data-key="' + sel + '"]');
  sel = null; render(); status.textContent = 'Overview';
  if (b) b.focus({ preventScroll: true });
}
/* picking a tier draws that tier's solid lines in once */
function setView(v) {
  if (v === view && !sel) return;
  view = v; sel = null; order(); render();
  lines.querySelectorAll('.arrow').forEach(g => g.classList.remove('is-draw'));
  void lines.getBoundingClientRect();
  if (v !== 'all') lines.querySelectorAll('.arrow:not(.is-out)').forEach((g, i) => {
    g.style.setProperty('--d', i * 70 + 'ms'); g.classList.add('is-draw');
  });
  status.textContent = 'Showing ' + filterBtns.find(b => b.dataset.view === v).textContent;
}
function step(by) {
  const w = walk(), i = w.indexOf(sel);
  select(w[(i + by + w.length) % w.length]);
  if (narrow.matches) map.querySelector('.is-sel').scrollIntoView({ block: 'start',
    behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
}

map.addEventListener('click', e => {
  const b = e.target.closest('.step'); if (!b) return;
  if (b.dataset.key === sel) clearSel(); else select(b.dataset.key);
});
info.addEventListener('click', e => {
  e.stopPropagation();
  const go = e.target.closest('[data-go]');
  if (go) { select(go.dataset.go); map.querySelector('.is-sel').focus({ preventScroll: !narrow.matches }); }
  else if (e.target.closest('.info__clear')) clearSel();
});
filterBtns.forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));
nextBtn.addEventListener('click', () => step(1));
prevBtn.addEventListener('click', () => step(-1));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && sel) clearSel(); });
narrow.addEventListener('change', placeInfo);
order(); render();
