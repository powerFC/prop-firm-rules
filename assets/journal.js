// Static demo. No cookies, user identifiers, uploaded trades or analytics requests.
(() => {
  const query = new URLSearchParams(location.search);
  const rules = new Map([
    ['three', ['limit', 'What changed ', 'after trade three?']],
    ['stop', ['stop', 'What if you stopped ', 'after two losses?']],
    ['long', ['long', 'What if you took ', 'only long trades?']],
    ['short', ['short', 'What if you took ', 'only short trades?']],
  ]);
  const demo = document.getElementById('demo');
  const title = document.getElementById('journal-title');
  const links = [...document.querySelectorAll('a[data-placement]')];
  // Forward only campaign values we issue. Never pass arbitrary query data to Play.
  const allowed = {
    utm_source: ['website', 'bio', 'instagram', 'youtube', 'tiktok', 'x', 'pinterest', 'educator', 'play_support'],
    utm_medium: ['organic', 'social', 'profile', 'homepage', 'app_page', 'start_page', 'referral', 'video'],
    utm_campaign: ['journal_trade4', 'journal_stop', 'journal_direction', 'journal_start', 'journal_home', 'journal_profile', 'journal_import', 'journal_support'],
    utm_content: ['early_curve', 'late_curve', 'mouse', 'court', 'receipt', 'car_wash', 'green_days', 'baggage', 'long_short', 'profile'],
  };
  const tags = new URLSearchParams();
  for (const [key, values] of Object.entries(allowed)) {
    const value = query.get(key);
    if (values.includes(value)) tags.set(key, value);
  }
  function displayRule() {
    const checked = demo.querySelector('input:checked');
    const [rule, [, question, focus]] = [...rules].find(([, [id]]) => checked.id === 'rule-' + id);
    title.firstChild.textContent = question;
    title.querySelector('span').textContent = focus;
    for (const link of links) {
      const url = new URL(link.href);
      const ref = new URLSearchParams();
      for (const name of ['utm_source', 'utm_medium', 'utm_campaign']) {
        ref.set(name, tags.get(name) || url.searchParams.get(name));
      }
      const creative = tags.get('utm_content');
      ref.set('utm_content', [creative, rule, link.dataset.placement].filter(Boolean).join('_'));
      for (const [name, value] of ref) url.searchParams.set(name, value);
      url.searchParams.set('referrer', ref.toString());
      link.href = url.href;
    }
  }
  const selected = rules.get(query.get('rule'));
  if (selected) document.getElementById('rule-' + selected[0]).checked = true;
  demo.addEventListener('change', displayRule);
  displayRule();
  // Use native fragment navigation when a link includes #demo or #plans.
  if (selected && !location.hash) demo.scrollIntoView({ block: 'start', behavior: 'instant' });
  const formats = document.getElementById('formats');
  function expandFormats() {
    if (location.hash === '#formats') formats.open = true;
  }
  window.addEventListener('hashchange', expandFormats);
  expandFormats();
})();
