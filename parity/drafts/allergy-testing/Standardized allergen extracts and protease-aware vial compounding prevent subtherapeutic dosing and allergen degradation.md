---
title: "Standardized allergen extracts and protease-aware vial compounding prevent subtherapeutic dosing and allergen degradation"
tags:
  - rhinology
  - allergy
  - immunotherapy
  - allergen-extracts
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
aliases:
  - "Standardized Allergen Extracts"
  - "Immunotherapy Vial Mixing"
  - "Protease Extract Degradation"
sources:
  - "OKSAT allergy-testing module (q77, q78; unverified draft)"
---

# Standardized allergen extracts and protease-aware vial compounding prevent subtherapeutic dosing and allergen degradation

## Active Recall

> [!question]- Which aeroallergens are available as standardized extracts in the United States, and why does standardization matter?
> *Answer / Clinical Rationale*: **Cat** (Fel d 1, BAU/mL), **house dust mite** (AU/mL), **short ragweed** (Amb a 1 units), and **several grasses** (BAU/mL). Most tree/weed pollens, molds, and epithelia are **nonstandardized (w/v or PNU)**, which exhibit lot-to-lot potency variation that makes target maintenance dosing an estimate.

> [!question]- Which extracts must be kept separate from pollens in immunotherapy treatment vials, and why?
> *Answer / Clinical Rationale*: Keep **high-protease extracts (molds, insects, and some epithelia)** separate from **pollens**, because their proteases degrade pollen allergens over the life of the vial. Excessive mixing also dilutes each component toward subtherapeutic dosing.

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
Effective [[Allergen immunotherapy induces regulatory T cells and IgG4 blocking antibodies to modulate allergic rhinitis and prevent asthma progression|subcutaneous immunotherapy (SCIT)]] depends on extract potency and compatible vial compounding:

| Extract Category | Examples | Units / Compounding Rule |
| :--- | :--- | :--- |
| **Standardized** | Cat (Fel d 1), house dust mite, short ragweed (Amb a 1), several grasses | BAU/mL, AU/mL, or Amb a 1 units; cleanest efficacy data |
| **Nonstandardized** | Most tree and weed pollens, molds, epithelia | w/v or PNU; lot-to-lot potency variation |
| **High-Protease Extracts** | Molds, insects, some epithelia | Keep **separate from pollens** to prevent protease degradation |

**Key Links**: [[Allergen immunotherapy induces regulatory T cells and IgG4 blocking antibodies to modulate allergic rhinitis and prevent asthma progression|SCIT Protocol]] • [[Intradermal dilutional testing IDT and modified quantitative testing MQT quantify allergic sensitization to guide safe immunotherapy escalation|IDT & MQT Testing]]

```mermaid
%% Extract Standardization and Vial Compounding | mode: flowchart | why: Enforces separation of high-protease extracts from pollens and highlights standardized units
flowchart TD
  N1(["Multi-Allergen SCIT Compounding"]) --> N2{"Extract Type"}
  N2 -->|"Standardized: Cat, HDM, Short Ragweed, Grasses"| N3["Known Potency (BAU/mL, AU/mL, Amb a 1)"]
  N2 -->|"Nonstandardized: Trees, Weeds, Molds, Epithelia"| N4["w/v or PNU (Lot-to-Lot Variation)"]
  N4 -->|"High-Protease (Molds, Insects)"| N5["Separate Vial from Pollens (Prevent Degradation & Dilution)"]
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N3 green
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N4,N5 orange
```

## Connected Concepts & Graph Traversal
- **Immunotherapy Delivery**: [[Allergen immunotherapy induces regulatory T cells and IgG4 blocking antibodies to modulate allergic rhinitis and prevent asthma progression|Allergen Immunotherapy]]
- **Endpoint Testing**: [[Intradermal dilutional testing IDT and modified quantitative testing MQT quantify allergic sensitization to guide safe immunotherapy escalation|IDT & MQT Testing]]
