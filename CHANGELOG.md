# Changelog

## 2026.12-eval23 (build cmr-ref-b3c80ca4b8; deployed 29 Dec 2026 01:21 UTC at 8b6d0c6; rollback point 6554a9d = eval22)
Fixes from the eval22 recheck audit (28 Dec 2026). Reproduced on eval22 first; new tests fail on eval22 and pass here.
- Correcting a scanned BSA recalculates volumes that were derived from indexed values, in the review (70 mL/m² × 1.6 = 112 mL) and later on the calculator page; a value the user typed is never changed.
- Any entered value, including an aortic age on its own, now counts as an existing case, so a scan offers "Apply as new patient".
- Clear page on LV also clears the LV EDV copies on the RV and LA pages.
- The scanner reads BSA only from a BSA line ("BSA", "Body surface area"), not from "LV EDV/BSA".
- ECV input warnings are kept in report text and copies.
- Copied reports name any page left out because of out-of-range values.
- Checks (Chromium): suite2 314/0 (5 new in eval23.js), scan_bsa 6/0, scan_mix 3/0, scan_race 3/0, sw_scope 2/0, sweep 80/0, scan_flow 5/5, OCR under CSP clean, http_console clean, sw_offline pass, sw_update eval22 → eval23 pass, axe no violations, fuzz clean.

## 2026.12-eval22 (build cmr-ref-b14d593123; deployed 29 Dec 2026 00:57 UTC at 2a9cef0; rollback point e99d1b9 = eval21)
Fixes from the eval21 recheck audit (28 Dec 2026). Reproduced on eval21 first; new tests fail on eval21 and pass here.
- AS table: CMR severity bands are the ACC/AHA 2020 bands adopted for phase contrast (Vmax 2.0–2.9 / 3.0–3.9 / ≥4; MG <20 / 20–39 / ≥40). The Kany 2025 MRI threshold (>1.65 m/s, >4.9 mmHg) is listed separately as a proposed lower limit for detecting mild AS.
- Scan into a case that already has values: the review offers "Apply as new patient (clears current values)" as the primary action and "Add to current patient" as the alternative, and says when the image mentions a different sex.
- Height or weight outside 90–230 cm / 15–300 kg (35–90 in / 35–660 lb) gives no BSA and a message.
- Scanned reports with two different BSA values (or BSA outside 0.5–3.5) hold the BSA, and indexed values are not converted with it.
- LV EDV sync to the RV and LA pages survives deleting and retyping; an LV EDV typed on the RV or LA page is kept.
- Indexed values keep their units (mL/m², g/m²) in the report and copies.
- "Check inputs" warnings show on the report screen and are kept in "Abnormal only" copies even when no value is abnormal.
- Checks (Chromium): suite2 309/0 (9 new in eval22.js), scan_mix 3/0, scan_race 3/0, sw_scope 2/0, sweep 80/0, scan_flow 5/5, OCR under CSP clean, http_console clean, sw_offline pass, sw_update eval21 → eval22 pass, axe no violations, fuzz clean.

## 2026.12-eval21 (build cmr-ref-8d97bb584d; deployed 29 Dec 2026 00:04 UTC at 1cb12a9; rollback point 3baf3ff = eval20)
Fixes from an independent functional audit of eval20 (28 Dec 2026). Each bug was reproduced on eval20 before fixing; tests fail on eval20 and pass here.
- Critical: values outside the plausible range are now held back from the Report and Copy all, as on the page (all seven modules); the report lists the held pages with links.
- Critical: a cancelled scan that finishes later can no longer fill the next scan's review (scan results are tied to the scan that started them).
- Clearing height or weight removes the BSA they produced (a typed BSA is kept).
- Editing LV EDV on the LV page updates the LV EDV copy on the RV and LA pages when that copy still held the old value.
- Copy all keeps an abnormal absolute volume even when its indexed value is normal.
- The "Compared with" line no longer carries the context-button attribute (could not reproduce a visible effect; hardened).
- Service worker: never caches error responses; deletes only its own old caches (cmr-ref-*), not other apps' caches on the same origin.
- Wording: AR and MR CMR bands labelled outcome-derived risk thresholds, not consensus severity definitions; AS mild limits shown as ">1.65 to <4" and ">4.9 to <40 (proposed)"; LA emptying fraction "<30% before repair: more events after repair"; TR note names the populations behind each band.
- Checks (Chromium): suite2 300/0 (13 new in eval21.js), scan_race 3/0, sw_scope 2/0 (both fail on eval20), sweep 80/0, scan_flow 5/5, OCR under CSP clean, http_console clean, sw_offline pass, sw_update eval20 → eval21 pass, axe no violations, fuzz clean.

