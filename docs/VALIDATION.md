# Validation addendum: 2026.12-eval18 (branch release/2026.12-eval18, not deployed)

- `index.html` sha256 `97227c17172b6bcc…`, `sw.js` `3d32b811d6481422…`, `src/index.html` `302af803f49102a6…`.
- Run 21–22 Dec 2026, Chromium only (automated; no real devices, Safari/iOS or screen readers). Results: see CHANGELOG eval18 entry.
- New expected values in tests/eval18.js were typed from the PubMed abstracts (Villar-Calle 2026, Romano 2021, Salaun 2016) or computed by hand (Uretsky: 70 ÷ 0.60 = 116.7 → 117 mL), not generated with app code.
- Clinical review (layer 3) remains outstanding; no clinician approval is recorded.

---

# Validation report: 2026.12-eval13 (branch release/2026.12-eval13)

- **Application commit:** `adbe462`. `index.html` sha256 `b0dc51296915f455…`, `sw.js` `5bfe6f2371c4a507…` (`cmr-ref-3bdebbd131`), `THIRD_PARTY_NOTICES.txt` `21b43353f43cc7ae…`, `src/index.html` `d751cf2a35725f02…`. Version `2026.12-eval13 (evaluation release; validation incomplete)`.
- **Change from eval12:** third external review fixes (see release notes).
- **Run 13 Dec 2026, Chromium only.** Automated browser execution; no real devices, Safari/iOS or screen readers.

| Check | Result |
|---|---|
| suite2 | 284 run, 0 failures (10 added in tests/eval13.js: wrong units, conflicting values, no false conflict, indexed-unit check, AR/PR fraction >100% withheld, 100% boundary, ECV out of range, nothing copied when invalid, honest copy failure) |
| scan_flow | 7/7 through the real UI and bundled OCR (added: New patient discards a pending review) |
| sweep_e2e | 119 checks, 0 failures |
| http_console | no console errors, failed or cross-origin requests |
| sw_offline / sw_update (eval12 → eval13) | pass / pass |
| owner cases; aorta sweep; scan gate | recorded; 580/0; same output as eval12 |
| axe-core (20 page states) | no violations (not a compliance claim) |
| original audit suite | 26 pass / 51 fail, identical to eval12 |

---

# Validation report: 2026.12-eval12 (branch release/2026.12-eval12)

- **Application commit:** `fbc4c68`. `index.html` sha256 `4a4aebc813683356…`, `sw.js` `ff9e3b42bf407845…` (`cmr-ref-02656a3d75`), `THIRD_PARTY_NOTICES.txt` `5f2c20a6ecc68fb7…`, `src/index.html` `335bbf673ef32a62…`. Version `2026.12-eval12 (evaluation release; validation incomplete)`.
- **Change from eval11:** second external review fixes (see release notes).
- **Run 13 Dec 2026, Chromium only.** Automated browser execution; no real devices, Safari/iOS or screen readers.

| Check | Result |
|---|---|
| suite2 | 274 run, 0 failures (18 added in tests/eval12.js: import units, held rows, zero results, field destinations, atrial helper clearing and method binding) |
| scan_flow (new) | 6/6 through the real UI and bundled OCR: parse, toggle without fill, Cancel, Apply with an unticked row, AR forward-flow and TR destinations |
| sweep_e2e | 119 checks, 0 failures |
| http_console | no console errors, failed or cross-origin requests |
| sw_offline / sw_update (eval11 → eval12) | pass / pass (version pattern in sw_update.js widened to 2026.1x) |
| owner cases; aorta sweep; scan gate | recorded; 580/0; same output as eval11 |
| axe-core (20 page states) | no violations (not a compliance claim) |
| original audit suite | 26 pass / 51 fail, identical to eval11 |

---

# Validation report: 2026.11-eval11 (branch release/2026.11-eval11)

