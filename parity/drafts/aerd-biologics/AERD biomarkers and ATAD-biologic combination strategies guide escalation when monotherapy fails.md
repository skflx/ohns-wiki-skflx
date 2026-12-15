---
title: "AERD biomarkers and ATAD-biologic combination strategies guide escalation when monotherapy fails"
tags:
  - rhinology
  - aerd
  - biomarkers
  - atad
  - biologics
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
sources:
  - "Priessnitz et al., Clin Transl Allergy 2026;16:e70212"
  - "Kumar et al., Int Forum Allergy Rhinol 2026 (PMID 41269030)"
  - "Cihanbeylerden et al., J Allergy Clin Immunol Pract 2025 (PMID 40752740)"
  - "Hayashi et al., Am J Respir Crit Care Med 2020 (PMID 32142372)"
aliases:
  - "AERD Biomarkers"
  - "ATAD Plus Biologic Combination"
  - "Biologic Bridging to Aspirin Desensitization"
---

# AERD biomarkers and ATAD-biologic combination strategies guide escalation when monotherapy fails

## Active Recall

> [!question]- How should blood eosinophils, FeNO, urinary $\text{LTE}_4$, and total IgE be interpreted in AERD?
> *Answer / Clinical Rationale*: **FeNO** reflects ongoing **IL-4/IL-13** signalling (pointing toward dupilumab or tezepelumab); **blood eosinophils** point to anti-IL-5 therapy but understate AERD activity (and are suppressed by anti-IL-5 drugs by design); **urinary $\text{LTE}_4$** tracks disease activity and reactions but lacks standard clinical thresholds; **total IgE** supports omalizumab in allergic asthma (Priessnitz 2026 §4).

> [!question]- What is the evidence for combining ATAD with a biologic or using a biologic to bridge to aspirin desensitization?
> *Answer / Clinical Rationale*: In **Cihanbeylerden 2025** ($n=70$, retrospective), ATAD plus a biologic (omalizumab, mepolizumab, or benralizumab) outperformed ATAD alone (ACT +5.0 vs +2.0, SNOT-22 −28 vs −14, OCS −76% vs −38%), and **Achanta 2025** showed adding dupilumab after suboptimal ATAD improved SNOT-22 (−21), ACT (+4.3), and OCS use (−61%). For bridging, **omalizumab** has the only RCT (**Hayashi 2020**: 62.5% vs 0% tolerated 930 mg aspirin).

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
No validated treat-to-target biomarker strategy exists in [[AERD manifests with asthma, nasal polyps, and severe aspirin-induced respiratory reactions|AERD]]; clinicians must reassess both upper and lower airways after starting therapy and interpret biomarkers in the context of active treatment (Priessnitz 2026 §4, §5).

### Biomarker Profile in AERD
| Biomarker | Pathway Reflected | Clinical Utility & Limitation |
| :--- | :--- | :--- |
| FeNO | IL-4 / IL-13 signalling | Points toward dupilumab or tezepelumab; tracks active T2 airway inflammation |
| Blood eosinophils | IL-5 / eosinophil axis | Most available marker; understates non-eosinophil AERD pathways; suppressed by anti-IL-5 |
| Urinary LTE4 | Cysteinyl leukotriene overproduction | Tracks AERD activity and reactions; limited by assay availability and lack of thresholds |
| Total serum IgE | IgE / allergic sensitization | Supports omalizumab in concomitant allergic asthma; should not choose it alone |
| Emerging markers | Epithelial / 15-LOX / matrix | IL-33, TSLP, periostin, 15-HETE, and 15-oxo-ETE (not yet validated) |

### Real-World Utilization, Combination Therapy & Bridging
- **ATAD vs. Biologic Persistence** (Kumar 2026): Contemporary AERD care commonly uses aspirin desensitization (55%) and biologics (48%); ATAD is discontinued in **~40%** (~60% persistence) vs **~20%** for biologics (~80% persistence; ratio 1.33, not double), with **~25%** transitioning from ATAD to a biologic for inadequate control or intolerance (Priessnitz 2026 §5.1). Cost-effectiveness in AERD remains unstudied (§5.3).
- **Combination & Escalation** (Cihanbeylerden 2025, $n=70$; Achanta 2025): Adding a biologic to ATAD—or reserving ATAD for residual sinonasal disease on a biologic—is increasingly used, though non-random allocation in retrospective cohorts introduces confounding by indication.
- **Biologic Bridge to ATAD**: **Omalizumab** has the only randomized evidence for enabling aspirin tolerance (**Hayashi 2020**: 62.5% tolerated 930 mg vs 0% placebo in atopic AERD), while **dupilumab** has a 5-patient case series showing higher tolerated cumulative aspirin doses after $\ge 3$ months (Mustafa & Vadamalai 2021).

*Figure: persistence-bars ↗ https://skflx.github.io/oksat-study.html?m=aerd-biologics*

```mermaid
flowchart TD
  N1(["AERD Uncontrolled on Monotherapy"]) --> N2{"Current Regimen"}
  N2 -->|"Suboptimal ATAD or Intolerance (~40% Stop)"| N3["Add or Switch to Biologic (e.g., Dupilumab: SNOT-22 -21, OCS -61%)"]
  N2 -->|"Severe Challenge Reaction Blocking ATAD"| N4["Biologic Bridge (Omalizumab RCT: 62.5% Tolerated 930 mg vs 0% Placebo)"]
  N2 -->|"Residual Sinonasal Disease on Biologic"| N5["Consider Adding ATAD or Reassessing Biologic Target"]
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N2 blue
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N3,N4 green
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N5 orange
```

## Connected Concepts & Graph Traversal
- **Biologic Pharmacology**: [[Biologic therapeutics in chronic rhinosinusitis target IgE, IL-4, IL-5, and IL-13 inflammatory pathways|CRS Biologics & Trials]]
- **Parent Disorder**: [[AERD manifests with asthma, nasal polyps, and severe aspirin-induced respiratory reactions|AERD Pathophysiology]]
- **Type 2 Endotype**: [[Type 2 CRS exhibits eosinophilic inflammation responsive to targeted biologics|Type 2 CRS]]
