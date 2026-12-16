/* MaxLiteracy Assessment & MTSS cycle (v4)
   An interactive version of the "Assessment & MTSS Cycle" slide. Step names,
   tiers and descriptions are the slide's own words; so are the arrows.
   All positions are in the 1200 x 622 space of the SVG's viewBox. */

/* shape: circle = assessment, box = instruction (as on the slide) */
const STEPS = [
  { group: 'Tier 1', sub: 'Core Instruction for All' },
  { key:'screening', shape:'circle', x:112, y:298, w:192, h:192, big:true,
    name:'Universal Screening & Growth Monitoring' },
  { key:'core', shape:'box', x:395, y:298, w:220, h:144, tiers:[1], tier:'Tier 1',
    name:'Collaborative Core Time', desc:'Core Instruction with Embedded Assessment' },
  { key:'winn', shape:'box', x:685, y:298, w:220, h:144, tiers:[1,2], tier:'Tiers 1 & 2',
    name:'WINN Time', desc:'Small Group Lessons Aligned to Daily Core Instruction' },
  { key:'flex', shape:'box', x:975, y:298, w:220, h:144, tiers:[1], tier:'Tier 1',
    name:'End-of-Unit Flex Days & Assessments' },
  { key:'program', shape:'circle', x:685, y:104, w:116, h:116,
    name:'Program Assessments' },
  { group: 'Tiers 2 & 3', sub: 'Targeted and Intensive Support' },
  { key:'diagnostic', shape:'circle', x:395, y:532, w:140, h:140,
    name:'Diagnostic Skills Assessment' },
  { key:'intervention', shape:'box', x:685, y:532, w:270, h:152, tiers:[2,3], tier:'Tiers 2 & 3',
    name:'WINN Time Intervention',
    desc:'Support & Acceleration Lesson Bank: Skill-specific Lessons and Quick Check Assessments' },
  { key:'progress', shape:'circle', x:975, y:532, w:140, h:140,
    name:'Ongoing Progress Monitoring' }
];

/* d = line, heads = [tip x, tip y, angle]. Two-way arrows have both:true.
   WINN Time <-> Intervention is one dotted line in two halves (pink up, blue
   down), so it is two entries that share the same two steps. */
const ARROWS = [
  { from:'screening', to:'core',  t:1, d:'M212 298H270', heads:[[281,298,0]] },
  { from:'core', to:'winn',       t:1, d:'M507 298H560', heads:[[571,298,0]] },
  { from:'winn', to:'flex',       t:1, d:'M797 298H850', heads:[[861,298,0]] },
  { from:'flex', to:'screening',  t:1, main:true,
    d:'M1087 298H1122Q1182 298 1182 240C1182 92 930 14 660 14C350 14 150 78 116 184', heads:[[112,199,101]] },
  { from:'program', to:'core',    t:1, d:'M625 104H560Q395 104 395 211', heads:[[395,222,90]] },
  { from:'program', to:'winn',    t:1, d:'M685 164V211', heads:[[685,222,90]] },
  { from:'program', to:'flex',    t:1, d:'M745 104H810Q975 104 975 211', heads:[[975,222,90]] },
  { from:'screening', to:'diagnostic', t:3, dots:true, d:'M146 396C166 478 226 530 308 532', heads:[[321,532,0]] },
  { from:'diagnostic', to:'intervention', t:3, d:'M467 532H535', heads:[[546,532,0]] },
  { from:'intervention', to:'winn', both:true, t:2, dots:true, d:'M685 410V391', heads:[[685,374,-90]] },
  { from:'winn', to:'intervention', both:true, t:3, dots:true, d:'M685 419V438', heads:[[685,452,90]] },
  { from:'intervention', to:'progress', both:true, t:3, d:'M835 532H890', heads:[[901,532,0],[824,532,180]] },
  { from:'progress', to:'flex',   t:3, d:'M975 460V385', heads:[[975,374,-90]] }
];

/* Tier filters: the arrows of that color, the steps at both ends of them, and
   Universal Screening (every student). Listed in path order for the stacked layout. */
const PATHS = {
  1: ['screening','core','winn','flex','program'],
  2: ['screening','intervention','winn'],
  3: ['screening','diagnostic','intervention','progress','flex','winn']
};

const NODES = STEPS.filter(s => s.key);
const byKey = k => NODES.find(s => s.key === k);
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c]);
/* keep "Tiers 2 & 3" and the last two words of a line together */
const nb = s => esc(s).replace(/ &amp; (\d)/g, '&nbsp;&amp;&nbsp;$1');

const map = document.getElementById('map'), lines = document.getElementById('lines');
const info = document.getElementById('info'), status = document.getElementById('srStatus');
const filterBtns = [...document.querySelectorAll('.filter button')];
const narrow = matchMedia('(max-width:999px)');
let view = 'all', sel = null;

