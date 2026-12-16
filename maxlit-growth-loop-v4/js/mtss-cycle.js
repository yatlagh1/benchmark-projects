/* MaxLiteracy Assessment & MTSS cycle (v4)
   An interactive version of the "Assessment & MTSS Cycle" slide.
   All positions are in the 1135 x 740 space of the SVG's viewBox.
   The page around the graphic follows maxlit-growth-loop-v2 and shares its stylesheet.
   PLACEHOLDER COPY: about, who and when need the program team's sign-off. Screening,
   Diagnostic and Progress Monitoring show the approved GUIDES instead. */

/* shape: circle = assessment, box = instruction, bar = Program Assessments */
const STEPS = [
  { group: 'Tier 1', sub: 'Core Instruction for All' },
  { key:'screening', icon:'fa-magnifying-glass-chart', shape:'circle', x:110, y:350, w:180, h:180, big:true, tiers:[1,2,3],
    name:'Universal Screening & Growth Monitoring' },
  { key:'core', icon:'fa-chalkboard-user', shape:'box', x:360, y:350, w:220, h:180, tiers:[1], tier:'Tier 1',
    name:'Collaborative Core Time', desc:'Core instruction with embedded assessment',
    about:'Whole-class core instruction for every student. Checks for understanding are built into the lessons, so teachers see how the class is doing as they teach.',
    who:'All students (Tier 1)', when:'Daily' },
  { key:'winn', icon:'fa-people-group', shape:'box', x:640, y:350, w:220, h:180, tiers:[1,2], tier:'Tiers 1 & 2',
    name:'WINN Time', desc:'Small group lessons aligned to daily core',
    about:'“What I Need Now” time. Students work in small groups on lessons that line up with that day’s core instruction, giving extra practice or extension.',
    who:'Tier 1 and Tier 2 students', when:'Daily, after core' },
  { key:'flex', icon:'fa-clipboard-check', shape:'box', x:920, y:350, w:220, h:180, tiers:[1], tier:'Tier 1',
    name:'End-of-Unit Flex Days & Assessments',
    about:'At the end of each unit, flex days are used to reteach, review or extend, and unit assessments measure what students learned. Results feed back into screening and planning for the next unit.',
    who:'All students', when:'End of each unit' },
  { key:'program', icon:'fa-list-check', shape:'bar', x:640, y:147, w:780, h:56, tiers:[1],
    name:'Program Assessments', desc:'inform every Tier 1 step',
    about:'The program’s built-in assessments inform all three Tier 1 parts of the cycle: core time, small groups and end-of-unit decisions.',
    who:'All students', when:'Throughout each unit' },
  { group: 'Tiers 2 & 3', sub: 'Support path for students who need more' },
  { key:'diagnostic', icon:'fa-stethoscope', shape:'circle', x:360, y:640, w:146, h:146, tiers:[2,3],
    name:'Diagnostic Skills Assessment' },
  { key:'intervention', icon:'fa-bullseye', shape:'box', x:640, y:640, w:220, h:180, tiers:[2,3], tier:'Tiers 2 & 3',
    name:'WINN Time Intervention', desc:'Skill-specific lessons + quick checks',
    about:'Targeted and intensive support from the Support & Acceleration Lesson Bank: skill-specific lessons, each with a quick check to see whether the skill is in place.',
    who:'Tier 2 and Tier 3 students', when:'During WINN Time' },
  { key:'progress', icon:'fa-chart-line', shape:'circle', x:920, y:640, w:146, h:146, tiers:[2,3],
    name:'Ongoing Progress Monitoring' }
];

/* Steps and screenshots for three sections. Text and images are the approved ones
   from maxlit-growth-loop-v2; a step with no image has none planned. */