- **Application commit:** `f224100`. `index.html` sha256 `259c266c9e425c81…`, `sw.js` `32134d33c0fd77c7…` (`cmr-ref-3e60dfb7e7`), `THIRD_PARTY_NOTICES.txt` `a3185a81315483e0…`, `src/index.html` `29d125b3631eec81…`. Version `2026.11-eval11 (evaluation release; validation incomplete)`.
- **Change from eval10:** reviewer fixes (see release notes).
- **Run 12 Dec 2026, Chromium only.** Automated browser execution; no real devices or screen readers.

| Check | Result |
|---|---|
| suite2 | 256 run, 0 failures (5 added: TR indirect only, TR 41.7% by hand, TR risk headings, 3 T iron estimate in copy, population statement in copy) |
| sweep_e2e | 119 checks, 0 failures |
| http_console | no console errors, failed or cross-origin requests |
| sw_offline / sw_update (eval10 → eval11) | pass / pass |
| owner cases; aorta sweep | recorded; 580/0 |
| axe-core (20 page states) | no violations (not a compliance claim) |
| original audit suite | 26 pass / 51 fail, identical to eval10 |

---

# Validation report: 2026.11-eval10 (branch release/2026.11-eval10)

- **Application commit:** `6758d45`. `index.html` sha256 `e52399565818d0de…`, `sw.js` `204669036f524486…` (`cmr-ref-3bba97dfde`), `THIRD_PARTY_NOTICES.txt` `51de1fbd7db0ffa5…`, `src/index.html` `807d3350ca50500b…`. Version `2026.11-eval10 (evaluation release; validation incomplete)`.
- **Change from eval9:** outcome-linked LV/RV/RA grades shown in every context, labelled with their derivation population.
- **Run 30 Nov 2026, Chromium only.** Automated browser execution; no real devices or screen readers.

| Check | Result |
|---|---|
| suite2 | 251 run, 0 failures. KANG-ar-context and RVEF-gen-30 updated to the new behaviour; 15 cross-population tests added (labels typed from the source thresholds) |
| sweep_e2e | 119 checks, 0 failures |
| http_console | no console errors, failed or cross-origin requests |
| sw_offline / sw_update (eval9 → eval10) | pass / pass |
| owner cases; aorta sweep; scan gate | recorded; 580/0; same output as eval9 |
| axe-core (20 page states) | no violations (not a compliance claim) |
| original audit suite | 26 pass / 51 fail, identical to eval9 |

---

# Validation report: 2026.11-eval9 (branch release/2026.11-eval9)

- **Application commit:** `fcc0781`. `index.html` sha256 `a4a05454f2da4f49…`, `sw.js` `130602b277682e2c…` (`cmr-ref-5aab9a2028`), `THIRD_PARTY_NOTICES.txt` `0047ccc7562424a2…`, `src/index.html` `ea653dc3850161ae…`. Version `2026.11-eval9 (evaluation release; validation incomplete)`.
- **Change from eval8:** Kang LV size grades in the General context, labelled "derived in DCM/ICM".
- **Run 30 Nov 2026, Chromium only.** Automated browser execution; no real devices or screen readers.

| Check | Result |
|---|---|
| suite2 | 236 run, 0 failures (KANG-general replaced by 4 General-context grade tests, typed from Kang Fig 1C, plus an AR-context test) |
| sweep_e2e | 119 checks, 0 failures |
| http_console | no console errors, failed or cross-origin requests |
| sw_offline / sw_update (eval8 → eval9) | pass / pass |
| owner cases; aorta sweep; transcription; scan gate | recorded; 580/0; 132/0; pass |
| axe-core (20 page states) | no violations (not a compliance claim) |
| original audit suite | 26 pass / 51 fail; LV-EDVi-105 now passes (see TEST_DISPOSITION.md) |

---

# Validation report: 2026.11-eval8 (branch release/2026.11-eval8)

- **Application commit:** `2fc3c3e`. `index.html` sha256 `681082ec918c15af…`, `sw.js` `7a38005996a9ecce…` (`cmr-ref-53604bcd2e`), `THIRD_PARTY_NOTICES.txt` `1a36239773724023…`, `src/index.html` `48d84f750723af79…`. Version `2026.11-eval8 (evaluation release; validation incomplete)`.
- **Change from eval7:** liver iron categories from Henninger et al, Eur Radiol 2020 (Table 4); source list updated.
- **Run 30 Nov 2026, Chromium only.** Automated browser execution; no real devices or screen readers.