## 2026.12-eval20 (build cmr-ref-71438be834; deployed 28 Dec 2026 23:26 UTC at b0c4d87; rollback point dabceb4 = eval19)
Owner request: make the valve pages concise.
- Each CMR cutoff row now shows only the cutoffs and author-year citations; the source paragraphs under each row are removed. Supporting markers are one line each (threshold, population in brackets, citations). Each page ends with a numbered reference list with DOI links; tapping a citation scrolls to it. The "Measuring on CMR" card is dropped. Thresholds are unchanged.
- Added DOIs found in PubMed for Kany 2025, Debl 2005, Malahfji 2020, Margonato 2026, Zhang 2025, Zhang 2026 (RACI), Bombace 2025, Villar-Calle 2025, Constant Dit Beaufils 2021, Geva 2018, Martinez 1992, Vermes 2022 and SCMR 2025.
- Checks (Chromium): suite2 287/0 (9 new: every citation resolves to a reference with a DOI; no source paragraphs; tapping keeps the page address), sweep 80/0, scan_flow 5/5, OCR under CSP clean, http_console clean, sw_offline pass, sw_update eval19 → eval20 pass, axe no violations, fuzz clean.

## 2026.12-eval19 (build cmr-ref-f8b84f1313; deployed 28 Dec 2026 23:07 UTC at 186fe53; rollback point 0896e77 = eval18)
Owner request (28 Dec 2026): replace the valve calculators with cutoff tables, CMR first, echo alongside, "No CMR grading" where none exists.
- Each valve page (aortic, mitral, tricuspid, pulmonic) now opens on a Cutoffs tab with the same two-row layout (Cutoffs | Evidence, then Regurgitation | Stenosis). Every lesion page shows: CMR cutoffs (mild / moderate / severe, with the source under each row), outcome-linked CMR markers with the population they were derived in, echo cutoffs for comparison, and how to measure on CMR with echo source DOIs.
- CMR thresholds and sources are exactly those the eval18 calculators used (no threshold added, changed or dropped).
- Echo values checked against the source documents: ACC/AHA 2020 Tables 13 (AS), 15 (AR), 16 (MS), 17 (primary MR), 18 (secondary MR), 20 (TR); ASE 2017 (mild/moderate split for MR and TR; PR Table 16); EAE/ASE 2009 Tables 9–11 (MS gradient, TS, PS); Hahn & Zamorano 2017 (TR massive and torrential, labelled a proposal).
- Removed: valve calculator inputs and code, the valve sections of the Report tab, valve flow fields in report scanning (aortic and pulmonary flows, LV/RV SV, LVEF, valve area, gradients, conduit), the "Use values from the LV/RV pages" button and the old "Valve disease grading" (Table 57) page, which the new tables supersede. Old links and saved favourites (ar-calc, sten-calc, valves …) redirect to the new pages.
- Checks (Chromium): suite2 278/0 (eval19.js adds 75 table, marker, layout, legacy-link, report and scan checks; valve-calculator tests retired), sweep 80/0, scan_flow 5/5 (2 valve-field checks retired), OCR under CSP clean, http_console clean, sw_offline pass, sw_update eval18 → eval19 pass, axe no violations (incl. 4 cutoff pages light/dark, 390 and 1600 px), fuzz clean. The original pre-remediation suite is retired: its valve section requires calculator inputs.

