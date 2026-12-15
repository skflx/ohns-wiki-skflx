---
title: "Double-blind placebo-controlled oral food challenge is the diagnostic gold standard for food allergy"
tags:
  - rhinology
  - allergy-testing
  - food-allergy
  - oral-food-challenge
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
aliases:
  - "Oral Food Challenge"
  - "DBPCFC"
  - "Sampson Food IgE Thresholds"
sources:
  - "Sampson (95% PPV thresholds, cited in OKSAT allergy-testing module, q39)"
---

# Double-blind placebo-controlled oral food challenge is the diagnostic gold standard for food allergy

## Active Recall

> [!question]- What is the diagnostic gold standard for food allergy, and why are unselected food allergy panels harmful?
> *Answer / Clinical Rationale*: The **double-blind placebo-controlled oral food challenge (DBPCFC)** is the gold standard. Unselected food panels ordered without a compatible clinical history yield sensitizations with poor positive predictive value, driving needless elimination diets and nutritional harm in children.

> [!question]- What are Sampson's 95% positive predictive value specific IgE thresholds for egg, milk, and peanut, and when do they fail?
> *Answer / Clinical Rationale*: Roughly **egg $\ge 7\text{ kU/L}$**, **milk $\ge 15\text{ kU/L}$**, and **peanut $\ge 14\text{ kU/L}$**. They apply only to pretested populations with a compatible history and **collapse in predictive value** when applied to unselected screening as disease prevalence falls.

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
Food allergy diagnosis requires correlating clinical history with targeted testing rather than shotgun panels (see [[Intradermal dilutional testing IDT and modified quantitative testing MQT quantify allergic sensitization to guide safe immunotherapy escalation|allergy testing principles]]):

- **Gold Standard**: **Double-blind placebo-controlled oral food challenge (DBPCFC)**.
- **Intradermal Contraindication**: Intradermal skin testing to foods is contraindicated due to high false-positive rates and systemic reaction risk.
- **Sampson 95% PPV Thresholds (Pretested Populations Only)**:
  - **Egg**: $\ge 7\text{ kU/L}$
  - **Milk**: $\ge 15\text{ kU/L}$
  - **Peanut**: $\ge 14\text{ kU/L}$
  - These cutoffs do not transfer to unselected screening, where low pretest prevalence yields mostly false positives.

```mermaid
%% Food Allergy Diagnostic Logic | mode: flowchart | why: Contrasts history-guided DBPCFC and Sampson cutoffs against unselected panels
flowchart TD
  N1(["Suspected Food Allergy"]) --> N2{"Compatible Clinical History?"}
  N2 -->|"No: Unselected Screening"| N3["Avoid Shotgun Panels (Poor PPV -> Needless Diets)"]
  N2 -->|"Yes: Targeted sIgE / Prick"| N4["Sampson 95% PPV: Egg >=7, Milk >=15, Peanut >=14 kU/L"]
  N4 -->|"Equivocal"| N5["Gold Standard: DBPCFC"]
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N3 red
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N4,N5 green
```

## Connected Concepts & Graph Traversal
- **Skin Testing Contraindication**: [[Intradermal dilutional testing IDT and modified quantitative testing MQT quantify allergic sensitization to guide safe immunotherapy escalation|Skin & In Vitro Testing]]
- **Type I Mechanism**: [[The Gell and Coombs classification delineates four distinct immunologic hypersensitivity mechanisms underlying otolaryngic disease|IgE-Mediated Anaphylaxis]]
