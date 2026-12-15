---
title: "Immediate complete facial nerve paralysis following temporal bone trauma warrants electroneuronography and surgical decompression"
tags:
  - trauma
  - facial-nerve
  - temporal-bone
  - electroneuronography
  - decompression
last_revised: 2026-11-20
modified: 2026-11-20
status: complete
sources:
  - "AOCMF2012, Ch4.2, p.265"
  - "Kirtane, Ch. 30"
  - "Jackler, Ch. 9"
  - "Temporal Bone Trauma (Moneta 2014)"
aliases:
  - "Post-Traumatic Facial Nerve Paralysis"
  - "Temporal Bone Facial Nerve Decompression"
  - "Immediate vs Delayed Post-Traumatic Facial Palsy"
---

# Immediate complete facial nerve paralysis following temporal bone trauma warrants electroneuronography and surgical decompression

## Active Recall

> [!question]- How do immediate complete versus delayed incomplete post-traumatic facial paralysis differ regarding pathophysiology, prognosis, and surgical indication?
> *Answer / Clinical Rationale*: 
> - **Delayed Incomplete Paralysis** (onset 24–72 hours post-injury): Caused by secondary perineural edema, ischemia, or expanding hematoma within the fallopian canal. Has an excellent prognosis (> 95% spontaneous recovery) and is managed conservatively with high-dose intravenous corticosteroids.
> - **Immediate Complete Paralysis** (House-Brackmann VI at presentation): Indicates primary structural injury, such as **bony impingement, intraneural hematoma, or complete nerve transection**. Carries poor spontaneous recovery and warrants urgent electrodiagnostic testing and surgical exploration.

> [!question]- At what electroneuronography (ENoG) threshold and within what time window is surgical facial nerve decompression indicated?
> *Answer / Clinical Rationale*: Surgical decompression is indicated when ENoG demonstrates **greater than 90% axonal degeneration compared to the healthy contralateral side within 14 days of injury**, combined with absent voluntary motor unit action potentials on electromyography (EMG). Operating within this 14-day window before irreversible muscular motor endplate atrophy and neural fibrosis occur achieves the highest rate of facial motor recovery (recovering to House-Brackmann Grade III or better).

## Core Clinical & Mechanistic Principles

The intratemporal course of the facial nerve is constrained within a rigid bony osseous tunnel, the fallopian canal. Following a [[Temporal bone fractures classified as otic capsule violating carry high risks of sensorineural hearing loss and facial nerve transection|temporal bone fracture]], high-energy shearing forces fracture the canal walls, compressing or lacerating the nerve.

```mermaid
%% Post-Traumatic Facial Palsy Algorithm
flowchart TD
  N1(["Temporal Bone Trauma with Facial Muscle Asymmetry"]) --> N2["Document Timing: Immediate vs Delayed Palsy"]
  N2 -->|"Delayed Onset 24 to 72h"| N3["Perineural Edema: High-Dose Corticosteroids"]
  N3 -->|"Conservative Regimen"| N4(["Spontaneous Full Functional Recovery > 95 Percent"])
  N2 -->|"Immediate Complete Palsy HB VI"| N5["Perform Serial ENoG Between Days 3 and 14"]
  N5 -->|"ENoG Degeneration Exceeds 90 Percent"| N6["Urgent Surgical Exploration & Decompression"]
  N6 -->|"Transection Identified"| N7["Direct Epineurial Suture or Cable Grafting"]
  N7 -->|"Decompress Canal"| N8(["Maximizes Axonal Regeneration to HB III Functional Tone"])
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N2,N3,N4 green
  classDef purple fill:#f3e8ff,stroke:#9333ea,color:#581c87
  class N6,N7,N8 purple
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N5 red
```

Operative pearls:
1. **Surgical Approach Selection**:
   - **Serviceable Hearing Present**: Combine a transmastoid extralabyrinthine approach (for mastoid and tympanic segments) with a middle cranial fossa (MCF) approach (for labyrinthine segment and geniculate ganglion) without violating the cochlea.
   - **Profound SNHL (Dead Ear)**: A direct **translabyrinthine approach** provides rapid, complete exposure of the entire intratemporal nerve course from the cerebellopontine angle to the stylomastoid foramen.
2. **Decompression Extent**: Decompress 180° to 270° of the bony canal circumference and slit the fibrous epineurial sheath if tense intraneural edema is observed.
3. **Primary Repair**: If nerve transection is discovered, freshen ragged nerve ends with micro-scissors and perform immediate tension-free **direct epineurial repair** using 8-0 or 9-0 monofilament sutures, or interpose a greater auricular or sural nerve cable graft.
4. **Commonest Injury Sites**: At surgical exploration, traumatic facial nerve injury is usually found at the **second genu or the meatal foramen** (`Kirtane Ch. 30`), and the **geniculate ganglion** is a frequent site of destructive lesions including fracture (`Jackler Ch. 9`).
5. **Injury Site Distribution & Incomplete Paralysis Management (Moneta 2014)**:
   - *Anatomical Site Frequencies*: Ranked from most to least common in temporal bone fractures: **geniculate ganglion (66%)**, **second genu (20%)**, **tympanic segment (8%)**, and **mastoid segment (6%)**; **80% to 93%** occur at the perigeniculate region or distal labyrinthine segment due to GSPN tethering (meaning a purely transmastoid decompression may leave the injury site untouched).
   - *Incomplete Paralysis on Arrival*: Do not intervene surgically for **incomplete** facial weakness (even if present on arrival), as most patients recover full function; observe with eye protection and serial House-Brackmann grading, escalating only if it progresses to complete paralysis.

## Connected Concepts & Graph Traversal
- **Electrodiagnostic Thresholds**: [[Electroneuronography showing greater than ninety percent degeneration within fourteen days indicates severe facial nerve axonal injury|ENoG Axonal Degeneration Thresholds]]
- **Decompression Approaches**: [[Transmastoid and middle cranial fossa facial nerve decompression relieves canalicular compression|Transmastoid and Middle Cranial Fossa Decompression]]
- **End-to-End Epineurial Repair**: [[Immediate direct epineurial end-to-end repair is the gold standard for transected facial nerve injury|Direct Epineurial Nerve Repair]]
- **🔗 House-Brackmann Grading (FPRS)**: [[The House-Brackmann facial nerve grading system standardizes facial paralysis severity|House-Brackmann Grading System]]
- **Traumatic CSF Fistula**: [[Traumatic cerebrospinal fluid otorrhea and rhinorrhea are managed conservatively before considering surgical skull base repair|Traumatic CSF Leak Management]]