## 2026.12-eval18 (build cmr-ref-04917c7d3c; deployed 28 Dec 2026 22:27 UTC at ce9e80d; rollback point 657fd74 = eval17)
End-to-end review (technical, scientific, CMR-reader, aesthetic). All existing include/exclude decisions kept.
- Wording: out-of-population grades now say "Applied outside the population it was derived in (…)"; the "at the owner's request" phrase is removed from public text. "Grading (draft)" section renamed "Grading thresholds and sources". Kang band labels made exact ("mild >90 to <130", "moderate 150 to <200").
- New outcome or quantification references (abstracts checked in PubMed):
  - TR: liver ECV tertiles 32.5% / 41.3% (Villar-Calle 2026, n=234, doi 10.1161/CIRCIMAGING.125.018988); RV free-wall longitudinal strain magnitude ≤16% vs >16% (Romano 2021, n=544 severe functional TR, doi 10.1016/j.jcmg.2021.02.009). Seo 2023 (TRF, continuous HR) and Park 2016 (RVEF, continuous HR) added to evidence only; no threshold invented.
  - MR: expected LVEDV fall after correction = RVol ÷ LVEF (Uretsky 2020, doi 10.1016/j.amjcard.2020.02.045), shown as an estimate, not a grade.
  - AR: "After TAVI" option; RF <14% vs ≥14% for paravalvular AR (Salaun 2016, doi 10.1093/ehjci/jev177; agreement with echo, not outcome); RVol not graded after TAVI; native-AR LV grades labelled "derived in native AR". Merten 2013 added.
  - AS: LGE outcome HRs (Dweck 2011, doi 10.1016/j.jacc.2011.03.064; Barone-Rochette 2014, doi 10.1016/j.jacc.2014.02.612); post-AVR ECV note (Treibel 2018, doi 10.1016/j.jacc.2017.12.035).
- Usability: valve calculators offer "Use values from the LV/RV pages" (fills only empty, visible fields; nothing stored).
- Wide screens (≥1500 px): results sit in a sticky column beside the inputs. Below 1500 px the layout is unchanged.
- Hardening and sharing: Content-Security-Policy and no-referrer meta (OCR verified under it); Open Graph / Twitter preview with og-image.png; manifest id, lang, categories and orientation "any" (iPad landscape); noscript message.
- Checks (Chromium): suite2 319/0 (21 added in tests/eval18.js; 5 label checks updated), sweep 119/0, scan_flow 7/7, OCR under CSP clean (tests/csp_ocr.js), http_console clean with no external requests, sw_offline pass, sw_update eval17 → eval18 pass, aorta_sweep no mismatch, axe 20 states plus 1600/1920/390 wide-layout states no violations, fuzz 18 pages clean, original suite 26/51 unchanged.

## 2026.12-eval17 (build cmr-ref-56cd39dc15)
- Valve references from Mehmood et al., EHJ Valvular Struct Heart Dis 2026 (doi 10.1093/ehjvshd/xwag095), checked against PubMed (owner request):
  - AR: Bali 2026 meta-analysis (RF >33%, pooled HR 4.12; doi 10.1093/ehjci/jeaf349) and Harris 2017 (RVol >50 mL, n=29 AR; doi 10.1016/j.amjcard.2016.12.017) added as supporting references; grading unchanged (RF ≥32%, Polte RVol).
  - AR indirect method note: pulmonary forward flow equals net flow only without PR; net aortic minus net pulmonary flow does not quantify AR.
  - Repaired TOF (previously withheld): RVEDVi ≥160 (Oosterhof 2007; doi 10.1161/CIRCULATIONAHA.106.659664) and RVESVi <80 / 80–95 / >95 (Bokma 2016; doi 10.1093/eurheartj/ehv550; with Bokma 2023) graded in the PR calculator and in RV volumes (TOF context; labelled "derived in repaired TOF" elsewhere). Geva composite listed for reference only.
  - Evidence lists: Bali 2026, Harris 2017, Mehmood 2026 (aortic); Oosterhof 2007, Bokma 2016 (RV).
- Checks: suite2 298/0 (14 added in tests/eval17.js; 3 TOF tests updated from "withheld"), sweep 119/0, scan_flow 7/7, http_console clean, sw_offline and sw_update (eval16 → eval17) pass, axe 20 states no violations, original suite 26/51 unchanged (Chromium).

## 2026.12-eval16 (build cmr-ref-74ea9330b5)
- Home "Calculators" section redesigned as a compact tile card (owner request): three labelled rows (Chambers, Valves, Tissue and aorta) of short tiles (LV, RV, LA, RA; AV, MV, TV, PV; T1, T2*, Ao) with full names as accessible labels; tiles then made smaller (44 px minimum tap height kept). Rest of Home unchanged. Checks: suite2 284/0, sweep 119/0 (incl. 150% zoom), scan_flow 7/7, http_console clean, sw_offline and sw_update (eval15 → eval16) pass, axe 20 states no violations (Chromium).