/* ---------- build once ---------- */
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
  b.style.cssText = 'left:' + pct(s.x, 1200) + ';top:' + pct(s.y, 622) + ';width:' + pct(s.w, 1200) + ';height:' + pct(s.h, 622);
  b.innerHTML =
    (s.tier ? '<span class="step__tier">' + s.tiers.map(t => '<i data-t="' + t + '" aria-hidden="true"></i>').join('') + nb(s.tier) + '</span>' : '') +
    '<span class="step__name">' + nb(s.name) + '</span>' +
    (s.desc ? '<span class="step__desc">' + nb(s.desc) + '</span>' : '');
  map.appendChild(b);
});
lines.innerHTML = ARROWS.map((a, i) =>
  '<g class="arrow' + (a.dots ? ' is-dots' : '') + (a.main ? ' is-main' : '') + '" data-i="' + i + '" data-t="' + a.t + '">' +
  '<path d="' + a.d + '"' + (a.dots ? '' : ' pathLength="1"') + '/>' +
  a.heads.map(h => '<polygon points="0,0 -17,-11 -17,11" transform="translate(' + h[0] + ' ' + h[1] + ') rotate(' + h[2] + ')"/>').join('') +
  '</g>').join('');

/* ---------- state ---------- */
const inView = s => view === 'all' || PATHS[view].includes(s.key);
const arrowInView = a => view === 'all' || a.t === +view;
const touches = (a, k) => a.from === k || a.to === k;

function render() {
  const near = new Set([sel]);
  if (sel) ARROWS.forEach(a => { if (touches(a, sel) && arrowInView(a)) { near.add(a.from); near.add(a.to); } });
  map.querySelectorAll('.step').forEach(b => {
    const s = byKey(b.dataset.key), on = s.key === sel;
    b.classList.toggle('is-sel', on);
    b.classList.toggle('is-out', !inView(s) || (!!sel && !near.has(s.key)));
    b.classList.toggle('is-hidden', !inView(s));         /* stacked layout hides these */
    b.setAttribute('aria-pressed', String(on));
  });
  map.querySelectorAll('.grp').forEach(g => g.classList.toggle('is-hidden', view !== 'all'));
  lines.querySelectorAll('.arrow').forEach(g => {
    const a = ARROWS[g.dataset.i];
    g.classList.toggle('is-out', !arrowInView(a) || (!!sel && !touches(a, sel)));
  });
  filterBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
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

/* under the diagram: what the selected step connects to. Read straight from
   ARROWS, so it can never disagree with the picture. */
function links(k, dir) {
  const out = new Map();
  ARROWS.filter(arrowInView).forEach(a => {
    let other = null;
    /* a half of the dotted line is one-way when only its own tier is showing */
    const both = a.both && (view === 'all' || a.heads.length === 2);
    if (dir === 'to') other = a.from === k ? a.to : both && a.to === k ? a.from : null;
    else other = a.to === k ? a.from : both && a.from === k ? a.to : null;
    if (other) out.set(other, (out.get(other) || new Set()).add(a.t));
  });
  return [...out];
}
const linkList = (title, list) => list.length
  ? '<div class="info__col"><p class="info__h">' + title + '</p><ul>' + list.map(([k, ts]) =>
      '<li><button type="button" class="info__link" data-go="' + k + '">' +
      [...ts].sort().map(t => '<i data-t="' + t + '" aria-hidden="true"></i>').join('') +
      '<span>' + nb(byKey(k).name) + '</span></button></li>').join('') + '</ul></div>' : '';
function renderInfo() {
  const s = sel && byKey(sel);
  info.classList.toggle('is-open', !!s);
  info.innerHTML = !s ? '<p class="info__hint">Select a step to see what it connects&nbsp;to.</p>' :
    '<div class="info__main">' + (s.tier ? '<p class="info__tier">' + nb(s.tier) + '</p>' : '') +
    '<h2>' + nb(s.name) + '</h2>' + (s.desc ? '<p>' + nb(s.desc) + '</p>' : '') + '</div>' +
    linkList('Comes from', links(sel, 'from')) + linkList('Leads to', links(sel, 'to')) +
    '<button type="button" class="info__clear">Clear selection</button>';
  placeInfo();
}
/* wide: under the diagram. stacked: right under the step that was tapped */
function placeInfo() {
  if (narrow.matches && sel) map.querySelector('[data-key="' + sel + '"]').after(info);
  else map.after(info);
}

function select(k, fromInfo) {
  sel = k === sel && !fromInfo ? null : k;
  /* a step outside the filter, or with no line of that color, opens all tiers */
  if (sel && view !== 'all' && !(inView(byKey(sel)) && ARROWS.some(a => touches(a, sel) && arrowInView(a)))) { view = 'all'; order(); }
  render();
  if (!sel) { status.textContent = 'Selection cleared'; return; }
  status.textContent = byKey(sel).name + ' selected';
  if (fromInfo) map.querySelector('[data-key="' + sel + '"]').focus({ preventScroll: !narrow.matches });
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

map.addEventListener('click', e => { const b = e.target.closest('.step'); if (b) select(b.dataset.key); });
info.addEventListener('click', e => {
  e.stopPropagation();
  const go = e.target.closest('[data-go]');
  if (go) return select(go.dataset.go, true);
  if (e.target.closest('.info__clear')) clearSel();
});
function clearSel() {
  const b = map.querySelector('[data-key="' + sel + '"]');
  sel = null; render(); status.textContent = 'Selection cleared';
  if (b) b.focus({ preventScroll: true });
}
filterBtns.forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && sel) clearSel(); });
narrow.addEventListener('change', placeInfo);
order(); render();