| Check | Result |
|---|---|
| suite2 | 232 run, 0 failures; LIC tests cover both sides of every band edge (35/36, 74/75, 99/100, 149/150, 299/300 µmol/g), expectations computed by hand from the Wood and Storey equations |
| sweep_e2e | 119 checks, 0 failures |
| http_console | no console errors, failed or cross-origin requests |
| sw_offline / sw_update (eval7 → eval8) | pass / pass |
| owner cases; aorta sweep; transcription; scan gate | recorded; 580/0; 132/0; pass |
| axe-core (20 page states) | no violations (not a compliance claim) |
| original audit suite | 25 / 52, same set as eval3 |

---

# Validation report: 2026.11-eval7 (branch release/2026.11-eval7)

- **Application commit:** `b2f0da4`. `index.html` sha256 `f40edd682cf2da52…`, `sw.js` `73e5a6e25f8a0dd8…` (`cmr-ref-aa70726aa2`), `THIRD_PARTY_NOTICES.txt` `52bc86129f55fb0c…`, `src/index.html` `e5ac10894bd109f9…`. Version `2026.11-eval7 (evaluation release; validation incomplete)`.
- **Change from eval6:** liver iron categories (ESGAR/SAR 2023) and the guideline added to the iron page sources.
- **Run 30 Nov 2026, Chromium only.** Automated browser execution plus a screenshot check of the iron page; no real devices or screen readers.

| Check | Result |
|---|---|
| suite2 | 230 run, 0 failures; LIC tests cover every band edge (1.7/1.8, 3.1/3.2, 6.9/7.0, 15.0/15.1 mg/g), expectations typed from the Wood and Storey equations |
| sweep_e2e | 119 checks, 0 failures |
| http_console | no console errors, failed or cross-origin requests |
| sw_offline / sw_update (eval6 → eval7) | pass / pass |
| owner cases; aorta sweep; transcription; scan gate | recorded; 580/0; 132/0; pass |
| axe-core (20 page states) | no violations (not a compliance claim) |
| original audit suite | 25 / 52, same set as eval3 |

---

# Validation report: 2026.11-eval6 (branch release/2026.11-eval6)

- **Application commit:** `f4eab49`. `index.html` sha256 `fe708c5f23d2de1f…`, `sw.js` `7bf2feba0b2b208f…` (`cmr-ref-f6b998433d`), `THIRD_PARTY_NOTICES.txt` `28a0ec4d0e87adc6…`, `src/index.html` `fb8d99b803fa2b48…`. Version `2026.11-eval6 (evaluation release; validation incomplete)`.
- **Change from eval4:** aorta grades its displayed diameter and z (P2 applied to the aorta; P19 case now +2.0 Within ±2 SD); version strings. The eval5 rounding guard was not adopted (owner decision). MIT LICENSE added (not an app file).
- **Run 28 Nov 2026, Chromium only** (Firefox/WebKit unavailable here). Automated browser execution plus screenshots; no real devices or screen readers.

| Check | Result |
|---|---|
| suite2 | 222 run, 0 failures (PREC-AO and COPY-aorta now expect the displayed-value grade) |
| sweep_e2e (32 pages, all controls, copy, clear, new patient, invalid/missing, stale copy, persistence, viewports, zoom, keyboard) | 119 checks, 0 failures |
| http_console | no console errors, failed or cross-origin requests |
| sw_offline / sw_update (eval4 → eval6) | pass / pass |
| owner cases | 23 recorded (`results/owner-cases-eval6.json`) |
| aorta sweep / transcription | 580/0 / 132 values, 0 mismatches |
| scan gate | pass |
| axe-core (20 page states, light/dark) | no violations (not a compliance claim) |
| original audit suite | 25 pass / 52 fail, same set as eval3 |

---

# Validation report: 2026.11-eval5 (branch release/2026.11-eval5)

