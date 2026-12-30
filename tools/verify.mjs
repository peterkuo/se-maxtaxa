import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { validateDirectoryNames } from './directory-names.mjs';

const require = createRequire(import.meta.url);
const calc = require('../calc.js');
const descriptor = JSON.parse(readFileSync(new URL('./calculator-kit/descriptor.json', import.meta.url), 'utf8'));
const oracles = JSON.parse(readFileSync(new URL('./oracles/index.json', import.meta.url), 'utf8'));
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const siteSrc = readFileSync(new URL('../site.js', import.meta.url), 'utf8');
const appSrc = readFileSync(new URL('../app.js', import.meta.url), 'utf8');

const {
  computeSeMaxtaxa,
  evaluateRuntimeWithDrafts,
  normalizeStateRuntime,
  encodeScenarioHash,
  parseScenarioHashStatus,
  parseWholeSekStrict,
  fmtSek,
  fmtSekInt,
  DEFAULT_STATE
} = calc;

test('all 28 independent-hand-calculation Oracles match computeSeMaxtaxa exactly', () => {
  assert.ok(oracles.cases.length >= 28, `expected >= 28 oracles, got ${oracles.cases.length}`);
  for (const c of oracles.cases) {
    assert.equal(c.origin, 'independent-hand-calculation', `${c.id} origin`);
    const res = computeSeMaxtaxa(c.input, { evaluationDate: c.evaluationDate });
    assert.equal(res.ok, true, `${c.id} should succeed: ${res.reason}`);
    assert.equal(res.ruleVersion, c.ruleVersion, `${c.id} ruleVersion`);
    for (const [k, exp] of Object.entries(c.expected)) {
      const actual = typeof exp === 'boolean' ? Boolean(res[k]) : String(res[k]);
      assert.equal(actual, exp, `${c.id}.${k}: expected ${exp}, got ${actual}`);
    }
  }
});

test('dual 2026 ruleSets enforce strict effective window, mid-year SFS 2026:3 switch, and reject periodMode/date conflicts', () => {
  assert.equal(computeSeMaxtaxa({ grossIncomeSek: 61560 }, { evaluationDate: '2025-12-31' }).ok, false);
  const h1 = computeSeMaxtaxa({ grossIncomeSek: 61560 }, { evaluationDate: '2026-06-30' });
  assert.equal(h1.ok, true);
  assert.equal(h1.ruleVersion, 'se-maxtaxa-2026-h1');
  assert.equal(h1.termMonthlyTotalSek, 1847);

  const h2 = computeSeMaxtaxa({ grossIncomeSek: 61560 }, { evaluationDate: '2026-07-01' });
  assert.equal(h2.ok, true);
  assert.equal(h2.ruleVersion, 'se-maxtaxa-2026-h2');
  assert.equal(h2.termMonthlyTotalSek, 1547);

  assert.equal(computeSeMaxtaxa({ grossIncomeSek: 61560 }, { evaluationDate: '2027-01-01' }).ok, false);

  // P2-01: conflicting explicit periodMode + evaluationDate must be rejected
  assert.equal(computeSeMaxtaxa({ periodMode: '2026_h1' }, { evaluationDate: '2026-09-15' }).ok, false);
  assert.equal(computeSeMaxtaxa({ periodMode: '2026_h2' }, { evaluationDate: '2026-03-15' }).ok, false);
  assert.equal(computeSeMaxtaxa({ periodMode: '2026_h1' }, { evaluationDate: '2026-03-15' }).ok, true);
});

