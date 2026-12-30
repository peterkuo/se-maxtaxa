# Maxtaxa 2026 — Förskola, Fritidshem & Allmän förskola (`se-maxtaxa`)

100% client-side, offline-capable Swedish preschool (`förskola`), after-school care (`fritidshem`), and `allmän förskola` fee calculator for **2026** (`Förordning (2001:160)` as amended by `SFS 2026:3`, plus `Skollag (2010:800)` 8 kap. 4, 16, 20 §§ & 14 kap. 7 §).

## Statutory Scope (2026)

- **Gross Household Income Ceiling (`inkomsttak`)**: `61,560 SEK/month` (spouses/`sambo` combined pre-tax income per `§ 4`).
- **Mid-Year Reform (`SFS 2026:3`, effective `2026-07-01`)**:
  - **`2026-H2` (`2026-07-01` – `2026-12-31`, active default)**: `10,000 SEK/month` `fribelopp` deducted before fees → max chargeable income **`51,560 SEK/month`** (income `≤ 10,000 SEK/month` pays `0 SEK`).
    - **Förskola**: `3%` (`1,547 SEK`) / `2%` (`1,031 SEK`) / `1%` (`516 SEK`) / `0%` (`0 SEK`).
    - **Fritidshem**: `2%` (`1,031 SEK`) / `1%` (`516 SEK`) / `1%` (`516 SEK`) / `0%` (`0 SEK`).
  - **`2026-H1` (`2026-01-01` – `2026-06-30`, pre-fribelopp)**: max chargeable income `61,560 SEK/month`; caps `1,847 / 1,231 / 616` & `1,231 / 616 / 616 SEK`.
- **Sibling Order (`3 § p. 3`)**: Youngest enrolled child is always Child 1.
- **Allmän förskola (`Skollag 8 kap. 4, 16, 20 §§`)**: Minimum `525 free hours/year` from autumn term of the year the child turns 3 (`0 SEK` statutory for `allmän förskola` only; configurable municipal discount % for `> 525 h/year`).
- **Annual Totals**: Displays both constant-rate 12-month annualized total and actual calendar-year 2026 total (`6 mo H1 + 6 mo H2`).

## Architecture

- Built on `calculator-kit` v1.1.0 (`tools/calculator-kit/descriptor.json` == `calc-descriptor.js`) with pure **BigInt integer SEK** (`moneyDigits: 0`, `HALF_UP`) and zero floating-point arithmetic.
- Bilingual `sv` (primary) + `en` interface, zero tracking, privacy-first opt-in sharing, CSV export, clean A4 print, and standalone `offline.html`.
- Verified by **28** independent hand-calculated statutory Oracles and **14** R230 boundary/input probes.