- **Application commit:** `36cf5e0`. `index.html` sha256 `328d635736a91e1e…`, `sw.js` `9231f25cc6d17c35…` (`cmr-ref-9260a838b1`), `THIRD_PARTY_NOTICES.txt` `77a22869d991851d…`, `src/index.html` `451ff8a0d3cc5605…`. Version `2026.11-eval5 (evaluation release; validation incomplete)`.
- **Change tested:** rounding guard (no grade where rounding crosses a limit). Later commits change docs, tests and the ZIP only.
- **Run 28 Nov 2026, Chromium only** (Firefox/WebKit could not be installed: download blocked here). Automated browser execution plus visual inspection of screenshots; no real devices or screen readers.

| Check | Result |
|---|---|
| suite2 (`node suite2.js chromium`) | 227 run, 0 failures; 10 expectations changed from "graded on the rounded value" to "Not graded" at the boundary, 5 guard tests added showing grades kept where unrounded and displayed agree |
| sweep_e2e (32 pages, every control, copy, clear, new patient, invalid/missing, stale copy, persistence, viewports 320–1280, 150% zoom, keyboard) | 119 checks, 0 failures |
| http_console (every page over http, SW active) | no console errors, failed requests or cross-origin requests |
| sw_offline / sw_update (eval4 → eval5) | pass / pass (only `cmr-ref-9260a838b1` remains) |
| owner cases | 23 recorded (`results/owner-cases-eval5.json`) |
| aorta sweep / transcription | 580/0 / 132 values, 0 mismatches |
| scan gate (real OCR) | fields filled only after Apply; population not applied |
| axe-core (20 page states, light and dark) | no violations (not a compliance claim) |
| original audit suite | 25 pass / 52 fail, same set as eval3 (classified in TEST_DISPOSITION.md) |

---

# Validation report: 2026.11-eval4 (branch release/2026.11-eval3)

eval4 = eval3 with the "Under 18 y" population option removed (owner request, 28 Nov 2026); adult-only note shown.
- **Application commit:** `8372877`; cache `cmr-ref-e89599153d`; version `2026.11-eval4 (evaluation release; validation incomplete)`.
- **Run 28 Nov 2026, Chromium only, same environment as below:** suite2 222/0 (PEDS-LV/LA replaced by ADULT-ONLY tests on LV, RV, LA, RA and Report); sweep_e2e 119/0; owner cases recorded (P6 now records the no-population state); aorta sweep 580/0; transcription 132/0; sw_offline pass; sw_update eval3 → eval4 pass; http console 18 pages clean; axe 20 page states, no violations. Results in `tests/results/*-eval4*`.

---

# Validation report: 2026.11-eval3 (branch release/2026.11-eval3)

## Tested artifact
- **Application commit:** `ce1bdf9`. `index.html` sha256 `bd6eebd3ead345a5…`, `sw.js` `60de6ff93894fa23…` (`CACHE='cmr-ref-bc8b4440f1'`), `THIRD_PARTY_NOTICES.txt` `0a556204138ca934…`, `src/index.html` `9e92da6ee1c77aae…`.
- **Version in About and copied text:** `2026.11-eval3 (evaluation release; validation incomplete)`.
- After the test run only documentation, tests, `README.txt` (packaging text; generated by `build/build.py`) and the ZIP changed. A rebuild confirmed `index.html`, `sw.js`, `THIRD_PARTY_NOTICES.txt`, the manifest, icons and `ocr/` are byte-identical to `ce1bdf9`.
- **Environment:** Linux sandbox, Node 22, Playwright 1.63, **Chromium only** (Firefox and WebKit executables not available). `file://` and `http://127.0.0.1:8765` (local server on the repository). 27 Nov 2026, about 22:20–23:00 US Eastern.
- **Kinds of check:** automated browser execution (below); visual inspection of rendered screenshots (phone 390 px light/dark, landscape 844 × 390, tablet 768, desktop 1280); source inspection. **Not done:** real devices, Safari/Firefox engines, screen readers, the live site (GitHub Pages and its API were not reachable from here; `main` was inspected as source only).

