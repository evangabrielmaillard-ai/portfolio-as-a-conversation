// One identifier per page load, kept only in memory.
const audienceVisitId = window.crypto?.randomUUID?.().replace(/-/g, '');

if (audienceVisitId) {
  fetch('/api/audience-visit', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({visitId: audienceVisitId}),
    keepalive: true,
  }).catch(() => {});
}
