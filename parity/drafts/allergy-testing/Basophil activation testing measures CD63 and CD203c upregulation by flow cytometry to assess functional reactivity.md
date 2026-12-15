---
title: "Basophil activation testing measures CD63 and CD203c upregulation by flow cytometry to assess functional reactivity"
tags:
  - rhinology
  - allergy-testing
  - basophil-activation-test
  - flow-cytometry
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
aliases:
  - "Basophil Activation Test"
  - "BAT CD63 CD203c"
  - "Functional IgE Assay"
sources:
  - "OKSAT allergy-testing module (q37; unverified draft)"
---

# Basophil activation testing measures CD63 and CD203c upregulation by flow cytometry to assess functional reactivity

## Active Recall

> [!question]- Which surface markers are quantified in a basophil activation test (BAT), and what advantage does it offer over serum specific IgE?
> *Answer / Clinical Rationale*: BAT quantifies ex vivo upregulation of **CD63** and **CD203c** on basophils by **flow cytometry** after allergen stimulation. Because it is functional rather than binding-based, it distinguishes clinical reactivity from mere sensitization better than serum sIgE.

> [!question]- What are the principal technical limitations of the basophil activation test?
> *Answer / Clinical Rationale*: BAT requires **fresh blood and rapid processing**, and **non-responder basophils occur in approximately 10%** of patients.

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
The **basophil activation test (BAT)** is an ex vivo functional assay that complements [[Intradermal dilutional testing IDT and modified quantitative testing MQT quantify allergic sensitization to guide safe immunotherapy escalation|skin and serum IgE testing]] and [[Nonallergic rhinitis with eosinophilia syndrome NARES features nasal eosinophilia without IgE sensitization and represents a precursor to Samter triad|local allergic rhinitis workup]]:

- **Mechanism & Readout**: Ex vivo allergen stimulation cross-links basophil-bound IgE, inducing surface upregulation of **CD63** and **CD203c** quantified by **flow cytometry**.
- **Clinical Role**: Functional reactivity correlates better with clinical reactivity than binding-based sIgE; used in drug and food allergy research and clinically in Europe, as well as in local allergic rhinitis evaluation.
- **Limitations**: Requires **fresh blood** with **rapid processing**, and roughly **10%** of individuals have **non-responder basophils**.

```mermaid
%% Basophil Activation Test Workflow | mode: flowchart | why: Summarizes ex vivo stimulation, flow cytometry markers, and non-responder limitation
flowchart TD
  N1(["Fresh Whole Blood + Ex Vivo Allergen"]) --> N2["Flow Cytometry: CD63 & CD203c Upregulation"]
  N2 -->|"Positive Upregulation"| N3["Functional Reactivity Confirmed"]
  N2 -->|"~10% Non-Responder Basophils"| N4["Uninterpretable / Non-Responder"]
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N3 green
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N4 orange
```

## Connected Concepts & Graph Traversal
- **Local Allergic Rhinitis**: [[Nonallergic rhinitis with eosinophilia syndrome NARES features nasal eosinophilia without IgE sensitization and represents a precursor to Samter triad|Local Allergic Rhinitis]]
- **Standard Allergy Testing**: [[Intradermal dilutional testing IDT and modified quantitative testing MQT quantify allergic sensitization to guide safe immunotherapy escalation|In Vitro Specific IgE]]
- **Effector Cell Biology**: [[The Gell and Coombs classification delineates four distinct immunologic hypersensitivity mechanisms underlying otolaryngic disease|Mast Cell & Basophil Degranulation]]