| Command (from `tests/`) | Result |
|---|---|
| `node suite2.js chromium` | 219 run, 0 failures (`results/suite2-eval3-chromium.json`) |
| `node sweep_e2e.js` | 119 checks, 0 failures: 33 pages; every input filled; every segment and selector option; copy; Clear page; New patient (two taps); invalid, implausible and missing input; stale copy and summary bar after an edit; range-bar, favorites and recent persistence; search; report build and copy; keyboard order and focus visibility on LV; no horizontal scroll at 320, 390, 844 × 390, 768 and 1280 px with every detail expanded; 150 % zoom at 390 px; no failed requests or console errors |
| `node http_console.js` (over http, service worker active) | 18 entry pages, no console errors, page errors or failed requests |
| `node sw_offline.js` | cache `cmr-ref-bc8b4440f1` holds page, manifest, icons, notices; page and notices load offline |
| `node sw_update.js` | eval2 installed, files replaced by eval3, reload: About shows eval3, only `cmr-ref-bc8b4440f1` remains |
| `node owner_cases.js` | 23 owner cases recorded (`results/owner-cases-eval3.json`) |
| `node aorta_sweep.js ../src/index.html` | 580 cases, 0 failures |
| `python3 aorta_transcription.py` | 132 values, 0 mismatches against the SCMR 2025 PDF text |
| `node scan_gate.js` (real OCR via localhost) | fields filled only after Apply; population not applied |
| `node axe.js` + `node axe_extra_rc4.js` (axe-core 4.10.2) | 15 page states × light and dark: no violations; not a compliance claim |
| `node suite_original.js` | 77 run: 25 pass, 52 fail; same pass/fail set as rc4, all classified in TEST_DISPOSITION.md |

**Defects found and fixed in this pass:** home calculator chips did not wrap at 390 px (fixed in ce1bdf9, checked
visually and by OVERFLOW-phone-390); a carried BSA inside a collapsed section showed its "shared" note only when
the section was opened (kept: the note sits next to the field; recorded as behaviour). Test changes: suite2 updated
to the eval1 withheld states and the eval2/eval3 interface, plus 4 interface regressions; expectations for
withheld states assert the withheld wording and the unchanged numbers. Expectations were not computed with app code.

---

# Validation report: 2026.11-rc4 (branch remediation/audit-2026-11)

> **Final release note (2026.11-eval1, commit 466ac23):** the results below apply to rc4 commit 66b1c15 only.
> The final release changed application files (withheld interpretations, version string) and was **not tested**:
> the owner elected not to undertake additional testing. See FINAL_RELEASE.md.

## Tested artifact

- **App code commit:** `66b1c15`. All application and build files were tested exactly as committed there: `index.html` (sha256 `3e775a48369ca28b…`), `sw.js` (`655922be4bedf52f…`, `CACHE='cmr-ref-df1f2551d3'`), `THIRD_PARTY_NOTICES.txt` (`4c2fbecc376fe89d…`, unchanged from rc3, so its first line still reads "CMR Reference 2026.11-rc3"; the notices content is the same for rc4), `src/index.html` (`7680872746d36e13…`).
- **Version shown in About and copied text:** `2026.11-rc4 (release candidate: evaluation use; validation incomplete)`.
- **What changed from rc3:** the owner's case-review decisions P2, P3, P7, P9, P10, P15, P18 and P23 (see CHANGELOG.md and OWNER_CHECKLIST.md §C). No other application change except the iron results table scroll region, now focusable.
- **Documentation commit:** the later commit adds this report and the other doc updates. It changes no application or build file (check: `git diff --stat 66b1c15 HEAD -- index.html sw.js src build THIRD_PARTY_NOTICES.txt` is empty).
- **Environment:** Linux 6.18 sandbox, Node 22.23.4, Playwright 1.63.0, **Chromium only**. Runs used `file://` and `http://localhost:8765` (a local server on the repository root). Run on 27 Nov 2026, about 20:30–20:50 (US Eastern).
- **Not tested:** real iPhone Safari (rc4 retest pending) or Android Chrome; desktop Safari or Firefox; any screen reader; the live GitHub Pages site; installed-app behaviour on a phone.

