const {test} = require('node:test');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const {recordAudience, readAudience} = require('../lib/audience');
const visit = require('../api/audience-visit');
const report = require('../api/audience-report');

function response() {
  return {
    setHeader() {},
    status(code) { this.code = code; return this; },
    send(html) { this.html = html; },
    end() {},
  };
}

test('audience deduplicates visits and chat replies and protects the report', async () => {
  const savedFetch = global.fetch;
  const savedEnv = {...process.env};
  const sets = new Map();
  let requests = 0;
  try {
    process.env.KV_REST_API_URL = 'https://redis.example';
    process.env.KV_REST_API_TOKEN = 'stub';
    process.env.PORTFOLIO_AUDIENCE_KEY_HASH = createHash('sha256').update('test-only').digest('hex');
    global.fetch = async (url, options) => {
      requests++;
      assert.equal(url, 'https://redis.example/multi-exec');
      return {ok:true, json:async () => JSON.parse(options.body).map(([cmd, key, member]) => {
        const set = sets.get(key) || new Set();
        if (cmd === 'SADD') {
          set.add(member);
          sets.set(key, set);
        }
        return {result:cmd === 'SCARD' ? set.size : 1};
      })};
    };
    const now = new Date('2026-12-01T23:30:00Z');
    const id = 'a'.repeat(32);
    await recordAudience(id, false, now);
    await recordAudience(id, true, now);
    await recordAudience(id, true, now);
    await recordAudience('b'.repeat(32), false, now);
    assert.deepEqual((await readAudience(now))[0], {date:'2026-12-02', visits:2, chats:1});

    const requestCount = requests;
    const deniedVisit = response();
    await visit({method:'POST', headers:{origin:'https://other.example'}, body:{visitId:id}}, deniedVisit);
    assert.equal(deniedVisit.code, 403);
    const deniedReport = response();
    await report({method:'POST', body:'key=incorrect'}, deniedReport);
    assert.equal(deniedReport.code, 401);
    assert.equal(requests, requestCount);
    const allowedReport = response();
    await report({method:'POST', body:'key=test-only'}, allowedReport);
    assert.equal(allowedReport.code, 200);
    assert.match(allowedReport.html, /7 derniers jours/);
  } finally {
    global.fetch = savedFetch;
    process.env = savedEnv;
  }
});
