/* AJH Technology · mobile menu
   On screens under 800px the top links are hidden, so this adds a
   tap-to-open menu button that shows the same links. */
(function () {
  'use strict';
  var nav = document.querySelector('.nav');
  var links = nav && nav.querySelector('.nav-links');
  if (!nav || !links) return;

  var css = document.createElement('style');
  css.textContent =
    '.nav-toggle{display:none;align-items:center;justify-content:center;width:44px;height:44px;border-radius:12px;border:1px solid #2a2a2a;background:#141414;color:#FAFAF7;cursor:pointer;margin-left:10px;flex:none}' +
    '.nav-toggle span,.nav-toggle span::before,.nav-toggle span::after{display:block;width:18px;height:2px;background:currentColor;border-radius:2px;position:relative;transition:transform .2s,opacity .2s}' +
    '.nav-toggle span::before,.nav-toggle span::after{content:"";position:absolute;left:0}' +
    '.nav-toggle span::before{top:-6px}.nav-toggle span::after{top:6px}' +
    '.nav.menu-open .nav-toggle span{background:transparent}' +
    '.nav.menu-open .nav-toggle span::before{transform:translateY(6px) rotate(45deg)}' +
    '.nav.menu-open .nav-toggle span::after{transform:translateY(-6px) rotate(-45deg)}' +
    '.nav-mobile{display:none}' +
    '.nav-cta{white-space:nowrap}' +
    '@media (max-width:800px){' +
      '.nav-right{gap:0}.nav-cta{padding:10px 14px}' +
      '.nav-toggle{display:inline-flex}' +
      '.nav-mobile{position:absolute;left:0;right:0;top:100%;background:#0A0A0A;border-bottom:1px solid #222;padding:8px 20px 22px;flex-direction:column}' +
      '.nav.menu-open .nav-mobile{display:flex}' +
      '.nav-mobile a{padding:15px 4px;font-size:18px;font-weight:600;color:#FAFAF7;border-bottom:1px solid #1c1c1c}' +
      '.nav-mobile a.active{color:#C7F100}' +
      '.nav-mobile a.nav-mobile-call{border-bottom:0;color:#C7F100;font-size:16px;margin-top:6px}' +
    '}' +
    '@media (max-width:370px){.nav-cta{display:none}}';
  document.head.appendChild(css);

  var panel = document.createElement('div');
  panel.className = 'nav-mobile';
  panel.id = 'nav-mobile';
  Array.prototype.forEach.call(links.querySelectorAll('a'), function (a) {
    var c = a.cloneNode(true);
    panel.appendChild(c);
  });
  var call = document.createElement('a');
  call.href = 'tel:+447488286207';
  call.className = 'nav-mobile-call';
  call.textContent = 'Call 07488 286207';
  panel.appendChild(call);

  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'nav-toggle';
  btn.setAttribute('aria-label', 'Open menu');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'nav-mobile');
  btn.appendChild(document.createElement('span'));

  var right = nav.querySelector('.nav-right') || nav;
  right.appendChild(btn);
  nav.appendChild(panel);

  function setOpen(open) {
    nav.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  btn.addEventListener('click', function () { setOpen(!nav.classList.contains('menu-open')); });
  panel.addEventListener('click', function (e) { if (e.target.tagName === 'A') setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
})();


/* AJH Technology · visitor counting (Google Analytics), consent first.
   Nothing loads from Google and no analytics cookie is set until the
   visitor says yes. The choice is remembered in this browser and can be
   changed from the Cookie Policy page. */
(function () {
  'use strict';
  var GA_ID = 'G-Z58R4WCJMK';
  var KEY = 'ajh-analytics';

  function read() { try { return window.localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(v) { try { window.localStorage.setItem(KEY, v); } catch (e) {} }
  function clear() { try { window.localStorage.removeItem(KEY); } catch (e) {} }

  var loaded = false;
  function loadAnalytics() {
    if (loaded) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function showBanner() {
    if (document.getElementById('ajh-consent')) return;
    var css = document.createElement('style');
    css.textContent =
      '#ajh-consent{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;background:#141414;color:#FAFAF7;border:1px solid #2a2a2a;border-radius:16px;padding:18px 20px;box-shadow:0 20px 60px rgba(0,0,0,.6);font-family:Inter,system-ui,sans-serif}' +
      '#ajh-consent p{margin:0 0 14px;font-size:14px;line-height:1.55;color:#CCC}' +
      '#ajh-consent p strong{color:#FAFAF7}' +
      '#ajh-consent a{color:#C7F100}' +
      '#ajh-consent .row{display:flex;gap:10px;flex-wrap:wrap}' +
      '#ajh-consent button{font:inherit;font-size:14px;font-weight:700;padding:11px 20px;border-radius:100px;cursor:pointer;min-height:44px}' +
      '#ajh-consent .yes{background:#C7F100;color:#0A0A0A;border:1px solid #C7F100}' +
      '#ajh-consent .no{background:transparent;color:#FAFAF7;border:1px solid #444}';
    document.head.appendChild(css);
    var box = document.createElement('div');
    box.id = 'ajh-consent';
    box.setAttribute('role', 'dialog');
    box.setAttribute('aria-label', 'Analytics cookies');
    box.innerHTML =
      '<p><strong>Can I count your visit?</strong> I use Google Analytics to see which pages are useful. It only runs, and only sets cookies, if you say yes. <a href="/cookies">Cookie policy</a></p>' +
      '<div class="row"><button type="button" class="yes">Yes, that\'s fine</button><button type="button" class="no">No thanks</button></div>';
    document.body.appendChild(box);
    box.querySelector('.yes').addEventListener('click', function () { save('yes'); box.remove(); loadAnalytics(); });
    box.querySelector('.no').addEventListener('click', function () { save('no'); box.remove(); });
  }

  function start() {
    var choice = read();
    if (choice === 'yes') loadAnalytics();
    else if (choice !== 'no') showBanner();
    document.addEventListener('click', function (e) {
      var t = e.target.closest ? e.target.closest('[data-ajh-cookie-reset]') : null;
      if (!t) return;
      e.preventDefault();
      clear();
      showBanner();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
