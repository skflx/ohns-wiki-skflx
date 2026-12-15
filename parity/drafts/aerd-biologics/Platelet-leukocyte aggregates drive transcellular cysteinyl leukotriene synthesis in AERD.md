---
title: "Platelet-leukocyte aggregates drive transcellular cysteinyl leukotriene synthesis in AERD"
tags:
  - rhinology
  - aerd
  - leukotrienes
  - platelets
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
sources:
  - "Dominas et al., Laryngoscope Investig Otolaryngol 2020;5:360–367"
  - "Cahill et al., Am J Respir Crit Care Med 2019 (PMID 30978291)"
aliases:
  - "Transcellular LTC4 Synthesis"
  - "Platelet-Leukocyte Aggregates in AERD"
  - "Neutrophil-Platelet Leukotriene Shunting"
---

# Platelet-leukocyte aggregates drive transcellular cysteinyl leukotriene synthesis in AERD

## Active Recall

> [!question]- How do neutrophils contribute to cysteinyl leukotriene overproduction in AERD despite lacking $\text{LTC}_4$ synthase?
> *Answer / Clinical Rationale*: Neutrophils express 5-lipoxygenase (5-LO) and generate $\text{LTA}_4$; platelets adherent to neutrophils, monocytes, and eosinophils in AERD sinonasal tissue express **$\text{LTC}_4$ synthase** and transcellularly convert leukocyte-derived $\text{LTA}_4$ into **$\text{LTC}_4$**.

> [!question]- Which antiplatelet strategies have been investigated in AERD based on transcellular $\text{LTC}_4$ synthesis?
> *Answer / Clinical Rationale*: **Ifetroban** (a thromboxane receptor antagonist) and **prasugrel** (which blocks transcellular cysteinyl leukotriene synthesis and was evaluated for reducing aspirin challenge reactions).

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
In [[AERD manifests with asthma, nasal polyps, and severe aspirin-induced respiratory reactions|AERD]], dysregulation of the 5-lipoxygenase (5-LO) pathway is achieved across multiple cooperating cell types rather than within a single granulocyte population (Dominas 2020 §2). While eosinophils and mast cells express their own $\text{LTC}_4$ synthase, **neutrophils** and **monocytes** carry 5-LO to convert arachidonic acid into **$\text{LTA}_4$** but lack $\text{LTC}_4$ synthase.

In AERD sinonasal tissue, **platelets** adhere to neutrophils, monocytes, and eosinophils, forming enriched **platelet–leukocyte aggregates** (Dominas 2020 §2). Because platelets express **$\text{LTC}_4$ synthase**, they accept leukocyte-derived $\text{LTA}_4$ and complete **transcellular $\text{LTC}_4$ synthesis**, which is then exported and metabolized through $\text{LTD}_4$ to the stable urinary end-metabolite **$\text{LTE}_4$**.

*Figure: transcellular-ltc4 ↗ https://skflx.github.io/oksat-study.html?m=aerd-biologics*

```mermaid
flowchart TD
  N1(["Arachidonic Acid in Leukocyte"]) --> N2["Leukocyte 5-LO Converts AA to LTA4 (No LTC4 Synthase)"]
  N2 --> N3["Platelet-Leukocyte Aggregate in AERD Sinonasal Tissue"]
  N3 --> N4["Adherent Platelet LTC4 Synthase Converts LTA4 to LTC4"]
  N4 --> N5["Export & Metabolism: LTC4 -> LTD4 -> Urinary LTE4"]
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N2 blue
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N3,N4 orange
  classDef purple fill:#f3e8ff,stroke:#9333ea,color:#581c87
  class N5 purple
```

### Antiplatelet Therapeutic Rationale & Aspirin Paradox
- **Antiplatelet Targets**: Transcellular synthesis provided the rationale for studying **ifetroban** (thromboxane receptor antagonist) and **prasugrel** (to block transcellular CysLT synthesis and reduce aspirin challenge reactions) (Dominas 2020 §5.8).
- **High-Dose Aspirin Effect**: In Cahill 2019 (8 weeks of 1,300 mg/day aspirin), platelet–leukocyte aggregates and platelet activation markers did not change despite clinical improvement in nasal symptoms.

## Connected Concepts & Graph Traversal
- **Parent Disorder**: [[AERD manifests with asthma, nasal polyps, and severe aspirin-induced respiratory reactions|AERD Pathophysiology]]
- **Type 2 Endotype**: [[Type 2 CRS exhibits eosinophilic inflammation responsive to targeted biologics|Type 2 CRS]]
- **Biologic Modulation**: [[Biologic therapeutics in chronic rhinosinusitis target IgE, IL-4, IL-5, and IL-13 inflammatory pathways|Biologics in CRS]]
