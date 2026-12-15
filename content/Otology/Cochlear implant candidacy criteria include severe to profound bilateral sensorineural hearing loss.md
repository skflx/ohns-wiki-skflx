---
title: "Cochlear implant candidacy criteria include severe to profound bilateral sensorineural hearing loss"
tags:
  - otology
  - audiology
  - cochlear-implantation
  - candidacy-criteria
last_revised: 2026-11-30
modified: 2026-11-30
status: complete
sources:
  - "CummingsReview2017, Ch2, p.16–17"
  - "CummingsPed2021, Ch17"
aliases:
  - "Cochlear Implant Candidacy"
  - "CI Criteria"
  - "AzBio Testing"
  - "CNC Words"
---

# Cochlear implant candidacy criteria include severe to profound bilateral sensorineural hearing loss

## Active Recall

> [!question]- What is the Medicare / CMS AzBio sentence recognition threshold for adult cochlear implant candidacy?
> *Answer / Clinical Rationale*: An **AzBio sentence recognition score $\le 60\%$** in the best-aided condition.

> [!question]- What is the minimum FDA-approved age for cochlear implantation in infants with profound bilateral sensorineural hearing loss?
> *Answer / Clinical Rationale*: **9 months of age** (with evidence of failure of auditory milestone development with hearing aids).

## Core Clinical & Mechanistic Principles
**Cochlear Implantation (CI)** bypasses damaged or absent inner ear hair cells to directly stimulate the spiral ganglion cells of the auditory nerve electrically:
- **Adult Candidacy Criteria (FDA & CMS / Medicare Guidelines)**:
  - **Audiometric Thresholds**: Moderate-to-profound (or severe-to-profound) bilateral sensorineural hearing loss.
  - **Speech Discrimination Scores (in Best-Aided Condition)**:
    - *Traditional FDA Criteria*: $\le 50\%$ sentence recognition in the ear to be implanted and $\le 60\%$ in the contralateral ear / binaural condition on open-set sentence testing (HINT / AzBio).
    - *CMS / Medicare (2022 Expanded Criteria)*: **$\le 60\%$ on AzBio sentence testing in quiet or noise**.
    - *The "60/60" Clinical Referral Guideline*: A rapid screening metric to identify potential adult candidates: patients with better-ear **unaided pure-tone average (PTA) $\ge 60\text{ dB}$** and **monosyllabic word recognition score (WRS) $\le 60\%$** in the better ear warrant immediate referral for comprehensive multidisciplinary CI evaluation.
  - Limited benefit from properly fitted bilateral [[Hearing aid selection is driven by audiometric configuration and verified with real-ear measurement|hearing aids]].
- **Pediatric Candidacy Criteria**:
  - **Infants (9 to 24 Months)**: Bilateral profound SNHL ($\ge 90\text{ dB HL}$); lack of auditory skill progression with hearing aids.
  - **Children (2 to 17 Years)**: Bilateral severe-to-profound SNHL; **$\le 30\%$ on open-set word/sentence testing (PBK / MLNT / LNT)**.
  - **Pediatric Outcomes, Contraindications & Post-Meningitis Urgency (CummingsPed2021 Ch. 17)**:
    - Children implanted **before 12 months** achieve language comparable to hearing peers; **bilateral access** (bilateral CI or bimodal) yields better speech and language than a single implant, and sequential implantation should keep the inter-implant interval short.
    - **Absolute contraindications** are limited to an **absent cochlea (cochlear aplasia)** and **ossification preventing insertion**; **cochlear nerve deficiency (CND)** is **not** an absolute contraindication (try CI in one ear before considering an ABI in bilateral CND). A **deficient modiolus** risks electrode entry into the IAC with CSF leak and meningitis.
    - **Post-Meningitic Ossification**: After bacterial (especially pneumococcal) meningitis, **labyrinthine fibrosis precedes ossification** and appears first as **loss of perilymph signal on T2 MRI (not CT)**; early ossification justifies **prompt CI even outside standard FDA criteria**.

```mermaid
%% Cochlear Implant Candidacy Evaluation Matrix
flowchart TD
  N1(["Bilateral Severe-to-Profound Sensorineural Hearing Loss refractory to Optimal Hearing Aids"]) --> N2{"Adult vs Pediatric Candidacy Criteria (FDA / CMS Guidelines)"}
  N2 -->|"Adult Protocol: AzBio Sentence Score <=50-60% in Ear to be Implanted (or <=60% in Best-Aided Condition)"| N3["Adult CI Candidate"]
  N2 -->|"Pediatric Protocol (Age >=9-12 Months): Profound SNHL Bilaterally (>90 dB) with Minimal Auditory Skill Progress"| N4["Pediatric CI Candidate"]
  N3 --> N5["Preoperative High-Resolution Temporal Bone CT & Fast-Spin Echo MRI IAC/Brain"]
  N4 --> N5
  N5 --> N6{"Anatomical Feasibility & Safety Check"}
  N6 -->|"Cochlear Nerve Aplasia or Complete Labyrinthine Aplasia (Michel Aplasia)"| N7["CI CONTRAINDICATED (Candidate for Auditory Brainstem Implant ABI)"]
  N6 -->|"Patent Cochlea & Intact Cochlear Nerve"| N8["Proceed with Cochlear Implantation (Scala Tympani Insertion)"]
  classDef cyan fill:#cffafe,stroke:#0891b2,color:#164e63
  class N4 cyan
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N3 green
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N5,N8 orange
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N7 red
```

### Surgical Technique & Critical Safety Checks
- **Expanded Indications**: Single-Sided Deafness (SSD), asymmetric hearing loss, and hybrid / electro-acoustic stimulation (EAS) for preserved low-frequency hearing.

## Connected Concepts & Graph Traversal
- **Round Window Insertion Craft**: [[Round window and extended round window insertions minimize intracochlear acoustic trauma|Round Window Insertion]]
- **Scala Tympani Preservation**: [[Scala tympani electrode array placement preserves residual hearing and avoids basilar membrane translocation|Scala Tympani Placement]]
- **Electrophysiological Telemetry**: [[Intraoperative neural response telemetry NRT confirms auditory nerve fiber stimulation|Neural Response Telemetry]]
- **Preoperative Meningitis Prophylaxis**: [[Streptococcus pneumoniae vaccination is mandatory prior to cochlear implantation to prevent post-implantation bacterial meningitis|Pneumococcal Vaccination in CI Recipients]]
- **Alternative Brainstem Stimulation**: [[Auditory Brainstem Implantation ABI bypasses the cochlea and cochlear nerve to stimulate the cochlear nucleus in NF2|Auditory Brainstem Implantation]]
- **Device Failure Workup**: [[Cochlear implant failure is categorized into hard failure and soft failure requiring systematic integrity testing before revision explantation and reimplantation|Hard vs Soft CI Failure]]
- **Hybrid Candidacy for Residual Hearing**: [[Electroacoustic stimulation preserves residual low-frequency acoustic hearing while providing high-frequency electrical cochlear stimulation for steep high-frequency sensorineural loss|Electroacoustic Stimulation / Hybrid CI]]
