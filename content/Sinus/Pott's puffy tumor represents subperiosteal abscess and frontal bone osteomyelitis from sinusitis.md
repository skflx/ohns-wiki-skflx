---
title: "Pott's puffy tumor represents subperiosteal abscess and frontal bone osteomyelitis from sinusitis"
tags:
  - rhinology
  - potts-puffy-tumor
  - osteomyelitis
  - emergencies
last_revised: 2026-11-20
modified: 2026-11-20
status: complete
sources:
  - "AtlasESS19, Ch32, p.4"
  - "EPOS 2020 (Fokkens et al., Rhinology 2020;58 Suppl 29:1–464)"
aliases:
  - "Pott's Puffy Tumor"
  - "Frontal Bone Osteomyelitis"
  - "Subperiosteal Frontal Abscess"
---

# Pott's puffy tumor represents subperiosteal abscess and frontal bone osteomyelitis from sinusitis

## Active Recall

> [!question]- What anatomical vascular network allows frontal sinusitis to spread through intact bone to create a Pott's puffy tumor?
> *Answer / Clinical Rationale*: The **valveless diploic veins of Breschet**, which allow bidirectional septic thrombophlebitis to spread through the marrow space of the frontal bone.

> [!question]- What intracranial complications are frequently associated with Pott's puffy tumor?
> *Answer / Clinical Rationale*: **Epidural abscess, subdural empyema, meningitis, cavernous/superior sagittal sinus thrombosis**, and frontal lobe cerebritis/abscess.

## Core Clinical & Mechanistic Principles
First described by Sir Percivall Pott in 1760, **Pott’s Puffy Tumor** is a **subperiosteal abscess of the anterior frontal bone associated with underlying frontal bone osteomyelitis**, arising as a direct complication of untreated or inadequately treated frontal sinusitis.

```mermaid
%% Pott Puffy Tumor Diagnostic and Surgical Escalation
flowchart TD
  N1(["Forehead Fluctuant Swelling + Fever + Frontal Headache post-Sinusitis"]) --> N2["Contrast-Enhanced CT & MRI Brain / Sinus"]
  N2 --> N3["Identifies Frontal Sinus Opacification + Anterior/Posterior Bone Erosion"]
  N3 --> N4{"Assess Posterior Table & Intracranial Extension"}
  N4 -->|"Isolated Anterior Table Erosion + Subperiosteal Abscess"| N5["Endoscopic Frontal Sinusotomy (Draf IIa/IIb) + Percutaneous Drainage"]
  N5 --> N6["6-8 Weeks Targeted IV Antibiotics (Staph / Strep / Anaerobes)"]
  N4 -->|"Posterior Table Erosion + Epidural Abscess / Subdural Empyema"| N7["Combined Endoscopic Draf III + Open Craniotomy Neurosurical Drainage"]
  N7 --> N6
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N5,N6 green
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N2,N3 orange
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N7 red
```

### Clinical Presentation & Multimodal Management
- **Triad**: Forehead swelling/edema, severe frontal headache, and fever.
- **Microbiology**: Polymicrobial (Streptococcus milleri/anginosus group, *Staphylococcus aureus*, anaerobes).
- **Treatment**: Combined **endoscopic [[The uncinate process superior attachment dictates the frontal sinus drainage pathway|frontal sinus]] drainage (Draf IIa/Draf III)** + incision and drainage of subperiosteal abscess + **$6\text{ weeks}$ of targeted intravenous antibiotic therapy**.
- **EPOS 2020 Complication Grouping**: EPOS 2020 classifies acute rhinosinusitis complications into **orbital** (preseptal and orbital cellulitis, subperiosteal and orbital abscess; children dominate orbital cases), **intracranial** (epidural and subdural empyema, brain abscess, meningitis, encephalitis, superior sagittal and cavernous sinus thrombosis), and **osseous** (frontal osteomyelitis, Pott's puffy tumor, frontocutaneous fistula). Because intracranial extension can coexist with Pott's puffy tumor, imaging with contrast is part of the work-up.

## Connected Concepts & Graph Traversal
- **Anatomical Boundary**: [[The frontal recess is bounded by the agger nasi, middle turbinate, and skull base|Frontal Recess Anatomy]]
- **Endoscopic Drainage**: [[Draf IIa frontal sinusotomy resects the sinus floor between middle turbinate and lamina|Draf IIa Sinusotomy]]
- **Percutaneous Drainage**: [[Frontal sinus trephination provides combined endoscopic and percutaneous visualization and irrigation|Frontal Trephination]]
- **Open Surgical Obliteration**: [[Osteoplastic flap with frontal sinus obliteration manages lateral frontal disease and osteomyelitis|Osteoplastic Flap]]
- **Orbital Decompression**: [[Retrobulbar hematoma requires emergent bedside lateral canthotomy and cantholysis|Retrobulbar Hematoma Protocol]]
