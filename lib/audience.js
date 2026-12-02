const {createHash} = require('node:crypto');

const retentionSeconds = 31 * 86400;
const timeZone = 'Europe/Paris';
const dayFormat = new Intl.DateTimeFormat('sv-SE', {timeZone, year:'numeric', month:'2-digit', day:'2-digit'});
const dayKey = (date, metric) => `portfolio:audience:v1:${date}:${metric}`;
const isVisitId = id => typeof id === 'string' && /^[a-f0-9]{32}$/.test(id);
const isPortfolioOrigin = origin => ['https://www.evangabrielmaillard.com', 'https://evangabrielmaillard.com'].includes(origin);

async function redis(command, path = '') {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url?.startsWith('https://') || !token) throw new Error('Audience store is not configured');
  const response = await fetch(url.replace(/\/$/, '') + path, {
    method:'POST',
    headers:{Authorization:`Bearer ${token}`, 'Content-Type':'application/json'},
    body:JSON.stringify(command),
    signal:AbortSignal.timeout(2000),
    cache:'no-store',
  });
  if (!response.ok) throw new Error('Audience store request failed');
  const data = await response.json();
  if (data.error || (Array.isArray(data) && data.some(row => row.error))) throw new Error('Audience store command failed');
  return data;
}

async function recordAudience(visitId, answered, now = new Date()) {
  const day = dayFormat.format(now);
  const member = createHash('sha256').update(day + ':' + visitId).digest('hex');
  const visits = dayKey(day, 'visits');
  const commands = [['SADD', visits, member], ['EXPIRE', visits, retentionSeconds]];
  if (answered) {
    const chats = dayKey(day, 'chats');
    commands.push(['SADD', chats, member], ['EXPIRE', chats, retentionSeconds]);
  }
  await redis(commands, '/multi-exec');
}

async function readAudience(now = new Date()) {
  const today = Date.parse(dayFormat.format(now));
  const days = Array.from({length:30}, (_, i) => new Date(today - i * 86400000).toISOString().slice(0, 10));
  const data = await redis(days.flatMap(day => [
    ['SCARD', dayKey(day, 'visits')], ['SCARD', dayKey(day, 'chats')],
  ]), '/multi-exec');
  if (!Array.isArray(data) || data.length !== days.length * 2 ||
    data.some(row => !Number.isSafeInteger(row.result) || row.result < 0)) throw new Error('Invalid audience data');
  return days.map((date, i) => ({date, visits:data[i * 2].result, chats:data[i * 2 + 1].result}));
}

module.exports = {isVisitId, isPortfolioOrigin, recordAudience, readAudience};
