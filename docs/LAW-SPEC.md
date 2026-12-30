# LAW-SPEC — `se-maxtaxa` (`Sweden` `2026`)

> **Truth-First Constitution (R274 r3 #3431 生效)**：
> 1. **沒有經過查核的真實知識規格，不開發。**（寫任何 `descriptor.json`、`calc.js`、`app.js` 或 Oracle 之前，必須先完成本文件並通過 R0 獨立雙核。）
> 2. **沒有確認真實依據的變動，不修改既有計算規則。**（凡例行巡檢或外界回報異動，必先走「變更核實閘門」確認是否為已生效修法；只要確認本文件不合現況，即使舊自動化測試全綠，App 也必須連動修改。）
> 3. **Oracle 必須獨立推導自一次官方法源**，禁止從 `descriptor.json` 或程式執行結果反推標準答案。

---

## 1. Metadata & Effective Window

- **App Slug**: `se-maxtaxa`
- **Primary Model / Region**: `M14` · `SE` (`timeZone`: `Europe/Stockholm`)
- **Active Law Window**: `2026-01-01` to `2026-12-31` (`reviewDue`: `2027-01-01`)
- **R0 Status**: `R0-VERIFIED`（Codex R0 獨立雙核通過 · Session: `01a2c718-5c1e-7862-b6c3-b0bf22c4eb14` · Checked At: `2026-12-30`）
- **Rule pin**: `se-maxtaxa-2026-h2`（現行生效：`2026-07-01` 至 `2026-12-31`，依 SFS 2001:160 經 SFS 2026:3 修正版，含 10,000 SEK/月 `fribelopp`）與 `se-maxtaxa-2026-h1`（歷史對照：`2026-01-01` 至 `2026-06-30`，修正前無 `fribelopp`）。適用服務：瑞典全國適用 `maxtaxa` 之 `förskola`（幼兒園）、`fritidshem`（課後安親，至年滿 13 歲之春季學期止，`Skollag 14 kap. 7 §`）及 `pedagogisk omsorg`（家庭托育，依其所替代之服務適用 `förskola` 或 `fritidshem` 費率，`Förordning 2001:160 § 1`），另含 `Skollag (2010:800)` 8 kap. 4 §、16 § & 20 § `allmän förskola`（每年 525 小時免費規則）。排除：未參與 maxtaxa 制度之極少數例外、個人所得稅減免、低收入特別補助（`ekonomiskt bistånd`）及各市鎮自訂之非標準分級收費（如斯德哥爾摩市 3–5 歲固定 2% 方案）。產品設定與法定規則分離標示；離線常數對齊 2026 年度 Skolverket 公布值，2027 年已公布之指數調整（`enacted-future`）嚴禁提前套用於 2026 年度。
- **Review**: 已交叉核對瑞典國會（Riksdagen）法規庫 SFS 2001:160、Svensk författningssamling SFS 2026:3、Skollag (2010:800) 8 kap. 4 §、16 §、20 § 與 14 kap. 7 §，以及瑞典國家教育署（Skolverket）2026／2027 年度官方公告。法定規則（費率、年齡排序、收入上限、`fribelopp`、525 小時免費）與地方市鎮慣例（超過 525 小時/年之 `allmän förskola` 折減比例及 9 個月 vs 12 個月分攤方式）已明確區隔。

---

## 2. Official Primary Sources（一次官方法源）

| # | Authority / Statute / Gazette | Effective Window | Status | Official URL |
|---|---|---|---|---|
| S1 | Riksdagen — Förordning (2001:160) om statsbidrag till kommuner som tillämpar maxtaxa inom förskolan och fritidshemmet (1 §, 3–5 §§) | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/forordning-2001160-om-statsbidrag-till-kommuner_sfs-2001-160/` |
| S2 | Svensk författningssamling — SFS 2026:3 (Förordning om ändring i förordningen 2001:160; issued `2026-01-15`, published `2026-01-20`, introducing 10,000 SEK/month `fribelopp`) | `2026-07-01` – `2026-12-31` | `in-force` | `https://svenskforfattningssamling.se/doc/20263.html` |
| S3 | Skolverket — Avgifter i förskola och fritidshem (2026 `inkomsttak`, `fribelopp`, and max monthly fee caps) | `2026-01-01` – `2026-12-31` | `in-force` | `https://www.skolverket.se/styrning-och-ansvar/regler-och-ansvar/ansvar-i-skolfragor/avgifter` |
| S4 | Riksdagen — Skollag (2010:800), 8 kap. 4 §, 16 § & 20 § (Allmän förskola: at least 525 free hours/year from autumn term of the year turning 3) & 14 kap. 7 § (Fritidshem through spring term of the year turning 13) | `2011-07-01` – `2026-12-31` | `in-force` | `https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/skollag-2010800_sfs-2010-800/` |
| S5 | Skolverket — Statsbidrag för maxtaxa 2027: 2027 index-adjusted ceilings (`avgiftsgrundande inkomsttak` 53,920 SEK/mo; Förskola 1,618 / 1,078 / 539 SEK; Fritidshem 1,078 / 539 / 539 SEK) | `2027-01-01` – `2027-12-31` | `enacted-future`（**禁止提前套用於現行 2026 年度**） | `https://www.skolverket.se/styrning-och-ansvar/statsbidrag/hitta-statsbidrag/statsbidrag-for-maxtaxa-2027` |

---

## 3. Statutory Parameters, Tables & Calculation Semantics

### 3.1 Parameters & Thresholds

Sweden enacted a **mid-year statutory reform on `2026-07-01`** (`SFS 2026:3`, amending `Förordning 2001:160`) introducing a **10,000 SEK/month `fribelopp` (income exemption)** deducted from every household's gross monthly income before computing `maxtaxa`. Both 2026 sub-periods are pinned below, with **`2026-H2` (`2026-07-01` to `2026-12-31`) as the default active period**:

#### A. Income Ceiling (`inkomsttak`) & Exemption (`fribelopp`)

| Parameter | `2026-H1` (`2026-01-01` – `2026-06-30`) | `2026-H2` (`2026-07-01` – `2026-12-31`, **Active Default**) | Statutory Basis |
|---|---|---|---|
| Gross monthly household income ceiling (`inkomsttak`) | `61,560 SEK/month` | `61,560 SEK/month` | S1, S3 |
| Monthly income exemption (`fribelopp`) | `0 SEK/month` | `10,000 SEK/month` (income `≤ 10,000 SEK` pays `0 SEK`) | S2 (`SFS 2026:3`), S3 |
| Maximum chargeable income (`högsta avgiftsgrundande inkomst`) | `61,560 SEK/month` | `51,560 SEK/month` (`61,560 - 10,000`) | S2, S3 |

#### B. Statutory Fee Percentages & Maximum Monthly Caps (SEK / month)

Children are ordered **youngest first** across all enrolled children in the household (`3 § p. 3 Förordning 2001:160`): **Child 1 = youngest**, **Child 2 = second youngest**, **Child 3 = third youngest**, **Child 4+ = fourth and older**. Per `Förordning 2001:160 § 1`, **`pedagogisk omsorg`** uses the **`förskola`** rate schedule when it replaces preschool, or the **`fritidshem`** rate schedule when it replaces after-school care.

| Care Type | Household Rank (Youngest First) | Statutory Rate | `2026-H1` Max Cap (`SEK/mo`) | `2026-H2` Max Cap (`SEK/mo`, **Active**) |
|---|---|---|---|---|
| **Förskola** (Preschool, ages 1–5) / Pedagogisk omsorg replacing förskola | Child 1 (Youngest) | `3%` | `1,847 SEK` | `1,547 SEK` |
| **Förskola** | Child 2 | `2%` | `1,231 SEK` | `1,031 SEK` |
| **Förskola** | Child 3 | `1%` | `616 SEK` | `516 SEK` |
| **Förskola** | Child 4+ | `0%` | `0 SEK` | `0 SEK` |
| **Fritidshem** (After-school care, through spring term of year turning 13, `Skollag 14 kap. 7 §`) / Pedagogisk omsorg replacing fritidshem | Child 1 (Youngest) | `2%` | `1,231 SEK` | `1,031 SEK` |
| **Fritidshem** | Child 2 | `1%` | `616 SEK` | `516 SEK` |
| **Fritidshem** | Child 3 | `1%` | `616 SEK` | `516 SEK` |
| **Fritidshem** | Child 4+ | `0%` | `0 SEK` | `0 SEK` |

Verification of statutory caps (`HALF_UP` to nearest integer SEK):
- `2026-H2`: `51,560 × 0.03 = 1,546.80 → 1,547`; `51,560 × 0.02 = 1,031.20 → 1,031`; `51,560 × 0.01 = 515.60 → 516`.
- `2026-H1`: `61,560 × 0.03 = 1,846.80 → 1,847`; `61,560 × 0.02 = 1,231.20 → 1,231`; `61,560 × 0.01 = 615.60 → 616`.

#### C. Allmän förskola (`Skollag 2010:800, 8 kap. 4 §, 16 § & 20 §`)

- **Eligibility**: Every child from the **autumn term of the calendar year they turn 3** (typically ages 3–5 in preschool).
- **Statutory free tier (`allmän förskola` only)**: At least **525 free hours/year** (approx. 15 hours/week during school terms, **not** 15 h/week × 52 weeks = 780 h/year). A child attending **only `allmän förskola` (≤ 525 h/year)** pays **`0 SEK/month`** by statute. *(Separate statutory provision: children granted a special-needs placement under `Skollag 8 kap. 7 §` & `16 §` are also fee-exempt up to 15 h/week / 525 h/year; `8 kap. 20 §` applies the same cap principles to independent preschools.)*
- **Extended care (`> 525 h/year`)**: `8 kap. 16 §` mandates that fees may only cover the portion exceeding 525 hours/year. The exact percentage discount is **municipal-configurable** (see Section 3.2).

---

### 3.2 Formula, Calculation Order & Statutory Rounding

1. **Chargeable Household Income (`avgiftsgrundande inkomst`, `Förordning 2001:160 § 4`)**:
   - Input: `grossMonthlyIncome` = combined monthly pre-tax (`brutto`) taxable income of **spouses or statutory cohabiting partners (`gifta / sambo`)** living in the same household (not ordinary roommates), regardless of biological parenthood. Includes taxable employment income (`inkomst av tjänst`), **surplus** of business income (`överskott av inkomst av näringsverksamhet`), and taxable social-insurance benefits (`föräldrapenning`, `sjukpenning`, `a-kassa`, etc.).
   - `2026-H2` (active default): `chargeableIncome = Math.min(Math.max(0, grossMonthlyIncome - 10000), 51560)` (identically `Math.max(0, Math.min(grossMonthlyIncome, 61560) - 10000)`).
   - `2026-H1`: `chargeableIncome = Math.min(Math.max(0, grossMonthlyIncome), 61560)`.
2. **Sibling Ordering (`syskonordning`, `3 § p. 3`)**:
   - Sort all enrolled children in the household from **youngest to oldest** (`rank = 1, 2, 3, 4+`).
   - For identical ages (e.g., twins), any ordering among identical care types yields identical totals; if mixed care types share the same age, `förskola` is ranked before `fritidshem`.
3. **Per-Child Base Maxtaxa Fee**:
   - Look up `(careType, rank)` → `(rate, maxCap)`.
   - `baseFee = Math.min(Math.round(chargeableIncome * rate), maxCap)` (exact integer arithmetic `HALF_UP` to nearest whole SEK: `Math.floor((chargeableIncome * ratePct + 50) / 100)`).
4. **Allmän Förskola Reduction (for eligible `förskola` children, age ≥ 3 from autumn term)**:
   - If `schedule === 'allman_525h'` (`allmän förskola` only, ≤ 525 h/year): `childTermFee = 0 SEK`, `childSummerFee = 0 SEK` (**statutory**).
   - If `schedule === 'extended'` (`> 525 h/year`):
     - `childTermFee = Math.round(baseFee * (1 - municipalReductionPct / 100))` (**municipal-configurable**, default `municipalReductionPct = 25%`, allowed range `0%–40%`).
     - Under **`9_months` (Sept–May)** billing mode (most common municipal model): `childSummerFee = baseFee` (June–August full fee, 3 months).
     - Under **`12_months` (year-round averaged)** billing mode: `childSummerFee = childTermFee`.
   - For non-eligible children (age < 3 or `fritidshem`): `childTermFee = childSummerFee = baseFee`.
5. **Household Monthly, Constant-Rate Annualized, and 2026 Calendar-Year Actual Totals**:
   - `termMonthlyTotal = sum(childTermFee)` and `summerMonthlyTotal = sum(childSummerFee)`.
   - **Constant-rate annualized (12 months at selected sub-period rate)**:
     - Standard / `12_months` mode: `annualizedTotal = 12 * termMonthlyTotal`.
     - `9_months` Sept–May mode: `annualizedTotal = 9 * termMonthlyTotal + 3 * summerMonthlyTotal`.
   - **2026 Actual Calendar-Year Total (6 months H1 + 6 months H2)**:
     - Because `SFS 2026:3` took effect mid-year on `2026-07-01`, actual calendar-year 2026 billing spans **Jan–Jun (`2026-H1`, 6 months)** plus **Jul–Dec (`2026-H2`, 6 months)**:
       - Standard / `12_months` mode: `calendarYear2026Total = 6 * h1TermTotal + 6 * h2TermTotal`.
       - `9_months` Sept–May mode (Jan–May = 5 term mo H1, Jun = 1 summer mo H1, Jul–Aug = 2 summer mo H2, Sep–Dec = 4 term mo H2): `calendarYear2026Total = (5 * h1TermTotal + 1 * h1SummerTotal) + (2 * h2SummerTotal + 4 * h2TermTotal)`.
6. **Statutory Rules vs Local Conventions / Product Assumptions**:
   - **Hard Statutory Law**: `inkomsttak` (`61,560 SEK`), `2026-H2` `fribelopp` (`10,000 SEK`), max chargeable income (`51,560 SEK`), rates (`3%/2%/1%/0%` for `förskola`, `2%/1%/1%/0%` for `fritidshem`), youngest-first sibling order, integer SEK caps (`1,547 / 1,031 / 516` in H2; `1,847 / 1,231 / 616` in H1), `0 SEK` for `allmän förskola` only (≤ 525 h/year), spouse/`sambo` income base (`§ 4`), `pedagogisk omsorg` mapping (`§ 1`), and Skolverket's nearest-10-SEK rounding of the indexed `inkomsttak` (`5 §`).
   - **Municipal-Configurable Conventions (explicitly labeled non-statutory in UI)**:
     - Per-child invoice rounding to nearest whole krona (`HALF_UP` integer SEK; nearly universal across municipalities).
     - Extended `allmän förskola` (> 525 h/year) discount rate (default `25%`, typical municipal range `25%–30%`) and seasonal application (`9 months Sept–May` vs `12 months year-round`).
     - 12-month billing calendar (standard municipal practice, no fee-free summer month).

---

### 3.3 Eligibility, Exceptions & Exclusions

- **Included**: Municipal and independent (`fristående`) `förskola`, `fritidshem` (through spring term of the calendar year the child turns 13, `Skollag 14 kap. 7 §`), and `pedagogisk omsorg` (using `förskola` or `fritidshem` rates depending on the service replaced, `Förordning 2001:160 § 1`). Meals are included in the fee; no extra charges may be levied above the statutory max cap.
- **Sibling count with free `allmän förskola`**: Under standard municipal rules, a child enrolled in free `allmän förskola` (≤ 525 h/year, `0 SEK`) still occupies their age-based sibling rank (e.g., if youngest, they are Child 1 at `0 SEK` and the older sibling becomes Child 2).
- **Non-taxable income excluded from base**: `Barnbidrag` (child allowance), `bostadsbidrag` (housing allowance), `studiemedel` (CSN student aid), `ekonomiskt bistånd` (social assistance), and capital income (`inkomst av kapital`) are **not** included in `avgiftsgrundande inkomst`.
- **Out-of-scope exclusions**:
  - `2027` index-adjusted ceilings (`53,920 SEK` max chargeable income, effective `2027-01-01` — tracked in S5 as `enacted-future`, excluded from 2026 calculation).
  - Non-percentage municipal part-time schemes (e.g., Stockholm's fixed 2% tier for 3–5-year-olds) and municipal day-by-day pro-rata start/end billing.
  - Shared-custody (`växelvis boende`) split-invoice allocations across two separate households (each household is assessed independently by its own income and children).

---

## 4. Independent Ground-Truth Spot Checks（3–5 筆獨立手算官方算例）

> Derived directly from Section 2–3 primary statutory text BEFORE coding (showing H2 monthly, constant-rate H2 annualized, H1 monthly, and actual 2026 calendar-year split = 6 mo H1 + 6 mo H2):

1. **Case 1 (Above 2026 Inkomsttak — 1 Child in Förskola, H2 Active vs H1 & 2026 Calendar-Year Split)**: `grossMonthlyIncome = 75,000 SEK`, 1 child (age 2, `förskola`, extended, not allmän-eligible) → H2 `chargeable = min(75,000, 61,560) - 10,000 = 51,560 SEK`, Child 1 (`3%`) = `round(51,560 × 0.03) = 1,547 SEK/mo` (annualized `18,564 SEK/yr`); H1 `chargeable = 61,560 SEK`, Child 1 (`3%`) = `1,847 SEK/mo` (annualized `22,164 SEK/yr`); actual 2026 calendar-year (6 mo H1 + 6 mo H2 = `11,082 + 9,282`) = **`1,547 SEK/mo H2 · 18,564 SEK/yr annualized · 20,364 SEK actual 2026`**.
2. **Case 2 (Below Inkomsttak — 2 Children in Förskola, H2 vs H1 & 2026 Split)**: `grossMonthlyIncome = 42,000 SEK`, 2 children (ages 1 and 2, both `förskola`, not allmän-eligible) → H2 `chargeable = 32,000 SEK`, Child 1 (`3%`) = `960 SEK` + Child 2 (`2%`) = `640 SEK` = `1,600 SEK/mo` (annualized `19,200 SEK/yr`); H1 `chargeable = 42,000 SEK`, `1,260 + 840 = 2,100 SEK/mo`; actual 2026 calendar-year (`6 × 2,100 + 6 × 1,600`) = **`1,600 SEK/mo H2 · 19,200 SEK/yr annualized · 22,200 SEK actual 2026`**.
3. **Case 3 (Mixed 3 Children — Youngest in Förskola + Older 2 in Fritidshem, Above Ceiling)**: `grossMonthlyIncome = 65,000 SEK`, 3 children: age 2 (`förskola`), age 7 (`fritidshem`), age 9 (`fritidshem`) → H2 `chargeable = 51,560 SEK`, `1,547 + 516 + 516 = 2,579 SEK/mo` (annualized `30,948 SEK/yr`); H1 `chargeable = 61,560 SEK`, `1,847 + 616 + 616 = 3,079 SEK/mo`; actual 2026 calendar-year (`6 × 3,079 + 6 × 2,579`) = **`2,579 SEK/mo H2 · 30,948 SEK/yr annualized · 33,948 SEK actual 2026`**.
4. **Case 4 (4 Children Showing 4th Child Free + Fribelopp Floor Note)**: `grossMonthlyIncome = 35,000 SEK`, 4 children: ages 1 & 2 (`förskola`), ages 7 & 9 (`fritidshem`) → H2 `chargeable = 25,000 SEK`, `750 + 500 + 250 + 0 = 1,500 SEK/mo` (annualized `18,000 SEK/yr`); H1 `chargeable = 35,000 SEK`, `1,050 + 700 + 350 + 0 = 2,100 SEK/mo`; actual 2026 calendar-year (`6 × 2,100 + 6 × 1,500`) = **`1,500 SEK/mo H2 · 18,000 SEK/yr annualized · 21,600 SEK actual 2026`** *(boundary: `gross ≤ 10,000 SEK` in H2 → `0 SEK/mo`)*.
5. **Case 5 (Age 3+ Allmän Förskola — Statutory ≤ 525 h/yr Free vs Municipal-Configurable 25% Reduction for > 525 h/yr)**: `grossMonthlyIncome = 61,560 SEK`, 1 child (age 4, `förskola`, allmän-eligible) → (a) `allmän förskola` only (`≤ 525 h/yr`) statutory = **`0 SEK/mo (0 SEK/yr)`**; (b) `> 525 h/yr` with `25%` municipal reduction: H2 term `round(1,547 × 0.75) = 1,160 SEK/mo` & summer `1,547 SEK/mo` (H2 annualized: `15,081 SEK/yr` in 9-mo Sept–May mode, `13,920 SEK/yr` in 12-mo mode); H1 term `round(1,847 × 0.75) = 1,385 SEK/mo` & summer `1,847 SEK/mo`; actual 2026 calendar-year = **`16,506 SEK (9-mo mode: 5×1,385 + 1×1,847 + 2×1,547 + 4×1,160)`** or **`15,270 SEK (12-mo mode: 6×1,385 + 6×1,160)`**.

---

## 5. Uncertainties & Open Questions

- None.

---

## 6. Change Verification Gate Log（既有 App 變更核實紀錄）

| Date | Reported Change | Classification | Primary Evidence | Action Taken |
|---|---|---|---|---|
| `2026-12-30` | Initial R0 baseline covering Sweden 2026 maxtaxa (`2026-H1` pre-fribelopp and `2026-H2` active with 10,000 SEK `fribelopp` per SFS 2026:3) and `allmän förskola` 525h statutory rules; incorporated Codex R0 P1/P2 clarifications (calendar-year 2026 split, 525h statutory tier, § 4 spouse/sambo & business surplus, § 1 pedagogisk omsorg mapping, 14 kap. 7 § fritidshem age limit, live Skolverket URLs) | `verified-enacted-in-force` | S1, S2, S3, S4 | R0 dual-verified (Codex `01a2c718-5c1e-7862-b6c3-b0bf22c4eb14`); cleared for build |
| `2026-12-30` | Skolverket published 2027 index-adjusted maxtaxa (`53,920 SEK` max chargeable income, effective `2027-01-01`) | `enacted-future-scheduled` | S5 | Documented in Section 2 as `enacted-future`; excluded from 2026 calculation until `2027-01-01` |

> Allowed classifications: `verified-enacted-in-force`（更新規格→Oracle→程式）｜`enacted-future-scheduled`（建未來版本規則集，不動現行）｜`draft-or-announcement`（僅追蹤，不改現行）｜`misread-or-false-alarm`（記誤判原因，維持原程式）｜`implementation-bug`（依已確認規格修程式）｜`insufficient-evidence`（暫緩變更，交叉查核）。
