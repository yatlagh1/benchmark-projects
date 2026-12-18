/* MAXLiteracy national page behaviour */
(function(){
  document.documentElement.classList.add('js');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Scroll animations: Animate.css + WOW.js ---------- */
  if(!reduce && window.WOW){
    new WOW({boxClass:'wow',animateClass:'animate__animated',offset:60,mobile:true,live:false}).init();
  }

  /* ---------- Hero entrance (fade-in-up + letter unfold on the headline) ---------- */
  (function(){
    const hero=document.querySelector('.hero'); if(!hero) return;
    hero.querySelectorAll('.hero-up').forEach((el,i)=>el.style.setProperty('--i',i));
    const h1=hero.querySelector('.ml10');
    if(h1 && !reduce){
      let n=0;
      const walk=node=>{ [...node.childNodes].forEach(c=>{
        if(c.nodeType===3){
          const frag=document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(chunk=>{
            if(!chunk) return;
            if(/^\s+$/.test(chunk)){ frag.appendChild(document.createTextNode(chunk)); return; }
            const w=document.createElement('span'); w.className='word';
            [...chunk].forEach(ch=>{ const l=document.createElement('span'); l.className='letter'; l.textContent=ch; l.style.setProperty('--l',n++); w.appendChild(l); });
            frag.appendChild(w);
          });
          c.replaceWith(frag);
        } else if(c.nodeType===1 && c.tagName!=='BR') walk(c);
      }); };
      h1.setAttribute('aria-label',h1.textContent.replace(/\s+/g,' ').trim());
      walk(h1);
      h1.querySelectorAll('.word').forEach(w=>w.setAttribute('aria-hidden','true'));
    }
    // one gradient tile spanning the headline's ink, shifted into each letter (direction-2 technique)
    const paint=()=>{ if(!h1||reduce) return;
      const L=[...h1.querySelectorAll('.letter')]; if(!L.length) return; h1.classList.add('is-painted');
      const sv=L.map(l=>l.style.transform); L.forEach(l=>{l.style.transition='none';l.style.transform='none';});
      const R=L.map(l=>l.getBoundingClientRect()); L.forEach((l,i)=>l.style.transform=sv[i]); void h1.offsetWidth; L.forEach(l=>l.style.transition='');
      const x0=Math.min(...R.map(r=>r.left)), x1=Math.max(...R.map(r=>r.right)), y0=Math.min(...R.map(r=>r.top)), y1=Math.max(...R.map(r=>r.bottom));
      const g=getComputedStyle(h1).getPropertyValue('--grad');
      L.forEach((l,i)=>{ l.style.backgroundImage=g; l.style.backgroundSize=(x1-x0)+'px '+(y1-y0)+'px';
        l.style.backgroundPosition=-(R[i].left-x0)+'px '+-(R[i].top-y0)+'px'; }); };
    let rt; window.addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(paint,150);});
    const go=()=>{ paint(); requestAnimationFrame(()=>hero.classList.add('is-in')); };
    if(document.fonts && document.fonts.ready){ let d=false; const f=()=>{if(!d){d=true;go();}}; document.fonts.ready.then(f); setTimeout(f,600); } else go();
  })();

  /* ---------- Quotes: fade in from a soft blur when scrolled into view ---------- */
  document.querySelectorAll('.q-write,.q-blur').forEach(fig=>{
    if(reduce){ fig.classList.add('is-in'); return; }
    new IntersectionObserver((es,o)=>es.forEach(e=>{ if(e.isIntersecting){ fig.classList.add('is-in'); o.disconnect(); } }),{threshold:.35}).observe(fig);
  });

  /* ---------- On-this-page nav: highlight the section in view ---------- */
  const links=[...document.querySelectorAll('.spynav a[href^="#"]:not(.spynav__cta)')];
  const map=new Map(links.map(a=>[a.getAttribute('href').slice(1),a]));
  const spy=new IntersectionObserver(es=>{
    es.forEach(e=>{ if(e.isIntersecting){
      links.forEach(a=>{a.classList.remove('is-active');a.removeAttribute('aria-current');});
      const a=map.get(e.target.id); if(a){a.classList.add('is-active');a.setAttribute('aria-current','true');
        const bar=a.parentElement, l=a.offsetLeft, r=l+a.offsetWidth;   // keep the active item visible (horizontal only)
        if(l<bar.scrollLeft||r>bar.scrollLeft+bar.clientWidth) bar.scrollTo({left:l-40,behavior:reduce?'auto':'smooth'});}
    }});
  },{rootMargin:'-45% 0px -50% 0px'});
  map.forEach((a,id)=>{const s=document.getElementById(id); if(s) spy.observe(s);});

  /* ---------- mobile burger for the on-this-page nav ---------- */
  const sn=document.getElementById('spynav'), snBtn=sn&&sn.querySelector('.spynav__toggle'), snCur=document.getElementById('spynavCurrent');
  if(snBtn){
    const close=()=>{sn.classList.remove('is-open');snBtn.setAttribute('aria-expanded','false');};
    snBtn.addEventListener('click',()=>{const o=!sn.classList.contains('is-open');sn.classList.toggle('is-open',o);snBtn.setAttribute('aria-expanded',String(o));});
    sn.querySelectorAll('.spynav__in a').forEach(a=>a.addEventListener('click',close));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&sn.classList.contains('is-open')){close();snBtn.focus();}});
    document.addEventListener('click',e=>{if(!sn.contains(e.target))close();});
    /* The collapsed bar used to read "On this page" until a section scrolled into
       view, so it showed a placeholder on first paint. Seed it with the first
       section instead, and fall back to that rather than the placeholder. */
    const firstLink=sn.querySelector('.spynav__in a[href^="#"]:not(.spynav__cta)');
    const seed=firstLink?firstLink.textContent.trim():'On this page';
    new MutationObserver(()=>{const a=sn.querySelector('.spynav__in a.is-active');snCur.textContent=a?a.textContent.trim():seed;})
      .observe(sn.querySelector('.spynav__in'),{subtree:true,attributes:true,attributeFilter:['class']});
    if(firstLink && !sn.querySelector('.spynav__in a.is-active')){
      firstLink.classList.add('is-active'); firstLink.setAttribute('aria-current','true');
    }
    snCur.textContent=seed;
  }

  /* ---------- BEC header menu on mobile ---------- */
  const bec=document.querySelector('.bec'), becBtn=document.getElementById('becMenuBtn');
  if(becBtn){ becBtn.addEventListener('click',()=>{const o=!bec.classList.contains('menu-open');bec.classList.toggle('menu-open',o);becBtn.setAttribute('aria-expanded',String(o));}); }

  /* ---------- MÁXbilingüe allocation chart ---------- */
  const alloc=document.getElementById('alloc');
  if(alloc){
    alloc.querySelectorAll('.bar').forEach(b=>{b.style.setProperty('--pe',b.dataset.es);b.style.setProperty('--pn',b.dataset.en);});
    const grow=()=>alloc.classList.add('is-in');
    if(reduce) grow(); else new IntersectionObserver((es,o)=>{es.forEach(e=>{if(e.isIntersecting){grow();o.disconnect();}});},{threshold:.35}).observe(alloc);
    const set=l=>{ if(l) alloc.dataset.focus=l; else delete alloc.dataset.focus;
      alloc.querySelectorAll('.alloc__legend button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l)); };
    let locked=null;
    alloc.querySelectorAll('.alloc__legend button').forEach(b=>{
      b.addEventListener('mouseenter',()=>{ if(!locked) set(b.dataset.lang); });
      b.addEventListener('mouseleave',()=>{ if(!locked) set(null); });
      b.addEventListener('click',()=>{ locked = locked===b.dataset.lang ? null : b.dataset.lang; set(locked); });
    });
  }

  /* ---------- Wistia pop-up for video cards ---------- */
  const dlg=document.getElementById('vmodal'), fr=document.getElementById('vmodalFrame');
  let opener=null;
  function openVideo(id,label,btn){
    opener=btn; fr.title=label||'Video';
    fr.src='https://fast.wistia.net/embed/iframe/'+id+'?autoPlay=true&videoFoam=true';
    dlg.showModal();
  }
  function closeVideo(){ fr.src='about:blank'; if(dlg.open) dlg.close(); }
  document.querySelectorAll('[data-wistia]').forEach(b=>b.addEventListener('click',()=>openVideo(b.dataset.wistia,b.getAttribute('aria-label'),b)));
  // share links (no media id yet) open the Wistia share page
  document.querySelectorAll('[data-wistia-share]').forEach(b=>b.addEventListener('click',()=>window.open(b.dataset.wistiaShare,'_blank','noopener')));
  dlg.querySelector('.vmodal__x').addEventListener('click',closeVideo);
  dlg.addEventListener('click',e=>{ if(e.target===dlg) closeVideo(); });
  dlg.addEventListener('close',()=>{ fr.src='about:blank'; if(opener) opener.focus(); });

  /* ---------- Hero shield: click to enlarge ---------- */
  const sealBtn=document.getElementById('sealOpen'), sealDlg=document.getElementById('sealModal');
  if(sealBtn && sealDlg){
    sealBtn.addEventListener('click',()=>sealDlg.showModal());
    sealDlg.querySelector('.vmodal__x').addEventListener('click',()=>sealDlg.close());
    sealDlg.addEventListener('click',e=>{ if(e.target===sealDlg) sealDlg.close(); });
  }

  /* ---------- Hero teaser: autoplays muted on a loop; clicking it opens the full video in the pop-up ---------- */
  const media=document.getElementById('heroMedia'), heroBox=document.getElementById('heroVideo'), heroBtn=document.getElementById('heroPlay');
  const HERO=media && media.dataset.heroWistia;
  const heroSrc=(sound)=>'https://fast.wistia.net/embed/iframe/'+HERO+'?'+(sound
      ? 'autoPlay=true&muted=false&endVideoBehavior=default&controlsVisibleOnLoad=true&playbar=true&fitStrategy=cover&videoFoam=false'
      : 'autoPlay=true&muted=true&silentAutoPlay=allow&endVideoBehavior=loop&playbar=false&playButton=false&smallPlayButton=false&volumeControl=false&fullscreenButton=false&settingsControl=false&controlsVisibleOnLoad=false&fitStrategy=cover&videoFoam=false');
  if(HERO){
    heroBox.hidden=false;
    const f=document.createElement('iframe');
    f.title='MAXLiteracy video'; f.allow='autoplay; fullscreen'; f.setAttribute('allowfullscreen','');
    f.src=heroSrc(false); f.tabIndex=-1;
    if(!reduce){ heroBox.appendChild(f); f.addEventListener('load',()=>setTimeout(()=>media.classList.add('is-live'),1200)); }
    /* the whole video is clickable: it opens the full video, with sound, in the page's pop-up */
    media.addEventListener('click',()=>openVideo(HERO,'MAXLiteracy video',heroBtn));
    /* narrow screens swap the video frame for a compact button beside the headline */
    const heroMini=document.getElementById('heroPlayMini');
    if(heroMini) heroMini.addEventListener('click',()=>openVideo(HERO,'MAXLiteracy video',heroMini));
  }

  /* ---------- coherence diagram builds itself when it scrolls into view ---------- */
  const coh=document.querySelector('.coh');
  if(coh){ if(reduce||!('IntersectionObserver' in window)) coh.classList.add('is-visible');
    else new IntersectionObserver((es,o)=>{es.forEach(e=>{if(e.isIntersecting){coh.classList.add('is-visible');o.disconnect();}});},{threshold:.3}).observe(coh); }

  /* ---------- Wistia thumbnails: fall back to the local frame if offline ---------- */
  document.querySelectorAll('img[data-fallback]').forEach(i=>i.addEventListener('error',()=>{ if(i.src.indexOf(i.dataset.fallback)<0) i.src=i.dataset.fallback; }));

  /* ---------- Knowledge path iframe: size to its content ---------- */
  /* ---------- Card carousels: the two six-card rows ---------- */
  document.querySelectorAll('.aud, .learners').forEach(track=>{
    /* the Magento build renames .card to .mx-card, so match the elements
       themselves rather than a class that only exists on one surface */
    const cards=[...track.children].filter(c=>c.nodeType===1);
    if(cards.length<2) return;
    const shell=document.createElement('div'); shell.className='carousel';
    track.parentNode.insertBefore(shell,track); shell.appendChild(track);
    const ico=d=>'<svg viewBox="0 0 320 512" aria-hidden="true" focusable="false"><path d="'+d+'"/></svg>';
    const L='M9.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l192 192c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L77.3 256 246.6 86.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-192 192z';
    const R='M310.6 233.4c12.5 12.5 12.5 32.8 0 45.3l-192 192c-12.5 12.5-32.8 12.5-45.3 0s-12.5-32.8 0-45.3L242.7 256 73.4 86.6c-12.5-12.5-12.5-32.8 0-45.3s32.8-12.5 45.3 0l192 192z';
    const nav=document.createElement('div'); nav.className='carousel__nav';
    const mk=(label,path)=>{const b=document.createElement('button');b.type='button';
      b.className='carousel__btn';b.setAttribute('aria-label',label);b.innerHTML=ico(path);return b;};
    const prev=mk('Previous',L), next=mk('Next',R);
    const dots=document.createElement('div'); dots.className='carousel__dots';
    nav.appendChild(prev); nav.appendChild(next); nav.appendChild(dots); shell.appendChild(nav);
    /* one dot per position the track can actually stop at: with three cards in
       view, six cards give four stops, not six. Rebuilt when the width changes. */
    const stops=()=>{const max=Math.max(0,track.scrollWidth-track.clientWidth), x0=cards[0].offsetLeft, out=[];
      cards.forEach(c=>{const x=Math.min(c.offsetLeft-x0,max); if(!out.length||x-out[out.length-1]>2) out.push(x);});
      return out;};
    let pts=[];
    const build=()=>{pts=stops(); dots.innerHTML='';
      pts.forEach((x,i)=>{const b=document.createElement('button');b.type='button';
        b.className='carousel__dot';b.setAttribute('aria-label','Go to position '+(i+1)+' of '+pts.length);
        b.addEventListener('click',()=>track.scrollTo({left:x,behavior:'smooth'}));
        dots.appendChild(b);});
      dots.hidden=pts.length<2;};
    build();
    const step=()=>cards[1]?cards[1].offsetLeft-cards[0].offsetLeft:track.clientWidth;
    prev.addEventListener('click',()=>track.scrollBy({left:-step(),behavior:'smooth'}));
    next.addEventListener('click',()=>track.scrollBy({left: step(),behavior:'smooth'}));
    const sync=()=>{
      const max=track.scrollWidth-track.clientWidth-1;
      prev.disabled=track.scrollLeft<=1; next.disabled=track.scrollLeft>=max;
      let near=0,best=Infinity;
      pts.forEach((x,i)=>{const d=Math.abs(x-track.scrollLeft);if(d<best){best=d;near=i;}});
      [...dots.children].forEach((d,i)=>d.setAttribute('aria-current',i===near?'true':'false'));
    };
    track.addEventListener('scroll',sync,{passive:true});
    let rw=innerWidth; addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;build();}sync();}); sync();

    /* A trackpad gesture over a horizontal scroller gets latched to the track,
       so the page stops moving while the pointer is over the carousel. Keep
       horizontal intent here and hand vertical intent back to the page.
       html{scroll-behavior:smooth} would animate every wheel tick, so the
       manual scroll is forced instant. */
    track.addEventListener('wheel',e=>{
      if(Math.abs(e.deltaX)>Math.abs(e.deltaY)) return;    /* real sideways swipe */
      const unit=e.deltaMode===1?16:e.deltaMode===2?innerHeight:1;
      e.preventDefault();
      (document.scrollingElement||document.documentElement)
        .scrollBy({top:e.deltaY*unit,behavior:'instant'});
    },{passive:false});

    /* auto-advance: wraps at the end, and holds while the reader is
       interacting with it or it is off screen */
    if(reduce) return;
    const DWELL=5000;
    let timer=null, held=false, seen=true;
    const atEnd=()=>track.scrollLeft>=track.scrollWidth-track.clientWidth-2;
    const tick=()=>{
      if(held||!seen) return;
      if(atEnd()) track.scrollTo({left:0,behavior:'smooth'});
      else track.scrollBy({left:step(),behavior:'smooth'});
    };
    const start=()=>{ if(!timer) timer=setInterval(tick,DWELL); };
    const stop =()=>{ clearInterval(timer); timer=null; };
    const hold =v=>{ held=v; };
    shell.addEventListener('pointerenter',()=>hold(true));
    shell.addEventListener('pointerleave',()=>hold(false));
    shell.addEventListener('focusin',()=>hold(true));
    shell.addEventListener('focusout',()=>hold(false));
    if('IntersectionObserver' in window){
      new IntersectionObserver(es=>{ seen=es[0].isIntersecting; seen?start():stop(); },
        {threshold:0.2}).observe(shell);
    } else start();
  });

  const kp=document.getElementById('kpFrame');
  /* the Knowledge Path asks the page to play its video in the page's own pop-up */
  window.addEventListener('message',e=>{ if(e.data && e.data.maxlitVideo && kp && e.source===kp.contentWindow && /^[a-z0-9]+$/.test(e.data.maxlitVideo)) openVideo(e.data.maxlitVideo,e.data.label,kp); });
  window.addEventListener('message',e=>{ if(e.data && e.data.maxlitKP && kp && e.source===kp.contentWindow){ const h=Math.ceil(e.data.h); if(Math.abs(h-kp.offsetHeight)>2) kp.style.height=h+'px'; }});
})();