const GUIDES = {
  screening: { short: 'Screening', students: "All Students", groups: [
    { theme: "Identify At-Risk Students to Ensure Growth", items: [
      { t: "Administer Screeners to All Students",
        do: ["Administer Grade-Level Screening and Growth Assessments"],
        img: ["s1-1.png"] },
      { t: "Score and Examine Item-Level Data in Grade View",
        do: ["For necessary subtests, score recordings in Grade View",
             "Review item level data in Grade View as necessary to see individual student responses to each item for error analysis"],
        img: ["s1-2.png"] },
      { t: "Review Screening Results in Reports",
        do: ["Access the Screener Test Score Comparison Report",
             "Use composite scores to identify at-risk students",
             "Review Decoding Threshold column to identify students needing foundational skills support in Grades 2-5"],
        img: ["s1-3.png"] },
      { t: "Create a Reading Profile for Each Student",
        do: ["Review subtest scores and interpret each student’s “Reading Profile”"],
        img: ["s1-4.png"] },
      { t: "Review Data & Recommendations",
        do: ["Click the lightbulb to access instructional recommendations including a list of skills in need of support and instructional resources",
             "Determine potential skill areas for emphasis and small-groupings"],
        img: ["s1-5.png"] },
      { t: "RAN Task for At-Risk Students",
        do: ["For K-2 Students, administer RAN Tasks to students at high-risk or some-risk for reading difficulties (based on composite score) to identify additional potential causes for reading difficulties",
             "Access Test Score Comparison Report for RAN results"],
        img: ["s1-6.png"] },
      { t: "Decision Making on Tiered Support",
        do: ["Make decisions on students needing Tier 2 or Tier 3 support and move on to gathering Diagnostic Assessment data"],
        img: [] }
    ] },
    { theme: "Track Growth to End-of-Year Expectations, At-Risk Status, and Program Efficacy", items: [
      { t: "Use Additional Screening Administrations to Track Growth Overall and for Essential Skills",
        do: ["Administer the Winter and Spring Screening and Growth Assessments",
             "Access the Test Score Overview to check growth to end-of-year expectations over time"],
        img: ["s1-8.jpg"] }
    ] }
  ] },
  diagnostic: { short: 'Diagnostic', students: "Students Receiving Tier 2 & Tier 3 Support", groups: [
    { theme: "Determine the Starting Point for Tiered Support", items: [
      { t: "Administer Diagnostic Assessments",
        do: ["Select Diagnostic assessment to administer based on screening data",
             "For each completed subtest, if the student scores at or above 80%, administer the next subtest. If below 80% stop"],
        img: ["s2-1.png"] },
      { t: "Review Diagnostic Data & Recommendations",
        do: ["Access Test Score Comparison report and recommendations to view placement for Tier 2 or Tier 3 starting points for instruction",
             "Click the lightbulb to access recommendations for quick connections to the Support and Acceleration Lesson Bank to access instructional materials"],
        img: ["s2-2-1.png", "s2-2-2.png"] }
    ] },
    { theme: "Finalize Tiered Support Systems", items: [
      { t: "Begin Implementation of Tier 2 and Tier 3 Support and Progress Monitoring",
        do: ["Educators make final decisions on the level, frequency, and setting for each student receiving Tier 2 or Tier 3 support. Create a progress monitoring schedule."],
        img: [] }
    ] }
  ] },
  progress: { short: 'Progress Monitoring', students: "Students Receiving Tier 2 & Tier 3 Support", groups: [
    { theme: "Track Progress Over Time to Ensure Tiered Support Leads to Meaningful Growth", items: [
      { t: "Track Response-to-Intervention and Adjust As Necessary",
        do: ["Administer specific progress monitoring types based on Diagnostic Assessment data",
             "Review the Test Score Comparison Report with trend line to identify if student performance is tracking to the end of year benchmark",
             "If data points track or are above the trend line, continue with implementation of tiered instructional support",
             "If multiple data points are below the trend line, revisit the support plan for the individual student - is an increase in time or setting warranted? Would another change unlock growth?"],
        img: ["s5-1.jpg"] }
    ] }
  ] }
};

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
/* order of Previous / Next for all tiers; with a tier picked they follow PATHS */
const WALK = ['screening','core','winn','flex','diagnostic','intervention','progress','program'];
/* the note beside the toggle */
const KEY = { all:'Line colors show each tier’s path', 1:'Core Instruction for All', 2:'Targeted Support', 3:'Intensive Support' };

