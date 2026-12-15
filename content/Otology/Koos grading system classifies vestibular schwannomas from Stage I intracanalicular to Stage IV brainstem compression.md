---
title: "Koos grading system classifies vestibular schwannomas from Stage I intracanalicular to Stage IV brainstem compression"
tags:
  - otology
  - skull-base
  - koos-classification
  - vestibular-schwannoma
last_revised: 2026-11-09
modified: 2026-11-09
status: complete
sources:
  - "KJLee"
  - "Kirtane, Ch. 31"
  - "AAO-HNSF Otolaryngology Core Curriculum — Vestibular Schwannoma (Raymond, Manzoor, Peng; Walsh, Chair)"
aliases:
  - "Koos Classification"
  - "Koos Grading System"
  - "VS Staging"
  - "Acoustic Neuroma Stages"
---

# Koos grading system classifies vestibular schwannomas from Stage I intracanalicular to Stage IV brainstem compression

## Active Recall

> [!question]- What defines a Koos Stage III vs. Koos Stage IV vestibular schwannoma?
> *Answer / Clinical Rationale*: **Koos III touches the brainstem without compression**; **Koos IV causes significant displacement and compression of the brainstem and fourth ventricle**.

> [!question]- What is the maximal size threshold for a Koos Stage II vestibular schwannoma?
> *Answer / Clinical Rationale*: A maximal cisternal diameter of **$\le 2.0\text{ cm}$** (with no brainstem contact).

## Core Clinical & Mechanistic Principles
The **Koos Classification System** stratifies [[Vestibular schwannomas arise from the Schwann cell sheath of the inferior or superior vestibular nerve|vestibular schwannomas]] into four progressive anatomical stages based on size and relationship to the cerebellopontine angle (CPA) and brainstem:
- **The Four Koos Stages**:
  - **Koos Stage I (Intracanalicular)**: Tumor is confined entirely within the **internal auditory canal (IAC)**; no cisternal CPA extension ($<1.0\text{ cm}$).
  - **Koos Stage II (Small CPA Tumor)**: Tumor extends out of the porus acusticus into the cerebellopontine angle cistern, measuring **$\le 2.0\text{ cm}$ in maximal diameter**; **NO contact with the brainstem**.
  - **Koos Stage III (Medium CPA Tumor)**: Tumor measures **$\le 3.0\text{ cm}$ in maximal diameter**; **touches the brainstem WITHOUT displacing or compressing it**.
  - **Koos Stage IV (Large / Giant CPA Tumor)**: Tumor measures **$>3.0\text{ cm}$**; causes **marked displacement, compression, and indentation of the brainstem and fourth ventricle**, with potential obstructive hydrocephalus.
  - **Baseline Facial Function**: Over **90%** of patients are **House–Brackmann Grade I** at diagnosis (`K31`).
- **Absolute CPA Size Convention (AAO-HNSF Core Curriculum)**: Distinct from Koos radiologic staging (which tracks anatomical reach and brainstem contact), the absolute diameter convention for the CPA component guides observation and facial-nerve counseling:

| CPA Size Category | Greatest CPA Diameter | Key Management / Outcome Threshold |
| :--- | :--- | :--- |
| Small | < 1.5 cm | Observation most defensible |
| Medium | 1.5–3.0 cm | Observation, microsurgery, or radiosurgery; favorable CN VII outcomes (HB I–II >90% in small-to-medium tumors) |
| Large | > 3.0 cm | CN VII outcomes deteriorate (translabyrinthine outcomes fall off above ~3–4 cm) |

```mermaid
%% Koos Vestibular Schwannoma Classification System
flowchart TD
  N1(["Vestibular Schwannoma Staging on High-Resolution Contrast-Enhanced MRI IAC/Brain"]) --> N2{"Koos Four-Stage Classification System"}
  N2 -->|"Stage I: Intracanalicular Tumor Strictly Confined within Internal Auditory Canal (IAC)"| N3["Hearing Preservation Surgery: Middle Fossa (Lateral) or Retrosigmoid (Medial) / Wait & Scan"]
  N2 -->|"Stage II: Small CPA Extension (<=2.0 cm Max Diameter) without Contacting Brainstem"| N4["Retrosigmoid / Middle Fossa / Translabyrinthine (Non-Serviceable Hearing)"]
  N2 -->|"Stage III: Medium CPA Extension (2.1 to 3.0 cm) Contacting Brainstem without Displacement / Compression"| N5["Retrosigmoid or Translabyrinthine Resection / SRS"]
  N2 -->|"Stage IV: Large CPA Tumor (>3.0 cm) with Severe Brainstem Displacement & 4th Ventricle Distortion"| N6["Translabyrinthine or Retrosigmoid Craniotomy with Brainstem Decompression"]
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N3 blue
  classDef cyan fill:#cffafe,stroke:#0891b2,color:#164e63
  class N4 cyan
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N5 orange
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N6 red
```

### Surgical Technique & Critical Safety Checks
- **Treatment Strategy by Koos Stage**:
  - *Koos I/II*: Options include active MRI surveillance ("wait-and-scan"), stereotactic radiosurgery (Gamma Knife / CyberKnife, $12\text{–}13\text{ Gy}$), or hearing preservation microsurgery (Retrosigmoid / MCF).
  - *Koos III/IV*: Primary surgical resection ([[The translabyrinthine approach provides direct exposure of the internal auditory canal with complete hearing sacrifice|Translabyrinthine]] or Retrosigmoid) to relieve brainstem compression and prevent hydrocephalus.

## Connected Concepts & Graph Traversal
- **Schwannoma Cell Origin**: [[Vestibular schwannomas arise from the Schwann cell sheath of the inferior or superior vestibular nerve|Vestibular Schwannoma Pathophysiology]]
- **Translabyrinthine Skull Base Approach**: [[The translabyrinthine approach provides direct exposure of the internal auditory canal with complete hearing sacrifice|Translabyrinthine Approach]]
- **Retrosigmoid Hearing Preservation Approach**: [[The retrosigmoid suboccipital approach allows hearing preservation for small to medium vestibular schwannomas|Retrosigmoid Approach]]
- **Middle Fossa Intracanalicular Approach**: [[The middle cranial fossa approach provides hearing preservation for intracanalicular schwannomas with lateral fundus extension|Middle Cranial Fossa Approach]]
- **Diagnostic ABR Latencies**: [[Auditory brainstem response waves I through V identify retrocochlear and brainstem pathology|ABR Wave I-V Interpeak Latency]]
