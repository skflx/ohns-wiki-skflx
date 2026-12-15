---
title: "Mast cell prostaglandin D2 drives extra-respiratory symptoms and effector cell recruitment in AERD"
tags:
  - rhinology
  - aerd
  - mast-cells
  - pgd2
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
sources:
  - "Dominas et al., Laryngoscope Investig Otolaryngol 2020;5:360–367"
  - "Hayashi et al., J Allergy Clin Immunol 2016 (PMID 26559322)"
aliases:
  - "PGD2 in AERD"
  - "Mast Cell Activation in AERD"
  - "9-alpha,11-beta-PGF2"
---

# Mast cell prostaglandin D2 drives extra-respiratory symptoms and effector cell recruitment in AERD

## Active Recall

> [!question]- Which mediator correlates with extra-respiratory symptoms (flushing, rash, abdominal cramping) during an aspirin reaction in AERD?
> *Answer / Clinical Rationale*: **Mast cell prostaglandin $\text{D}_2$ ($\text{PGD}_2$)**. Patients with the highest $\text{PGD}_2$ surges during reactions experience the most prominent extra-respiratory symptoms.

> [!question]- How does $\text{PGD}_2$ contribute to bronchoconstriction and airway cellular infiltration in AERD?
> *Answer / Clinical Rationale*: $\text{PGD}_2$ acts through its bronchoconstrictor metabolite **$9\alpha,11\beta\text{-PGF}_2$** and recruits **eosinophils, basophils, and group 2 innate lymphoid cells (ILC2s)** from the blood into respiratory tissue.

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
In [[AERD manifests with asthma, nasal polyps, and severe aspirin-induced respiratory reactions|AERD]], mast cells are central drivers of the acute aspirin-induced mediator surge: aspirin-triggered rises in urinary $\text{LTE}_4$ travel alongside rises in mast cell products (**histamine, tryptase, and $\text{PGD}_2$**) (Dominas 2020 §2).

Baseline **$\text{PGD}_2$** is elevated in AERD and surges further upon COX-1 inhibitor ingestion. Clinically, patients with the highest $\text{PGD}_2$ levels during reactions exhibit the most severe **extra-respiratory symptoms**—including cutaneous flushing, rash, and abdominal cramping (Dominas 2020 §2, citing Cahill 2015). Antihistamines do not prevent these reactions because the leukotriene and prostaglandin arms carry the response.

```mermaid
flowchart TD
  N1(["COX-1 Inhibition / Mast Cell Activation in AERD"]) --> N2["Mast Cell Release: PGD2, Histamine, Tryptase, CysLTs"]
  N2 --> N3["PGD2 Metabolite 9alpha,11beta-PGF2 -> Bronchoconstriction"]
  N2 --> N4["Recruitment of Eosinophils, Basophils & ILC2s to Airway"]
  N2 --> N5["Extra-Respiratory Symptoms: Flushing, Rash, Abdominal Cramping"]
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N2 orange
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N3,N5 red
  classDef purple fill:#f3e8ff,stroke:#9333ea,color:#581c87
  class N4 purple
```

### Upstream & Biologic Modulation of $\text{PGD}_2$
- **Epithelial Alarmin Link**: Epithelial **TSLP** controls mast-cell $\text{PGD}_2$ generation, linking upstream IL-33 and TSLP overexpression in AERD polyps to effector cell activation (Dominas 2020 §2, citing Buchheit 2016).
- **Omalizumab Effect**: In Hayashi 2016 ($n=21$ AERD), [[Biologic therapeutics in chronic rhinosinusitis target IgE, IL-4, IL-5, and IL-13 inflammatory pathways|omalizumab]] reduced urinary **$9\alpha,11\beta\text{-PGF}_2$ by 89.0%** alongside a 76.2% reduction in urinary $\text{LTE}_4$ (Dominas 2020 §5.5).

## Connected Concepts & Graph Traversal
- **Parent Disorder**: [[AERD manifests with asthma, nasal polyps, and severe aspirin-induced respiratory reactions|AERD Pathophysiology]]
- **Biologic Suppression**: [[Biologic therapeutics in chronic rhinosinusitis target IgE, IL-4, IL-5, and IL-13 inflammatory pathways|Omalizumab in AERD]]
- **Type 2 Endotype**: [[Type 2 CRS exhibits eosinophilic inflammation responsive to targeted biologics|Type 2 CRS]]
