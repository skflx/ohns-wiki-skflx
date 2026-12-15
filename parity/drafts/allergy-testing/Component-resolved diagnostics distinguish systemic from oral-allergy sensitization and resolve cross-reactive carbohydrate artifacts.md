---
title: "Component-resolved diagnostics distinguish systemic from oral-allergy sensitization and resolve cross-reactive carbohydrate artifacts"
tags:
  - rhinology
  - allergy-testing
  - crd
  - peanut-allergy
  - ccd
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
aliases:
  - "Component-Resolved Diagnostics"
  - "Ara h 2 vs Ara h 8"
  - "Cross-Reactive Carbohydrate Determinants"
sources:
  - "OKSAT allergy-testing module (q33, q34; unverified draft)"
---

# Component-resolved diagnostics distinguish systemic from oral-allergy sensitization and resolve cross-reactive carbohydrate artifacts

## Active Recall

> [!question]- How does component-resolved diagnostics distinguish systemic peanut risk from oral allergy symptoms?
> *Answer / Clinical Rationale*: **Ara h 2** (2S albumin storage protein) predicts **systemic reaction**, whereas **Ara h 8** (PR-10 birch homolog) predicts **oral symptoms only**—whole-peanut IgE cannot separate these two phenotypes.

> [!question]- What are cross-reactive carbohydrate determinants (CCDs), and what laboratory pattern suggests them?
> *Answer / Clinical Rationale*: **CCDs** are plant and insect glycans that bind IgE broadly with little clinical significance, producing **multiple weak-positive (class 1–2) in vitro results** across a panel; component testing to protein epitopes resolves the artifact.

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
**Component-resolved diagnostics (CRD)** measures IgE against individual purified or recombinant allergenic proteins rather than whole extracts, sharpening risk stratification beyond standard [[Intradermal dilutional testing IDT and modified quantitative testing MQT quantify allergic sensitization to guide safe immunotherapy escalation|skin and in vitro testing]].

| Component / Epitope | Allergen / Protein Family | Clinical Significance |
| :--- | :--- | :--- |
| **Ara h 2** | Peanut 2S albumin storage protein | Predicts systemic reaction |
| **Ara h 8** | Peanut PR-10 (birch homolog) | Predicts oral symptoms only |
| **Bet v 1** | Birch PR-10 | Birch pollen–food cross-reactivity |
| **Bet v 2** | Birch profilin | Panallergen cross-reactivity |
| **Pru p 3** | Peach nsLTP (Mediterranean) | Heat-stable systemic reaction risk |
| **Omega-5 gliadin** | Wheat | Wheat-dependent exercise-induced anaphylaxis |
| **CCDs** | Plant and insect glycans | Multiple weak-positive (class 1–2) in vitro false positives |

**Key Links**: [[Intradermal dilutional testing IDT and modified quantitative testing MQT quantify allergic sensitization to guide safe immunotherapy escalation|In Vitro sIgE Testing]] • [[Allergen immunotherapy induces regulatory T cells and IgG4 blocking antibodies to modulate allergic rhinitis and prevent asthma progression|Allergen Immunotherapy]]

```mermaid
%% Component-Resolved Diagnostics Stratification | mode: flowchart | why: Separates systemic storage/nsLTP proteins from labile PR-10 and CCD artifacts
flowchart TD
  N1(["Positive Whole-Extract sIgE"]) --> N2{"Component-Resolved Diagnostics"}
  N2 -->|"Ara h 2 / Pru p 3 / Omega-5 Gliadin"| N3["Systemic Anaphylaxis Risk"]
  N2 -->|"Ara h 8 / Bet v 1 / Bet v 2"| N4["Oral Symptoms / Panallergen Cross-Reactivity"]
  N2 -->|"Multiple Class 1-2 Positives Only"| N5["CCD Glycan Artifact -> Test Protein Epitopes"]
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N3 red
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N4 green
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N5 blue
```

## Connected Concepts & Graph Traversal
- **In Vitro Testing**: [[Intradermal dilutional testing IDT and modified quantitative testing MQT quantify allergic sensitization to guide safe immunotherapy escalation|In Vitro Specific IgE]]
- **Immunotherapy Selection**: [[Allergen immunotherapy induces regulatory T cells and IgG4 blocking antibodies to modulate allergic rhinitis and prevent asthma progression|Allergen Immunotherapy]]
- **Type I Mechanism**: [[The Gell and Coombs classification delineates four distinct immunologic hypersensitivity mechanisms underlying otolaryngic disease|IgE Hypersensitivity]]
