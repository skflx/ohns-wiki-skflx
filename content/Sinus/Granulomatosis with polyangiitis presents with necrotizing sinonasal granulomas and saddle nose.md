---
title: "Granulomatosis with polyangiitis presents with necrotizing sinonasal granulomas and saddle nose"
tags:
  - rhinology
  - vasculitis
  - gpa-wegener
  - c-anca
last_revised: 2026-12-14
modified: 2026-12-14
status: complete
sources:
  - "CummingsReview2017, Ch8, p.184–185"
  - "KJLee, Ch12, p.203–204"
  - "CummingsReview2017, Ch4, p.68"
  - "EncycloOto, Vol V, p.15–16"
  - "EPOS 2020 (Fokkens et al., Rhinology 2020;58 Suppl 29:1–464)"
aliases:
  - "Granulomatosis with Polyangiitis (GPA)"
  - "Wegener's Granulomatosis"
  - "c-ANCA / PR3 Vasculitis"
---

# Granulomatosis with polyangiitis presents with necrotizing sinonasal granulomas and saddle nose

## Active Recall

> [!question]- What serological marker is highly sensitive and specific for Granulomatosis with Polyangiitis?
> *Answer / Clinical Rationale*: **c-ANCA (cytoplasmic antineutrophil cytoplasmic antibodies) targeting Proteinase 3 (PR3-ANCA)**, positive in $>90\%$ of active systemic disease.

> [!question]- What structural nasal deformity classically results from untreated sinonasal GPA?
> *Answer / Clinical Rationale*: A **saddle nose deformity** caused by destructive necrotizing chondritis of the cartilaginous nasal septum and loss of dorsal L-strut support.

## Core Clinical & Mechanistic Principles
**Granulomatosis with Polyangiitis (GPA / formerly Wegener’s)** is an autoimmune necrotizing small-to-medium vessel vasculitis characterized by a classic **triad of upper airway, lower respiratory tract (pulmonary nodules/cavitations), and renal (pauci-immune crescentic glomerulonephritis)** involvement.

The sinonasal tract is involved in **$>90\%$ of patients** and is frequently the presenting site.

Per EPOS 2020, GPA presents with ENT symptoms in approximately **two-thirds** of patients (crusting $75\%$, discharge $70\%$, stuffiness $65\%$, bleeding $59\%$, smell loss $52\%$, pain $33\%$); **c-ANCA/PR3** is positive in up to **$95\%$** of active systemic disease. Untreated systemic GPA carries a mean survival of approximately **$5\text{ months}$** versus **$21.7\text{ years}$** when treated. **Intranasal cocaine use** must be excluded before diagnosing limited GPA, as cocaine causes vasoconstrictive necrosis and perforation and can produce positive ANCA and PR3 serology.

```mermaid
%% Granulomatosis with Polyangiitis Presentation, Diagnosis, and Management | mode: flowchart | why: separates organ triad and saddle nose sequela from diagnostic workup and medical-surgical management without a false single-node fan-out
%% VERIFY: Microabscesses in GPA biopsy triad (checked: note body, KJLee Ch12 p.203, ENT Secrets, CummingsReview2017 Ch11 p.234-235 [shows vasculitis and fibrinoid collagen degeneration; microabscesses appears only in ch11_gap_analysis.md], EncycloOto Vol V p.16)
flowchart TD
  N1(["GPA (Wegener's): Necrotizing Small-to-Medium Vessel Vasculitis"]) --> C1["Classical Organ-System Triad"]
  N1 --> C2["Diagnostic Confirmation"]
  N1 --> C3["Medical Induction & Surgical Restraint"]

  subgraph Triad ["Organ Triad & Structural Sequela"]
    direction TB
    C1 --> U1["Upper Airway (>90%): friable mucosa, crusting, septal perforation"]
    C1 --> U2["Lower Airway: cavitary nodules & diffuse alveolar hemorrhage"]
    C1 --> U3["Renal: rapidly progressive pauci-immune crescentic GN"]
    U1 --> U4["Necrotizing chondritis of quadrangular cartilage -> saddle nose"]
  end

  subgraph Workup ["Serology & Histopathology"]
    direction TB
    C2 --> D1["c-ANCA (PR3-ANCA): positive in >90% of active systemic disease"]
    C2 --> D2["Biopsy: necrotizing vasculitis, granulomas & microabscesses ⚠︎"]
  end

  subgraph Management ["Remission Induction & Operative Timing"]
    direction TB
    C3 --> T1["First-line: rituximab (anti-CD20) or cyclophosphamide + steroids"]
    C3 -.->|"Active flare"| T2["CONTRAINDICATED: elective FESS/septorhinoplasty (cicatricial collapse)"]
  end

  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class U1,U2,U3 blue
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class T1 green
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class T2 orange
  classDef purple fill:#f3e8ff,stroke:#9333ea,color:#581c87
  class D1,D2 purple
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class U4 red
```
*Figure: GPA links a classic upper airway, pulmonary, and renal triad—progressing locally to cartilaginous septal destruction and saddle nose—with PR3 c-ANCA and biopsy confirmation before rituximab or cyclophosphamide induction, deferring elective sinonasal surgery during active flares. Source: KJLee, Ch12, p.203–204; CummingsReview2017, Ch4, p.68; EncycloOto, Vol V, p.15–16; this note.*

### Medical First-Line vs Surgical Restraint
- **Medical Remission**: Induction with **Rituximab (anti-CD20)** or Cyclophosphamide + high-dose [[The Lund-Kennedy endoscopic staging system tracks mucosal edema, polyps, and discharge|systemic]] Corticosteroids.
- **Surgical Restraint**: Elective FESS and septorhinoplasty are **contraindicated during active inflammatory flares** (leads to aggressive mucosal scarring and structural collapse). Surgery is limited to emergent drainage of obstructed infections or subglottic dilation.

## Connected Concepts & Graph Traversal
- **Systemic Granuloma**: [[Sarcoidosis of the upper respiratory tract causes non-caseating granulomas and mucosal cobblestoning|Sinonasal Sarcoidosis]]
- **Non-T2 Endotype**: [[Non-Type 2 CRS features neutrophilic inflammation associated with cystic fibrosis and ciliopathies|Non-Type 2 CRS]]
- **Endoscopic Tracking**: [[The Lund-Kennedy endoscopic staging system tracks mucosal edema, polyps, and discharge|Lund-Kennedy Score]]
- **Disease Mechanism**: [[The Gell and Coombs classification delineates four distinct immunologic hypersensitivity mechanisms underlying otolaryngic disease|Type III Immune Complex Vasculitis]]
- **Anatomical Foundation**: [[Eosinophilic granulomatosis with polyangiitis causes asthma, peripheral eosinophilia, and necrotizing vasculitis|Eosinophilic Granulomatosis with Polyangiitis]]
