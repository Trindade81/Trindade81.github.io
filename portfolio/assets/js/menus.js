document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const links = document.querySelector('.nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }

  function loadAnalyticsTools() {
    const measurementId = 'G-XG9QSY3KJX';
    const inspectletId = 1135769730;
    if (window.__optionalAnalyticsLoaded) return;
    window.__optionalAnalyticsLoaded = true;

    // Google Analytics 4
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('js', new Date());
    window.gtag('config', measurementId);

    const ga = document.createElement('script');
    ga.async = true;
    ga.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.appendChild(ga);

    if (!document.body.hasAttribute('data-inspectlet')) return;

    // Inspectlet session recording
    window.__insp = window.__insp || [];
    window.__insp.push(['wid', inspectletId]);
    const loadInspectlet = function() {
      if (typeof window.__inspld !== 'undefined') return;
      window.__inspld = 1;
      const insp = document.createElement('script');
      insp.type = 'text/javascript';
      insp.async = true;
      insp.id = 'inspsync';
      insp.src = (document.location.protocol === 'https:' ? 'https' : 'http') +
        '://cdn.inspectlet.com/inspectlet.js?wid=' + inspectletId + '&r=' +
        Math.floor(new Date().getTime() / 3600000);
      const firstScript = document.getElementsByTagName('script')[0];
      firstScript.parentNode.insertBefore(insp, firstScript);
    };
    setTimeout(loadInspectlet, 0);
  }

  const banner = document.querySelector('.cookie-banner');
  const status = document.querySelector('[data-cookie-status]');
  const savedChoice = localStorage.getItem('rafael-analytics-choice');

  function showChoice(choice) {
    if (status) {
      status.textContent = {
        accepted: 'Optional analytics accepted.',
        declined: 'Optional analytics rejected.'
      }[choice] || 'No preference saved.';
    }
  }

  showChoice(savedChoice);
  if (banner) {
    if (savedChoice === 'accepted') loadAnalyticsTools();
    else if (savedChoice !== 'declined') banner.style.display = 'block';
  }

  document.querySelectorAll('[data-cookie-choice]').forEach(button => {
    button.addEventListener('click', () => {
      const choice = button.dataset.cookieChoice;
      localStorage.setItem('rafael-analytics-choice', choice);
      showChoice(choice);
      if (banner) banner.style.display = 'none';
      if (banner && choice === 'accepted') loadAnalyticsTools();
    });
  });
});
