---
title: "EPOS 2020 classifies chronic rhinosinusitis by anatomical distribution, primary or secondary etiology, and endotype"
tags:
  - rhinology
  - crs-classification
  - epos-2020
  - endotype
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
sources:
  - "EPOS 2020 (Fokkens et al., Rhinology 2020;58 Suppl 29:1–464)"
aliases:
  - "EPOS 2020 CRS Classification"
  - "Primary vs Secondary CRS"
  - "Localized vs Diffuse CRS"
---

# EPOS 2020 classifies chronic rhinosinusitis by anatomical distribution, primary or secondary etiology, and endotype

## Active Recall

> [!question]- How did EPOS 2020 reorganize the classification of chronic rhinosinusitis compared with prior polyp-based schemes?
> *Answer / Clinical Rationale*: EPOS 2020 classifies CRS first by **cause (primary vs. secondary)**, second by **anatomical distribution (localized/unilateral vs. diffuse/bilateral)**, and third by **endotype (type 2 vs. non-type 2)** or secondary mechanism, because drug selection and prognosis follow endotype rather than polyp status alone.

> [!question]- How are AFRS, CCAD, eCRS, odontogenic sinusitis, cystic fibrosis, and GPA categorized in EPOS 2020?
> *Answer / Clinical Rationale*: **AFRS** is primary localized or diffuse type 2; **CCAD** and **eCRS/CRSwNP** are primary diffuse type 2; **odontogenic sinusitis** is secondary localized (local pathology); **cystic fibrosis** is secondary diffuse (mechanical); and **GPA** is secondary diffuse (inflammatory).

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
EPOS 2020 replaced the binary CRSwNP/CRSsNP framework with a three-axis taxonomy—**cause (primary vs. secondary)**, **anatomical distribution (localized vs. diffuse)**, and **endotype dominance (type 2 vs. non-type 2)**—because therapeutic escalation (biologics, surgery, systemic immunosuppression) depends on underlying biology and anatomy.

- **Primary CRS** has no identifiable local or systemic cause. Localized (unilateral) CRS usually fails medical therapy and requires surgery, so EPOS routes unilateral disease directly to secondary care.
- **Secondary CRS** arises from an identifiable local pathology (e.g., [[Odontogenic sinusitis arises from periapical maxillary dental pathology and oroantral fistulas|odontogenic infection]], [[Chronic non-invasive fungal ball presents with dense maxillary mycetoma without tissue invasion|fungal ball]], tumor) or systemic process affecting the entire sinonasal mucosa (mechanical, inflammatory, or immunodeficiency).
- **eCRS Threshold**: Eosinophilic CRS is defined by **$\ge 10$ tissue eosinophils per high-power field ($\times 400$)**.

| Cause | Distribution | Endotype / Mechanism | Representative Entities |
| :--- | :--- | :--- | :--- |
| Primary | Localized (unilateral) | Type 2 | AFRS |
| Primary | Localized (unilateral) | Non-Type 2 | Isolated sinusitis |
| Primary | Diffuse (bilateral) | Type 2 | eCRS / CRSwNP, AFRS, CCAD |
| Primary | Diffuse (bilateral) | Non-Type 2 | Non-eCRS |
| Secondary | Localized (unilateral) | Local pathology | Odontogenic sinusitis, fungal ball, tumor |
| Secondary | Diffuse (bilateral) | Mechanical | Cystic fibrosis (CF), primary ciliary dyskinesia (PCD) |
| Secondary | Diffuse (bilateral) | Inflammatory | GPA, EGPA |
| Secondary | Diffuse (bilateral) | Immunity | Selective immunodeficiency |

```mermaid
%% EPOS 2020 CRS Classification Tree | mode: flowchart | why: shows the primary/secondary -> localized/diffuse -> endotype/mechanism hierarchy
flowchart TD
  N1(["Chronic Rhinosinusitis (>=12 Weeks)"]) --> N2{"Identifiable Local or Systemic Cause?"}
  N2 -->|"No: Primary CRS"| N3{"Distribution"}
  N3 -->|"Localized (Unilateral)"| N4["Type 2: AFRS | Non-Type 2: Isolated Sinusitis"]
  N3 -->|"Diffuse (Bilateral)"| N5["Type 2: eCRS/CRSwNP, AFRS, CCAD | Non-Type 2: Non-eCRS"]
  N2 -->|"Yes: Secondary CRS"| N6{"Distribution"}
  N6 -->|"Localized (Unilateral)"| N7["Local Pathology: Odontogenic, Fungal Ball, Tumor"]
  N6 -->|"Diffuse (Bilateral)"| N8["Mechanical (CF, PCD) | Inflammatory (GPA, EGPA) | Immunity (Immunodeficiency)"]
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N3,N6 blue
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N4,N5 green
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N7,N8 orange
```

## Connected Concepts & Graph Traversal
- **Type 2 Endotype**: [[Type 2 CRS exhibits eosinophilic inflammation responsive to targeted biologics|Type 2 CRS]]
- **Non-Type 2 & Mechanical**: [[Non-Type 2 CRS features neutrophilic inflammation associated with cystic fibrosis and ciliopathies|Non-Type 2 CRS & Ciliopathies]]
- **Secondary Localized Example**: [[Odontogenic sinusitis arises from periapical maxillary dental pathology and oroantral fistulas|Odontogenic Sinusitis]]
- **Secondary Diffuse Vasculitis**: [[Granulomatosis with polyangiitis presents with necrotizing sinonasal granulomas and saddle nose|GPA Vasculitis]]
- **Atopic Phenotype**: [[Central compartment atopic disease presents with middle turbinate and posterosuperior septal polypoid edema driven by inhalant allergy|Central Compartment Atopic Disease]]
