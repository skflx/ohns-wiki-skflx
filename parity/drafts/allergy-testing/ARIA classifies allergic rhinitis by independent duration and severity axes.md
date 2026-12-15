---
title: "ARIA classifies allergic rhinitis by independent duration and severity axes"
tags:
  - rhinology
  - allergy
  - allergic-rhinitis
  - aria-classification
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
aliases:
  - "ARIA Classification"
  - "Intermittent vs Persistent Allergic Rhinitis"
  - "Allergic Rhinitis Severity Classification"
sources:
  - "ICAR-AR 2023 (Wise et al., Int Forum Allergy Rhinol 2023)"
---

# ARIA classifies allergic rhinitis by independent duration and severity axes

## Active Recall

> [!question]- What are the exact duration thresholds separating intermittent from persistent allergic rhinitis in the ARIA classification?
> *Answer / Clinical Rationale*: **Persistent** requires **more than 4 days per week AND at least 4 consecutive weeks**. **Intermittent** is **fewer than 4 days per week OR fewer than 4 consecutive weeks** (either threshold falling short makes it intermittent).

> [!question]- Which four impairments define moderate-severe allergic rhinitis in the ARIA severity axis?
> *Answer / Clinical Rationale*: Any one of: (1) **sleep disturbance**, (2) **impaired daily, leisure, or sport activity**, (3) **impaired school or work**, or (4) **troublesome symptoms**. Absence of all four defines **mild** disease.

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
The **Allergic Rhinitis and its Impact on Asthma (ARIA)** classification replaced the older seasonal/perennial scheme because seasonal/perennial failed in patients with multiple pollen seasons or perennial allergens with seasonal peaks, and carried no severity information to guide [[Rhinitis subtypes are differentiated into allergic, vasomotor, gustatory, and rhinitis medicamentosa|rhinitis pharmacotherapy]]. ARIA evaluates **duration** and **severity** on two independent axes.

| ARIA Axis | Category | Defining Criteria |
| :--- | :--- | :--- |
| Duration | Intermittent | Fewer than 4 days/week OR fewer than 4 consecutive weeks |
| Duration | Persistent | More than 4 days/week AND at least 4 consecutive weeks |
| Severity | Mild | None of the four impairment criteria present |
| Severity | Moderate–Severe | At least one of: sleep disturbance; impaired daily/leisure/sport activity; impaired school/work; troublesome symptoms |

**Key Links**: [[Rhinitis subtypes are differentiated into allergic, vasomotor, gustatory, and rhinitis medicamentosa|Allergic Rhinitis Subtypes]] • [[Allergen immunotherapy induces regulatory T cells and IgG4 blocking antibodies to modulate allergic rhinitis and prevent asthma progression|Allergen Immunotherapy]]

```mermaid
%% ARIA Two-Axis Classification | mode: flowchart | why: Separates independent duration and severity classification axes
flowchart TD
  N1(["Confirmed Allergic Rhinitis"]) --> N2{"Duration Axis"}
  N2 -->|"<4 days/wk OR <4 consecutive wks"| N3["Intermittent"]
  N2 -->|">4 days/wk AND >=4 consecutive wks"| N4["Persistent"]
  N1 --> N5{"Severity Axis (Sleep, Daily/Sport, School/Work, Troublesome)"}
  N5 -->|"None Present"| N6["Mild"]
  N5 -->|"Any One Present"| N7["Moderate-Severe"]
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N3,N6 blue
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N4,N7 orange
```

### Clinical Application
- **Independent Axes**: Intermittent and seasonal are different axes—a patient symptomatic 6 days per week for 8 weeks each June has **seasonal and persistent** disease, whereas house dust mite allergy can be **intermittent**.

## Connected Concepts & Graph Traversal
- **Clinical Classification**: [[Rhinitis subtypes are differentiated into allergic, vasomotor, gustatory, and rhinitis medicamentosa|Rhinitis Subtypes]]
- **Diagnostic Testing**: [[Intradermal dilutional testing IDT and modified quantitative testing MQT quantify allergic sensitization to guide safe immunotherapy escalation|Allergy Testing]]
- **Disease Modification**: [[Allergen immunotherapy induces regulatory T cells and IgG4 blocking antibodies to modulate allergic rhinitis and prevent asthma progression|Allergen Immunotherapy]]
- **Non-Allergic Differential**: [[Nonallergic rhinitis with eosinophilia syndrome NARES features nasal eosinophilia without IgE sensitization and represents a precursor to Samter triad|NARES Differential]]
