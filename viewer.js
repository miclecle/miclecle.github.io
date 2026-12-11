'use strict';
(() => {
  const params =
    new URLSearchParams(location.search);
  const file =
    params.get('file');
  const title =
    params.get('title');
  if (title) {
    const t =
      title.slice(0, 100);
    document.getElementById('doc-title')
      .textContent = t;
    document.title = t;
  }
  if (!file) {
    showFallback();
    return;
  }
  let u;
  try {
    u = new URL(
      file,
      location.href
    );
  }
  catch {
    showFallback();
    return;
  }
  const allowed =
    /^\/docs\/(?:[A-Za-z0-9_-]+\/)*[A-Za-z0-9_.-]+\.pdf$/;
  if (
    u.origin !== location.origin ||
    !allowed.test(u.pathname)
  ) {
    showFallback();
    return;
  }
  document
    .getElementById('download-link')
    .href =
    u.pathname;
  document
    .getElementById('fallback-link')
    .href =
    u.pathname;
  const viewer =
    document.getElementById('pdf-viewer');
  let loaded = false;
  viewer.addEventListener(
    'load',
    () => {
      loaded = true;
    },
    { once: true }
  );
  const viewerUrl =
    '/pdfjs/web/viewer.html?file=' +
    encodeURIComponent(u.pathname);
  viewer.src =
    viewerUrl;
  setTimeout(() => {
    if (!loaded) {
      showFallback();
    }
  }, 5000);
})();
function showFallback() {
  const iframe =
    document.getElementById('pdf-viewer');
  const fallback =
    document.getElementById('fallback');
  if (iframe) {
    iframe.hidden = true;
  }
  if (fallback) {
    fallback.hidden = false;
  }
}