# AGENTS — `se-maxtaxa`

- **專案定位**：瑞典 2026 年幼兒園與課後安親上限費試算器（Maxtaxa förskola & fritidshem 2026 + Allmän förskola 525h，Model M14，L1）。
- **唯一法規真相來源**：[docs/LAW-SPEC.md](docs/LAW-SPEC.md)（已通過 Codex R0 雙核 `R0-VERIFIED`）。凡涉及費率、上限、`fribelopp` 或年度更新（含 `2027-01-01` 已公布之 `53,920 SEK` 指數調整），必先依變更核實閘門更新 `docs/LAW-SPEC.md` → `tools/oracles/index.json` → `tools/calculator-kit/descriptor.json` 與 `calc-descriptor.js`。
- **引擎鐵律**：
  - 純 BigInt 整數克朗（`moneyDigits: 0`，`HALF_UP`），嚴禁浮點計算。
  - 雙規則集 `se-maxtaxa-2026-h1`（`2026-01-01..2026-06-30`）與 `se-maxtaxa-2026-h2`（`2026-07-01..2026-12-31`），`timeZone: Europe/Stockholm`，`reviewDue: 2027-01-01`。
  - 直接呼叫 `CalculatorKit` v1.1.0 全部 5 項共用護欄（`assertPlainObjectKeys`、`parseStrictScenarioHash`、`resolveEvaluationDateStrict`、`formatMinorCurrencyBigInt`、`roundMajorNumberToMinorBigInt`）。
  - 任何無效輸入或無效 `#` 連結時，所有衍生欄位（含 `#traceRuleVal`）必須同步撤回為 `—`（R266）。
- **必讀順序**：本檔 → `docs/HANDOFF.md` → `docs/KNOWLEDGE.md` → `docs/LAW-SPEC.md`。