| Command (from `tests/`) | Result | Skips | Failures |
|---|---|---|---|
| `CMR_URL=file://…/index.html node suite2.js chromium` | 215 run | 0 | 0 |
| `node owner_cases.js` | 23 owner cases recorded (screen and copy) in `results/owner-cases-rc4.json` | 0 | n/a (record only) |
| `node sw_offline.js` (localhost) | Service worker active; cache `cmr-ref-df1f2551d3` holds the page, manifest, icons and notices; page and notices load with the network off | 0 | 0 |
| `node aorta_sweep.js ../src/index.html` | 580 cases | 0 | 0 |
| `python3 aorta_transcription.py ../src/index.html <SCMR text>` | 132 values | "All" rows not compared | 0 mismatches |
| `node scan_gate.js` (real OCR via localhost) | Before Apply: empty. After Apply: 1.92/182/74/128. Population not applied | 0 | 0 |
| `node axe.js` (axe-core 4.10.2; 5 pages × 2 themes) | No violations. This is not a compliance claim | — | 0 |
| `node axe_extra_rc4.js` (Check-inputs alert, iron with liver LIC, ECV/T1 fallback, AR, AS; 2 themes) | No violations after the iron table fix (first run: `scrollable-region-focusable` on the iron table) | — | 0 |
| `node suite_original.js` | 77 run: 25 pass, 52 fail; identical pass/fail set to rc3, all classified in `TEST_DISPOSITION.md` | 0 | 52 (expected) |

### rc4 test changes
- **Replaced (adaptive precision → classify on the displayed value, P2):** PREC-LVEF (52.96 → 53.0, Within), PREC-AR (31.96 → 32.0, ≥32%), PREC-AS (4.96 → 5.0, Very severe), PREC-RVLV (1.2696 → 1.27, ≥1.27), PREC-TR (39.96 → 40.0, High risk), PREC-AO / PREC-AO2 (z 2.04 → +2.0 Within; 2.06 → +2.1 Above), PREC-COPY, ROUND-2dp → ROUND-1dp and ROUND-1dp-up.
- **Inputs moved off the new rounding boundary** (same cut-off, value now on the intended side after rounding): RV/LV 1.269 → 1.264 (plus 1.265 above), RACI 0.619 → 0.614 (two tests), forward SV ÷ RVESV 0.571 → 0.575, AS Vmax 3.99 → 3.94, PS Vmax 4.01 → 4.05, AR LVEF adds 55.04 (→ 55.0, C2).
- **Updated wording:** HF ×4 (ESC 2026 <50%, plus 49.96 → 50.0 no label), Khan (adds 51.4/51.5, 62.4/62.5, 73.4/73.5), AR RF 32, AS MG (39.94/39.95/40), AS SVi "35 to <45", ECV-hand (compared with all Table 90 sets), COPY-aorta.
- **Removed:** IRON-liver-withheld. **Rewritten:** COPY-liver (calculated LIC).
- **New:** LIC ×6 (1.5 T normal/mild/moderate/severe; 3 T T2* and R2*, preliminary label), LIC-sources, T1-allsets, T1-seq, T1-allsets-3T, ECV-seq, P7-highlight, P7-highlight-PR, KHAN-int-note, AR-wording, AS-MG-note, COPY-rounded.
- Liver iron expectations were typed from Wood 2005 Eq 2 (owner-confirmed), Storey 2007 and the Columbia calculator bands, not computed with app code. T1 expectations were typed from SCMR 2025 Table 89.

## Earlier candidate (rc3) for reference
rc3 tests added: XU-both, WANG-pop, TR-wording, KANY-wording, NO-UNVERIFIED, ABOUT-notices. Six existing boundary
tests were updated to the new evidence-based wording (HF ×3, ARVC strain, AR RF 32, AS SVi, AS ECV).

### Screen, copy and report agreement
Checked by COPY, COPY-stale, PREC-COPY, LR-copy, LECV-label, HCT-fraction, HCT-switch, HCT-report, COPY-iron15,
COPY-iron3, COPY-liver, COPY-aorta, COPY-checkinputs and WANG-pop, and by the screen/copy pairs in the owner-case record.
Fixed in rc2 after this check exposed them: acronyms lowercased in copied text; iron and aortic copies missing the
measured T2*/diameter; the "Check inputs" note missing from copies.

