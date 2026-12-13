# CMR Reference 2026.12-eval13: release notes

**Intended use:** an educational reference for physicians and cardiovascular imaging professionals who interpret CMR. It calculates values from measurements the user enters, compares them with published adult reference ranges, and shows published outcome thresholds with their source and study population. It does not interpret images, does not make a diagnosis or treatment recommendation, and is not intended for patients.

**Status:** evaluation release for professional evaluation and feedback. Validation is incomplete.
It is not clinically validated, certified or approved for independent clinical reliance, and it is not a medical
device. Every result names its source; check it before using it in a report.

**Identifiers:** branch `release/2026.12-eval13`, application commit `adbe462`, service-worker cache
`cmr-ref-3bdebbd131`, version shown in About and copied text `2026.12-eval13 (evaluation release; validation incomplete)`.
Live on GitHub Pages now: 2026.12-eval13 (`main` at b620f9f, cache `cmr-ref-3bdebbd131`, deployed 13 Dec 2026 15:52 UTC). Rollback point: b837aa9 (eval12, cache `cmr-ref-02656a3d75`).

## What it does
- Chamber calculators (LV, RV, LA, RA): volumes, EF, mass and indexed values against SCMR 2025 reference ranges by
  sex, age group and contouring method; a reference population (adult male or adult female) must be chosen; adults only, no pediatric references.
- Valve calculators (aortic, mitral, tricuspid, pulmonic regurgitation; aortic stenosis; mitral, pulmonic and
  tricuspid stenosis), each label naming its source study and population.
