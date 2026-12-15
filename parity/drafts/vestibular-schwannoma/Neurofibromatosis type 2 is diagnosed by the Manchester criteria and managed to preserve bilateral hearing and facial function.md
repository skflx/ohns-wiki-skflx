---
title: "Neurofibromatosis type 2 is diagnosed by the Manchester criteria and managed to preserve bilateral hearing and facial function"
tags:
  - otology
  - skull-base
  - neurofibromatosis-2
  - manchester-criteria
  - vestibular-schwannoma
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
sources:
  - "AAO-HNSF Otolaryngology Core Curriculum — Vestibular Schwannoma (Raymond, Manzoor, Peng; Walsh, Chair)"
aliases:
  - "NF2"
  - "Neurofibromatosis Type 2"
  - "Manchester Criteria"
  - "Bilateral Vestibular Schwannoma"
---

# Neurofibromatosis type 2 is diagnosed by the Manchester criteria and managed to preserve bilateral hearing and facial function

## Active Recall

> [!question]- What are the four diagnostic pathways of the Manchester criteria for Neurofibromatosis Type 2 (NF2)?
> *Answer / Clinical Rationale*: (1) **Bilateral vestibular schwannomas**; (2) a **first-degree relative with NF2** plus either unilateral VS or two NF2-associated lesions (meningioma, schwannoma, glioma, neurofibroma, cataract); (3) **unilateral VS plus two NF2-associated lesions**; or (4) **multiple meningiomas** plus unilateral VS or two NF2-associated lesions.

> [!question]- What is the initial diagnostic imaging and surveillance protocol for a newly diagnosed NF2 patient?
> *Answer / Clinical Rationale*: **Whole-brain and whole-spine MRI** initially (to survey multifocal CNS disease), followed by surveillance MRI every **6–12 months**, alongside audiometry, vestibular testing, and genetic testing.

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
**Neurofibromatosis Type 2 (NF2)** (incidence **~1 in 60,000**) is an autosomal-dominant tumor-suppressor syndrome caused by germline inactivation of the **NF2 gene on chromosome 22q12.2** (encoding **merlin/schwannomin**), accounting for **~5%** of all [[Vestibular schwannomas arise from the Schwann cell sheath of the inferior or superior vestibular nerve|vestibular schwannomas]]:
- **Genetics, De Novo Rate & Mosaicism**:
  - Inherited autosomal-dominantly with **near-complete penetrance** and **variable expressivity**.
  - Roughly **50% of cases arise de novo** (no affected parent), and **~35% of these are mosaic** (mutation in only a subset of cells).
  - **Mosaicism** produces milder, sometimes unilateral or regionally limited disease and lowers blood genetic testing yield; NF2 mutations are identifiable in **~93% of non-mosaic cases**. A negative family history therefore never excludes NF2 in a young patient with bilateral tumors.
- **Clinical Presentation & Workup**:
  - Typically presents in the **teenage years** with VS or spinal tumors (hearing loss, tinnitus, imbalance, cranial neuropathy, or focal weakness).
  - Initial workup mandates **whole-brain and whole-spine MRI** (with surveillance every **6–12 months**), **audiometry**, **vestibular testing**, and **genetic testing**.

| Manchester Criteria Pathway | Diagnostic Requirement |
| :--- | :--- |
| Pathway 1 | Bilateral vestibular schwannomas |
| Pathway 2 | First-degree relative with NF2 + unilateral VS OR two NF2-associated lesions |
| Pathway 3 | Unilateral VS + two NF2-associated lesions |
| Pathway 4 | Multiple meningiomas + unilateral VS OR two NF2-associated lesions |

*NF2-associated lesions: meningioma, schwannoma, glioma, neurofibroma, cataract.*

- **Management, Bevacizumab & Auditory Rehabilitation**:
  - Bilateral tumors grow at similar rates, with **hearing loss expected by the third decade**. Management is individualized around preserving **bilateral hearing and facial function** (balancing resection of large tumors against the risk of bilateral profound deafness).
  - **Medical Therapy**: Growing VS express **VEGF**, providing the rationale for **bevacizumab (anti-VEGF)**, which has shown promising radiographic and hearing response rates specifically in **NF2-related VS**.
  - **Auditory Rehabilitation**: Choice between a [[Cochlear implant candidacy criteria include severe to profound bilateral sensorineural hearing loss|cochlear implant (CI)]] and an [[Auditory Brainstem Implantation ABI bypasses the cochlea and cochlear nerve to stimulate the cochlear nucleus in NF2|auditory brainstem implant (ABI)]] depends primarily on the **integrity/status of the cochlear nerve** (CI when intact; ABI onto the cochlear nucleus when sacrificed or non-functional).

```mermaid
%% NF2 Diagnosis, Surveillance, and Rehabilitation | mode: flowchart | why: links Manchester criteria to whole-neuraxis MRI, bevacizumab, and CI vs ABI
flowchart TD
  N1(["Young Patient with Bilateral VS or Manchester Criteria"]) --> N2["Whole-Brain & Whole-Spine MRI + Genetic / Audiovestibular Testing"]
  N2 --> N3["MRI Surveillance Every 6-12 Months; Preserve Hearing & CN VII"]
  N3 -->|"Growing VEGF+ Tumor"| N4["Consider Bevacizumab (Anti-VEGF)"]
  N3 -->|"Auditory Rehabilitation"| N5{"Cochlear Nerve Intact?"}
  N5 -->|"Yes"| N6["Cochlear Implantation (CI)"]
  N5 -->|"No"| N7["Auditory Brainstem Implant (ABI)"]
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N2,N3 blue
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N6 green
  classDef purple fill:#f3e8ff,stroke:#9333ea,color:#581c87
  class N4,N7 purple
```

### Surgical Technique & Critical Safety Checks
- **Distinction from NF1**: NF1 is caused by **neurofibromin** on **chromosome 17** and does not cause bilateral vestibular schwannomas.
- **Mosaicism Counseling**: Negative peripheral blood genetic testing does not rule out NF2 in a mosaic patient with bilateral VS.

## Connected Concepts & Graph Traversal
- **Sporadic vs NF2 Biology**: [[Vestibular schwannomas arise from the Schwann cell sheath of the inferior or superior vestibular nerve|Vestibular Schwannoma Pathophysiology]]
- **Cochlear Nerve Bypass**: [[Auditory Brainstem Implantation ABI bypasses the cochlea and cochlear nerve to stimulate the cochlear nucleus in NF2|Auditory Brainstem Implantation]]
- **Cochlear Nerve Intact Option**: [[Cochlear implant candidacy criteria include severe to profound bilateral sensorineural hearing loss|Cochlear Implant Candidacy]]
- **Single-Sided Rehabilitation**: [[Single-sided deafness is rehabilitated via CROS hearing aids, osseointegrated bone conduction implants, and cochlear implantation|SSD Rehabilitation]]
- **Surgical Corridor**: [[The translabyrinthine approach provides direct exposure of the internal auditory canal with complete hearing sacrifice|Translabyrinthine Approach]]