### Withheld features stay withheld
KANG-general, LA-simpson-noTier, RVEF-gen-30.0, RVEF-tof-30.0, pr-calc TOF RVEDVi, sten-ms PHT, sten-ps 4.0, RA
area, as-calc AVA 1.01 (no grey zone), ECV-hand (no generic tier), IRON-liver-withheld, COPY-liver, PEDS-LV,
PEDS-LA, PEDS-AO-12/19.9, AO-above-oldest, NOSEX: all pass.

### Accessibility (rc2)
The defect: each home-list row was a `div role="button"` that contained the favourite `<button>` (axe
`nested-interactive`, WCAG 2.2 SC 4.1.2 Name, Role, Value). Children of a button role are presentational, so
assistive technology could merge the favourite into the row's name ("… Add to favorites, button") or skip it.
It affected screen-reader users, especially iOS VoiceOver swipe navigation. Opening calculators still worked by
keyboard and screen reader. Only the favourite toggle (not essential) was affected, so it did not block the pilot.
Fixed: the row is now a real item `<button>` plus a sibling favourite `<button aria-pressed>` named
"Favorite: <item>", with focus kept after toggling. Test A11Y-home checks the structure, keyboard toggle, focus
and opening. axe now reports no violations. **This is not a compliance claim:** only automated checks were run,
with no real screen-reader session.

### What "580/0" means

The aortic sweep builds 580 inputs from the app's own AO table: every aortic level × sex × age group × absolute/indexed, each at
z = 0, ±2 and ±2.5, plus age edge cases (19, 19.9, 20, 29.9, 30, 79.9, 80, 95 for the sinus; group edges for
the annulus and the MESA ascending aorta). It then checks that the z-score and the status pill are computed and
rounded consistently (rc4: diameter and z rounded to display precision before classification; unavailable states; exact ±2 boundaries). It tests the software, not
the data: because the inputs come from the app's table, a transcription error would not show up here. The data
are checked separately by `aorta_transcription.py`, which compares the app's table against the SCMR 2025 text of
Tables 63, 65 and 67 (132 values, 0 mismatches). The "All" rows are not compared.

## Population and precision re-check (Step 4)

- **Under 18 (chamber datasets):** the SCMR 2025 adult chamber reference values come from adults (18 years and older). The app now labels the group "Under 18 y" and shows "Reference interpretation unavailable under 18 y". This was checked on screen and in copied text (PEDS-LV, PEDS-LA).
- **Aorta under 20:** the SCMR 2025 aortic age groups start at 20–29. Below 20 the app shows no z-score or status. Above the oldest group, or outside 45–84 for the MESA ascending aorta, it shows "unavailable" (PEDS-AO-12, PEDS-AO-19.9, AO-above-oldest).
- **Precision (rc4, owner decision P2):** values are shown to one decimal (two for ratios, RACI and valve areas). The rounded value is what is displayed, copied and classified, so 52.96 shows as 53.0 and is graded as 53.0. The rc1–rc3 adaptive extra decimals were removed.

## Verification pass against sources (Step 6)

This was a second pass by the same reviewer (Claude), using the primary sources as the authority. **It is not
independent human review.** It covered:

- the four evidence gaps (ACC/AHA 2020 full text Tables 13 and 15; Storey 2007 abstract; Wood 2005 primary not obtainable at the time, so its output was withheld until rc4, when the owner confirmed the equation);
- publication status of every 2026 source cited (PubMed records listed in EVIDENCE.md);
- the aortic tables, by script, against the SCMR text.

Boundary expectations in suite2 were typed from the sources, not computed with app code.

## Layer 3: clinical review (NOT done)

No CMR clinician has reviewed representative cases or the interpretation choices. `PROPOSED_VALIDATION_CASES.md`
and `DEVICE_CHECKLIST.md` are prepared for the owner. Decisions Q1–Q5 in `ADJUDICATION.md` are blank.

Passing these tests shows that the app matches the sources as transcribed. It does not show that the app is
clinically validated or that the sources fit a given patient.