/* HubSpot contact form: it renders inside its own iframe, so the page's look is injected into that frame */
window.maxlitHSReady=function($form){
  const form=($form && $form.jquery)?$form[0]:($form && $form[0])||$form; if(!form||!form.ownerDocument) return;
  const d=form.ownerDocument; if(d.getElementById('maxlit-hs')) return;
  const f=n=>new URL('fonts/'+n,document.baseURI).href;
  const st=d.createElement('style'); st.id='maxlit-hs';
  st.textContent=`
@font-face{font-family:"VAG Rounded for BEC";src:url(${f('VAGRoundedforBEC.otf')}) format("opentype");font-weight:400 500}
@font-face{font-family:"VAG Rounded for BEC";src:url(${f('VAGRoundedforBEC-SmBd.otf')}) format("opentype");font-weight:600}
@font-face{font-family:"VAG Rounded for BEC";src:url(${f('VAGRoundedforBEC-Bold.otf')}) format("opentype");font-weight:700}
html,body{margin:0;background:transparent}
.hs-form,.hs-form *{font-family:"VAG Rounded for BEC",system-ui,-apple-system,"Segoe UI",sans-serif !important;box-sizing:border-box}
.hs-form fieldset{max-width:none !important;margin:0}
.hs-form .hs-form-field{margin:0 0 18px !important}
.hs-form fieldset .input{margin-right:0 !important}
.hs-form fieldset.form-columns-2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 14px}
.hs-form fieldset.form-columns-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 14px}
.hs-form fieldset.form-columns-2 .hs-form-field,.hs-form fieldset.form-columns-3 .hs-form-field{float:none !important;width:auto !important;min-width:0;padding:0 !important}
.hs-form fieldset[class*=form-columns] .hs-form-field[style*='display: none']{display:none !important}
.hs-form fieldset[class*=form-columns]>*{float:none !important;width:auto !important;min-width:0;padding:0 !important}
.hs-form .hs-dependent-field{margin:0 !important}
.hs-form fieldset[class*=form-columns] .hs-dependent-field>.hs-form-field{width:100% !important;float:none !important}
.hs-form fieldset[class*=form-columns] label{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hs-form label{display:block;font-size:14px;font-weight:600;color:#333;margin:0 0 6px;line-height:1.35}
.hs-form .hs-form-required{color:#eb5e37;margin-left:2px}
.hs-form .hs-input:not([type=checkbox]):not([type=radio]){width:100% !important;height:48px;padding:0 14px;border:1px solid #b9b9b9;border-radius:6px;background:#fff;font-size:15px;font-weight:500;color:#222;outline:0;transition:border-color .15s,box-shadow .15s;-webkit-appearance:none;appearance:none}
.hs-form select.hs-input{background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='8'%3E%3Cpath d='M1 1l5 5 5-5' fill='none' stroke='%23686666' stroke-width='1.6'/%3E%3C/svg%3E") no-repeat right 14px center !important;padding-right:36px !important}
.hs-form select.hs-input.is-placeholder{color:#8a8a8a}
.hs-form textarea.hs-input{height:auto !important;min-height:110px;padding:12px 14px !important;resize:vertical}
.hs-form .hs-input:focus{border-color:#00539b !important;box-shadow:0 0 0 3px rgba(0,83,155,.15)}
.hs-form .hs-input.invalid.error{border-color:#d64545 !important}
.hs-form ul.inputs-list{list-style:none;margin:4px 0 0;padding:0}
.hs-form ul.inputs-list li{margin:0 0 6px}
.hs-form ul.inputs-list label{display:flex;align-items:center;gap:8px;font-weight:500;font-size:14px;color:#333}
.hs-form input[type=checkbox],.hs-form input[type=radio]{width:16px;height:16px;accent-color:#00539b;margin:0}
.hs-form .hs-error-msgs{list-style:none;margin:6px 0 0;padding:0}
.hs-form .hs-error-msgs label,.hs-form .hs-error-msg,.hs-form .hs-main-font-element{font-size:12.5px !important;font-weight:500 !important;color:#d64545 !important;margin:0}
.hs-form .hs-richtext,.hs-form .legal-consent-container{font-size:13px;line-height:1.5;color:#686666}
.hs-form .hs_recaptcha{margin:4px 0 6px}
.hs-form .grecaptcha-badge{box-shadow:none !important;border:1px solid #e2e7ee;border-radius:6px;overflow:hidden}
.hs-form .hs_submit{margin-top:6px}
.hs-form .hs-button{display:block;width:100%;height:52px;border:0;border-radius:8px;background:#00539b;color:#fff;font-size:15px !important;font-weight:700 !important;letter-spacing:.2px;cursor:pointer;transition:background .2s,transform .2s,box-shadow .2s;-webkit-appearance:none;appearance:none}
.hs-form .hs-button:hover{background:#003f78;transform:translateY(-1px);box-shadow:0 10px 18px -8px rgba(0,63,120,.6)}
.hs-form .hs-button:focus-visible{outline:3px solid rgba(0,83,155,.35);outline-offset:2px}
.submitted-message{font-size:17px;line-height:1.6;color:#333}
@media (max-width:560px){.hs-form fieldset.form-columns-2,.hs-form fieldset.form-columns-3{display:block}.hs-form fieldset[class*=form-columns] .hs-form-field{width:100% !important}}
`;
  d.head.appendChild(st);
};