## 2026.12-eval15 (build cmr-ref-c89a211362)
- Interface change from eval14 reverted at the owner's request (Home calculator list, valve tab rows and footer back to eval13 layout); the concise disclaimer is kept. App is identical to commit 5e6da9a apart from the version string. Checks: suite2 284/0, sweep 119/0, scan_flow 7/7, http_console clean, sw_offline and sw_update (eval14 → eval15) pass, axe 20 states no violations (Chromium).

## 2026.12-eval14 (build cmr-ref-40997d10bd; deployed 13 Dec 2026 16:40 UTC at ff550d0; rollback point 812753e = eval13)
- Less redundant navigation (owner request): valve pages have one tab row (Regurgitation | Stenosis | Evidence) instead of Calculate|Evidence plus a lesion row; Home lists each calculator once and puts the remaining pages under "Reference tables" (the duplicate "All pages by structure" list is removed; Search still finds every page); the two footer disclaimer lines are merged into one.
- About/disclaimer shortened to four short paragraphs (owner request); attribution and licence text unchanged. Version label now "evaluation release"; the disclaimer still says it is not fully validated. Checks: suite2 284/0, sweep 119/0, http_console clean, sw_offline and sw_update pass, axe 20 states no violations (Chromium).

## 2026.12-eval13 (code commit adbe462; build cmr-ref-3bdebbd131)
- Third-review fixes: New patient discards a pending scan review; import holds wrong units and conflicting values; AR/PR fractions above 100% and ECV outside 0–100% are withheld; copy reports real failure.

## 2026.12-eval12 (code commit fbc4c68; build cmr-ref-02656a3d75)
- Second-review fixes: import pairs numbers with their own units and holds ambiguous rows; scan review writes only on Apply; AR indirect field is pulmonary forward flow (RV SV no longer mapped there); zero regurgitation is a valid result; atrial helper volumes clear with their sources and are compared only with matching-method references.

## 2026.11-eval11 (code commit f224100; build cmr-ref-3e60dfb7e7)
- Reviewer fixes: TR 4D option removed (indirect only); copy keeps all result notes and adds a population statement for "derived in" grades; TR risk-table headings; 3 T liver iron labelled as an estimate; EVIDENCE.md header synced.

## 2026.11-eval10 (code commit 6758d45; build cmr-ref-3bba97dfde)
- Outcome-linked LV, RV and RA grades shown in every context, labelled "derived in <population>" when applied outside their derivation population (owner request). Kim 2026 RA longitudinal strain stays TR-only.

## 2026.11-eval9 (code commit fcc0781; build cmr-ref-5aab9a2028)
- Kang LV size grades shown in the LV General context, labelled "derived in DCM/ICM" with an out-of-population note (owner request).

## 2026.11-eval8 (code commit 2fc3c3e; build cmr-ref-53604bcd2e)
- Liver iron severity from Henninger et al, Eur Radiol 2020, Table 4 (none/insignificant/mild/moderate/moderate-severe/severe at 36/75/100/150/300 µmol/g), replacing the eval7 ESGAR/SAR bands.

## 2026.11-eval7 (code commit b2f0da4; build cmr-ref-aa70726aa2)
- Liver iron overload graded with the ESGAR/SAR 2023 guideline thresholds (Reeder et al, Radiology 2023): normal <1.8, borderline 1.8–3.2, mild 3.2–7.0, moderate 7.0–15.0, severe >15.0 mg/g. Guideline added to the iron page sources.

## 2026.11-eval6 (code commit f4eab49; build cmr-ref-f6b998433d)
- Owner confirmed grading on the displayed (rounded) value (P2); the eval5 rounding guard is not adopted, and the aorta now also grades its displayed value (P19 → +2.0, within ±2 SD). MIT License added for the project's own code.

## 2026.11-eval6 (code commit f4eab49; build cmr-ref-f6b998433d)
- No grade or marker is shown where rounding moves a value across a grading limit; the number is kept (screen, report, copy). Supersedes owner decision P2 Option A at boundaries; Khan whole-number bands (P9) unchanged. Public release review added (docs/PUBLIC_RELEASE_REVIEW.md).

## 2026.11-eval4 (code commit 8372877; build cmr-ref-e89599153d)
- Removed the "Under 18 y" population option from the chamber calculators and the Report page (no validated pediatric reference data); an "Adults only (18 y and older)" note is shown instead. No other change.

