---
title: "The Sunnybrook Facial Grading System and eFACE quantify regional voluntary motion, resting symmetry, and synkinesis"
tags:
  - fprs
  - facial-nerve
  - clinical-grading
  - sunnybrook
  - eface
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
sources:
  - "AAO-HNSF Otolaryngology Core Curriculum — Facial Reanimation (Lu, Baddour, Coviello)"
aliases:
  - "Sunnybrook Facial Grading System"
  - "eFACE"
  - "Sunnybrook Composite Score"
---

# The Sunnybrook Facial Grading System and eFACE quantify regional voluntary motion, resting symmetry, and synkinesis

## Active Recall

> [!question]- What formula calculates the Sunnybrook Facial Grading System composite score, and what is its range?
> *Answer / Clinical Rationale*: **Composite score = Voluntary movement score − Resting symmetry score − Synkinesis score**, ranging from **0 to 100** (where **100 = normal**; subtracting deficits means a higher score reflects better function).

> [!question]- Why is the Sunnybrook scale preferred over the House-Brackmann scale for tracking facial synkinesis and treatment response?
> *Answer / Clinical Rationale*: Unlike the gross [[The House-Brackmann facial nerve grading system standardizes facial paralysis severity|House-Brackmann scale]], the Sunnybrook system **quantifies regional function**, **captures synkinesis severity numerically**, and is **responsive to longitudinal treatment changes**.

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
The **Sunnybrook Facial Grading System** is a regional, weighted clinical scale (0–100; 100 = normal) that offers greater sensitivity than the [[The House-Brackmann facial nerve grading system standardizes facial paralysis severity|House-Brackmann (HB) scale]] for evaluating [[Facial synkinesis is managed with selective neurolysis, myectomy, and botulinum toxin titration|nonflaccid facial palsy (NFFP) and synkinesis]] as well as longitudinal response to therapy.

$$\text{Sunnybrook Composite Score} = \text{Voluntary Movement Score} - \text{Resting Symmetry Score} - \text{Synkinesis Score}$$

| Sunnybrook Domain | Subsites / Expressions Assessed | Scoring & Weighting |
| :--- | :--- | :--- |
| Resting symmetry | Eye, cheek (nasolabial fold), mouth | Scored per region and multiplied by 5 |
| Voluntary motion | Brow lift, gentle eye closure, snarl, open-mouth smile, lip pucker | Summed across 5 expressions and multiplied by 4 |
| Synkinesis | Same 5 standard expressions | Rated on a 0–3 scale per expression |

The **eFACE** is an electronic, app-based **16-item** facial grading instrument providing even finer longitudinal tracking through separate **static, dynamic, and synkinesis subscores**, and is increasingly used in clinical trials and high-volume facial nerve programs.

```mermaid
%% Sunnybrook Facial Grading System Composite Calculation
flowchart TD
  N1(["Sunnybrook Clinical Assessment"]) --> N2["1. Resting Symmetry (Eye, Cheek/NLF, Mouth x 5)"]
  N1 --> N3["2. Voluntary Motion (5 Expressions Summed x 4)"]
  N1 --> N4["3. Synkinesis (Same 5 Expressions Rated 0-3)"]
  N3 --> N5["Composite = Voluntary - Resting - Synkinesis (0-100; 100 = Normal)"]
  N2 --> N5
  N4 --> N5
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N2,N3,N4 blue
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N5 green
```


## Connected Concepts & Graph Traversal
- **Gross Clinical Scale**: [[The House-Brackmann facial nerve grading system standardizes facial paralysis severity|House-Brackmann Scale]]
- **Synkinesis & NFFP**: [[Facial synkinesis is managed with selective neurolysis, myectomy, and botulinum toxin titration|Facial Synkinesis & NFFP]]
- **Acute Idiopathic Palsy**: [[Acute Bell's palsy presents with unilateral lower motor neuron facial paralysis treated with early oral steroids|Acute Bell's Palsy]]
