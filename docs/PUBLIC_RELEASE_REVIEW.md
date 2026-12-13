# Public release review: 2026.12-eval13 (28 Nov 2026)

**Decision:** ready for public professional evaluation as an educational reference, provided the owner accepts the
open regulatory question below. Not validated for independent clinical decision-making.

## Coverage inventory (every module was exercised in a browser; see VALIDATION.md for results)
| Area | Pages | What was exercised |
|---|---|---|
| Chambers | LV, RV, LA, RA volumes; LV diameters; LV wall thickness | population (adult male/female), age group, contouring method, clinical context, BSA and height/weight, every input, boundaries, invalid and missing values, Kang/Khan markers, z-scores, copy, clear, new patient |
| Valves | aortic (AR, AS), mitral (MR, MS), tricuspid (TR, TS), pulmonic (PR, PS) calculators; valve grading table; evidence pages | every flow method and selector option, every grade boundary in the test suite, check-inputs alerts, copy |
| Mapping | T1/T2/ECV calculator; T1 and T2* reference tables | field strength, SCMR Table 89/90 sets, center ranges (save, apply, clear), unmatched state, hematocrit validation |
| Iron | cardiac and liver T2*/R2* | 1.5 T / 3 T, cardiac grades, liver concentration and Henninger 2020 categories (every band edge), copy |
| Aorta | z-score calculator; four reference tables | levels, sex, age < 20, BSA, grading at ±2 SD and 5th/95th on displayed values |
| App | home, search, favorites, recent, report (build, copy, scan), about, notices, install, offline, update | persistence, reset, stale-copy and stale-summary checks, keyboard order, viewports, themes |

## Clinical and evidence integrity (checked in this release)
- Reference comparisons ("Within/Above/Below reference", SCMR 2025) and clinical markers ("Clinical marker" blocks, each with its source and population) are separate on screen and in copied text.
- Prognostic thresholds name what they predict and their source (e.g. AR RF "≥32%: associated with death or HF events", Hashimoto 2022); none is labelled as a severity grade.
- Third external review (13 Dec 2026): New patient/scan reset, import unit and conflict checks, impossible fractions/ECV withheld and honest copy feedback fixed in eval13.
- Second external review (13 Dec 2026): import unit pairing, staged scan review, AR forward-flow mapping, zero regurgitation and atrial helper provenance/method binding fixed in eval12.
- External review (12 Dec 2026): TR 4D option removed, copy caveats, TR risk headings and the 3 T iron label fixed in eval11. The reviewer's objection to cross-population grades was considered and not adopted (owner decision); labels and the copy statement remain.
- All outcome-linked chamber grades (LV, RV, RA) are shown in every context, labelled "derived in <population>" where applied outside their derivation population (owner decision, 30 Nov 2026). This extrapolates disease-specific thresholds; users must read the label.
- Adult references only: the "Under 18 y" option was removed in eval4; aortic z-scores are withheld below age 20.
- Unmatched mapping: ECV and native T1 are "Not interpreted" without a sequence-matched SCMR set or a center range.
- Rounding: grades follow the displayed (rounded) value by the owner's explicit decision (P2, confirmed 28 Nov 2026), including the aorta; displayed value and grade always agree. This is an owner clinical decision, not a requirement of the sources.
- Withheld interpretations remain withheld (tests assert the withheld wording): HF category, generic ECV tiers and the others listed in the release notes.
- Evidence basis: docs/EVIDENCE.md and docs/MARKER_INVENTORY.md. No new evidence discrepancy was found in this pass; expected results in the tests were typed from the sources, not computed with the app.

## Data flows and privacy (verified by source inspection and by recording network requests)
- No analytics, cookies, accounts or server. Over http with the service worker active, loading every page made **no cross-origin request** (`tests/http_console.js`). Fonts and the OCR engine are bundled.
- Browser storage (this device only): favorites, recent tool names, open home sections, range-bar preference, tips/install dismissals, and center reference ranges. No measurements or patient data are stored; entered values live in memory until New patient or reload.
- Report scan: the image is processed on the device by the bundled OCR; nothing is uploaded. Values are applied only after the user taps Apply.
- Copy result places text on the clipboard; it contains measurements, labels, sources and the version, no identifiers unless the user typed them.
- Repository: no secrets or keys found; no patient images or data files (only app icons).

## Licensing and attribution
- SCMR 2025 reference values: CC BY 4.0, verified on the article's version-of-record and publisher page; attribution and change notice in About (docs/LICENSING.md).
- Bundled code and fonts: tesseract.js and OCR model (Apache-2.0), fonts (SIL OFL 1.1); full texts in THIRD_PARTY_NOTICES.txt and About.
- Other thresholds are cited numerical facts with sources; no third-party table other than SCMR 2025 is reproduced. Liver categories are from Henninger et al, Eur Radiol 2020, Table 4 (CC BY 4.0, cited in the app); the Columbia calculator's bands are not used.
- The app's own code and text: MIT License (`LICENSE`, added 28 Nov 2026), with a scope note excluding third-party material.

## Questions for qualified advice (not resolved here)
- **Regulatory status.** The app calculates values and shows thresholds for professionals who can review the basis of each output. Whether it is a medical device or exempt clinical decision support (for example under the FDA's CDS criteria, or EU MDR/UK rules for software) needs qualified regulatory advice. No compliance or exemption is claimed.
- **Liability and terms of use** for a public clinical reference: the app states it is educational and not medical advice; whether a formal terms-of-use or institutional review is needed is a legal question.
- **Institutional policy:** being built by a fellow, check whether the training institution or future employer has rules on publishing clinical tools.

## Maintenance and feedback
- Owner and maintainer: Aamer Ubaid (contact in About). Feedback: docs/FEEDBACK_TEMPLATE.md (asks for no identifiers).
- Version is shown in About and in every copied result. Deploy and rollback: docs/RELEASE_CHECKLIST.md.