- Tissue: native T1, T2 and ECV (with SCMR sequence-matched sets or your center's ranges); cardiac and liver iron from T2*.
- Aortic size z-scores; reference tables; evidence pages; report builder; optional on-device report scan (HTTPS only).

## Changes in eval13 (third external review, 13 Dec 2026)
- **New patient** also discards a pending scan review, so an old review can no longer refill a cleared case on Apply.
- **Report import:** a value whose unit does not match the field (for example "LV EDV 240 mm", or an indexed mass in mL/m²) is unticked and flagged. When a report gives two different values for the same measurement, the row is unticked and lists both. Repeated identical values are accepted.
- **Impossible results withheld:** in AR and PR direct methods, a regurgitant volume larger than forward flow shows "Check inputs" with no fraction or grade (fractions above 100% are no longer computed). ECV outside 0–100% shows "Not calculated" with no reference comparison. With nothing valid on screen, Copy says "Nothing to copy yet".
- **Copy feedback:** when the clipboard is refused and the fallback copy also fails, the button says "Copy failed: select and copy the text manually", never "Copied".
- Still not verified: iOS/Safari, real-device OCR, real-device offline behaviour and real clipboard transfer (Chromium only here).

## Changes in eval12 (second external review, 13 Dec 2026)
- **Report import, units:** each number is paired with the unit written directly after it. "LV EDV 160 mL (80 mL/m²)" with BSA 2.0 now imports 160 mL (was 320); "LV mass 140 g (70 g/m²)" imports 140 g (was 280). A row whose unit cannot be read, or whose absolute and indexed values disagree with BSA by more than 5%, is unticked and flagged for confirmation.
- **Scan review:** ticking or unticking a row no longer writes anything. Values are written only on Apply; Cancel and unticked rows leave existing values untouched.
- **Field mapping:** imported RV stroke volume fills TR and PR only. Pulmonary forward flow fills the AR indirect field (now stored as pulmonary forward flow, not RV SV), TR and PR. Imported LV stroke volume also fills PR indirect.
- **Zero regurgitation:** equal flows give a 0.0% result with the lowest grade in AR (direct and indirect), MR, PR and TR. A negative result shows a "Check inputs" message. An imported regurgitant volume of 0 mL is kept.
- **Atrial area-length helper:** a volume the helper produced is cleared when its source areas and lengths are removed; manually typed volumes are not touched. Helper volumes are bound to their method: LA biplane compares only with the biplane references and RA single-plane (4ch) only with the single-plane references. Otherwise (for example LA single-plane, or biplane with Simpson selected) no reference comparison is shown and the page says why. The result context and copied text name the helper and its method.
- Not verified: iOS/Safari, real-device OCR and real-device offline behaviour (Chromium only here).

## Changes in eval11 (external reviewer comments, 12 Dec 2026)
- TR calculator: the "4D flow / direct" option is removed. It had no direct-flow calculation (the TR fraction was still RV stroke volume − pulmonary forward flow). TR is now indirect only, stated on the page.
- Copied results keep every result note (method and applicability caveats), not just "Check inputs" notes. When a copied grade is marked "derived in <population>", the copy adds: Grades marked "derived in" were studied only in that population.
- TR risk table: headings changed from Mild / Moderate / Severe to Lower / Intermediate / Higher risk, titled "Risk strata from outcome studies (not severity grades)".
- Liver iron at 3 T: the grade itself now says "estimate (preliminary 3 T conversion)", so it survives copying.
- EVIDENCE.md: header note listing what changed since rc4 (withheld, replaced and extended interpretations).
- Not changed (owner decision): outcome-linked grades remain shown outside their derivation populations, with the "derived in" label.

## Changes in eval10
- Every outcome-linked chamber grade now shows in every context of its calculator, at the owner's request. A grade shown outside the population it was derived in carries "· derived in <population>" on the label and an out-of-population note in its source. Own-population grades are listed first.
  - LV: Kang LVEDV/BSA grades (DCM/ICM), Hashimoto LVESV/BSA ≥45 (asymptomatic AR), Myerson LVEDV >246 mL (AR).
  - RV: Hinojar RVEF and RVEDV/BSA tiers (severe TR), Zhang RV/LV ratio ≥1.27 (TR), ASPIRE RVEF tiers (PAH), Altmayer ratio ≥2.30 (PH). Repaired-TOF's own thresholds stay withheld; borrowed grades appear alongside that note.
  - RA: Bredfelt RA volume >74 (pre-capillary PH; Simpson only), Zhang RACI ≥0.62 (functional TR), Guo reservoir strain tiers (PAH), Xu reservoir strain <23/<18.6 (ARVC).
  - LA: unchanged (Khan and MESA LACI were already shown in every context).
  - Not extended: Kim 2026 RA longitudinal strain <6.6% estimates RA pressure rather than an outcome, so it stays in the TR context. Nothing new was added from outside the app's existing verified evidence.

## Changes in eval9 (not deployed separately)
- LV calculator, General context: LVEDV/BSA also shows the Kang 2026 mild/moderate/severe dilation grades, each labelled "derived in DCM/ICM" (applied outside their derivation population at the owner's request). No general-population RV volume grades exist for CMR; RV is unchanged.

## Changes in eval8
- Liver iron severity now follows the proposed classification of Henninger et al, Eur Radiol 2020 (Table 4; CC BY 4.0): none <36 µmol/g, insignificant 36–<75, mild 75–<100, moderate 100–<150, moderate-severe 150–<300, severe ≥300; graded on the displayed whole µmol/g value. Replaces the eval7 ESGAR/SAR 2023 bands.

## Changes in eval7
- Liver iron overload is graded with the ESGAR/SAR 2023 guideline (Reeder et al, Radiology 2023; thresholds after St Pierre et al): normal <1.8 mg/g, borderline 1.8–3.2, mild 3.2–7.0, moderate 7.0–15.0, severe >15.0; graded on the displayed mg/g value, lower bound inclusive. 3 T values use the preliminary Storey conversion and stay labelled as such.

## Changes in eval6
- Grading on the displayed value confirmed by the owner (the eval5 "not graded at a limit" rule was not adopted); the aorta now grades its displayed diameter and z as well. MIT License added for the project's own code.
- Earlier: eval4 removed the "Under 18 y" option; eval2/eval3 interface update.

## Interface changes since eval1
Calculator pages read context → inputs → results → actions → collapsed detail; key values first (EF, indexed
volumes); reference comparisons and clinical markers visually distinct; one action row (Copy result, Clear page,
New patient with a confirming second tap); grouped calculator index on Home; consistent Calculate | Evidence tabs;
phone layout fixes; result summary bar when results are off screen; accessibility names, states and 44 px targets.
No formula, threshold, reference value or clinical wording changed in eval2 or eval3.

## Known limitations
- **Withheld interpretations (numbers still shown):** heart-failure category for LVEF;
  ECV and native T1 without a sequence-matched SCMR set or a center range; supranormal LVEF, repaired-TOF RV
  labels, echo-only tiers, generic ECV tiers and other items listed on each page's "Interpretations used" panel.
- **Grading uses the displayed (rounded) value** (owner decision P2, confirmed 28 Nov 2026). Values show 1 decimal (2 for ratios); grades and markers follow the displayed number, so the number and its label never disagree (e.g. EF 52.96 shows 53.0, within reference). Khan LA grades use whole numbers (P9). The aorta follows the same rule.
- Many thresholds rest on single outcome studies in specific populations; several were verified from abstracts only
  (docs/EVIDENCE.md). 3 T liver iron uses a preliminary conversion and is labelled as such.
- Tested in Chromium only (desktop and phone/tablet emulation). Not tested on real iPhone/Android after eval1, in
  Safari/Firefox engines, or with screen readers beyond one earlier VoiceOver check. No independent clinical review.
- Pediatric reference values are not included.
- Center ranges, favorites and display preferences are stored only in the browser on that device.

## Package
`CMR-Reference-2026.12-eval13.zip` SHA-256 `db3c4c86108aea04e10af3ecbaddf2505d1ad0ba6192faba30da9f2ca94b1a41`; application files byte-identical to commit `adbe462`. The copy of these notes inside the ZIP predates this line.