const NODES = STEPS.filter(s => s.key);
const byKey = k => NODES.find(s => s.key === k);
const $ = id => document.getElementById(id);
const esc = v => String(v).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' })[c]);
/* keep "Tiers 2 & 3" and the last two words of a line together */
const nb = s => esc(s).replace(/ &amp; (\d)/g, '&nbsp;&amp;&nbsp;$1');
const nw = s => s.split(' ').length < 3 ? nb(s) : nb(s).replace(/ ([^ <>]+)$/, '&nbsp;$1');
const fa = n => '<i class="fa-solid ' + n + '" aria-hidden="true"></i>';
const tierName = s => s.tiers.length === 3 ? 'All tiers' : s.tiers.length === 2 ? 'Tiers ' + s.tiers.join(' & ') : 'Tier ' + s.tiers[0];

const map = $('map'), lines = $('lines'), loop = $('loop'), detail = $('detail'), status = $('srStatus'), wrap = loop.querySelector('.ringwrap');
const segBtns = [...document.querySelectorAll('.seg button')];
const isList = matchMedia('(max-width:859px)'), isWide = matchMedia('(min-width:1240px)'), calm = matchMedia('(prefers-reduced-motion:reduce)');
const smooth = () => calm.matches ? 'auto' : 'smooth';
let view = 'all', sel = null;