## 2026.11-eval3 (branch release/2026.11-eval3; code commit ce1bdf9; build cmr-ref-bc8b4440f1)
- Final evaluation release. Home grouped calculator index; carried population/BSA labelled as shared for this patient; example placeholders; notices header names the release; home chip wrapping fixed.
- Tests refreshed (suite2 219/0) and a full end-to-end sweep added (119/0); service-worker update check added. Package README rewritten.

## 2026.11-eval2 (interface update; code commit 65b4b94; build cmr-ref-cfb3425f0d)
- Presentation only, approved by the owner: calculator page order, key-first results, text status with icons, separate clinical-marker blocks, range bars on request, action bar, visible reference line, ECV context grouping, unified tabs, phone layout fixes, sticky result summary, accessibility names and target sizes. No clinical logic or wording changed. See docs/FINAL_RELEASE.md.

## 2026.11-eval1 (final evaluation release; branch remediation/audit-2026-11; code commit 466ac23; build cmr-ref-f576bb84fe)
- Functionality frozen at the owner's request; iterative audit ended. Not tested: the owner elected no further testing.
- Withheld (numbers kept): HF category label; liver iron severity bands; ECV/T1 summary across unmatched SCMR sets; aortic status where rounding crosses the limit. See docs/FINAL_RELEASE.md.
- Version: "2026.11-eval1 (evaluation release; validation incomplete)".

## 2026.11-rc4 (branch remediation/audit-2026-11; code commit 66b1c15; build cmr-ref-df1f2551d3)
Owner case-review decisions (OWNER_CHECKLIST §C2):
- P2 precision: one decimal (two for ratios and valve areas), rounded once; the displayed value is what is copied and graded, everywhere (chambers, valve calculators, aortic diameter and z, ECV/T1/T2). Adaptive extra decimals removed. Example: 52.96 → 53.0 · Within reference. Side effect: aortic case P19 (36.22 mm, z 2.04) now shows +2.0 · Within ±2 SD.
- P3 HF: LVEF <50% → "HFrEF range if clinical HF (LVEF <50%; ESC 2026)"; HFmrEF removed.
- P7 Check inputs: prominent alert at the top of the results; the fields involved are outlined and set `aria-invalid`.
- P9 Khan: graded on the whole-number LAVi (62.4 mild, 62.5 moderate); the source line says which value was graded.
- P10 AR RF ≥32%: "≥32%: associated with death or HF events", with the source; "not a severity grade" wording removed from the label, source line and valve table.
- P15 AS PC mean gradient ≥40: "Severe (≥40 mmHg)", ACC/AHA 2020 Table 13; note that PC-MRI can underestimate.
- P18 liver iron: concentration calculated (Wood 2005, 1.5 T; 3 T via Storey 2007, labelled preliminary), in mg/g and µmol/g, with severity bands as shown on the Columbia T2* calculator.
- P23 ECV/T1: with no center range and no sequence chosen, compared with every SCMR 2025 Table 90/89 set at the field strength ("Within k of n"), labelled not sequence-matched with a center range preferred. New optional native T1 sequence selector (Table 89).
- Iron results table scroll region focusable (axe). Mild wording: "35 to <45" style bands where values now carry one decimal.
- Tests: suite2 215 (see VALIDATION.md for replaced, moved and new tests); axe_extra_rc4.js; aorta sweep compares z with the displayed diameter.

## 2026.11-rc3 (branch remediation/audit-2026-11; code commit 442a377; build cmr-ref-c9f86960bf)
- Evidence: 30 abstract-dependent markers (17 class 1, 13 class 2) plus 8 removed secondary claims (MARKER_INVENTORY.md). Labels narrowed to their source population or endpoint where needed: HF categories (clinical HF), AR LVESVi and AR RF ≥32% (prognostic "High risk", not "Severe"), Hinojar (severe TR), Xu ARVC (both thresholds; LV-involvement caveat), secondary MR (LVEF <50%), effective RVEF, forward SV ÷ RVESV, Kany ("below the mild-AS limit"), Thornton, Kwak, Geva, RACI. Unverified secondary claims removed.
- Licensing: THIRD_PARTY_NOTICES.txt (tesseract.js stack, compiled libraries, English model, fonts) shipped and cached offline. About adds the CC BY 4.0 attribution for the SCMR values, the font OFL text, and the notices pointer (LICENSING.md).
- Version wording is deployment-neutral: "release candidate: evaluation use; validation incomplete". Corrected the About sentence that said inputs are not checked.
- Tests: 190 revised (6 new, 6 updated), plus sw_offline.js. The original suite has 25 pass / 52 fail (AR-32 now superseded).

