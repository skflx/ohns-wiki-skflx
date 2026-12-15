---
title: "Phenotype-guided biologic selection in AERD prioritizes dupilumab for sinonasal disease and tezepelumab or dupilumab for biologic failure"
tags:
  - rhinology
  - aerd
  - biologics
  - phenotype-algorithm
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
sources:
  - "Priessnitz et al., Clin Transl Allergy 2026;16:e70212"
  - "De Corso et al., Lancet Respir Med 2025 (EVEREST, PMID 41033334)"
  - "Wangberg et al., J Allergy Clin Immunol Pract 2022 (PMID 34597850)"
aliases:
  - "AERD Biologic Selection Algorithm"
  - "EVEREST Trial Dupilumab vs Omalizumab"
  - "Biologic Persistence in AERD"
---

# Phenotype-guided biologic selection in AERD prioritizes dupilumab for sinonasal disease and tezepelumab or dupilumab for biologic failure

## Active Recall

> [!question]- According to the Priessnitz 2026 phenotype framework, which biologic is matched to each dominant AERD clinical phenotype?
> *Answer / Clinical Rationale*: **Severe CRSwNP** → **dupilumab**; **allergic/IgE-mediated asthma** → **omalizumab**; **severe eosinophilic asthma with prominent sinonasal disease** → **mepolizumab**; **severe eosinophilic asthma without prominent sinonasal disease** → **benralizumab**; **mixed inflammatory phenotype** → **tezepelumab**; **biologic failure** → **dupilumab or tezepelumab** (Priessnitz 2026 §3.6, Fig. 2).

> [!question]- What did the EVEREST head-to-head trial and Wangberg 2022 real-world cohort show regarding biologic efficacy and persistence?
> *Answer / Clinical Rationale*: In **EVEREST** ($n=360$ CRSwNP + asthma, ~40% AERD; De Corso 2025), **dupilumab** was superior to **omalizumab** on every efficacy endpoint at 24 weeks (**NPS −1.60**, **UPSIT +8.0** over omalizumab). In **Wangberg 2022** ($n=74$ AERD), persistence was **98% (49/50)** for anti-IL-4R$\alpha$ vs **48.6%** for anti-IgE and **26.9%** for anti-IL-5/IL-5R$\alpha$, with dupilumab the only class showing significant SNOT-22 (51 → 19) and steroid burst (2 → 0) reductions.

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
No biologic was developed specifically for [[AERD manifests with asthma, nasal polyps, and severe aspirin-induced respiratory reactions|AERD]]; clinical use is extrapolated from CRSwNP and asthma trials, their AERD subgroups (typically 27%–40%, defined by history rather than challenge), and real-world cohorts, with **Hayashi 2020** ($n=16$ atopic, omalizumab crossover) remaining the only pure-AERD RCT (Priessnitz 2026 §1, §3.6, §5).

### Priessnitz 2026 Phenotype-Guided Selection Framework
Selection follows the dominant clinical phenotype and overall severity (illustrative synthesis, not a formal guideline; Priessnitz 2026 §2, §3.6):

| Predominant Clinical Phenotype | Preferred Biologic | Rationale / Evidence Tier |
| :--- | :--- | :--- |
| Severe CRSwNP | Dupilumab | Most extensive AERD sinonasal evidence; superior in EVEREST |
| Allergic or IgE-mediated asthma | Omalizumab | Targets mast-cell Fc-epsilon-RI readiness; atopic AERD RCT |
| Severe eosinophilic asthma + prominent sinonasal disease | Mepolizumab | Approved for CRSwNP (SYNAPSE) and eosinophilic asthma |
| Severe eosinophilic asthma without prominent sinonasal disease | Benralizumab | Near-complete eosinophil depletion; mixed sinonasal results |
| Mixed inflammatory phenotype | Tezepelumab | Upstream anti-TSLP; effective regardless of eosinophil count |
| Biologic failure (any targeted agent) | Dupilumab or Tezepelumab | Broad IL-4/IL-13 or upstream TSLP blockade (Bavaro 2021) |

```mermaid
flowchart TD
  N1(["AERD Requiring Biologic Therapy"]) --> N2{"Dominant Clinical Phenotype"}
  N2 -->|"Severe CRSwNP"| N3["Dupilumab (Anti-IL-4Ralpha)"]
  N2 -->|"Allergic / IgE Asthma"| N4["Omalizumab (Anti-IgE)"]
  N2 -->|"Eosinophilic Asthma + Sinus Disease"| N5["Mepolizumab (Anti-IL-5)"]
  N2 -->|"Eosinophilic Asthma, Quiet Nose"| N6["Benralizumab (Anti-IL-5Ralpha)"]
  N2 -->|"Mixed Phenotype"| N7["Tezepelumab (Anti-TSLP)"]
  N4 -->|"Inadequate Response"| N8["Switch to Dupilumab or Tezepelumab"]
  N5 -->|"Inadequate Response"| N8
  N6 -->|"Inadequate Response"| N8
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N3,N8 green
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N4,N5,N6,N7 blue
```

### Comparative Trials, Real-World Persistence & Chronicity
- **EVEREST Head-to-Head RCT** (De Corso 2025, $n=360$ CRSwNP + asthma, ~40% AERD): Double-blind comparison of dupilumab 300 mg q2w ($n=181$) vs weight/IgE-tiered omalizumab ($n=179$) over 24 weeks on mometasone; dupilumab beat omalizumab on every efficacy endpoint (**NPS −1.60**, **UPSIT +8.0**), with similar adverse events (64% vs 67%).
- **Wangberg 2022 Real-World Persistence** ($n=74$ AERD, 41.9% tried $>1$ biologic): Persistence at study end was **98% (49/50)** for anti-IL-4R$\alpha$, **48.6%** for anti-IgE, and **26.9%** for anti-IL-5/IL-5R$\alpha$, with most discontinuations due to inadequate sinonasal response.
- **Disease Modification**: Biologics provide **symptom control rather than remission**, with no evidence that they alter the natural history of AERD; stopping therapy usually leads to recurrence (Priessnitz 2026 §5.2).

## Connected Concepts & Graph Traversal
- **Biologic Pharmacology**: [[Biologic therapeutics in chronic rhinosinusitis target IgE, IL-4, IL-5, and IL-13 inflammatory pathways|CRS Biologics & Trials]]
- **Parent Disorder**: [[AERD manifests with asthma, nasal polyps, and severe aspirin-induced respiratory reactions|AERD Pathophysiology]]
- **Type 2 Endotype**: [[Type 2 CRS exhibits eosinophilic inflammation responsive to targeted biologics|Type 2 CRS]]
