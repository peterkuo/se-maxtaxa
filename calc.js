'use strict';

// Single-source-of-truth adapter delegating all Sweden 2026 Maxtaxa förskola & fritidshem
// (Förordning (2001:160) as amended by SFS 2026:3 effective 2026-07-01, plus Skollag (2010:800)
// 8 kap. 4, 16, 20 §§ allmän förskola 525h/yr & 14 kap. 7 §) exact integer SEK BigInt
// calculations to calculator-kit v1.1.0 + descriptor.
const SeMaxtaxaCalc = (() => {
const isNodeCjs = typeof module !== 'undefined' && typeof require === 'function';
const CK = isNodeCjs
  ? require('./calc-kit.js')
  : (typeof CalculatorKit !== 'undefined' ? CalculatorKit : null);
const DESCRIPTOR = isNodeCjs
  ? require('./calc-descriptor.js')
  : (typeof CalculatorDescriptor !== 'undefined' ? CalculatorDescriptor : null);

if (!CK || !DESCRIPTOR) {
  throw new Error('CalculatorKit runtime and CalculatorDescriptor must be loaded before calc.js');
}

const kitEngine = CK.createCalculatorEngine(DESCRIPTOR);
const SE_H1 = DESCRIPTOR.params.se2026H1;
const SE_H2 = DESCRIPTOR.params.se2026H2;

const LAW_META = Object.freeze({
  region: 'SE',
  jurisdiction: DESCRIPTOR.LAW_META.jurisdiction,
  taxYear: Number(DESCRIPTOR.LAW_META.taxYear),
  effectiveFrom: DESCRIPTOR.LAW_META.effectiveFrom,
  effectiveTo: DESCRIPTOR.LAW_META.effectiveTo,
  reviewDue: DESCRIPTOR.LAW_META.reviewDue,
  timeZone: DESCRIPTOR.LAW_META.timeZone,
  authority: DESCRIPTOR.LAW_META.authority,
  officialUrl: DESCRIPTOR.LAW_META.officialUrl
});

function isLawReviewDue(now = new Date()) {
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    throw new TypeError('isLawReviewDue requires a valid Date');
  }
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat('en-CA', {
      timeZone: LAW_META.timeZone || 'Europe/Stockholm',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).formatToParts(now).map(p => [p.type, p.value])
  );
  const localDay = Number(`${parts.year}${parts.month}${parts.day}`);
  return localDay >= Number(LAW_META.reviewDue.replaceAll('-', ''));
}

const MAX_INCOME_INPUT_SEK = Number(SE_H2.maxIncomeInputSek); // 10,000,000 SEK
const GROSS_INKOMSTTAK_SEK = Number(SE_H2.grossInkomsttakSek); // 61,560 SEK
const H2_FRIBELOPP_SEK = Number(SE_H2.fribeloppSek); // 10,000 SEK
const H2_MAX_CHARGEABLE_SEK = Number(SE_H2.maxChargeableSek); // 51,560 SEK
const H1_MAX_CHARGEABLE_SEK = Number(SE_H1.maxChargeableSek); // 61,560 SEK
const MIN_ALLMAN_PCT = Number(SE_H2.minAllmanReductionPct); // 0
const MAX_ALLMAN_PCT = Number(SE_H2.maxAllmanReductionPct); // 40

const VALID_PERIOD_MODES = Object.freeze(['2026_h2', '2026_h1']);
const VALID_CHILDREN_COUNTS = Object.freeze(['1', '2', '3', '4']);
const VALID_CARE_TYPES = Object.freeze(['forskola', 'forskola_allman_525h', 'forskola_allman_ext', 'fritidshem']);
const VALID_ALLMAN_BILLING_MODES = Object.freeze(['term_9m', 'year_12m']);

const PERIOD_EVAL_DATE = Object.freeze({
  '2026_h1': '2026-03-15',
  '2026_h2': '2026-09-15'
});
const DEFAULT_EVALUATION_DATE = PERIOD_EVAL_DATE['2026_h2'];

const RUNTIME_STATE_ALLOWED_KEYS = Object.freeze([
  'periodMode',
  'grossIncomeSek',
  'childrenCount',
  'child1Care',
  'child2Care',
  'child3Care',
  'child4Care',
  'allmanReductionPct',
  'allmanBillingMode'
]);
const RUNTIME_STATE_KEY_SET = new Set(RUNTIME_STATE_ALLOWED_KEYS);

const RUNTIME_DRAFT_ALLOWED_KEYS = Object.freeze([
  'grossIncomeSek',
  'allmanReductionPct'
]);
const RUNTIME_DRAFT_KEY_SET = new Set(RUNTIME_DRAFT_ALLOWED_KEYS);

const COMPUTE_INPUT_ALLOWED_KEYS = Object.freeze([
  'periodMode',
  'grossIncomeSek',
  'childrenCount',
  'child1Care',
  'child2Care',
  'child3Care',
  'child4Care',
  'allmanReductionPct',
  'allmanBillingMode',
  'evaluationDate'
]);
const COMPUTE_INPUT_KEY_SET = new Set(COMPUTE_INPUT_ALLOWED_KEYS);

const OPTIONS_ALLOWED_KEYS = Object.freeze([
  'evaluationDate',
  'now'
]);
const OPTIONS_KEY_SET = new Set(OPTIONS_ALLOWED_KEYS);

const DEFAULT_STATE = Object.freeze({
  periodMode: '2026_h2',
  grossIncomeSek: 65000,
  childrenCount: '1',
  child1Care: 'forskola',
  child2Care: 'forskola',
  child3Care: 'fritidshem',
  child4Care: 'fritidshem',
  allmanReductionPct: 25,
  allmanBillingMode: 'term_9m'
});

const SCENARIO_PRESETS = Object.freeze({
  maxtaxaOneForskola: DEFAULT_STATE,
  belowCapTwoForskola: Object.freeze({
    periodMode: '2026_h2',
    grossIncomeSek: 42000,
    childrenCount: '2',
    child1Care: 'forskola',
    child2Care: 'forskola',
    child3Care: 'fritidshem',
    child4Care: 'fritidshem',
    allmanReductionPct: 25,
    allmanBillingMode: 'term_9m'
  }),
  mixedThreeChildren: Object.freeze({
    periodMode: '2026_h2',
    grossIncomeSek: 65000,
    childrenCount: '3',
    child1Care: 'forskola',
    child2Care: 'fritidshem',
    child3Care: 'fritidshem',
    child4Care: 'fritidshem',
    allmanReductionPct: 25,
    allmanBillingMode: 'term_9m'
  }),
  allmanThreePlusExt: Object.freeze({
    periodMode: '2026_h2',
    grossIncomeSek: 61560,
    childrenCount: '1',
    child1Care: 'forskola_allman_ext',
    child2Care: 'forskola',
    child3Care: 'fritidshem',
    child4Care: 'fritidshem',
    allmanReductionPct: 25,
    allmanBillingMode: 'term_9m'
  })
});

function isSvLang(lang = 'sv') {
  if (typeof lang !== 'string') throw new TypeError('lang must be a string');
  return lang.toLowerCase().startsWith('sv');
}

// Shared v1.1.0 BigInt integer SEK formatters (zero float drift)
function fmtSek(amount, lang = 'sv') {
  const minor = typeof amount === 'bigint'
    ? amount
    : CK.roundMajorNumberToMinorBigInt(amount, 0, 'HALF_UP');
  const sv = isSvLang(lang);
  return CK.formatMinorCurrencyBigInt(minor, {
    digits: 0,
    decimal: sv ? ',' : '.',
    group: sv ? '\u00A0' : ',',
    symbol: sv ? 'kr' : 'SEK',
    symbolPosition: 'suffix',
    space: '\u00A0',
    signed: false
  });
}

function fmtSignedSek(amount, lang = 'sv') {
  const minor = typeof amount === 'bigint'
    ? amount
    : CK.roundMajorNumberToMinorBigInt(amount, 0, 'HALF_UP');
  const sv = isSvLang(lang);
  return CK.formatMinorCurrencyBigInt(minor, {
    digits: 0,
    decimal: sv ? ',' : '.',
    group: sv ? '\u00A0' : ',',
    symbol: sv ? 'kr' : 'SEK',
    symbolPosition: 'suffix',
    space: '\u00A0',
    signed: true
  });
}

function fmtSekInt(sek, lang = 'sv') {
  if (typeof sek !== 'bigint' && (typeof sek !== 'number' || !Number.isSafeInteger(sek))) {
    throw new TypeError('fmtSekInt requires a safe integer or BigInt');
  }
  return fmtSek(BigInt(sek), lang);
}

function formatIntForInput(n) {
  let v;
  if (typeof n === 'bigint') v = n;
  else if (typeof n === 'number' && Number.isSafeInteger(n)) v = BigInt(n);
  else throw new TypeError('formatIntForInput requires a safe integer or BigInt');
  if (v < 0n) throw new RangeError('formatIntForInput requires a non-negative integer');
  return CK.formatMinorCurrencyBigInt(v, {
    digits: 0, decimal: ',', group: '', symbol: '', signed: false
  });
}

function assertValidIntBounds(min, max, name) {
  if (typeof min !== 'number' || !Number.isSafeInteger(min)) {
    throw new TypeError(`${name}: min must be a safe integer`);
  }
  if (typeof max !== 'number' || !Number.isSafeInteger(max)) {
    throw new TypeError(`${name}: max must be a safe integer`);
  }
  if (min > max) {
    throw new RangeError(`${name}: min (${min}) must be <= max (${max})`);
  }
}

function parseWholeSekStrict(raw, { min = 0, max = MAX_INCOME_INPUT_SEK } = {}) {
  assertValidIntBounds(min, max, 'parseWholeSekStrict');
  if (typeof raw !== 'string') {
    return { ok: false, status: 'invalid', reason: 'not-string', value: null };
  }
  const trimmed = raw.trim();
  if (!trimmed) {
    return { ok: false, status: 'missing', reason: 'empty', value: null };
  }
  if (trimmed.includes(',') || trimmed.includes('.')) {
    return { ok: false, status: 'invalid', reason: 'fractional-not-allowed', value: null };
  }
  const parsed = CK.parseStrictInputNumber(trimmed, {
    digits: 0,
    decimal: ',',
    allowGrouping: false,
    allowSpaceGrouping: false,
    signed: false,
    min: BigInt(min),
    max: BigInt(max)
  });
  if (parsed.status !== 'ok') {
    return { ok: false, status: parsed.status, reason: parsed.reason || parsed.status, value: null };
  }
  return {
    ok: true,
    status: 'ok',
    reason: null,
    value: CK.toSafeIntegerOrThrow(parsed.value)
  };
}

function parseAllmanPctStrict(raw) {
  return parseWholeSekStrict(raw, { min: MIN_ALLMAN_PCT, max: MAX_ALLMAN_PCT });
}

function normalizeStateRuntime(raw) {
  CK.assertPlainObjectKeys(raw, RUNTIME_STATE_KEY_SET, {
    allowUndefinedValues: false,
    rejectAccessors: true,
    label: 'state'
  });

  const periodMode = Object.hasOwn(raw, 'periodMode') ? raw.periodMode : DEFAULT_STATE.periodMode;
  if (typeof periodMode !== 'string' || !VALID_PERIOD_MODES.includes(periodMode)) {
    throw new RangeError('normalizeStateRuntime: invalid periodMode');
  }

  const grossIncomeSek = Object.hasOwn(raw, 'grossIncomeSek') ? raw.grossIncomeSek : DEFAULT_STATE.grossIncomeSek;
  if (typeof grossIncomeSek !== 'number' || !Number.isSafeInteger(grossIncomeSek)) {
    throw new TypeError('normalizeStateRuntime: grossIncomeSek must be a safe integer');
  }
  if (grossIncomeSek < 0 || grossIncomeSek > MAX_INCOME_INPUT_SEK) {
    throw new RangeError('normalizeStateRuntime: grossIncomeSek out of range');
  }

  const childrenCount = Object.hasOwn(raw, 'childrenCount') ? raw.childrenCount : DEFAULT_STATE.childrenCount;
  if (typeof childrenCount !== 'string' || !VALID_CHILDREN_COUNTS.includes(childrenCount)) {
    throw new RangeError('normalizeStateRuntime: invalid childrenCount');
  }

  const checkCare = (key) => {
    const v = Object.hasOwn(raw, key) ? raw[key] : DEFAULT_STATE[key];
    if (typeof v !== 'string' || !VALID_CARE_TYPES.includes(v)) {
      throw new RangeError(`normalizeStateRuntime: invalid ${key}`);
    }
    return v;
  };

  const child1Care = checkCare('child1Care');
  const child2Care = checkCare('child2Care');
  const child3Care = checkCare('child3Care');
  const child4Care = checkCare('child4Care');

  const allmanReductionPct = Object.hasOwn(raw, 'allmanReductionPct')
    ? raw.allmanReductionPct
    : DEFAULT_STATE.allmanReductionPct;
  if (typeof allmanReductionPct !== 'number' || !Number.isSafeInteger(allmanReductionPct)) {
    throw new TypeError('normalizeStateRuntime: allmanReductionPct must be a safe integer');
  }
  if (allmanReductionPct < MIN_ALLMAN_PCT || allmanReductionPct > MAX_ALLMAN_PCT) {
    throw new RangeError('normalizeStateRuntime: allmanReductionPct out of range');
  }

  const allmanBillingMode = Object.hasOwn(raw, 'allmanBillingMode')
    ? raw.allmanBillingMode
    : DEFAULT_STATE.allmanBillingMode;
  if (typeof allmanBillingMode !== 'string' || !VALID_ALLMAN_BILLING_MODES.includes(allmanBillingMode)) {
    throw new RangeError('normalizeStateRuntime: invalid allmanBillingMode');
  }

  return {
    periodMode,
    grossIncomeSek,
    childrenCount,
    child1Care,
    child2Care,
    child3Care,
    child4Care,
    allmanReductionPct,
    allmanBillingMode
  };
}

const CARE_TO_HASH = Object.freeze({
  forskola: 'f',
  forskola_allman_525h: 'a0',
  forskola_allman_ext: 'ae',
  fritidshem: 'fr'
});
const CARE_FROM_HASH = Object.freeze({
  f: 'forskola',
  a0: 'forskola_allman_525h',
  ae: 'forskola_allman_ext',
  fr: 'fritidshem'
});
const PERIOD_TO_HASH = Object.freeze({ '2026_h1': 'h1', '2026_h2': 'h2' });
const PERIOD_FROM_HASH = Object.freeze({ h1: '2026_h1', h2: '2026_h2' });
const BILLING_TO_HASH = Object.freeze({ term_9m: '9m', year_12m: '12m' });
const BILLING_FROM_HASH = Object.freeze({ '9m': 'term_9m', '12m': 'year_12m' });

const SCENARIO_HASH_KEYS = Object.freeze(['p', 'i', 'n', 'c1', 'c2', 'c3', 'c4', 'ar', 'ab']);
const SCENARIO_HASH_KEY_SET = new Set(SCENARIO_HASH_KEYS);

function encodeScenarioHash(cleanState) {
  const s = normalizeStateRuntime(cleanState);
  const p = new URLSearchParams({
    p: PERIOD_TO_HASH[s.periodMode],
    i: String(s.grossIncomeSek),
    n: s.childrenCount,
    c1: CARE_TO_HASH[s.child1Care],
    c2: CARE_TO_HASH[s.child2Care],
    c3: CARE_TO_HASH[s.child3Care],
    c4: CARE_TO_HASH[s.child4Care],
    ar: String(s.allmanReductionPct),
    ab: BILLING_TO_HASH[s.allmanBillingMode]
  });
  return '#' + p.toString();
}

function parseScenarioHashStatus(hashStr) {
  if (typeof hashStr !== 'string') {
    return { status: 'invalid', state: null, reason: 'not-string' };
  }
  const parsed = CK.parseStrictScenarioHash(hashStr.trim(), SCENARIO_HASH_KEY_SET);
  if (parsed.status === 'empty') {
    return { status: 'none', state: null, reason: null };
  }
  if (parsed.status !== 'valid') {
    return { status: 'invalid', state: null, reason: parsed.reason };
  }

  const p = parsed.params;
  let periodMode = DEFAULT_STATE.periodMode;
  if (Object.hasOwn(p, 'p')) {
    if (!Object.hasOwn(PERIOD_FROM_HASH, p.p)) {
      return { status: 'invalid', state: null, reason: 'invalid-hash-period' };
    }
    periodMode = PERIOD_FROM_HASH[p.p];
  }

  let childrenCount = DEFAULT_STATE.childrenCount;
  if (Object.hasOwn(p, 'n')) {
    if (!VALID_CHILDREN_COUNTS.includes(p.n)) {
      return { status: 'invalid', state: null, reason: 'invalid-hash-children' };
    }
    childrenCount = p.n;
  }

  const parseCareParam = (key, fallback) => {
    if (!Object.hasOwn(p, key)) return { ok: true, value: fallback };
    if (!Object.hasOwn(CARE_FROM_HASH, p[key])) return { ok: false, value: null };
    return { ok: true, value: CARE_FROM_HASH[p[key]] };
  };
  const c1 = parseCareParam('c1', DEFAULT_STATE.child1Care);
  const c2 = parseCareParam('c2', DEFAULT_STATE.child2Care);
  const c3 = parseCareParam('c3', DEFAULT_STATE.child3Care);
  const c4 = parseCareParam('c4', DEFAULT_STATE.child4Care);
  if (!c1.ok || !c2.ok || !c3.ok || !c4.ok) {
    return { status: 'invalid', state: null, reason: 'invalid-hash-care' };
  }

  let allmanBillingMode = DEFAULT_STATE.allmanBillingMode;
  if (Object.hasOwn(p, 'ab')) {
    if (!Object.hasOwn(BILLING_FROM_HASH, p.ab)) {
      return { status: 'invalid', state: null, reason: 'invalid-hash-billing' };
    }
    allmanBillingMode = BILLING_FROM_HASH[p.ab];
  }

  const parseBoundedIntParam = (key, min, max, fallback) => {
    if (!Object.hasOwn(p, key)) return { ok: true, value: fallback };
    const v = p[key];
    if (typeof v !== 'string' || !/^\d+$/.test(v) || v.length > 15) return { ok: false, value: null };
    const n = Number(v);
    if (!Number.isSafeInteger(n) || n < min || n > max) return { ok: false, value: null };
    return { ok: true, value: n };
  };

  const inc = parseBoundedIntParam('i', 0, MAX_INCOME_INPUT_SEK, DEFAULT_STATE.grossIncomeSek);
  const ar = parseBoundedIntParam('ar', MIN_ALLMAN_PCT, MAX_ALLMAN_PCT, DEFAULT_STATE.allmanReductionPct);
  if (!inc.ok) return { status: 'invalid', state: null, reason: 'invalid-hash-income' };
  if (!ar.ok) return { status: 'invalid', state: null, reason: 'invalid-hash-allman-pct' };

  return {
    status: 'valid',
    state: {
      periodMode,
      grossIncomeSek: inc.value,
      childrenCount,
      child1Care: c1.value,
      child2Care: c2.value,
      child3Care: c3.value,
      child4Care: c4.value,
      allmanReductionPct: ar.value,
      allmanBillingMode
    },
    reason: null
  };
}

function parseScenarioHash(hashStr) {
  const res = parseScenarioHashStatus(hashStr);
  return res.status === 'valid' ? res.state : null;
}

function projectSnapshotToResult(cleanState, snapshot, dateCtx) {
  const out = snapshot.outputs;
  const intOut = k => CK.toSafeIntegerOrThrow(out[k]);
  const countNum = Number(cleanState.childrenCount);
  const childCareList = [cleanState.child1Care, cleanState.child2Care, cleanState.child3Care, cleanState.child4Care];
  const children = [];
  for (let idx = 1; idx <= countNum; idx++) {
    children.push({
      rank: idx,
      careType: childCareList[idx - 1],
      ratePct: intOut(`c${idx}RatePct`),
      baseSek: intOut(`c${idx}BaseSek`),
      termSek: intOut(`c${idx}TermSek`),
      summerSek: intOut(`c${idx}SummerSek`)
    });
  }
  const hasAnyAllmanExt = children.some(c => c.careType === 'forskola_allman_ext');
  const hasAnyAllman525h = children.some(c => c.careType === 'forskola_allman_525h');

  return {
    ok: true,
    status: 'ok',
    actionsAllowed: true,
    state: cleanState,
    snapshot,
    dateCtx,
    ruleVersion: snapshot.ruleSetId,
    chargeableIncomeSek: intOut('chargeableIncomeSek'),
    aboveInkomsttak: Boolean(out.aboveInkomsttak),
    belowFribelopp: Boolean(out.belowFribelopp),
    children,
    c1RatePct: intOut('c1RatePct'),
    c2RatePct: intOut('c2RatePct'),
    c3RatePct: intOut('c3RatePct'),
    c4RatePct: intOut('c4RatePct'),
    c1BaseSek: intOut('c1BaseSek'),
    c2BaseSek: intOut('c2BaseSek'),
    c3BaseSek: intOut('c3BaseSek'),
    c4BaseSek: intOut('c4BaseSek'),
    c1TermSek: intOut('c1TermSek'),
    c2TermSek: intOut('c2TermSek'),
    c3TermSek: intOut('c3TermSek'),
    c4TermSek: intOut('c4TermSek'),
    c1SummerSek: intOut('c1SummerSek'),
    c2SummerSek: intOut('c2SummerSek'),
    c3SummerSek: intOut('c3SummerSek'),
    c4SummerSek: intOut('c4SummerSek'),
    baseMonthlyTotalSek: intOut('baseMonthlyTotalSek'),
    termMonthlyTotalSek: intOut('termMonthlyTotalSek'),
    summerMonthlyTotalSek: intOut('summerMonthlyTotalSek'),
    allmanTermDiscountSek: intOut('allmanTermDiscountSek'),
    annualizedTotalSek: intOut('annualizedTotalSek'),
    h1TermMonthlyTotalSek: intOut('h1TermMonthlyTotalSek'),
    h1SummerMonthlyTotalSek: intOut('h1SummerMonthlyTotalSek'),
    h2TermMonthlyTotalSek: intOut('h2TermMonthlyTotalSek'),
    h2SummerMonthlyTotalSek: intOut('h2SummerMonthlyTotalSek'),
    h1AnnualizedTotalSek: intOut('h1AnnualizedTotalSek'),
    h2AnnualizedTotalSek: intOut('h2AnnualizedTotalSek'),
    calendarYear2026TotalSek: intOut('calendarYear2026TotalSek'),
    fribeloppMonthlySavingSek: intOut('fribeloppMonthlySavingSek'),
    fribeloppAnnualizedSavingSek: intOut('fribeloppAnnualizedSavingSek'),
    hasAnyAllmanExt,
    hasAnyAllman525h
  };
}

function failEval(status, errorField, errorDomId, errorKind, reason, dateCtx = null) {
  return {
    ok: false,
    status,
    errorField,
    errorDomId,
    errorKind,
    reason,
    actionsAllowed: false,
    snapshot: null,
    dateCtx
  };
}

function evaluateRuntimeWithDrafts(state = DEFAULT_STATE, drafts = {}, options = {}) {
  try {
    CK.assertPlainObjectKeys(state, RUNTIME_STATE_KEY_SET, { allowUndefinedValues: false, rejectAccessors: true, label: 'state' });
  } catch (err) {
    return failEval('invalid', 'state', null, 'state', err.message);
  }
  try {
    CK.assertPlainObjectKeys(drafts, RUNTIME_DRAFT_KEY_SET, { allowUndefinedValues: false, rejectAccessors: true, label: 'drafts' });
  } catch (err) {
    return failEval('invalid', 'drafts', null, 'drafts', err.message);
  }
  try {
    CK.assertPlainObjectKeys(options, OPTIONS_KEY_SET, { allowUndefinedValues: false, rejectAccessors: true, label: 'options' });
  } catch (err) {
    return failEval('invalid', 'options', null, 'options', err.message);
  }

  let cleanRuntime;
  try {
    cleanRuntime = normalizeStateRuntime(state);
  } catch (err) {
    return failEval('invalid', 'state', null, 'state', err.message);
  }

  const now = Object.hasOwn(options, 'now') ? options.now : new Date();
  if (!(now instanceof Date) || Number.isNaN(now.getTime())) {
    return failEval('invalid', 'now', null, 'date', 'invalid-now-date');
  }

  const hasExplicitOptDate = Object.hasOwn(options, 'evaluationDate');
  const fallbackDate = PERIOD_EVAL_DATE[cleanRuntime.periodMode] || DEFAULT_EVALUATION_DATE;
  const resolvedDate = CK.resolveEvaluationDateStrict(
    undefined,
    hasExplicitOptDate ? options.evaluationDate : undefined,
    fallbackDate
  );
  if (!resolvedDate.ok) {
    return failEval('invalid', 'evaluationDate', null, 'date', resolvedDate.reason);
  }
  const derivedPeriod = resolvedDate.date < '2026-07-01' ? '2026_h1' : '2026_h2';
  if (hasExplicitOptDate && Object.hasOwn(state, 'periodMode') && cleanRuntime.periodMode !== derivedPeriod) {
    return failEval('invalid', 'periodMode', null, 'date', 'conflicting-period-and-evaluation-date');
  }

  const dateCtx = CK.resolveUiEvaluationDate(DESCRIPTOR, resolvedDate.date, now);
  if (dateCtx.status === 'notApplicable') {
    return failEval('notApplicable', 'evaluationDate', null, 'date', dateCtx.reason, dateCtx);
  }

  // Apply string-only drafts strictly
  if (Object.hasOwn(drafts, 'grossIncomeSek')) {
    const rawVal = drafts.grossIncomeSek;
    if (typeof rawVal !== 'string') {
      return failEval('invalid', 'grossIncomeSek', 'incomeInput', 'income', 'draft-must-be-string', dateCtx);
    }
    const parsed = parseWholeSekStrict(rawVal === '__BAD_INPUT__' ? '' : rawVal, { min: 0, max: MAX_INCOME_INPUT_SEK });
    if (!parsed.ok) {
      return failEval(parsed.status, 'grossIncomeSek', 'incomeInput', 'income', parsed.reason, dateCtx);
    }
    cleanRuntime.grossIncomeSek = parsed.value;
  }

  if (Object.hasOwn(drafts, 'allmanReductionPct')) {
    const rawVal = drafts.allmanReductionPct;
    if (typeof rawVal !== 'string') {
      return failEval('invalid', 'allmanReductionPct', 'allmanPctInput', 'allmanPct', 'draft-must-be-string', dateCtx);
    }
    const parsed = parseAllmanPctStrict(rawVal === '__BAD_INPUT__' ? '' : rawVal);
    if (!parsed.ok) {
      return failEval(parsed.status, 'allmanReductionPct', 'allmanPctInput', 'allmanPct', parsed.reason, dateCtx);
    }
    cleanRuntime.allmanReductionPct = parsed.value;
  }

  const engineInputs = {
    grossIncomeSek: String(cleanRuntime.grossIncomeSek),
    childrenCount: cleanRuntime.childrenCount,
    child1Care: cleanRuntime.child1Care,
    child2Care: cleanRuntime.child2Care,
    child3Care: cleanRuntime.child3Care,
    child4Care: cleanRuntime.child4Care,
    allmanReductionPct: String(cleanRuntime.allmanReductionPct),
    allmanBillingMode: cleanRuntime.allmanBillingMode
  };

  const evalRes = kitEngine.evaluate(engineInputs, {
    evaluationDate: dateCtx.evaluationDate,
    now
  });
  if (!evalRes.actionsAllowed || !evalRes.snapshot) {
    return failEval(evalRes.status, evalRes.errorField || null, null, 'engine', evalRes.reason, dateCtx);
  }
  return projectSnapshotToResult(cleanRuntime, evalRes.snapshot, dateCtx);
}

function computeSeMaxtaxa(input = {}, options = {}) {
  try {
    CK.assertPlainObjectKeys(input, COMPUTE_INPUT_KEY_SET, { allowUndefinedValues: false, rejectAccessors: true, label: 'input' });
  } catch (err) {
    return failEval('invalid', 'input', null, 'input', err.message);
  }
  try {
    CK.assertPlainObjectKeys(options, OPTIONS_KEY_SET, { allowUndefinedValues: false, rejectAccessors: true, label: 'options' });
  } catch (err) {
    return failEval('invalid', 'options', null, 'options', err.message);
  }

  const hasExplicitPeriod = Object.hasOwn(input, 'periodMode');
  const periodMode = hasExplicitPeriod ? input.periodMode : DEFAULT_STATE.periodMode;
  if (typeof periodMode !== 'string' || !VALID_PERIOD_MODES.includes(periodMode)) {
    return failEval('invalid', 'periodMode', null, 'input', 'invalid-period-mode');
  }

  const hasExplicitDate = Object.hasOwn(input, 'evaluationDate') || Object.hasOwn(options, 'evaluationDate');
  const resolvedDate = CK.resolveEvaluationDateStrict(
    Object.hasOwn(input, 'evaluationDate') ? input.evaluationDate : undefined,
    Object.hasOwn(options, 'evaluationDate') ? options.evaluationDate : undefined,
    PERIOD_EVAL_DATE[periodMode]
  );
  if (!resolvedDate.ok) {
    return failEval('invalid', 'evaluationDate', null, 'date', resolvedDate.reason);
  }
  const derivedPeriod = resolvedDate.date < '2026-07-01' ? '2026_h1' : '2026_h2';
  if (hasExplicitPeriod && hasExplicitDate && periodMode !== derivedPeriod) {
    return failEval('invalid', 'periodMode', null, 'date', 'conflicting-period-and-evaluation-date');
  }

  const parseIntInput = (key, min, max, fallback) => {
    if (!Object.hasOwn(input, key)) return { ok: true, value: fallback };
    const v = input[key];
    if (typeof v === 'string') {
      const p = parseWholeSekStrict(v, { min, max });
      return p.ok ? { ok: true, value: p.value } : { ok: false, status: p.status, reason: p.reason };
    }
    if (typeof v === 'number') {
      if (!Number.isSafeInteger(v) || v < min || v > max) {
        return { ok: false, status: 'outOfRange', reason: 'out-of-range' };
      }
      return { ok: true, value: v };
    }
    return { ok: false, status: 'invalid', reason: 'invalid-type' };
  };

  const inc = parseIntInput('grossIncomeSek', 0, MAX_INCOME_INPUT_SEK, DEFAULT_STATE.grossIncomeSek);
  if (!inc.ok) return failEval(inc.status, 'grossIncomeSek', 'incomeInput', 'income', inc.reason);

  const ar = parseIntInput('allmanReductionPct', MIN_ALLMAN_PCT, MAX_ALLMAN_PCT, DEFAULT_STATE.allmanReductionPct);
  if (!ar.ok) return failEval(ar.status, 'allmanReductionPct', 'allmanPctInput', 'allmanPct', ar.reason);

  let childrenCount = DEFAULT_STATE.childrenCount;
  if (Object.hasOwn(input, 'childrenCount')) {
    const rawCnt = input.childrenCount;
    if (typeof rawCnt === 'string') {
      childrenCount = rawCnt;
    } else if (typeof rawCnt === 'number' && Number.isSafeInteger(rawCnt)) {
      childrenCount = String(rawCnt);
    } else {
      return failEval('invalid', 'childrenCount', null, 'input', 'invalid-children-count-type');
    }
  }
  if (!VALID_CHILDREN_COUNTS.includes(childrenCount)) {
    return failEval('invalid', 'childrenCount', null, 'input', 'invalid-children-count');
  }

  const checkCare = (key) => {
    const v = Object.hasOwn(input, key) ? input[key] : DEFAULT_STATE[key];
    if (typeof v !== 'string' || !VALID_CARE_TYPES.includes(v)) return null;
    return v;
  };
  const child1Care = checkCare('child1Care');
  const child2Care = checkCare('child2Care');
  const child3Care = checkCare('child3Care');
  const child4Care = checkCare('child4Care');
  if (!child1Care || !child2Care || !child3Care || !child4Care) {
    return failEval('invalid', 'childCare', null, 'input', 'invalid-care-type');
  }

  const allmanBillingMode = Object.hasOwn(input, 'allmanBillingMode')
    ? input.allmanBillingMode
    : DEFAULT_STATE.allmanBillingMode;
  if (typeof allmanBillingMode !== 'string' || !VALID_ALLMAN_BILLING_MODES.includes(allmanBillingMode)) {
    return failEval('invalid', 'allmanBillingMode', null, 'input', 'invalid-billing-mode');
  }

  const cleanState = {
    periodMode: resolvedDate.date < '2026-07-01' ? '2026_h1' : '2026_h2',
    grossIncomeSek: inc.value,
    childrenCount,
    child1Care,
    child2Care,
    child3Care,
    child4Care,
    allmanReductionPct: ar.value,
    allmanBillingMode
  };

  const evalOpts = { evaluationDate: resolvedDate.date };
  if (Object.hasOwn(options, 'now')) evalOpts.now = options.now;
  return evaluateRuntimeWithDrafts(cleanState, {}, evalOpts);
}

return Object.freeze({
  LAW_META,
  isLawReviewDue,
  MAX_INCOME_INPUT_SEK,
  GROSS_INKOMSTTAK_SEK,
  H2_FRIBELOPP_SEK,
  H2_MAX_CHARGEABLE_SEK,
  H1_MAX_CHARGEABLE_SEK,
  MIN_ALLMAN_PCT,
  MAX_ALLMAN_PCT,
  VALID_PERIOD_MODES,
  VALID_CHILDREN_COUNTS,
  VALID_CARE_TYPES,
  VALID_ALLMAN_BILLING_MODES,
  PERIOD_EVAL_DATE,
  DEFAULT_EVALUATION_DATE,
  DEFAULT_STATE,
  SCENARIO_PRESETS,
  fmtSek,
  fmtSignedSek,
  fmtSekInt,
  formatIntForInput,
  parseWholeSekStrict,
  parseAllmanPctStrict,
  normalizeStateRuntime,
  encodeScenarioHash,
  parseScenarioHashStatus,
  parseScenarioHash,
  evaluateRuntimeWithDrafts,
  computeSeMaxtaxa
});
})();

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SeMaxtaxaCalc;
}