## 2026.11-rc2 (branch remediation/audit-2026-11, release candidate, not deployed; code commit c68d431)
- Liver ECV ≥32%: source verified in full text (Margonato 2025 Circulation, author postprint). The label now names the TR population and source method ("source method: 1.5 T MOLLI") on screen and in copied text. Other liver ECV papers checked and documented; the source was not replaced.
- TR evidence page: removed mild/moderate/severe wording attributed to Margonato 2025 (it reports hazard thresholds).
- Accessibility: home list rows are now an item button plus a separate, named favourite toggle (`aria-pressed`). This removes the nested interactive control (WCAG 4.1.2). Focus stays on the favourite after toggling.
- Hematocrit: must be a percentage from 15 to 65. The silent fraction conversion was removed. Out of range gives "ECV not calculated" on screen and in the report, and Copy is refused.
- Copied text: no longer lowercases acronyms (HF, TR, PAH…). Iron and aortic rows now include the measured T2*/R2* and diameter. The "Check inputs" note is carried into copied and report text.
- Tests: 184 revised (was 172), plus `owner_cases.js` (23 owner cases). APP_VERSION 2026.11-rc2; build cmr-ref-af44e7d671.

## 2026.11-rc1 (branch remediation/audit-2026-11, release candidate, not deployed)
- Evidence closure: AR LVEF ≤55% and AS mean gradient ≥40 verified in the ACC/AHA 2020 full text (Tables 15 and 13) and relabelled to match the source. Liver iron concentration withheld in the UI and copied text (Wood 2005 calibration not verifiable; Storey 2007 3 T conversion preliminary and not applied); liver T2* and R2* still shown.
- Population: the chamber "Under 20" group becomes "Under 18 y" (SCMR adult datasets are 18+). The aorta stays unavailable below 20 (youngest SCMR group is 20–29).
- Adaptive precision at every cut-off (SCMR limits, markers, valve tables, aorta z ±2, ECV/T1/T2), so the shown value never contradicts its label on screen or in copied text. Replaces the earlier "near cut-off" note.
- Evidence card citation corrected (Zhang RS, JACC Cardiovasc Imaging 2026;19:810–21).
- APP_VERSION 2026.11-rc1; build cmr-ref-f34dd26b4a.
- Docs: decision sheet, 77-test disposition, device checklist, proposed synthetic cases, pilot release notes, merge/deploy/rollback steps; aortic transcription check script.

## 2026.11-r1 (branch remediation/audit-2026-11, not released)
- Reference population must be chosen (Adult male / Adult female / Under 20). No silent male default.
- Results show the reference comparison (within/above/below SCMR limits) separately from clinical markers, each
  marker with its source and population. The active reference context is shown beside the results.
- Under 20 years, outside the studied aortic age groups, or with no reference: explicit "interpretation
  unavailable" state; values are still calculated.
- Withheld: LV size grades outside DCM/ICM, supranormal LVEF, LV mass borderline band, general RVEF tiers,
  RV/LV mild/moderate, Simpson LA tiers, RA SD tiers, RA area bands, repaired-TOF thresholds, Geva criteria,
  AS grey zone, ECV "amyloid" flag, generic ECV tiers, MS PHT/gradient grades, PS moderate band, liver iron label.
- Fixed: RV/LV ratio no longer presented as SCMR; RACI uses RA end-diastolic volume; AS AVA ≤1.0 operator;
  Kim RA strain <6.6 operator; Khan LA grades use the authors' boundaries; AR LGE citation; TR fraction relabelled
  as risk strata; cardiac T2* requires 1.5 T / 3 T and uses Table 100 cut-offs for each.
- Copy and report include population, method, age group, table, center ranges and app/data version.
- One-decimal display, with a note when a value sits on a cut-off after rounding.
- "Clear this page" vs "New patient" made explicit. Scan values are applied only after the user presses Apply;
  detected sex is never applied.
- Center ranges: invalid min/max reported. Version shown in About. aria-pressed on toggle buttons.

## 2026.11 (main, commit 0af7de5) — audited baseline
