(() => {
  const consentKey = 'cookie_consent';
  const gaId = document.currentScript.dataset.gaId;
  let trackingLoaded = false;

  function loadScript(src) {
    const script = document.createElement('script');
    script.async = true;
    script.src = src;
    document.head.appendChild(script);
  }

  function loadTracking() {
    if (trackingLoaded) return;
    trackingLoaded = true;
    loadScript('https://crm.smithdevlabs.com/api/public/w/LbAykolpDETY.js');

    if (!gaId) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', gaId);
    loadScript(`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`);
  }

  let choice;
  try { choice = localStorage.getItem(consentKey); } catch {}
  if (choice === 'accepted') {
    loadTracking();
    return;
  }
  if (choice === 'declined') return;

  const banner = document.createElement('div');
  banner.id = 'cookie-banner';
  banner.setAttribute('role', 'dialog');
  banner.setAttribute('aria-label', 'Cookie consent');
  banner.style.cssText = 'position:fixed;bottom:0;left:0;right:0;background:#111;color:#fff;padding:16px;z-index:9999;font-size:14px;';
  banner.innerHTML = `
    <span>We use cookies to improve your experience and measure traffic. See our <a href="/privacy.html" style="color:#9cf">Privacy Policy</a>.</span>
    <button id="cookie-accept" type="button" style="margin-left:12px;padding:6px 14px;">Accept</button>
    <button id="cookie-decline" type="button" style="margin-left:6px;padding:6px 14px;">Decline</button>
  `;

  function saveChoice(value) {
    try { localStorage.setItem(consentKey, value); } catch {}
    banner.remove();
    if (value === 'accepted') loadTracking();
  }

  banner.querySelector('#cookie-accept').addEventListener('click', () => saveChoice('accepted'));
  banner.querySelector('#cookie-decline').addEventListener('click', () => saveChoice('declined'));
  document.body.appendChild(banner);
})();