/* ---------- build once ---------- */
const W = 1135, H = 740;
const pct = (v, of) => (v / of * 100).toFixed(3) + '%';
STEPS.forEach(s => {
  if (s.group) {                       /* headings: only shown in the phone list */
    const h = document.createElement('p');
    h.className = 'grp';
    h.innerHTML = '<b>' + nb(s.group) + '</b> ' + esc(s.sub);
    map.appendChild(h); return;
  }
  const b = document.createElement('button');
  b.type = 'button'; b.dataset.key = s.key;
  b.className = 'step step--' + s.shape + (s.big ? ' step--big' : '');
  b.style.cssText = 'left:' + pct(s.x, W) + ';top:' + pct(s.y, H) + ';width:' + pct(s.w, W) + ';height:' + pct(s.h, H);
  b.innerHTML = '<span class="step__badge">' + fa(s.icon) + '</span>' +
    (s.tier ? '<span class="step__tier">' + nb(s.tier) + '</span>' : '') +
    '<span class="step__name">' + nb(s.name) + '</span>' +
    (s.desc ? ' <span class="step__desc">' + nb(s.desc) + '</span>' : '') +
    '<i class="step__chev fa-solid fa-chevron-down" aria-hidden="true"></i>';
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
  a.heads.map(h => '<polygon points="0,0 -18,-10 -18,10" transform="translate(' + h[0] + ' ' + h[1] + ') rotate(' + h[2] + ')"/>').join('') +
  '</g>').join('');
$('go').innerHTML = Object.keys(GUIDES).map(k => '<li><a class="btn-ghost" href="#' + k + '"><i class="fa-regular fa-images" aria-hidden="true"></i>' + esc(GUIDES[k].short) + '</a></li>').join('');

/* ---------- state ---------- */
const inView = s => view === 'all' || PATHS[view].includes(s.key);
const arrowInView = a => view === 'all' || a.t === +view;
const touches = (a, k) => a.from === k || a.to === k;
const walk = () => view === 'all' ? WALK : PATHS[view];

function render(fresh) {
  map.querySelectorAll('.step').forEach(b => {
    const s = byKey(b.dataset.key), on = s.key === sel;
    b.classList.toggle('is-sel', on);
    b.classList.toggle('is-out', !inView(s));            /* the phone list hides these */
    b.setAttribute('aria-expanded', String(on));
  });
  map.querySelectorAll('.grp').forEach(g => g.classList.toggle('is-out', view !== 'all'));
  map.querySelectorAll('.lbl').forEach(l => l.classList.toggle('is-out', view !== 'all' && l.dataset.t !== view));
  lines.querySelectorAll('.arrow').forEach(g => {
    const a = ARROWS[g.dataset.i];
    g.classList.toggle('is-out', !arrowInView(a) || (view === 'all' && !!sel && !touches(a, sel)));
  });
  segBtns.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
  $('key').innerHTML = (view === 'all' ? '' : '<i class="seg__sw" data-t="' + view + '" aria-hidden="true"></i>') + '<span>' + (view === 'all' && !sel ? 'Select a stage to explore' : KEY[view]) + '</span>';
  renderDetail(fresh);
}

/* phone list: stages in path order, joined only where the diagram really has an arrow */
const home = [...map.querySelectorAll('.grp, .step')];
function order() {
  const keep = document.activeElement;
  const path = view === 'all' ? home : PATHS[view].map(k => map.querySelector('[data-key="' + k + '"]'));
  path.concat(home.filter(el => !path.includes(el))).forEach(el => map.appendChild(el));
  path.forEach((el, i) => {
    const next = path[i + 1];
    const a = next && ARROWS.find(a => a.from === el.dataset.key && a.to === next.dataset.key && arrowInView(a));
    el.classList.toggle('has-next', !!a);
    if (a) el.dataset.next = a.t;
  });
  if (map.contains(keep)) keep.focus({ preventScroll: true });
}

/* ---------- panel: same parts as v2 ---------- */
const forLine = t => '<p class="d-for"><i class="fa-solid fa-user-group d-for__ic" aria-hidden="true"></i>' +
  '<span><span class="d-for__l">For</span> ' + nb(t) + '</span></p>';
function guideBlock(k) {
  let n = 0;
  return GUIDES[k].groups.map(g =>
    '<div class="d-sec pgrp"><h3 class="d-h3">' + nw(g.theme) + '</h3>' +
    '<ol class="proc" start="' + (n + 1) + '" style="counter-reset:proc ' + n + '">' + g.items.map(it => {
      n++;
      return '<li>' + (it.img.length
        ? '<a class="proc__t proc__btn" href="#' + k + '-' + n + '"><span>' + nw(it.t) + '</span>' +
          '<i class="fa-regular fa-image proc__ic" aria-hidden="true"></i><span class="sr-only">, view screenshot</span></a>'
        : '<p class="proc__t">' + nw(it.t) + '</p>') +
        '<ul class="proc__do">' + it.do.map(x => '<li>' + nw(x) + '</li>').join('') + '</ul></li>';
    }).join('') + '</ol></div>').join('');
}
const textBlock = s => '<div class="d-sec pgrp pgrp--text"><h3 class="d-h3">What happens here</h3><p>' + nw(s.about) + '</p>' +
  '<h3 class="d-h3">When</h3><p>' + nw(s.when) + '</p></div><p class="d-hint">Placeholder text, to be confirmed.</p>';
const pg = (cls, dir) => '<button type="button" class="' + cls + ' pg pg--' + dir + '" data-by="' + (dir === 'prev' ? -1 : 1) + '"><span class="pg__dir">' +
  (dir === 'prev' ? fa('fa-arrow-left') : '') + '<span>' + (dir === 'prev' ? 'Previous' : 'Next') + '<span class="pg__more"> stage</span></span>' +
  (dir === 'next' ? fa('fa-arrow-right') : '') + '</span></button>';

function renderDetail(fresh) {
  loop.classList.toggle('is-closed', !sel);
  detail.hidden = !sel && !isWide.matches;
  if (!sel) { detail.innerHTML = ''; placeDetail(); return; }
  const s = byKey(sel), g = GUIDES[sel];
  detail.innerHTML =
    '<div class="d-scroll" tabindex="-1" role="region" aria-label="' + esc(s.name) + ' details">' +
    '<div class="d-head"><p class="d-eyebrow">' + nb(tierName(s)) + '</p>' +
      '<div class="d-title"><span class="d-badge" aria-hidden="true">' + fa(s.icon) + '</span><h2 class="d-name">' + nb(s.name) + '</h2></div></div>' +
    forLine(g ? g.students : s.who) +
    (g ? '<a class="d-video" href="#' + sel + '"><span class="d-video__p" aria-hidden="true"><i class="fa-regular fa-images"></i></span><span>View the steps with screenshots</span></a>' : '') +
    (g ? guideBlock(sel) : textBlock(s)) + '</div>' +
    '<nav class="pager" aria-label="Move between stages">' + pg('btn-ghost', 'prev') + pg('btn', 'next') + '</nav>';
  placeDetail();
  detail.querySelector('.d-scroll').addEventListener('scroll', scrollState, { passive: true });
  detail.classList.remove('is-in');
  if (fresh) { void detail.offsetWidth; detail.classList.add('is-in'); }
}
/* wide: beside the graphic, as tall as it, content scrolls and the buttons stay in
   view. tablets: under it. phones: right under the stage that was tapped. */
function placeDetail() {
  if (isList.matches && sel) map.querySelector('[data-key="' + sel + '"]').after(detail);
  else if (detail.parentElement !== loop) wrap.after(detail);
  if (isWide.matches) {
    const gap = parseFloat(getComputedStyle(loop).columnGap) || 0;
    loop.style.setProperty('--gl-shift', Math.round((detail.getBoundingClientRect().width + gap) / 2) + 'px');
    detail.style.setProperty('--gl-panel-h', Math.round(Math.max(560, wrap.offsetHeight)) + 'px');
  } else { loop.style.removeProperty('--gl-shift'); detail.style.removeProperty('--gl-panel-h'); }
  scrollState();
}
function scrollState() {
  const sc = detail.querySelector('.d-scroll'); if (!sc) return;
  const over = isWide.matches && sc.scrollHeight > sc.clientHeight + 1;
  sc.tabIndex = over ? 0 : -1;                           /* so it can be scrolled with the keyboard */
  detail.classList.toggle('is-scroll', over);
  detail.classList.toggle('has-more', over && sc.scrollTop + sc.clientHeight < sc.scrollHeight - 4);
  detail.classList.toggle('is-scrolled', over && sc.scrollTop > 4);
}

function select(k) {
  sel = k;
  if (!inView(byKey(sel))) { view = 'all'; order(); }    /* a set-back stage opens all tiers */
  render(true);
  status.textContent = byKey(sel).name + ' selected';
}
/* stacked layouts: bring what was opened into view */
function reveal() {
  if (isList.matches) map.querySelector('.is-sel').scrollIntoView({ block: 'start', behavior: smooth() });
  else if (!isWide.matches) detail.scrollIntoView({ block: 'start', behavior: smooth() });
}
function close() {
  const b = map.querySelector('[data-key="' + sel + '"]');
  sel = null; render(); status.textContent = 'Panel closed';
  if (b) b.focus({ preventScroll: true });
}
/* picking a tier draws that tier's solid lines in once */
function setView(v) {
  view = v;
  if (sel && !inView(byKey(sel))) sel = null;
  order(); render();
  lines.querySelectorAll('.arrow').forEach(g => g.classList.remove('is-draw'));
  void lines.getBoundingClientRect();
  if (v !== 'all') lines.querySelectorAll('.arrow:not(.is-out)').forEach((g, i) => {
    g.style.setProperty('--d', i * 70 + 'ms'); g.classList.add('is-draw');
  });
  status.textContent = 'Showing ' + segBtns.find(b => b.dataset.view === v).textContent;
}

map.addEventListener('click', e => {
  const b = e.target.closest('.step'); if (!b) return;
  if (b.dataset.key === sel) close(); else { select(b.dataset.key); reveal(); }
});
detail.addEventListener('click', e => {
  const b = e.target.closest('.pg'); if (!b) return;
  const w = walk(), by = +b.dataset.by;
  select(w[(w.indexOf(sel) + by + w.length) % w.length]); reveal();
  detail.querySelector('.pg[data-by="' + by + '"]').focus({ preventScroll: true });
});
$('walk').addEventListener('click', () => { select(walk()[0]); reveal(); detail.querySelector('.pg--next').focus({ preventScroll: true }); });
segBtns.forEach(b => b.addEventListener('click', () => setView(b.dataset.view)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && sel && !$('shot').open) close(); });
[isList, isWide].forEach(m => m.addEventListener('change', () => { detail.hidden = !sel && !isWide.matches; placeDetail(); }));
new ResizeObserver(placeDetail).observe(wrap);

