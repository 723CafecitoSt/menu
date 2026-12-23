/* 723 Cafecito St. · page visits only */
(() => {
  'use strict';
  const id = 'G-Z8P08N6CXS';
  if (!/^G-[A-Z0-9]{6,20}$/.test(id) || window.cafecitoPrivacy ||
      location.origin !== 'https://723cafecitost.com') return;
  const url = new URL(location.href);
  const path = url.pathname.replace(/index\.html$/, '');
  if (path !== '/' && path !== '/play/') return;

  const optOut = '723.visits.off';
  const privacySignal = navigator.globalPrivacyControl || navigator.doNotTrack === '1';
  let off = !!privacySignal;
  try { off ||= localStorage.getItem(optOut) === '1'; } catch { off = true; }

  function preferences(container, language) {
    if (!container || container.querySelector('[data-visit-info]')) return;
    const es = language === 'es';
    const info = document.createElement('details');
    info.dataset.visitInfo = '';
    info.style.cssText = 'font:normal .9rem/1.45 system-ui,sans-serif;color:inherit;margin:.65rem auto 0;max-width:34rem;text-align:center';
    const title = document.createElement('summary');
    title.style.cursor = 'pointer';
    title.textContent = es ? 'Privacidad y visitas' : 'Privacy & analytics';
    const note = document.createElement('p');
    note.textContent = es
      ? '723 Cafecito St. usa cookies de Google Analytics para contar visitas y estimar visitantes. Google recibe datos de la página y del navegador.'
      : '723 Cafecito St. uses Google Analytics cookies to count page views and estimate visitors. Google receives page and browser data.';
    const link = document.createElement('a');
    link.href = 'https://policies.google.com/technologies/partner-sites?hl=' + (es ? 'es' : 'en');
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.style.cssText = 'color:inherit;text-decoration:underline';
    link.textContent = es ? 'Cómo usa Google los datos' : 'How Google uses data';
    const toggle = document.createElement('button');
    toggle.type = 'button';
    toggle.style.cssText = 'display:block;margin:.6rem auto;padding:.45rem .85rem;background:#2b2230;color:white;font:inherit;border:0;border-radius:.45rem;cursor:pointer';
    toggle.textContent = privacySignal
      ? (es ? 'Desactivado por tu navegador' : 'Disabled by your browser')
      : off ? (es ? 'Activar estadísticas' : 'Allow analytics') : (es ? 'Desactivar estadísticas' : 'Turn off analytics');
    toggle.disabled = !!privacySignal;
    toggle.addEventListener('click', () => {
      try {
        if (off) localStorage.removeItem(optOut);
        else {
          window['ga-disable-' + id] = true;
          localStorage.setItem(optOut,'1');
          for (const key of ['_ga', '_ga_' + id.slice(2)]) {
            for (const domain of ['', '; Domain=723cafecitost.com']) {
              document.cookie = key + '=; Max-Age=0; Path=/; Secure; SameSite=Lax' + domain;
            }
          }
        }
        location.reload();
      } catch {
        toggle.disabled = true;
        toggle.textContent = es ? 'Almacenamiento bloqueado' : 'Storage is blocked';
      }
    });
    info.append(title,note,link,toggle);
    container.append(info);
  }
  window.cafecitoPrivacy = preferences;
  if (path === '/') preferences(document.querySelector('footer'), 'en');
  if (off || window['ga-disable-' + id]) return;

  window.dataLayer = window.dataLayer || [];
  const gtag = window.gtag = function () { window.dataLayer.push(arguments); };
  gtag('consent', 'default', {
    ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied'
  });
  gtag('set', {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    page_location: url.origin + path,
    page_referrer: document.referrer ? new URL(document.referrer).origin : '',
    cookie_domain: '723cafecitost.com',
    cookie_expires: 7776000
  });
  gtag('js', new Date());
  const tag = document.createElement('script');
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtm.js?id=' + id;
  document.head.append(tag);
})();
