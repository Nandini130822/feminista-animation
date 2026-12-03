/* The Signature's own pages (About, the Art of 180, help): the same pages as the House and the original site,
   with every way home and every House link leading back into The Signature. */
(() => {
  const inLuxe = location.pathname.includes('/luxe/'), up = '../', site = inLuxe ? '../site/' : '', luxe = inLuxe ? '' : '../luxe/';
  const map = (h) => {
    if (!h || h.startsWith('#') || /^(https?:|mailto:|tel:)/.test(h)) return null;
    const [path, q = ''] = h.split('?'), f = path.split('/').pop();
    const p = new URLSearchParams(q).get('p');
    if (path === 'index.html' || path === '../house.html') return up + 'signature.html';
    if (f === 'our-story.html') return site + 'sig-about.html';
    if (f === 'art-of-180.html') return luxe + 'sig-180.html';
    if (/^(contact|shipping|returns|privacy)\.html$/.test(f)) return site + 'sig-' + f;
    if (f === 'account.html') return site + 'sig-contact.html';
    if (f === 'fragrances.html') return up + 'signature.html#films';
    if (f === 'discovery-set.html' || (f === 'product.html' && p === 'discovery-set')) return luxe + 'sig-discovery.html';
    if (f === 'product.html' && p) return up + 'sig-' + p + '.html';
    if (/^house-(locken|vers|fresca)\.html$/.test(f)) return up + f.replace('house-', 'sig-');
    return null;
  };
  const fix = (root = document) => root.querySelectorAll('a[href]').forEach((a) => { const n = map(a.getAttribute('href')); if (n) a.setAttribute('href', n); });
  fix(); addEventListener('DOMContentLoaded', () => fix()); addEventListener('load', () => fix());
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { if (n.nodeType === 1) fix(n.parentNode || n); }))).observe(document.documentElement, { childList: true, subtree: true });
})();
