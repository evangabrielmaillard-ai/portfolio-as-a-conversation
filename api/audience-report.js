const {createHash, timingSafeEqual} = require('node:crypto');
const {readAudience} = require('../lib/audience');

// Verifier of a randomly generated 192-bit key. The key stays with the owner.
const accessKeyVerifier = '68b6380a677865918878ea2bcc80b15413b025b78d809978b988210927d3454a';
const title = 'Statistiques du portfolio';
const accessForm = `<form method="post">
  <label for="key">Clé d’accès</label>
  <input id="key" name="key" type="password" maxlength="128" autocomplete="current-password" required>
  <button type="submit">Consulter</button>
</form>`;

function render(body) {
  return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><style>
body{margin:0;background:#f8f7f4;color:#18171a;font:16px/1.5 system-ui,sans-serif}
main{max-width:760px;margin:6vh auto;padding:24px} h1{font-size:clamp(1.7rem,5vw,2.4rem)}
form,.summary,table{background:#fff;border:1px solid #ddd9d1;border-radius:12px;padding:16px}
input,button{box-sizing:border-box;font:inherit;padding:10px;border:1px solid #76736c;border-radius:6px}
label{display:block;margin-bottom:8px} input{max-width:100%;margin-bottom:8px}
button{background:#18171a;color:white;cursor:pointer}
table{width:100%;border-spacing:0;padding:0;overflow:hidden}th,td{padding:9px 12px;text-align:right}
th:first-child,td:first-child{text-align:left}tbody tr+tr td{border-top:1px solid #eee}
</style></head><body><main><h1>${title}</h1>${body}</main></body></html>`;
}

function totals(rows) {
  return rows.reduce((total, row) => ({visits:total.visits + row.visits, chats:total.chats + row.chats}), {visits:0,chats:0});
}

function summary(rows, label) {
  const {visits, chats} = totals(rows);
  const percent = visits ? (chats / visits).toLocaleString('fr-FR', {style:'percent', maximumFractionDigits:1}) : '—';
  return `<p><strong>${label}</strong> · ${visits} visites · ${chats} avec réponse · ${percent}</p>`;
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  const hash = process.env.PORTFOLIO_AUDIENCE_KEY_HASH || accessKeyVerifier;
  if (!/^[a-f0-9]{64}$/.test(hash || '')) return res.status(503).send(render('<p>Le tableau de bord est en attente de configuration.</p>'));
  if (req.method === 'GET') return res.status(200).send(render(accessForm));
  if (req.method !== 'POST') return res.status(405).end();
  const key = typeof req.body === 'string'
    ? new URLSearchParams(req.body).get('key')
    : req.body?.key;
  const authorized = typeof key === 'string' && key.length <= 128 &&
    timingSafeEqual(createHash('sha256').update(key).digest(), Buffer.from(hash, 'hex'));
  if (!authorized) return res.status(401).send(render('<p>Clé d’accès incorrecte.</p>' + accessForm));

  try {
    const rows = await readAudience();
    const tableRows = rows.map(({date, visits, chats}) =>
      `<tr><td>${date.split('-').reverse().join('/')}</td><td>${visits}</td><td>${chats}</td></tr>`).join('');
    return res.status(200).send(render(`<div class="summary">${summary(rows.slice(0, 7),'7 derniers jours')}${summary(rows,'30 derniers jours')}</div>
      <p>Une visite est une ouverture de page, y compris un rechargement. Plusieurs réponses dans la même visite comptent une seule fois par jour.</p>
      <p>Heure de Paris. Les visites et les conversations sont mesurées depuis l’activation du suivi. Le contenu des messages ne figure pas dans ces statistiques.</p>
      <table><thead><tr><th scope="col">Date</th><th scope="col">Visites</th><th scope="col">Visites avec réponse</th></tr></thead><tbody>${tableRows}</tbody></table>`));
  } catch {
    console.error('[audience] Report unavailable');
    return res.status(503).send(render('<p>Les statistiques sont momentanément indisponibles.</p>'));
  }
};
