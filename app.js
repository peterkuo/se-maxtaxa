'use strict';

(() => {
const isNodeCjs = typeof module !== 'undefined' && typeof require === 'function';
const seCalcMod = isNodeCjs
  ? require('./calc.js')
  : (typeof SeMaxtaxaCalc !== 'undefined' ? SeMaxtaxaCalc : null);

if (!seCalcMod) {
  throw new Error('SeMaxtaxaCalc (calc.js) must be loaded before app.js');
}

const {
  isLawReviewDue,
  MAX_INCOME_INPUT_SEK,
  GROSS_INKOMSTTAK_SEK,
  MIN_ALLMAN_PCT,
  MAX_ALLMAN_PCT,
  VALID_PERIOD_MODES,
  VALID_CHILDREN_COUNTS,
  VALID_CARE_TYPES,
  VALID_ALLMAN_BILLING_MODES,
  DEFAULT_STATE,
  SCENARIO_PRESETS,
  fmtSekInt,
  formatIntForInput,
  parseWholeSekStrict,
  parseAllmanPctStrict,
  encodeScenarioHash,
  parseScenarioHashStatus,
  evaluateRuntimeWithDrafts
} = seCalcMod;

if (typeof document !== 'undefined') {
  const el = id => document.getElementById(id);

  // R266 guardrail: EVERY derived output node MUST retract to '—' whenever any draft or hash is invalid.
  const DERIVED_OUTPUT_IDS = Object.freeze([
    'heroLabelOut',
    'heroMonthlyOut', 'heroSubOut',
    'barH1Val', 'barH2Val', 'barActiveVal',
    'childrenOut', 'childrenSub',
    'annualizedOut', 'annualizedSub',
    'cal2026Out', 'cal2026Sub',
    'fribeloppSaveOut', 'fribeloppSaveSub',
    'traceRuleVal'
  ]);

  const STORAGE_PREFIX = 'se-maxtaxa';
  const STORAGE_V2_KEY = `${STORAGE_PREFIX}.state.v2`;
  const STORAGE_LANG_KEY = `${STORAGE_PREFIX}.language`;
  const CLEARABLE_STORAGE_KEYS = Object.freeze([
    `${STORAGE_PREFIX}.state.v1`,
    `${STORAGE_PREFIX}.state.v2`,
    `${STORAGE_PREFIX}.state.v2.mirror`,
    `${STORAGE_PREFIX}.language`,
    'se-maxtaxa-state-v1'
  ]);

  function getLang() {
    const l = (document.documentElement.lang || 'sv').toLowerCase();
    return l.startsWith('sv') ? 'sv' : 'en';
  }

  function msg(key, vars = null) {
    const dict = (typeof messages !== 'undefined' && (messages[getLang()] || messages.sv)) || {};
    let str = dict[key] ?? (typeof messages !== 'undefined' && messages.sv?.[key]) ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replaceAll(`{${k}}`, String(v));
      }
    }
    return str;
  }

  function applyStaticTranslations() {
    const lang = getLang();
    if (typeof messages !== 'undefined' && messages[lang]) {
      const dict = messages[lang];
      if (dict.title) document.title = dict.title;
      for (const node of document.querySelectorAll('[data-text]')) {
        const key = node.getAttribute('data-text');
        if (key && Object.hasOwn(dict, key)) {
          node.textContent = dict[key];
        }
      }
      const fb = el('feedback');
      if (fb) {
        fb.href = `https://peterkuo.github.io/webApps/feedback/?app=se-maxtaxa&lang=${lang}`;
      }
    }
  }

  function resolveEffectiveLanguage(pref) {
    if (pref === 'sv' || pref === 'en') return pref;
    if (typeof detectLanguage === 'function') {
      const navList = typeof navigator !== 'undefined' && Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages
        : [typeof navigator !== 'undefined' ? navigator.language : 'sv'];
      return detectLanguage(navList, 'sv');
    }
    return 'sv';
  }

  function populateLanguageSelect(currentPref) {
    const sel = el('language');
    if (!sel) return;
    sel.innerHTML = '';
    const opts = [
      ['auto', msg('langAuto')],
      ['sv', msg('langSv')],
      ['en', msg('langEn')]
    ];
    for (const [val, label] of opts) {
      const o = document.createElement('option');
      o.value = val;
      o.textContent = label;
      sel.appendChild(o);
    }
    sel.value = (currentPref === 'sv' || currentPref === 'en') ? currentPref : 'auto';
  }

  function setLanguagePreference(pref, { persist = true } = {}) {
    const normPref = (pref === 'sv' || pref === 'en') ? pref : 'auto';
    if (persist) {
      try {
        if (normPref === 'auto') localStorage.removeItem(STORAGE_LANG_KEY);
        else localStorage.setItem(STORAGE_LANG_KEY, normPref);
      } catch { /* ignore storage restrictions */ }
    }
    document.documentElement.lang = resolveEffectiveLanguage(normPref);
    applyStaticTranslations();
    populateLanguageSelect(normPref);
  }

  function safeStorageNormalize(raw) {
    const obj = raw && typeof raw === 'object' && !Array.isArray(raw) ? raw : {};
    const clampInt = (v, min, max, fb) =>
      typeof v === 'number' && Number.isSafeInteger(v) ? Math.min(max, Math.max(min, v)) : fb;
    const pickCare = (k) => VALID_CARE_TYPES.includes(obj[k]) ? obj[k] : DEFAULT_STATE[k];
    return {
      periodMode: VALID_PERIOD_MODES.includes(obj.periodMode) ? obj.periodMode : DEFAULT_STATE.periodMode,
      grossIncomeSek: clampInt(obj.grossIncomeSek, 0, MAX_INCOME_INPUT_SEK, DEFAULT_STATE.grossIncomeSek),
      childrenCount: VALID_CHILDREN_COUNTS.includes(obj.childrenCount) ? obj.childrenCount : DEFAULT_STATE.childrenCount,
      child1Care: pickCare('child1Care'),
      child2Care: pickCare('child2Care'),
      child3Care: pickCare('child3Care'),
      child4Care: pickCare('child4Care'),
      allmanReductionPct: clampInt(obj.allmanReductionPct, MIN_ALLMAN_PCT, MAX_ALLMAN_PCT, DEFAULT_STATE.allmanReductionPct),
      allmanBillingMode: VALID_ALLMAN_BILLING_MODES.includes(obj.allmanBillingMode) ? obj.allmanBillingMode : DEFAULT_STATE.allmanBillingMode
    };
  }

  const stateSchema = CalculatorKit.createStrictStateSchema({
    periodMode: { type: 'enum', values: VALID_PERIOD_MODES, default: DEFAULT_STATE.periodMode },
    grossIncomeSek: { type: 'int', min: 0, max: MAX_INCOME_INPUT_SEK, default: DEFAULT_STATE.grossIncomeSek, v2String: true },
    childrenCount: { type: 'enum', values: VALID_CHILDREN_COUNTS, default: DEFAULT_STATE.childrenCount },
    child1Care: { type: 'enum', values: VALID_CARE_TYPES, default: DEFAULT_STATE.child1Care },
    child2Care: { type: 'enum', values: VALID_CARE_TYPES, default: DEFAULT_STATE.child2Care },
    child3Care: { type: 'enum', values: VALID_CARE_TYPES, default: DEFAULT_STATE.child3Care },
    child4Care: { type: 'enum', values: VALID_CARE_TYPES, default: DEFAULT_STATE.child4Care },
    allmanReductionPct: { type: 'int', min: MIN_ALLMAN_PCT, max: MAX_ALLMAN_PCT, default: DEFAULT_STATE.allmanReductionPct, v2String: true },
    allmanBillingMode: { type: 'enum', values: VALID_ALLMAN_BILLING_MODES, default: DEFAULT_STATE.allmanBillingMode }
  }, {
    normalizeState: safeStorageNormalize
  });

  const PRESET_BTN_MAP = [
    ['maxtaxaOneForskola', 'presetOneCapBtn'],
    ['belowCapTwoForskola', 'presetTwoBelowBtn'],
    ['mixedThreeChildren', 'presetMixedThreeBtn'],
    ['allmanThreePlusExt', 'presetAllmanExtBtn']
  ];

  function statesMatch(a, b) {
    return a.periodMode === b.periodMode &&
      a.grossIncomeSek === b.grossIncomeSek &&
      a.childrenCount === b.childrenCount &&
      a.child1Care === b.child1Care &&
      a.child2Care === b.child2Care &&
      a.child3Care === b.child3Care &&
      a.child4Care === b.child4Care &&
      a.allmanReductionPct === b.allmanReductionPct &&
      a.allmanBillingMode === b.allmanBillingMode;
  }

  function hasActiveAllmanExt(st) {
    const n = Number(st.childrenCount);
    return [st.child1Care, st.child2Care, st.child3Care, st.child4Care]
      .slice(0, n)
      .includes('forskola_allman_ext');
  }

  let activeHashError = null;
  const initHashStatus = parseScenarioHashStatus(location.hash);
  if (initHashStatus.status === 'invalid') {
    activeHashError = initHashStatus.reason || 'invalid-hash';
  }

  function clearHashErrorOnUserAction() {
    if (activeHashError) {
      activeHashError = null;
      try {
        if (location.hash) {
          history.replaceState(null, '', location.pathname + location.search);
        }
      } catch { /* ignore restricted history */ }
    }
  }

  function retractCopyFallback() {
    const box = el('copyFallbackBox');
    const area = el('copyFallbackArea');
    if (area) area.value = '';
    if (box) box.hidden = true;
  }

  let state = { ...DEFAULT_STATE };
  let drafts = {};
  let undoStack = [];
  let redoStack = [];
  let shareIncludeScenario = false;
  let lastValidResult = null;
  let toastTimer = null;

  function loadInitialState() {
    let savedLang = 'auto';
    try {
      const storedLang = localStorage.getItem(STORAGE_LANG_KEY);
      if (storedLang === 'sv' || storedLang === 'en') savedLang = storedLang;
    } catch { /* ignore */ }
    setLanguagePreference(savedLang, { persist: false });

    if (initHashStatus.status === 'valid' && initHashStatus.state) {
      state = { ...initHashStatus.state };
      return;
    }
    try {
      const raw = localStorage.getItem(STORAGE_V2_KEY);
      if (raw !== null) {
        const parsed = JSON.parse(raw);
        if (stateSchema.isValidV2(parsed)) {
          state = { ...stateSchema.v2ToRuntime(parsed) };
          return;
        }
        el('storageBanner').hidden = false;
      }
    } catch {
      el('storageBanner').hidden = false;
    }
  }

  function saveState() {
    try {
      const v2 = stateSchema.runtimeToV2(state);
      localStorage.setItem(STORAGE_V2_KEY, JSON.stringify(v2));
    } catch { /* ignore storage quota */ }
  }

  function clearSavedLocalData() {
    // Preserve `${STORAGE_PREFIX}.state.v2.lock` while clearing saved state & language keys
    try {
      for (const k of CLEARABLE_STORAGE_KEYS) {
        localStorage.removeItem(k);
      }
    } catch { /* ignore */ }
  }

  function pushUndo(prevState) {
    if (statesMatch(prevState, state)) return;
    undoStack.push({ ...prevState });
    if (undoStack.length > 40) undoStack.shift();
    redoStack = [];
    syncUndoButtons();
  }

  function syncUndoButtons() {
    const u = el('undoStepBtn');
    const r = el('redoStepBtn');
    if (u) u.disabled = undoStack.length === 0;
    if (r) r.disabled = redoStack.length === 0;
  }

  function showToast(text, withUndo = false) {
    const toast = el('toast');
    const tText = el('toastText');
    const uBtn = el('undoBtn');
    if (!toast || !tText) return;
    tText.textContent = text;
    if (uBtn) uBtn.hidden = !withUndo;
    try {
      if (!toast.matches(':popover-open')) toast.showPopover();
    } catch {
      toast.hidden = false;
    }
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      try {
        if (toast.matches(':popover-open')) toast.hidePopover();
      } catch {
        toast.hidden = true;
      }
    }, 2800);
  }

  function syncControlsFromState() {
    el('periodH2Btn').setAttribute('aria-pressed', String(state.periodMode === '2026_h2'));
    el('periodH1Btn').setAttribute('aria-pressed', String(state.periodMode === '2026_h1'));

    if (!Object.hasOwn(drafts, 'grossIncomeSek')) {
      el('incomeInput').value = formatIntForInput(state.grossIncomeSek);
    }
    if (!Object.hasOwn(drafts, 'allmanReductionPct')) {
      el('allmanPctInput').value = formatIntForInput(state.allmanReductionPct);
    }

    for (const cnt of VALID_CHILDREN_COUNTS) {
      el(`cnt${cnt}Btn`).setAttribute('aria-pressed', String(state.childrenCount === cnt));
    }

    const n = Number(state.childrenCount);
    for (let i = 1; i <= 4; i++) {
      el(`childRow${i}`).hidden = i > n;
      el(`child${i}Care`).value = state[`child${i}Care`];
    }

    el('allmanConfigBox').hidden = !hasActiveAllmanExt(state);
    el('bill9mBtn').setAttribute('aria-pressed', String(state.allmanBillingMode === 'term_9m'));
    el('bill12mBtn').setAttribute('aria-pressed', String(state.allmanBillingMode === 'year_12m'));

    for (const [presetKey, btnId] of PRESET_BTN_MAP) {
      const btn = el(btnId);
      if (btn) btn.setAttribute('aria-pressed', String(statesMatch(state, SCENARIO_PRESETS[presetKey])));
    }
  }

  function retractDerivedOutputs(errorText, badDomId = null) {
    lastValidResult = null;
    retractCopyFallback();
    for (const id of DERIVED_OUTPUT_IDS) {
      const node = el(id);
      if (node) node.textContent = '—';
    }
    el('barH1Fill').style.width = '0%';
    el('barH2Fill').style.width = '0%';
    el('barActiveFill').style.width = '0%';

    const pill = el('statusPill');
    pill.textContent = msg('statusInvalid');
    pill.dataset.status = 'error';

    const insight = el('insightBanner');
    insight.textContent = errorText;
    insight.dataset.tone = 'error';

    el('incomeInput').setAttribute('aria-invalid', String(badDomId === 'incomeInput'));
    el('allmanPctInput').setAttribute('aria-invalid', String(badDomId === 'allmanPctInput'));

    for (const btnId of ['shareBtn', 'copySummary', 'exportCsvBtn', 'printBtn']) {
      const b = el(btnId);
      if (b) b.disabled = true;
    }
  }

  function shortCareLabel(careType) {
    if (careType === 'fritidshem') return 'Fritids';
    if (careType === 'forskola_allman_525h') return 'Allmän 525h';
    if (careType === 'forskola_allman_ext') return 'Försk 3+ red.';
    return 'Förskola';
  }

  function render() {
    syncControlsFromState();

    if (activeHashError) {
      retractDerivedOutputs(msg('errInvalidHash'), null);
      return;
    }

    // P1-03: Suspend validation of conditional allmanReductionPct draft while #allmanConfigBox is hidden
    const activeDrafts = {};
    if (Object.hasOwn(drafts, 'grossIncomeSek')) {
      activeDrafts.grossIncomeSek = drafts.grossIncomeSek;
    }
    if (hasActiveAllmanExt(state) && Object.hasOwn(drafts, 'allmanReductionPct')) {
      activeDrafts.allmanReductionPct = drafts.allmanReductionPct;
    }

    const res = evaluateRuntimeWithDrafts(state, activeDrafts);
    if (!res.ok) {
      const errMsg = res.errorDomId === 'allmanPctInput'
        ? msg('errInvalidAllmanPct')
        : msg('errInvalidIncome');
      retractDerivedOutputs(errMsg, res.errorDomId);
      return;
    }

    lastValidResult = res;
    el('incomeInput').setAttribute('aria-invalid', 'false');
    el('allmanPctInput').setAttribute('aria-invalid', 'false');
    for (const btnId of ['shareBtn', 'copySummary', 'exportCsvBtn', 'printBtn']) {
      const b = el(btnId);
      if (b) b.disabled = false;
    }

    const lang = getLang();
    const isH2 = state.periodMode === '2026_h2';
    el('heroLabelOut').textContent = isH2 ? msg('heroLabelH2') : msg('heroLabelH1');
    el('heroMonthlyOut').textContent = msg('heroMonthlyFmt', { amt: fmtSekInt(res.termMonthlyTotalSek, lang) });
    el('heroSubOut').textContent = msg('heroSubFmt', {
      chg: fmtSekInt(res.chargeableIncomeSek, lang),
      ann: fmtSekInt(res.annualizedTotalSek, lang),
      cal: fmtSekInt(res.calendarYear2026TotalSek, lang)
    });

    const pill = el('statusPill');
    if (res.belowFribelopp && isH2) {
      pill.textContent = msg('statusBelowFribelopp');
      pill.dataset.status = 'info';
    } else if (res.termMonthlyTotalSek === 0 && res.hasAnyAllman525h) {
      pill.textContent = msg('statusAllmanFree');
      pill.dataset.status = 'info';
    } else if (res.aboveInkomsttak) {
      pill.textContent = isH2 ? msg('statusH2Cap') : msg('statusH1Cap');
      pill.dataset.status = isH2 ? 'ok' : 'warn';
    } else {
      pill.textContent = isH2
        ? msg('statusActiveH2Fmt', { n: state.childrenCount })
        : msg('statusActiveH1Fmt', { n: state.childrenCount });
      pill.dataset.status = 'ok';
    }

    const maxBar = Math.max(res.h1TermMonthlyTotalSek, res.h2TermMonthlyTotalSek, res.termMonthlyTotalSek, 1);
    const pctBar = v => `${Math.min(100, Math.round((v / maxBar) * 1000) / 10)}%`;
    el('barH1Fill').style.width = pctBar(res.h1TermMonthlyTotalSek);
    el('barH2Fill').style.width = pctBar(res.h2TermMonthlyTotalSek);
    el('barActiveFill').style.width = pctBar(res.termMonthlyTotalSek);
    el('barH1Val').textContent = fmtSekInt(res.h1TermMonthlyTotalSek, lang);
    el('barH2Val').textContent = fmtSekInt(res.h2TermMonthlyTotalSek, lang);
    el('barActiveVal').textContent = fmtSekInt(res.termMonthlyTotalSek, lang);

    // Per-child breakdown
    const childPrefix = lang === 'sv' ? 'B' : 'C';
    const parts = res.children.map(c =>
      `${childPrefix}${c.rank} (${c.ratePct}%): ${fmtSekInt(c.termSek, lang)}`
    );
    el('childrenOut').textContent = parts.join(' · ');
    el('childrenSub').textContent = res.children
      .map(c => `${childPrefix}${c.rank}: ${shortCareLabel(c.careType)}`)
      .join(' · ');

    // Annualized
    el('annualizedOut').textContent = fmtSekInt(res.annualizedTotalSek, lang);
    const hasActiveSeasonalDiff = res.hasAnyAllmanExt && state.allmanBillingMode === 'term_9m' && res.termMonthlyTotalSek !== res.summerMonthlyTotalSek;
    el('annualizedSub').textContent = hasActiveSeasonalDiff
      ? msg('kpiAnnualizedSubTermFmt', {
        term: fmtSekInt(res.termMonthlyTotalSek, lang),
        sum: fmtSekInt(res.summerMonthlyTotalSek, lang)
      })
      : msg('kpiAnnualizedSubFlatFmt', { term: fmtSekInt(res.termMonthlyTotalSek, lang) });

    // Calendar year 2026 (P1-04 exact seasonal breakdown checking BOTH H1 and H2)
    const hasCal2026SeasonalDiff = res.hasAnyAllmanExt && state.allmanBillingMode === 'term_9m' && (
      res.h1TermMonthlyTotalSek !== res.h1SummerMonthlyTotalSek ||
      res.h2TermMonthlyTotalSek !== res.h2SummerMonthlyTotalSek
    );
    el('cal2026Out').textContent = fmtSekInt(res.calendarYear2026TotalSek, lang);
    el('cal2026Sub').textContent = hasCal2026SeasonalDiff
      ? msg('kpiCal2026Sub9mFmt', {
        h1t: fmtSekInt(res.h1TermMonthlyTotalSek, lang),
        h1s: fmtSekInt(res.h1SummerMonthlyTotalSek, lang),
        h2s: fmtSekInt(res.h2SummerMonthlyTotalSek, lang),
        h2t: fmtSekInt(res.h2TermMonthlyTotalSek, lang)
      })
      : msg('kpiCal2026SubFmt', {
        h1: fmtSekInt(res.h1TermMonthlyTotalSek, lang),
        h2: fmtSekInt(res.h2TermMonthlyTotalSek, lang)
      });

    // Fribelopp saving (P1-04 exact h1Annualized - h2Annualized)
    const saveMo = res.fribeloppMonthlySavingSek;
    const saveYr = res.fribeloppAnnualizedSavingSek;
    el('fribeloppSaveOut').textContent = saveMo > 0
      ? `−${fmtSekInt(saveMo, lang)}/${lang === 'sv' ? 'mån' : 'mo'}`
      : fmtSekInt(0, lang);
    el('fribeloppSaveSub').textContent = saveYr > 0
      ? msg('kpiFribeloppSubFmt', { yr: fmtSekInt(saveYr, lang) })
      : msg('kpiFribeloppSubZero');

    // Trace rule set (static rule ID, no date)
    el('traceRuleVal').textContent = res.ruleVersion;

    // Insight banner
    const insight = el('insightBanner');
    if (res.belowFribelopp && isH2) {
      insight.textContent = msg('insightBelowFribelopp', { gross: fmtSekInt(state.grossIncomeSek, lang) });
      insight.dataset.tone = 'info';
    } else if (res.hasAnyAllman525h && res.termMonthlyTotalSek === 0) {
      insight.textContent = msg('insightAllman525h');
      insight.dataset.tone = 'info';
    } else if (res.hasAnyAllmanExt) {
      insight.textContent = msg('insightAllmanExtFmt', {
        pct: state.allmanReductionPct,
        disc: fmtSekInt(res.allmanTermDiscountSek, lang),
        base: fmtSekInt(res.baseMonthlyTotalSek, lang),
        term: fmtSekInt(res.termMonthlyTotalSek, lang),
        sum: fmtSekInt(res.summerMonthlyTotalSek, lang)
      });
      insight.dataset.tone = 'ok';
    } else if (res.aboveInkomsttak) {
      insight.textContent = msg('insightCapReachedFmt', { save: fmtSekInt(saveMo, lang) });
      insight.dataset.tone = isH2 ? 'ok' : 'warn';
    } else {
      insight.textContent = msg('insightStandardFmt', {
        chg: fmtSekInt(res.chargeableIncomeSek, lang),
        term: fmtSekInt(res.termMonthlyTotalSek, lang),
        cal: fmtSekInt(res.calendarYear2026TotalSek, lang),
        save: fmtSekInt(saveMo, lang)
      });
      insight.dataset.tone = 'ok';
    }
  }

  function commitPatch(patch) {
    clearHashErrorOnUserAction();
    retractCopyFallback();
    const prev = { ...state };
    state = { ...state, ...patch };
    pushUndo(prev);
    saveState();
    render();
  }

  function buildSummaryText(includeLink) {
    if (!lastValidResult) return '';
    const lang = getLang();
    const r = lastValidResult;
    const childPrefix = lang === 'sv' ? 'Barn ' : 'Child ';
    const breakdown = r.children
      .map(c => `${childPrefix}${c.rank} (${shortCareLabel(c.careType)}, ${c.ratePct}%): ${fmtSekInt(c.termSek, lang)}`)
      .join('; ');
    let text = msg('summaryTemplate', {
      rule: r.ruleVersion,
      gross: fmtSekInt(state.grossIncomeSek, lang),
      chg: fmtSekInt(r.chargeableIncomeSek, lang),
      n: state.childrenCount,
      breakdown,
      term: fmtSekInt(r.termMonthlyTotalSek, lang),
      sum: fmtSekInt(r.summerMonthlyTotalSek, lang),
      ann: fmtSekInt(r.annualizedTotalSek, lang),
      cal: fmtSekInt(r.calendarYear2026TotalSek, lang),
      save: fmtSekInt(r.fribeloppMonthlySavingSek, lang)
    });
    if (includeLink) {
      const base = location.origin === 'null' ? '' : `${location.origin}${location.pathname}`;
      if (base) text += `\n${base}${encodeScenarioHash(state)}`;
    }
    return text;
  }

  async function copyTextSafe(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        retractCopyFallback();
        showToast(successMsg);
        return;
      }
    } catch { /* fall through to manual box */ }
    el('copyFallbackArea').value = text;
    el('copyFallbackBox').hidden = false;
    el('copyFallbackArea').focus();
    el('copyFallbackArea').select();
  }

  async function sharePublicAppLink() {
    const base = location.origin === 'null' ? '' : `${location.origin}${location.pathname}`;
    const shareText = msg('sharePublicText');
    if (navigator.share) {
      try {
        await navigator.share({ title: document.title, text: shareText, url: base || undefined });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
    await copyTextSafe(`${shareText}${base ? '\n' + base : ''}`, msg('shareCopied'));
  }

  function downloadCsv() {
    if (!lastValidResult) return;
    const r = lastValidResult;
    const rows = [
      [msg('csvColItem'), msg('csvColValue'), msg('csvColNote')],
      ['Rule Set', r.ruleVersion, 'Förordning (2001:160) & SFS 2026:3'],
      ['Household Gross Income (SEK/mo)', String(state.grossIncomeSek), 'Spouses/sambo (§ 4)'],
      ['Chargeable Income (SEK/mo)', String(r.chargeableIncomeSek), state.periodMode === '2026_h2' ? 'After 10,000 SEK fribelopp, max 51,560' : 'H1 pre-fribelopp, max 61,560'],
      ...r.children.map(c => [`Child ${c.rank} (${c.careType})`, String(c.termSek), `Rate ${c.ratePct}%, summer ${c.summerSek} SEK/mo`]),
      ['Monthly Fee — Term (SEK/mo)', String(r.termMonthlyTotalSek), 'Integer SEK HALF_UP'],
      ['Monthly Fee — Summer (SEK/mo)', String(r.summerMonthlyTotalSek), state.allmanBillingMode],
      ['Annualised 12-Month Rate (SEK/yr)', String(r.annualizedTotalSek), 'Constant-rate 12 months'],
      ['Actual Calendar Year 2026 (SEK)', String(r.calendarYear2026TotalSek), '6 mo H1 + 6 mo H2'],
      ['Fribelopp Monthly Saving (SEK/mo)', String(r.fribeloppMonthlySavingSek), 'H1 minus H2'],
      ['Fribelopp Annualised Saving (SEK/yr)', String(r.fribeloppAnnualizedSavingSek), 'H1 annualised minus H2 annualised']
    ];
    const esc = s => `"${String(s).replaceAll('"', '""')}"`;
    const csv = '\uFEFF' + rows.map(row => row.map(esc).join(',')).join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `se-maxtaxa-2026-${state.periodMode}.csv`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(msg('csvDownloaded'));
  }

  function wireEvents() {
    // P1-01: Wire #help, #close, #language, and Help #share
    const helpBtn = el('help');
    const dlg = document.querySelector('dialog');
    const closeBtn = el('close');
    if (helpBtn && dlg) {
      helpBtn.addEventListener('click', () => {
        try {
          if (typeof dlg.showModal === 'function') {
            if (!dlg.open) dlg.showModal();
          } else {
            dlg.setAttribute('open', '');
          }
        } catch {
          dlg.setAttribute('open', '');
        }
      });
    }
    if (closeBtn && dlg) {
      closeBtn.addEventListener('click', () => {
        try {
          if (typeof dlg.close === 'function') dlg.close();
          else dlg.removeAttribute('open');
        } catch {
          dlg.removeAttribute('open');
        }
      });
    }

    const langSel = el('language');
    if (langSel) {
      langSel.addEventListener('change', (e) => {
        retractCopyFallback();
        setLanguagePreference(e.target.value, { persist: true });
        render();
      });
    }

    const helpShareBtn = el('share');
    if (helpShareBtn) {
      helpShareBtn.addEventListener('click', () => { sharePublicAppLink(); });
    }

    const clearSavedBtn = el('clearSavedBtn');
    if (clearSavedBtn) {
      clearSavedBtn.addEventListener('click', () => {
        clearSavedLocalData();
        el('storageBanner').hidden = true;
        retractCopyFallback();
        drafts = {};
        clearHashErrorOnUserAction();
        state = { ...DEFAULT_STATE };
        undoStack = [];
        redoStack = [];
        syncUndoButtons();
        setLanguagePreference('auto', { persist: false });
        render();
        showToast(msg('savedCleared'));
      });
    }

    for (const [presetKey, btnId] of PRESET_BTN_MAP) {
      el(btnId).addEventListener('click', () => {
        drafts = {};
        commitPatch(SCENARIO_PRESETS[presetKey]);
      });
    }

    el('periodH2Btn').addEventListener('click', () => commitPatch({ periodMode: '2026_h2' }));
    el('periodH1Btn').addEventListener('click', () => commitPatch({ periodMode: '2026_h1' }));

    el('setCapBtn').addEventListener('click', () => {
      delete drafts.grossIncomeSek;
      commitPatch({ grossIncomeSek: GROSS_INKOMSTTAK_SEK });
    });

    // P1-03: Never silently discard invalid draft on stepper click
    el('incomeDown').addEventListener('click', () => {
      if (Object.hasOwn(drafts, 'grossIncomeSek')) {
        showToast(msg('stepperFixDraftHint'));
        el('incomeInput').focus();
        return;
      }
      commitPatch({ grossIncomeSek: Math.max(0, state.grossIncomeSek - 2000) });
    });
    el('incomeUp').addEventListener('click', () => {
      if (Object.hasOwn(drafts, 'grossIncomeSek')) {
        showToast(msg('stepperFixDraftHint'));
        el('incomeInput').focus();
        return;
      }
      commitPatch({ grossIncomeSek: Math.min(MAX_INCOME_INPUT_SEK, state.grossIncomeSek + 2000) });
    });
    el('incomeInput').addEventListener('input', (e) => {
      clearHashErrorOnUserAction();
      retractCopyFallback();
      const raw = e.target.value;
      const p = parseWholeSekStrict(raw, { min: 0, max: MAX_INCOME_INPUT_SEK });
      if (p.ok) {
        delete drafts.grossIncomeSek;
        const prev = { ...state };
        state = { ...state, grossIncomeSek: p.value };
        pushUndo(prev);
        saveState();
      } else {
        drafts.grossIncomeSek = raw;
      }
      render();
    });

    for (const cnt of VALID_CHILDREN_COUNTS) {
      el(`cnt${cnt}Btn`).addEventListener('click', () => commitPatch({ childrenCount: cnt }));
    }

    for (let i = 1; i <= 4; i++) {
      el(`child${i}Care`).addEventListener('change', (e) => {
        commitPatch({ [`child${i}Care`]: e.target.value });
      });
    }

    el('allmanPctDown').addEventListener('click', () => {
      if (Object.hasOwn(drafts, 'allmanReductionPct')) {
        showToast(msg('stepperFixDraftHint'));
        el('allmanPctInput').focus();
        return;
      }
      commitPatch({ allmanReductionPct: Math.max(MIN_ALLMAN_PCT, state.allmanReductionPct - 5) });
    });
    el('allmanPctUp').addEventListener('click', () => {
      if (Object.hasOwn(drafts, 'allmanReductionPct')) {
        showToast(msg('stepperFixDraftHint'));
        el('allmanPctInput').focus();
        return;
      }
      commitPatch({ allmanReductionPct: Math.min(MAX_ALLMAN_PCT, state.allmanReductionPct + 5) });
    });
    el('allmanPctInput').addEventListener('input', (e) => {
      clearHashErrorOnUserAction();
      retractCopyFallback();
      const raw = e.target.value;
      const p = parseAllmanPctStrict(raw);
      if (p.ok) {
        delete drafts.allmanReductionPct;
        const prev = { ...state };
        state = { ...state, allmanReductionPct: p.value };
        pushUndo(prev);
        saveState();
      } else {
        drafts.allmanReductionPct = raw;
      }
      render();
    });

    el('bill9mBtn').addEventListener('click', () => commitPatch({ allmanBillingMode: 'term_9m' }));
    el('bill12mBtn').addEventListener('click', () => commitPatch({ allmanBillingMode: 'year_12m' }));

    el('shareIncludeScenarioBtn').addEventListener('click', () => {
      shareIncludeScenario = !shareIncludeScenario;
      el('shareIncludeScenarioBtn').setAttribute('aria-pressed', String(shareIncludeScenario));
      retractCopyFallback();
    });

    el('shareBtn').addEventListener('click', async () => {
      if (!lastValidResult) return;
      if (!shareIncludeScenario) {
        await sharePublicAppLink();
        return;
      }
      const base = location.origin === 'null' ? '' : `${location.origin}${location.pathname}`;
      const shareUrl = base ? `${base}${encodeScenarioHash(state)}` : '';
      const shareText = buildSummaryText(false);
      if (navigator.share) {
        try {
          await navigator.share({ title: document.title, text: shareText, url: shareUrl || undefined });
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      await copyTextSafe(buildSummaryText(true), msg('copiedSuccess'));
    });

    el('copySummary').addEventListener('click', async () => {
      if (!lastValidResult) return;
      await copyTextSafe(buildSummaryText(shareIncludeScenario), shareIncludeScenario ? msg('copiedSuccess') : msg('copied'));
    });

    el('closeCopyFallbackBtn').addEventListener('click', () => {
      retractCopyFallback();
    });

    el('exportCsvBtn').addEventListener('click', downloadCsv);
    el('printBtn').addEventListener('click', () => { if (lastValidResult) window.print(); });

    const doReset = () => {
      clearHashErrorOnUserAction();
      retractCopyFallback();
      drafts = {};
      commitPatch({ ...DEFAULT_STATE });
      showToast(msg('resetDone'), true);
    };
    el('resetBtn').addEventListener('click', doReset);
    el('errorReset').addEventListener('click', () => {
      el('errorBanner').hidden = true;
      doReset();
    });

    el('recoverStorageBtn').addEventListener('click', () => {
      clearSavedLocalData();
      el('storageBanner').hidden = true;
      doReset();
    });

    const doUndo = () => {
      if (!undoStack.length) return;
      clearHashErrorOnUserAction();
      retractCopyFallback();
      drafts = {};
      redoStack.push({ ...state });
      state = undoStack.pop();
      saveState();
      syncUndoButtons();
      render();
    };
    el('undoStepBtn').addEventListener('click', doUndo);
    el('undoBtn').addEventListener('click', doUndo);

    el('redoStepBtn').addEventListener('click', () => {
      if (!redoStack.length) return;
      clearHashErrorOnUserAction();
      retractCopyFallback();
      drafts = {};
      undoStack.push({ ...state });
      state = redoStack.pop();
      saveState();
      syncUndoButtons();
      render();
    });

    // R266 empty-'#' recovery + dynamic hash navigation
    window.addEventListener('hashchange', () => {
      retractCopyFallback();
      const st = parseScenarioHashStatus(location.hash);
      if (st.status === 'none') {
        activeHashError = null;
        drafts = {};
        render();
      } else if (st.status === 'valid' && st.state) {
        activeHashError = null;
        drafts = {};
        state = { ...st.state };
        saveState();
        render();
      } else {
        activeHashError = st.reason || 'invalid-hash';
        render();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    try {
      const verEl = el('version');
      if (verEl && typeof RELEASE === 'string') verEl.textContent = RELEASE;
      loadInitialState();
      if (isLawReviewDue(new Date())) {
        el('lawReview').hidden = false;
      }
      wireEvents();
      syncUndoButtons();
      render();
    } catch {
      el('errorBanner').hidden = false;
    }
  });
}
})();

/* taione-share-result-v1 */
;(function () {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;
  function getFields() {
    var form = document.querySelector('main form') || document.querySelector('form') || document.querySelector('main') || document.body;
    if (!form) return [];
    var out = [];
    var nodes = form.querySelectorAll('input, select');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (!el.id || el.id === 'langSelect' || el.id === 'manualCopyArea' || el.id === 'manualCopyInput') continue;
      if (el.type === 'hidden' || el.type === 'file' || el.type === 'button' || el.type === 'submit' || el.type === 'reset') continue;
      out.push(el);
    }
    return out;
  }
  function encodeState() {
    var fields = getFields();
    var obj = {};
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (el.type === 'checkbox') obj[el.id] = el.checked ? 1 : 0;
      else if (el.type === 'radio') { if (el.checked) obj[el.id] = 1; }
      else if (el.value !== '') obj[el.id] = el.value;
    }
    try { return encodeURIComponent(JSON.stringify(obj)); } catch (_) { return ''; }
  }
  function applyHashState() {
    var h = location.hash || '';
    if (h.indexOf('#s=') !== 0) return;
    var raw = h.slice(3);
    if (!raw || raw.length > 4096) return;
    var data;
    try { data = JSON.parse(decodeURIComponent(raw)); } catch (_) { return; }
    if (!data || typeof data !== 'object' || Array.isArray(data)) return;
    var fields = getFields();
    var changed = false;
    for (var i = 0; i < fields.length; i++) {
      var el = fields[i];
      if (!Object.prototype.hasOwnProperty.call(data, el.id)) continue;
      var val = data[el.id];
      if (el.type === 'checkbox') {
        el.checked = Boolean(val);
        el.dispatchEvent(new Event('change', { bubbles: true }));
        changed = true;
      } else if (el.type === 'radio') {
        if (val) { el.checked = true; el.dispatchEvent(new Event('change', { bubbles: true })); changed = true; }
      } else if (typeof val === 'string' || typeof val === 'number') {
        el.value = String(val);
        el.dispatchEvent(new Event(el.tagName === 'SELECT' ? 'change' : 'input', { bubbles: true }));
        changed = true;
      }
    }
    if (changed && typeof window.recalc === 'function') { try { window.recalc(); } catch (_) {} }
  }
  function buildSummary() {
    var lines = [document.title || 'TaiOne'];
    for (var i = 0; i < 4; i++) {
      var v = document.getElementById('kpi' + i + 'Val');
      if (!v) continue;
      var txt = (v.textContent || '').trim();
      if (!txt || txt === '—' || txt === '-') continue;
      var card = v.closest('.kpi, .kpi-card, .metric, div');
      var lblEl = card ? card.querySelector('.kpi-label, .label, dt, small, span') : null;
      var lbl = lblEl && lblEl !== v ? (lblEl.textContent || '').trim() : '';
      lines.push(lbl ? (lbl + ': ' + txt) : txt);
    }
    if (lines.length === 1) {
      var dts = document.querySelectorAll('main dt');
      for (var j = 0; j < Math.min(4, dts.length); j++) {
        var dd = dts[j].nextElementSibling;
        if (dd && dd.tagName === 'DD' && (dd.textContent || '').trim() && (dd.textContent || '').trim() !== '—') {
          lines.push((dts[j].textContent || '').trim() + ': ' + (dd.textContent || '').trim());
        }
      }
    }
    var isHttp = /^https?:$/.test(location.protocol);
    var url = '';
    if (isHttp) {
      var enc = encodeState();
      url = location.origin + location.pathname + (location.search || '') + (enc ? '#s=' + enc : '');
      lines.push(url);
    }
    return { title: document.title || 'TaiOne', text: lines.join('\n'), url: url };
  }
  function getMsg(key, fallback) {
    var lang = document.documentElement.lang || 'en';
    var M = (typeof messages === 'object' && messages) ? messages : (window.messages || null);
    if (M) {
      var d = M[lang] || M[lang.split('-')[0]] || M.en;
      if (d && d[key]) return d[key];
    }
    return fallback;
  }
  function initShareResult() {
    applyHashState();
    var btn = document.getElementById('shareResultBtn');
    if (!btn) return;
    var copyBtn = document.getElementById('copyBtn');
    if (copyBtn && typeof MutationObserver !== 'undefined') {
      btn.disabled = !!copyBtn.disabled;
      new MutationObserver(function () { btn.disabled = !!copyBtn.disabled; })
        .observe(copyBtn, { attributes: true, attributeFilter: ['disabled'] });
    }
    btn.addEventListener('click', function () {
      var payload = buildSummary();
      if (navigator.share) {
        var shareData = payload.url ? { title: payload.title, text: payload.text, url: payload.url } : { title: payload.title, text: payload.text };
        navigator.share(shareData).catch(function (err) {
          if (err && err.name === 'AbortError') return;
          fallbackCopy(payload.text, btn);
        });
        return;
      }
      fallbackCopy(payload.text, btn);
    });
  }
  function fallbackCopy(text, btn) {
    var orig = btn.textContent;
    var okMsg = getMsg('shareCopied', 'Copied');
    var showOk = function () {
      btn.textContent = okMsg;
      setTimeout(function () { btn.textContent = getMsg('shareResult', orig); }, 1800);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(showOk).catch(function () { showManual(text); });
    } else {
      showManual(text);
    }
  }
  function showManual(text) {
    var box = document.getElementById('manualCopyBox');
    var area = document.getElementById('manualCopyArea') || document.getElementById('manualCopyInput');
    if (box && area) {
      area.value = text;
      box.hidden = false;
      area.focus();
      area.select();
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(initShareResult, 0); });
  else setTimeout(initShareResult, 0);
})();
