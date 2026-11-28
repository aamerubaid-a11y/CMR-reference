# CMR Reference 2026.11-eval5: release notes

**Intended use:** an educational reference for physicians and cardiovascular imaging professionals who interpret CMR. It calculates values from measurements the user enters, compares them with published adult reference ranges, and shows published outcome thresholds with their source and study population. It does not interpret images, does not make a diagnosis or treatment recommendation, and is not intended for patients.

**Status:** evaluation release for professional evaluation and feedback. Validation is incomplete.
It is not clinically validated, certified or approved for independent clinical reliance, and it is not a medical
device. Every result names its source; check it before using it in a report.

**Identifiers:** branch `release/2026.11-eval5`, application commit `36cf5e0`, service-worker cache
`cmr-ref-9260a838b1`, version shown in About and copied text `2026.11-eval5 (evaluation release; validation incomplete)`.
Live on GitHub Pages now: 2026.11-eval4 (`main` at d5aa571, cache `cmr-ref-e89599153d`, deployed 28 Nov 2026 13:58 UTC). eval5 is not deployed.

## What it does
- Chamber calculators (LV, RV, LA, RA): volumes, EF, mass and indexed values against SCMR 2025 reference ranges by
  sex, age group and contouring method; a reference population (adult male or adult female) must be chosen; adults only, no pediatric references.
- Valve calculators (aortic, mitral, tricuspid, pulmonic regurgitation; aortic stenosis; mitral, pulmonic and
  tricuspid stenosis), each label naming its source study and population.
- Tissue: native T1, T2 and ECV (with SCMR sequence-matched sets or your center's ranges); cardiac and liver iron from T2*.
- Aortic size z-scores; reference tables; evidence pages; report builder; optional on-device report scan (HTTPS only).

## Changes in eval5
- Rounding guard described under Known limitations; no other application change. Earlier: eval4 removed the "Under 18 y" option; eval2/eval3 interface update.

## Interface changes since eval1
Calculator pages read context → inputs → results → actions → collapsed detail; key values first (EF, indexed
volumes); reference comparisons and clinical markers visually distinct; one action row (Copy result, Clear page,
New patient with a confirming second tap); grouped calculator index on Home; consistent Calculate | Evidence tabs;
phone layout fixes; result summary bar when results are off screen; accessibility names, states and 44 px targets.
No formula, threshold, reference value or clinical wording changed in eval2 or eval3.

## Known limitations
- **Withheld interpretations (numbers still shown):** heart-failure category for LVEF; liver iron severity bands;
  ECV and native T1 without a sequence-matched SCMR set or a center range; aortic status where rounding moves the
  value across ±2 SD or the 5th/95th percentile; supranormal LVEF, LV size grades outside DCM/ICM, repaired-TOF RV
  labels, echo-only tiers, generic ECV tiers and other items listed on each page's "Interpretations used" panel.
- **No grade where rounding crosses a limit (new in eval5).** Values are displayed to 1 decimal (2 for ratios). Where the displayed and the unrounded value fall on different sides of a grading limit, the row shows "Not graded: rounding moves this value across a grading limit" and keeps the number (e.g. EF 52.96 shows 53.0, not graded). Khan LA grades use whole numbers (owner decision P9).
- Many thresholds rest on single outcome studies in specific populations; several were verified from abstracts only
  (docs/EVIDENCE.md). 3 T liver iron uses a preliminary conversion and is labelled as such.
- Tested in Chromium only (desktop and phone/tablet emulation). Not tested on real iPhone/Android after eval1, in
  Safari/Firefox engines, or with screen readers beyond one earlier VoiceOver check. No independent clinical review.
- Pediatric reference values are not included.
- Center ranges, favorites and display preferences are stored only in the browser on that device.

## Package
`CMR-Reference-2026.11-eval5.zip` SHA-256 `b1752ea439972fcf9c711ad44de7727503027d8706d174fb62c9e7221fd3a94e`; application files byte-identical to commit `36cf5e0`. The copy of these notes inside the ZIP predates this line.