test('CalculatorKit v1.1.0 guardrails reject unknown keys, Symbol/non-enum keys, non-plain objects, non-primitive childrenCount, and date conflicts', () => {
  assert.equal(computeSeMaxtaxa({ unknownKey: 1 }).ok, false);
  assert.equal(computeSeMaxtaxa({}, { unknownOpt: true }).ok, false);
  assert.equal(computeSeMaxtaxa({ grossIncomeSek: undefined }).ok, false);
  assert.equal(computeSeMaxtaxa({ evaluationDate: '2026-03-15' }, { evaluationDate: '2026-09-15' }).ok, false);
  assert.equal(computeSeMaxtaxa({ evaluationDate: '2026-09-15' }, { evaluationDate: '2026-09-15' }).ok, true);

  // P2-02: reject array/object/boolean childrenCount
  assert.equal(computeSeMaxtaxa({ childrenCount: ['2'] }).ok, false);
  assert.equal(computeSeMaxtaxa({ childrenCount: { toString: () => '2' } }).ok, false);
  assert.equal(computeSeMaxtaxa({ childrenCount: true }).ok, false);
  assert.equal(computeSeMaxtaxa({ childrenCount: 2 }).ok, true);

  const nonEnum = {};
  Object.defineProperty(nonEnum, 'grossIncomeSek', { value: 50000, enumerable: false });
  assert.equal(computeSeMaxtaxa(nonEnum).ok, false);

  const symObj = { [Symbol('x')]: 1 };
  assert.equal(computeSeMaxtaxa(symObj).ok, false);

  assert.equal(computeSeMaxtaxa([]).ok, false);
  assert.equal(computeSeMaxtaxa(new Date()).ok, false);
  assert.throws(() => normalizeStateRuntime({ grossIncomeSek: -1 }));
  assert.throws(() => normalizeStateRuntime({ grossIncomeSek: 10000001 }));
});

test('exact annualized H2 savings (P1-04) match h1Annualized - h2Annualized for 9m and 12m modes', () => {
  const m9 = computeSeMaxtaxa({
    grossIncomeSek: 61560,
    childrenCount: '1',
    child1Care: 'forskola_allman_ext',
    allmanReductionPct: 25,
    allmanBillingMode: 'term_9m'
  }, { evaluationDate: '2026-09-15' });
  assert.equal(m9.ok, true);
  assert.equal(m9.h1AnnualizedTotalSek, 18006);
  assert.equal(m9.h2AnnualizedTotalSek, 15081);
  assert.equal(m9.fribeloppAnnualizedSavingSek, 2925);

  const m12 = computeSeMaxtaxa({
    grossIncomeSek: 61560,
    childrenCount: '1',
    child1Care: 'forskola_allman_ext',
    allmanReductionPct: 25,
    allmanBillingMode: 'year_12m'
  }, { evaluationDate: '2026-09-15' });
  assert.equal(m12.ok, true);
  assert.equal(m12.fribeloppAnnualizedSavingSek, 2700);

  // R2 P1-04: 10,000 SEK in H2 (9m, 25%) has H2 term=summer=0 but H1 term=225 vs summer=300 -> cal 2026 = 5*225 + 1*300 = 1425
  const m10k = computeSeMaxtaxa({
    grossIncomeSek: 10000,
    childrenCount: '1',
    child1Care: 'forskola_allman_ext',
    allmanReductionPct: 25,
    allmanBillingMode: 'term_9m'
  }, { evaluationDate: '2026-09-15' });
  assert.equal(m10k.ok, true);
  assert.equal(m10k.h1TermMonthlyTotalSek, 225);
  assert.equal(m10k.h1SummerMonthlyTotalSek, 300);
  assert.equal(m10k.h2TermMonthlyTotalSek, 0);
  assert.equal(m10k.h2SummerMonthlyTotalSek, 0);
  assert.equal(m10k.calendarYear2026TotalSek, 1425);
});

test('strict scenario hash roundtrip and malformed hash rejection', () => {
  const h = encodeScenarioHash(DEFAULT_STATE);
  const parsed = parseScenarioHashStatus(h);
  assert.equal(parsed.status, 'valid');
  assert.deepEqual(parsed.state, DEFAULT_STATE);

  assert.equal(parseScenarioHashStatus('').status, 'none');
  assert.equal(parseScenarioHashStatus('#').status, 'none');
  for (const bad of ['#?i=50000', '#i=50000&&n=1', '#x=1', '#i=50000&i=60000', '#i=-1', '#p=h3', '#n=5', '#c1=bad']) {
    assert.equal(parseScenarioHashStatus(bad).status, 'invalid', `expected invalid for ${bad}`);
  }
});

