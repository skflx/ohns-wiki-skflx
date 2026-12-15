---
title: "A bony cochlear nerve canal narrower than one point four millimeters and oblique-sagittal MRI identify cochlear nerve deficiency"
tags:
  - otology
  - imaging
  - cochlear-nerve-deficiency
  - bcnc
  - cochlear-implantation
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
sources:
  - "Kirtane, Ch. 2"
  - "Stjernholm C, Muren C, 2002 (PMID 11876597)"
  - "McClay JE et al. (PMID 18794439)"
  - "Jeong SW, Kim LS (PMID 23768056)"
  - "Valero J et al. (PMID 21750462)"
aliases:
  - "Bony Cochlear Nerve Canal"
  - "BCNC Stenosis"
  - "Cochlear Nerve Deficiency"
  - "Cochlear Nerve Aplasia"
---

# A bony cochlear nerve canal narrower than one point four millimeters and oblique-sagittal MRI identify cochlear nerve deficiency

## Active Recall

> [!question]- What are the normal CT dimensions of the bony cochlear nerve canal (BCNC) and the cutoffs for abnormality?
> *Answer / Clinical Rationale*: Normal BCNC diameter is **~1.9–2.6 mm** overall (**1.91–1.98 mm** on CT; **2.58 mm** in anatomical casts). A diameter **< 1.4 mm** suggests a cochlear nerve abnormality, whereas **> 3.0 mm** suggests other inner ear anomalies (`Stjernholm & Muren 2002`).

> [!question]- Why is a normal-calibre IAC on temporal bone CT insufficient to rule out cochlear nerve deficiency before cochlear implantation?
> *Answer / Clinical Rationale*: Roughly **one-third** of deficient cochlear nerves sit inside a **normal-calibre IAC** (`McClay 2008`). Both BCNC measurement on CT and direct inspection of the anteroinferior cochlear nerve dot on **oblique-sagittal heavily T2-weighted 3D MRI** are required.

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
The **bony cochlear nerve canal (BCNC)** is the short bony channel leading from the anteroinferior IAC fundus into the cochlear modiolus (`Kirtane Ch. 2`; `Stjernholm & Muren 2002`):
- **BCNC Thresholds (`Stjernholm & Muren 2002`, PMID 11876597)**:
  - *Normal Diameter*: **1.9–2.6 mm** overall (**1.91–1.98 mm** on CT, roughly 2 mm; **2.58 mm** in anatomical casts).
  - *Stenotic Cutoff*: **< 1.4 mm** points toward a cochlear nerve abnormality (adopted threshold; cutoffs vary across series).
  - *Widened Cutoff*: **> 3.0 mm** points toward other inner ear anomalies.
- **The Normal-IAC Trap & Pediatric CI Outcomes (`McClay 2008`; `Jeong 2013`; `Valero 2012`)**:
  - While IAC stenosis (< 2 mm) strongly correlates with CN VIII aplasia or severe hypoplasia, **roughly one-third of deficient cochlear nerves reside in a normal-calibre IAC** (`McClay 2008`).
  - BCNC width and cochlear nerve calibre predict [[Cochlear implant candidacy criteria include severe to profound bilateral sensorineural hearing loss|cochlear implant]] outcomes in auditory neuropathy spectrum disorder (ANSD) (`Jeong 2013`). Children with auditory nerve hypoplasia (**2.5%** of one pediatric CI programme) achieve poor outcomes with a cochlear implant (`Valero 2012`).

*Figure: Cochlear Nerve Aplasia on Oblique-Sagittal MRI with Narrow BCNC Inset (mri-cnd-aplasia.svg) ↗ https://skflx.github.io/oksat-learn.html?g=iac-anatomy&c=imaging*

```mermaid
%% Cochlear Nerve Deficiency Workup | mode: flowchart | why: prevents missing CND in a normal-calibre IAC on CT
flowchart TD
  N1(["Child with Severe-to-Profound SNHL / ANSD Evaluated for CI"]) --> N2["Temporal Bone CT: Measure IAC & BCNC"]
  N2 -->|"IAC < 2 mm or BCNC < 1.4 mm"| N3["High Suspicion for Cochlear Nerve Deficiency"]
  N2 -->|"Normal IAC (4-8 mm) & BCNC >= 1.4 mm"| N4["Still Cannot Exclude CND (~1/3 in Normal IAC)"]
  N3 --> N5["Oblique-Sagittal Heavily T2 3D MRI Perpendicular to IAC"]
  N4 --> N5
  N5 -->|"Absent / Hypoplastic Anteroinferior Dot"| N6["Poor CI Prognosis -> Counsel Family"]
  N5 -->|"Normal 4-Dot Pattern"| N7["Proceed with Cochlear Implantation Workup"]
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N1,N2,N5 blue
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N7 green
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N4 orange
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N3,N6 red
```

### Surgical Technique & Critical Safety Checks
- **Pre-Implant Imaging Standard**: Never clear a pediatric CI candidate on CT alone; always verify the anteroinferior cochlear nerve dot on oblique-sagittal heavily T2-weighted MRI.

## Connected Concepts & Graph Traversal
- **Cochlear Implantation**: [[Cochlear implant candidacy criteria include severe to profound bilateral sensorineural hearing loss|Cochlear Implant Candidacy]]
- **Auditory Brainstem Implant**: [[Auditory Brainstem Implantation ABI bypasses the cochlea and cochlear nerve to stimulate the cochlear nucleus in NF2|Auditory Brainstem Implantation]]
- **ANSD Evaluation**: [[Otoacoustic emissions evaluate outer hair cell integrity and differentiate cochlear from auditory neuropathy spectrum disorder|OAE & ANSD Differentiation]]
- **Inner Ear Malformations**: [[Inner ear malformations are classified by Jackler and Sennaroglu based on embryonic arrest timing and cochleovestibular architecture|Inner Ear Malformations]]
