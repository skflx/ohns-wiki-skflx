---
title: "EPOS 2020 CRS control criteria and care pathway stratify escalation by symptom burden and red-flag features"
tags:
  - rhinology
  - crs-control
  - epos-2020
  - unilateral-disease
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
sources:
  - "EPOS 2020 (Fokkens et al., Rhinology 2020;58 Suppl 29:1–464)"
  - "Hopkins C, N Engl J Med 2019;381:55–63"
aliases:
  - "EPOS CRS Control Criteria"
  - "CRS Care Pathway"
  - "Unilateral Sinus Opacification Red Flags"
---

# EPOS 2020 CRS control criteria and care pathway stratify escalation by symptom burden and red-flag features

## Active Recall

> [!question]- How does the EPOS 2020 control table classify controlled, partly controlled, and uncontrolled CRS?
> *Answer / Clinical Rationale*: Over 7 domains (nasal blockage, rhinorrhea/postnasal drip, facial pain/pressure, smell, sleep disturbance/fatigue, endoscopy findings, and rescue medication over the last 6 months, with symptoms assessed over the last month): **controlled** = all features absent; **partly controlled** = at least 1 present; **uncontrolled** = at least 3 present.

> [!question]- Why does isolated unilateral sinus opacification require early surgical/ENT evaluation rather than empiric medical therapy?
> *Answer / Clinical Rationale*: Isolated maxillary or sphenoid opacification carries an approximately **$18\%$ neoplasia risk ($7\text{–}10\%$ malignancy)** and rarely responds to medical therapy; unilateral symptoms, bleeding, crusting, and cacosmia require secondary-care endoscopy and imaging before medication.

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
The **EPOS 2020 care pathway** separates uncomplicated primary diffuse CRS (managed initially in primary care) from **localized (unilateral)** and **secondary diffuse** disease (routed immediately to specialist ENT assessment).

- **Primary Care Pathway (Primary Diffuse CRS)**: 6–12 weeks of saline rinses and an intranasal corticosteroid, teaching spray technique and adherence while addressing treatable traits (asthma, allergy, smoking, N-ERD).
- **EPOS Control Assessment**: Scores 7 items (symptoms over the last month; rescue medication over the last 6 months). For research, "not bothersome" is defined as $\text{VAS} \le 5$ and "present" as $\text{VAS} > 5$. EPOS cautions that these 2012 criteria may overestimate uncontrolled CRS, so use them to guide escalation rather than as a rigid label.
- **Unilateral & Red-Flag Referral Triggers**:
  - **EPOS Alarm List for CRS**: Unilateral symptoms, bleeding, crusting, cacosmia, severe pain, tissue loss, or other organ involvement (prompting serology, biopsy, CT, and specialist referral).
  - **NEJM 2019 Urgent Triggers**: Unilateral polyps, visual change, and blood-stained discharge.
  - **Neoplasia Risk**: Isolated maxillary or sphenoid opacification represents **neoplasia in $\sim 18\%$** and **malignancy in $7\text{–}10\%$**. Always obtain cross-sectional imaging before biopsying any high intranasal mass that could connect to the skull base (such as a [[Congenital midline nasal masses must be imaged before any biopsy to exclude intracranial connection|meningoencephalocele]]). A boggy, cobblestoned inferior turbinate in allergic rhinitis can mimic a polyp—decongest and scope.

```mermaid
%% EPOS 2020 CRS Control and Referral Pathway | mode: flowchart | why: separates red-flag secondary care routing from primary-care control-based escalation
flowchart TD
  N1(["CRS Presentation"]) --> N2{"Red Flags: Unilateral, Bleeding, Crusting, Cacosmia, Visual Change?"}
  N2 -->|"Yes"| N3["Immediate ENT Assessment: Scope + Cross-Sectional Imaging Before Biopsy"]
  N3 --> N4["Isolated Opacification: ~18% Neoplasia, 7-10% Malignancy"]
  N2 -->|"No: Primary Diffuse CRS"| N5["6-12 Wk Saline + INCS + Technique/Adherence + Treatable Traits"]
  N5 --> N6{"EPOS Control Table (7 Items)"}
  N6 -->|"0 Present"| N7["Controlled: Maintain Therapy"]
  N6 -->|"1-2 Present"| N8["Partly Controlled: Escalate / Review"]
  N6 -->|">= 3 Present"| N9["Uncontrolled: Specialist Escalation (Endotype-Guided)"]
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N3,N4 red
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N7 green
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N8,N9 orange
```

## Connected Concepts & Graph Traversal
- **Skull Base Biopsy Safety**: [[Congenital midline nasal masses must be imaged before any biopsy to exclude intracranial connection|Midline Nasal Mass Imaging Rule]]
- **CRS Classification**: [[EPOS 2020 classifies chronic rhinosinusitis by anatomical distribution, primary or secondary etiology, and endotype|EPOS 2020 CRS Classification]]
- **Unilateral Neoplasia**: [[Sinonasal inverting papilloma requires subperiosteal excision and hyperostotic bone drill-out|Sinonasal Inverting Papilloma]]
- **Vasculitic Red Flags**: [[Granulomatosis with polyangiitis presents with necrotizing sinonasal granulomas and saddle nose|GPA Vasculitis]]
