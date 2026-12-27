/* Scorpio motion layer. Progressive enhancement only: with JS off nothing here runs
   and the page reads and works exactly as before. */
(function () {
  'use strict';

  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WA = '201212030491';

  /* ---------- 1. scroll reveal (subtle, once) ---------- */
  function reveal() {
    if (reduce || !('IntersectionObserver' in window)) return;
    var nodes = document.querySelectorAll('main section, main .card, main .step, main .qa');
    if (!nodes.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: '0px 0px -6% 0px', threshold: 0.02 });
    var vh = window.innerHeight || 800;
    for (var i = 0; i < nodes.length; i++) {
      /* a section taller than the screen can never reach a visibility
         threshold, so it is left alone and stays readable */
      if (nodes[i].getBoundingClientRect().height > vh * 1.6) continue;
      nodes[i].classList.add('mo');
      io.observe(nodes[i]);
    }
  }

  /* ---------- 2. count up the hero numbers, once ---------- */
  function counters() {
    if (reduce || !('IntersectionObserver' in window)) return;
    var nums = document.querySelectorAll('.hero-meta b');
    if (!nums.length) return;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target, target = parseInt(el.textContent, 10);
        io.unobserve(el);
        if (!target || target > 1000) return;
        var start = null;
        function step(ts) {
          if (start === null) start = ts;
          var p = Math.min((ts - start) / 650, 1);
          el.textContent = String(Math.round(target * p));
          if (p < 1) requestAnimationFrame(step);
        }
        el.textContent = '0';
        requestAnimationFrame(step);
      });
    }, { threshold: 0.6 });
    for (var i = 0; i < nums.length; i++) io.observe(nums[i]);
  }

  /* ---------- 3. floating WhatsApp, per-page message ---------- */
  function floater() {
    if (document.querySelector('.wa-float')) return;
    var EN = (document.documentElement.lang || '').slice(0, 2).toLowerCase() === 'en';
    var msg = document.body.getAttribute('data-wa') || (EN ? 'Hello Scorpio, I would like to know more about your work' : 'السلام عليكم سكوربيو، عايز أعرف تفاصيل الشغل');
    var a = document.createElement('a');
    a.className = 'wa-float';
    a.href = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
    a.setAttribute('aria-label', EN ? 'Message me on WhatsApp' : 'كلمني على واتساب');
    a.innerHTML = '<span aria-hidden="true">✆</span><span>' + (EN ? 'WhatsApp' : 'واتساب') + '</span>';
    document.body.appendChild(a);
  }

  /* ---------- 4. one light pop-up per session, never on load ---------- */
  function popup() {
    var KEY = 'scorpio-pop';
    var EN = (document.documentElement.lang || '').slice(0, 2).toLowerCase() === 'en';
    try { if (sessionStorage.getItem(KEY)) return; } catch (e) {}
    var href = document.body.getAttribute('data-pop-href') || '#pricing';
    var title = document.body.getAttribute('data-pop-title') || (EN ? 'Want to know the cost?' : 'عايز تعرف التكلفة؟');
    var text = document.body.getAttribute('data-pop-text') || (EN ? 'Price depends on scope. From EGP 4,500 for one specialty page and a Google Business Profile.' : 'السعر بيتحدد حسب المتطلبات. ابدأ من 4,500 جنيه لصفحة تخصص واحدة وملف جوجل.');
    var label = document.body.getAttribute('data-pop-label') || (EN ? 'See details' : 'شوف التفاصيل');

    var box = document.createElement('div');
    box.className = 'mo-pop';
    box.setAttribute('role', 'complementary');
    box.setAttribute('aria-label', EN ? 'Offer' : 'عرض');
    box.hidden = true;
    box.innerHTML =
      '<button class="mo-x" type="button" aria-label="' + (EN ? 'Close' : 'إغلاق') + '">×</button>' +
      '<h3></h3><p></p><a class="mo-cta"></a>';
    box.querySelector('h3').textContent = title;
    var shortText = document.body.getAttribute('data-pop-short');
    box.querySelector('p').textContent =
      (window.innerWidth <= 760 && shortText) ? shortText : text;
    var cta = box.querySelector('.mo-cta');
    cta.href = href;
    cta.textContent = label;
    document.body.appendChild(box);

    var shown = false;
    function close() {
      box.hidden = true;
      document.body.classList.remove('has-pop');
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
    }
    box.querySelector('.mo-x').addEventListener('click', close);
    cta.addEventListener('click', close);

    function onScroll() {
      if (shown) return;
      var h = document.documentElement.scrollHeight - window.innerHeight;
      if (h <= 0) return;
      if (window.scrollY / h < 0.55) return;
      shown = true;
      box.hidden = false;
      document.body.classList.add('has-pop');
      try { sessionStorage.setItem(KEY, '1'); } catch (e) {}
      window.removeEventListener('scroll', onScroll);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function init() {
    try { reveal(); counters(); floater(); popup(); } catch (e) {}
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

/* Google Analytics 4 (gtag). Measurement ID: G-NYJHXLG567 */
(function () {
  var ID = 'G-NYJHXLG567';
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', ID);
})();