/* ---------- click-through: one screen at a time ----------
   Every step has its own link, so it can be shared or linked to directly:
   #screening opens the first step, #screening-3 the third. */
const shot = $('shot');
const SCREENS = Object.fromEntries(Object.entries(GUIDES).map(([k, g]) => {
  let n = 0;
  return [k, g.groups.flatMap(gr => gr.items.flatMap(it => {
    n++;
    return (it.img.length ? it.img : [null]).map((img, i) => ({ n, it, img, i, of: it.img.length, theme: gr.theme }));
  }))];
}));
let gKey = null, gAt = 0;
const src = f => 'assets/steps/' + f;

function showScreen(dir) {
  const list = SCREENS[gKey], c = list[gAt], total = list[list.length - 1].n, fig = $('shotFig');
  $('shotMeta').textContent = byKey(gKey).name + ' \u00b7 ' + c.theme;
  $('shotTitle').textContent = c.it.t;
  const acts = c.it.do.map(x => '<li>' + nw(x) + '</li>').join('');
  $('shotDo').innerHTML = acts;
  shot.classList.toggle('is-text', !c.img);              /* no screenshot planned: the text takes its place */
  fig.innerHTML = c.img ? '<img src="' + src(c.img) + '" alt="Screenshot: ' + esc(c.it.t) + '">' : '<ul class="proc__do">' + acts + '</ul>';
  fig.classList.remove('is-swap');
  if (dir) { fig.style.setProperty('--dir', dir); void fig.offsetWidth; fig.classList.add('is-swap'); }
  $('shotCount').textContent = 'Step ' + c.n + ' of ' + total + (c.of > 1 ? ', screen ' + (c.i + 1) + ' of ' + c.of : '');
  $('shotPrev').setAttribute('aria-disabled', String(gAt === 0));
  $('shotNext').setAttribute('aria-disabled', String(gAt === list.length - 1));
  $('shotStrip').innerHTML = list.map((x, i) => '<li><button type="button" data-i="' + i + '"' + (i === gAt ? ' aria-current="step"' : '') +
    ' aria-label="Step ' + x.n + ': ' + esc(x.it.t) + '">' + (x.img ? '<img src="' + src(x.img) + '" alt="">' : '<b>' + x.n + '</b>') + '</button></li>').join('');
  $('shotBody').scrollTop = 0;
}
function setHash(h) { history.replaceState(null, '', h || location.pathname + location.search); }
function goScreen(i) {
  if (i < 0 || i >= SCREENS[gKey].length || i === gAt) return;
  const dir = Math.sign(i - gAt);
  gAt = i; showScreen(dir); setHash('#' + gKey + '-' + SCREENS[gKey][i].n);
  const b = $('shotStrip').querySelector('[aria-current]'), st = $('shotStrip');
  st.scrollLeft = b.offsetLeft - st.offsetLeft - (st.clientWidth - b.offsetWidth) / 2;
}
function closeShot() {
  if (shot.open) shot.close();
  if (location.hash) setHash('');                        /* so the same link can open it again */
  const b = map.querySelector('.is-sel'); if (b) b.focus({ preventScroll: true });
}
function readHash() {
  const m = /^#([a-z]+)(?:-(\d+))?$/.exec(location.hash);
  if (!m || !Object.hasOwn(SCREENS, m[1])) { if (shot.open) closeShot(); return; }
  gKey = m[1];
  gAt = Math.max(0, SCREENS[gKey].findIndex(c => c.n === +(m[2] || 1)));
  if (sel !== gKey) select(gKey);
  showScreen();
  if (!shot.open) { shot.showModal(); $('shotTitle').focus(); }
}
$('shotPrev').addEventListener('click', () => goScreen(gAt - 1));
$('shotNext').addEventListener('click', () => goScreen(gAt + 1));
$('shotClose').addEventListener('click', closeShot);
$('shotStrip').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  goScreen(+b.dataset.i); $('shotStrip').querySelector('[aria-current]').focus();
});
shot.addEventListener('click', e => { if (e.target === shot) closeShot(); });       /* outside the window */
shot.addEventListener('cancel', e => { e.preventDefault(); closeShot(); });         /* Escape */
shot.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') goScreen(gAt + 1);
  if (e.key === 'ArrowLeft') goScreen(gAt - 1);
});
addEventListener('hashchange', readHash);

order(); render(); readHash();
