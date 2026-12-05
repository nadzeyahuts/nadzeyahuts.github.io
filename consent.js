/* Analytics with consent: Google Analytics 4 loads only after the visitor clicks Accept. */
(function () {
  var GA_ID = 'G-89Q2D1HY92';
  var KEY = 'nh-analytics-consent';

  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function saveChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadAnalytics() {
    if (window.__nhGA) return;
    window.__nhGA = true;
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
    var css = document.createElement('style');
    css.textContent =
      '.nh-consent{position:fixed;left:50%;bottom:16px;transform:translateX(-50%);z-index:9999;width:calc(100% - 32px);max-width:620px;box-sizing:border-box;display:flex;flex-wrap:wrap;align-items:center;gap:12px 16px;padding:14px 16px 14px 20px;background:rgba(20,20,24,.96);border:1px solid rgba(255,255,255,.08);border-radius:18px;color:#f2f2f4;font:14px/1.45 Onest,system-ui,sans-serif;box-shadow:0 10px 40px rgba(0,0,0,.45);backdrop-filter:blur(12px)}' +
      '.nh-consent p{margin:0;flex:1 1 280px;color:#a9aab3}.nh-consent a{color:#f2f2f4}' +
      '.nh-consent div{display:flex;gap:8px}' +
      '.nh-consent button{font:inherit;cursor:pointer;border:0;border-radius:999px;padding:10px 18px;background:#2b2b30;color:#fff}' +
      '.nh-consent button:hover{background:#3a3a41}' +
      '.nh-consent button[data-v="granted"]{background:#f2f2f4;color:#0b0b0e}' +
      '.nh-consent button[data-v="granted"]:hover{background:#fff}';
    document.head.appendChild(css);

    var b = document.createElement('div');
    b.className = 'nh-consent';
    b.setAttribute('role', 'region');
    b.setAttribute('aria-label', 'Analytics consent');
    b.innerHTML =
      '<p>I use Google Analytics to see which case studies are useful. No ads, no data selling. <a href="/privacy.html">Privacy</a></p>' +
      '<div><button type="button" data-v="denied">Decline</button><button type="button" data-v="granted">Accept</button></div>';
    b.addEventListener('click', function (e) {
      var v = e.target && e.target.getAttribute && e.target.getAttribute('data-v');
      if (!v) return;
      saveChoice(v);
      b.parentNode.removeChild(b);
      if (v === 'granted') loadAnalytics();
    });
    document.body.appendChild(b);
  }

  /* Lets the Privacy page offer "Change analytics choice" */
  window.nhResetConsent = function () {
    try { localStorage.removeItem(KEY); } catch (e) {}
    location.reload();
  };

  var choice = getChoice();
  if (choice === 'granted') loadAnalytics();
  else if (choice !== 'denied') showBanner();
})();
