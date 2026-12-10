/* Motion layer: Lenis smooth scroll + GSAP ScrollTrigger.
   Loaded after gsap/ScrollTrigger/lenis; falls back to the page's own CSS reveals when missing. */
(function () {
  var R = document.documentElement;
  if (!window.gsap || !window.ScrollTrigger || !window.Lenis || matchMedia('(prefers-reduced-motion: reduce)').matches) {
    R.classList.remove('gs'); return;
  }
  gsap.registerPlugin(ScrollTrigger);
  window.__anim = true;

  /* smooth scroll driven by the GSAP ticker */
  var lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(function (t) { lenis.raf(t * 1000); });
  gsap.ticker.lagSmoothing(0);
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var h = a.getAttribute('href'), el = h === '#top' ? 0 : document.querySelector(h);
      if (el === null) return;
      e.preventDefault(); lenis.scrollTo(el, { duration: 1.6, easing: function (x) { return 1 - Math.pow(1 - x, 4); } });
    });
  });

  /* split text nodes into word > char spans (keeps nested en/tr spans intact) */
  function split(el) {
    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null), nodes = [], n;
    while ((n = walker.nextNode())) if (n.nodeValue.trim() && !n.parentNode.closest('.cnt')) nodes.push(n);
    nodes.forEach(function (t) {
      var f = document.createDocumentFragment();
      t.nodeValue.split(/(\s+)/).forEach(function (w) {
        if (!w) return;
        if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(w)); return; }
        var ws = document.createElement('span'); ws.className = 'w';
        Array.from(w).forEach(function (ch) { var c = document.createElement('span'); c.className = 'c'; c.textContent = ch; ws.appendChild(c); });
        f.appendChild(ws);
      });
      t.parentNode.replaceChild(f, t);
    });
    return el.querySelectorAll('.c');
  }

  /* hero: chars rise in once the preloader is gone */
  var heroChars = split(document.querySelector('.hero .name'));
  gsap.set(heroChars, { yPercent: 115, rotate: 6, opacity: 0 });
  gsap.set('.hero .meta > *, .hero .tag, .hero .low > *', { y: 30, opacity: 0 });
  function heroIn() {
    var tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.to(heroChars, { yPercent: 0, rotate: 0, opacity: 1, duration: 1.5, stagger: 0.035 })
      .to('.hero .meta > *', { y: 0, opacity: 1, duration: 1, stagger: 0.06 }, 0.35)
      .to('.hero .tag, .hero .low > *', { y: 0, opacity: 1, duration: 1.2, stagger: 0.08 }, 0.55);
  }
  if (R.classList.contains('ready')) heroIn(); else document.addEventListener('ay:ready', heroIn, { once: true });

  /* hero drifts away on scroll */
  gsap.to('.hero .name', { yPercent: -18, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero .por img', { yPercent: 12, scale: 1.12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  /* marquee band: endless, speeds up with scroll velocity */
  var mq = document.querySelector('.mq-t');
  if (mq) {
    mq.innerHTML += mq.innerHTML;
    var loop = gsap.to(mq, { xPercent: -50, ease: 'none', duration: 38, repeat: -1 });
    var dir = 1;
    lenis.on('scroll', function (e) {
      if (e.velocity) dir = e.velocity > 0 ? 1 : -1;
      gsap.to(loop, { timeScale: dir * (1 + Math.min(Math.abs(e.velocity) / 6, 5)), duration: 0.3, overwrite: true });
      gsap.to(loop, { timeScale: dir, duration: 1.2, delay: 0.3 });
    });
  }

  /* section headings: chars + drawn rule */
  document.querySelectorAll('.sh').forEach(function (sh) {
    var line = document.createElement('span'); line.className = 'rl'; sh.appendChild(line);
    var cs = split(sh.querySelector('h2'));
    var tl = gsap.timeline({ scrollTrigger: { trigger: sh, start: 'top 88%' } });
    tl.from(cs, { yPercent: 110, opacity: 0, rotate: 5, duration: 1.3, ease: 'expo.out', stagger: 0.028 })
      .from(line, { scaleX: 0, duration: 1.4, ease: 'expo.inOut' }, 0)
      .from(sh.querySelector('.r'), { opacity: 0, y: 12, duration: 0.8 }, 0.4);
  });

  /* contact headline */
  var big = document.querySelector('.contact .big');
  if (big) gsap.from(split(big), { yPercent: 110, opacity: 0, duration: 1.4, ease: 'expo.out', stagger: 0.03, scrollTrigger: { trigger: big, start: 'top 85%' } });

  /* image curtains: clip from bottom, inner image settles from zoom */
  function curtain(els, stagger) {
    ScrollTrigger.batch(els, {
      start: 'top 92%', once: true,
      onEnter: function (b) {
        gsap.fromTo(b, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'expo.inOut', stagger: stagger });
        gsap.fromTo(b.map(function (x) { return x.querySelector('img'); }).filter(Boolean), { scale: 1.4 }, { scale: 1, duration: 1.9, ease: 'expo.out', stagger: stagger });
      }
    });
    gsap.set(els, { clipPath: 'inset(100% 0% 0% 0%)' });
  }
  curtain(gsap.utils.toArray('.wall .im'), 0.08);
  curtain(gsap.utils.toArray('.certs .im'), 0.07);

  /* award diptychs: curtain + slow parallax inside the frame */
  gsap.utils.toArray('.case .pair > *').forEach(function (box, i) {
    gsap.fromTo(box, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.6, ease: 'expo.inOut', delay: (i % 2) * 0.12, scrollTrigger: { trigger: box, start: 'top 88%' } });
    var img = box.querySelector('img');
    if (img) gsap.fromTo(img, { yPercent: -7, scale: 1.18 }, { yPercent: 7, scale: 1.18, ease: 'none', scrollTrigger: { trigger: box, start: 'top bottom', end: 'bottom top', scrub: true } });
  });

  /* wall images lean with scroll speed */
  var skew = gsap.quickTo('.wall .im', 'skewY', { duration: 0.5, ease: 'power3' });
  lenis.on('scroll', function (e) { skew(gsap.utils.clamp(-5, 5, e.velocity * -0.35)); });

  /* lists: rows slide up in sequence */
  ['.rows .row', '.path > div', '.stack > div', '.grid4 > div', '.pipe > div', '.stats > div', '.case .head'].forEach(function (sel) {
    var els = gsap.utils.toArray(sel); if (!els.length) return;
    gsap.set(els, { y: 60, opacity: 0 });
    ScrollTrigger.batch(els, { start: 'top 92%', once: true, onEnter: function (b) { gsap.to(b, { y: 0, opacity: 1, duration: 1.2, ease: 'expo.out', stagger: 0.07 }); } });
  });

  /* everything else that used the CSS reveal */
  gsap.utils.toArray('.rv').forEach(function (el) {
    if (el.matches('.rows,.path,.stack,.grid4,.pipe,.stats,.wall,.certs,.case,.sh') || el.closest('.hero')) return;
    gsap.from(el, { y: 50, opacity: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%' } });
  });
  gsap.utils.toArray('.ruler').forEach(function (r) {
    gsap.fromTo(r, { scaleX: 0 }, { scaleX: 1, ease: 'none', transformOrigin: 'left', scrollTrigger: { trigger: r, start: 'top 95%', end: 'top 55%', scrub: true } });
  });

  addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