test('strict integer SEK parser and BigInt currency formatters', () => {
  assert.equal(parseWholeSekStrict('61560').value, 61560);
  assert.equal(parseWholeSekStrict('61560,5').ok, false);
  assert.equal(parseWholeSekStrict('61560.5').ok, false);
  assert.equal(parseWholeSekStrict('').status, 'missing');
  assert.equal(fmtSekInt(1547, 'sv'), '1\u00A0547\u00A0kr');
  assert.equal(fmtSekInt(1547, 'en'), '1,547\u00A0SEK');
  assert.equal(fmtSek(1546.5, 'en'), '1,547\u00A0SEK');
});

test('evaluateRuntimeWithDrafts pauses cleanly on invalid string drafts and rejects periodMode/date conflicts', () => {
  const bad = evaluateRuntimeWithDrafts(DEFAULT_STATE, { grossIncomeSek: 'abc' });
  assert.equal(bad.ok, false);
  assert.equal(bad.actionsAllowed, false);
  assert.equal(bad.errorDomId, 'incomeInput');

  // R2 P2-01: conflicting periodMode + evaluationDate in evaluateRuntimeWithDrafts
  const conflict = evaluateRuntimeWithDrafts({ ...DEFAULT_STATE, periodMode: '2026_h1' }, {}, { evaluationDate: '2026-07-01' });
  assert.equal(conflict.ok, false);
  assert.equal(conflict.reason, 'conflicting-period-and-evaluation-date');

  const okMatch = evaluateRuntimeWithDrafts({ ...DEFAULT_STATE, periodMode: '2026_h1' }, {}, { evaluationDate: '2026-06-30' });
  assert.equal(okMatch.ok, true);
  assert.equal(okMatch.ruleVersion, 'se-maxtaxa-2026-h1');
});

test('app.js lifecycle regression guards (P1-01..P1-05, P2-03)', () => {
  // P1-01: Help dialog, language select, and Help #share wired
  assert.match(appSrc, /el\('help'\)/);
  assert.match(appSrc, /el\('language'\)/);
  assert.match(appSrc, /el\('share'\)/);
  assert.match(appSrc, /applyStaticTranslations/);
  // P1-02: Uses real createStrictStateSchema runtimeToV2/v2ToRuntime/isValidV2 API, preserves .state.v2.lock
  assert.match(appSrc, /stateSchema\.runtimeToV2/);
  assert.match(appSrc, /stateSchema\.v2ToRuntime/);
  assert.match(appSrc, /stateSchema\.isValidV2/);
  assert.doesNotMatch(appSrc, /stateSchema\.(encode|decode)\(/);
  assert.equal(descriptor.privacy.storage, 'local');
  // P1-03: Stepper refuses to silently discard invalid draft & hidden allman draft suspended
  assert.match(appSrc, /if \(Object\.hasOwn\(drafts, 'grossIncomeSek'\)\)/);
  assert.match(appSrc, /if \(hasActiveAllmanExt\(state\) && Object\.hasOwn\(drafts, 'allmanReductionPct'\)\)/);
  // P1-04: Exact annualized saving output wired
  assert.match(appSrc, /res\.fribeloppAnnualizedSavingSek/);
  // P1-05: copyFallbackBox retracted on input/mode/reset/share-opt-in changes
  assert.match(appSrc, /function retractCopyFallback\(\)/);
});

test('HTML markup, region metadata, static traceRuleVal, directory names & analytics path', () => {
  assert.match(html, /data-region="SE"/);
  assert.match(html, /<code id="traceRuleVal">se-maxtaxa-2026-h2<\/code>/);
  assert.equal(descriptor.id, 'se-maxtaxa');
  assert.equal(descriptor.LAW_META.reviewDue, '2027-01-01');
  assert.equal(descriptor.privacy.share, 'none');

  const names = JSON.parse(readFileSync(new URL('./directory-names.json', import.meta.url), 'utf8'));
  validateDirectoryNames(names, 'se-maxtaxa');

  assert.match(siteSrc, /\/se-maxtaxa\//);
});
