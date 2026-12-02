const {isVisitId, isPortfolioOrigin, recordAudience} = require('../lib/audience');

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).end();
  if (!isPortfolioOrigin(req.headers.origin)) return res.status(403).end();
  const {visitId} = req.body || {};
  if (!isVisitId(visitId)) return res.status(400).end();
  try {
    await recordAudience(visitId, false);
    return res.status(204).end();
  } catch {
    console.error('[audience] Visit recording unavailable');
    return res.status(503).end();
  }
};
