'use strict';

(() => {
  const params = new URLSearchParams(location.search);
  const file = params.get('file');
  const title = params.get('title');

  if (title) {
    const t = title.slice(0, 100);
    document.getElementById('doc-title').textContent = t;
    document.title = t;
  }

  if (!file) return;

  let u;
  try {
    u = new URL(file, location.href);
  } catch {
    return;
  }

  const allowed = /^\/docs\/[a-zA-Z0-9_\/.-]+\.pdf$/;

  if (u.origin === location.origin &&
    allowed.test(u.pathname)) {
    document.getElementById('pdf-viewer').setAttribute('data', u.pathname);
    document.getElementById('download-link').setAttribute('href', u.pathname);
    document.getElementById('fallback-link').setAttribute('href', u.pathname);
  }
})();
