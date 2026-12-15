---
title: "Auditory brainstem response waves I through V identify retrocochlear and brainstem pathology"
tags:
  - otology
  - audiology
  - abr
  - retrocochlear
last_revised: 2026-11-30
modified: 2026-11-30
status: complete
sources:
  - "KJLee, Ch15, p.305"
  - "KJLee, Ch54, p.1067"
  - "ENTSecrets"
  - "EncycloOto, Vol H, p.95"
  - "AAO-HNSF Otolaryngology Core Curriculum — Vestibular Schwannoma (Raymond, Manzoor, Peng; Walsh, Chair)"
aliases:
  - "Auditory Brainstem Response"
  - "ABR"
  - "BERA"
  - "Auditory Evoked Potentials"
---

# Auditory brainstem response waves I through V identify retrocochlear and brainstem pathology

## Active Recall

> [!question]- What anatomical structure generates Wave I of the ABR?
> *Answer / Clinical Rationale*: The **distal segment of the cochlear nerve (CN VIII)** near the spiral lamina.

> [!question]- What interaural Wave V latency difference ($IT_5$) threshold suggests retrocochlear pathology (e.g., vestibular schwannoma)?
> *Answer / Clinical Rationale*: An **$IT_5 > 0.4\text{ ms}$** difference between ears.

## Core Clinical & Mechanistic Principles
The **Auditory Brainstem Response (ABR)** records far-field surface electrical potentials generated within the first **$10\text{ milliseconds}$** following [[Acoustic reflex thresholds and reflex decay testing identify retrocochlear lesions and facial nerve pathology|acoustic]] click stimulation:
- **Anatomical Wave Generators (E-COLI Mnemonic)**:
  - **Wave I**: Distal (cochlear) segment of the **Auditory Nerve (CN VIII)**.
  - **Wave II**: **Cochlear Nucleus** (proximal CN VIII entering the brainstem).
  - **Wave III**: **Superior Olivary Complex (SOC)** in lower pons.
  - **Wave IV**: **Lateral Lemniscus** in mid-pons.
  - **Wave V**: **Inferior Colliculus** in midbrain / Lateral lemniscus termination.
- **Pearl: sources diverge on waves II–IV.** E-COLI (ENT Secrets) is the tested mapping. Lee's ordinal list shifts the brainstem waves one step: I distal CN VIII, II proximal CN VIII, III cochlear nucleus, IV olivary complex, V lateral lemniscus (KJLee Ch54). The Encyclopedia calls E-COLI "an inaccurate mnemonic": wave III arises from the caudal auditory pons, and each wave has multiple generators (EncycloOto Vol H, p.95). Waves I and V agree across all sources.
- **Diagnostic Interpeak Latency Norms (Click at 70–80 dB nHL)**:
  - **I–III Interpeak Latency**: Normal $\approx 2.0\text{ ms}$.
  - **III–V Interpeak Latency**: Normal $\approx 1.8\text{ ms}$.
  - **I–V Interpeak Latency**: Normal $\approx 4.0\text{ ms}$.

```mermaid
%% ABR Retrocochlear Screen | mode: flowchart | why: four latency criteria converge on one MRI decision
flowchart TD
  N1(["Click ABR at 70-80 dB nHL"]) --> N2["Read waves I, III, V<br>norms: I-III 2.0 ms, III-V 1.8 ms, I-V 4.0 ms"]
  N2 --> N3{"Any retrocochlear criterion?"}
  N3 -->|"Interaural wave V difference > 0.4 ms"| N4["Retrocochlear pattern"]
  N3 -->|"Absolute wave V > 6.1 ms"| N4
  N3 -->|"I-V interpeak > 4.4 ms"| N4
  N3 -->|"Poor or absent III and V with intact wave I"| N4
  N3 -->|"None"| N5(["Normal neural conduction"])
  N4 --> N6["Contrast-enhanced MRI of the IAC"]
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N2 blue
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N5 green
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N4,N6 red
```
*Figure: Any one of four latency or morphology criteria makes the ABR retrocochlear and sends the patient to MRI. Source: this note*

### Surgical Technique & Critical Safety Checks
- **Retrocochlear Tumor Criteria**:
  1. Interaural Wave V latency difference (**$IT_5 > 0.4\text{ ms}$**).
  2. Absolute Wave V latency $>6.1\text{ ms}$.
  3. Prolonged I–V interpeak interval ($>4.4\text{ ms}$).
  4. Poor morphology or absence of waves III and V with intact Wave I.
- **Role in Vestibular Schwannoma Workup (AAO-HNSF Core Curriculum)**: In vestibular schwannoma evaluation, ABR is **optional** (it does not supplant contrast-enhanced MRI as the diagnostic study of choice) and serves primarily as a **prognostic factor for hearing-preservation surgery**; videonystagmography (VNG) is similarly optional, most commonly demonstrating a reduced vestibular response on the tumor side.

## Connected Concepts & Graph Traversal
- **Wave Generators Anatomy**: [[Wave I of the ABR arises from the distal auditory nerve while wave V originates at the lateral lemniscus and inferior colliculus|ABR Generators]]
- **Retrocochlear Pathology**: [[Vestibular schwannomas arise from the Schwann cell sheath of the inferior or superior vestibular nerve|Vestibular Schwannoma Diagnosis]]
- **ANSD Differential**: [[Otoacoustic emissions evaluate outer hair cell integrity and differentiate cochlear from auditory neuropathy spectrum disorder|OAEs and ANSD]]
- **Stapedius Acoustic Reflex**: [[Acoustic reflex thresholds and reflex decay testing identify retrocochlear lesions and facial nerve pathology|Acoustic Reflex Decay Screening]]
- **Electrodiagnostic Cross-Check**: [[Electrocochleography SP to AP ratio exceeding zero point four indicates endolymphatic hydrops|ECoG vs ABR Far-Field Potentials]]
