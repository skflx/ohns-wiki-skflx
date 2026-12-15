---
title: "EPOS 2020 defines rhinosinusitis by two cardinal symptoms plus objective evidence and classifies ARS, recurrent ARS, and CRS by duration"
tags:
  - rhinology
  - rhinosinusitis
  - epos-2020
  - diagnostic-criteria
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
sources:
  - "EPOS 2020 (Fokkens et al., Rhinology 2020;58 Suppl 29:1–464)"
aliases:
  - "EPOS 2020 Rhinosinusitis Definition"
  - "Recurrent Acute Rhinosinusitis"
  - "Adult vs Pediatric Rhinosinusitis Criteria"
---

# EPOS 2020 defines rhinosinusitis by two cardinal symptoms plus objective evidence and classifies ARS, recurrent ARS, and CRS by duration

## Active Recall

> [!question]- How does the EPOS 2020 pediatric clinical definition of rhinosinusitis differ from the adult definition?
> *Answer / Clinical Rationale*: In children, **cough** replaces reduction or loss of smell as a cardinal symptom, alongside nasal blockage/obstruction/congestion or nasal discharge (plus facial pain/pressure) and objective endoscopic or CT evidence.

> [!question]- What separates recurrent acute rhinosinusitis (RARS) from chronic rhinosinusitis (CRS) with exacerbations?
> *Answer / Clinical Rationale*: **Symptom-free intervals** between episodes: RARS requires at least **4 episodes per year** meeting ARS criteria with complete symptom clearance between episodes (EPOS also advises confirming at least one episode by endoscopy and/or CT), whereas persistent symptoms for $\ge 12\text{ weeks}$ define CRS.

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
Under **EPOS 2020**, rhinosinusitis requires both a **symptom arm** and an **objective arm** because symptoms alone overlap with allergic and nonallergic rhinitis and overestimate prevalence when used without examination or imaging.

- **Adult Clinical Definition ("2 + 1 + 1")**:
  1. **At least 2 symptoms**, one of which MUST be **nasal blockage/obstruction/congestion** or **nasal discharge** (anterior or posterior), plus facial pain/pressure and/or reduced or lost smell.
  2. **Plus objective evidence**: [[Diagnostic rigid nasal endoscopy utilizes a standardized three-pass examination sequence|endoscopic signs]] (nasal polyps, mucopurulent discharge mainly from the middle meatus, edema or mucosal obstruction mainly in the middle meatus) and/or [[The Lund-Mackay CT scoring system quantifies sinonasal opacification and ostiomeatal occlusion|CT changes]] in the ostiomeatal complex or sinuses.
- **Pediatric Clinical Definition**: Identical to the adult definition, except **cough** replaces reduced or lost smell.
- **CRSwNP vs. CRSsNP**: **CRSwNP** requires bilateral, endoscopically visible polyps in the middle meatus; **CRSsNP** means no visible polyps in the middle meatus (after decongestion if needed).

| Classification | Duration / Episode Criteria | Key Distinction |
| :--- | :--- | :--- |
| Acute Rhinosinusitis (ARS) | Sudden onset, $<12\text{ weeks}$ | Complete resolution |
| Recurrent ARS (RARS) | $\ge 4$ episodes/year, each meeting ARS criteria | Symptom-free intervals; EPOS advises $\ge 1$ episode proven by endoscopy/CT |
| Chronic Rhinosinusitis (CRS) | Symptoms $\ge 12\text{ weeks}$ | Continuous or without symptom-free intervals |

```mermaid
%% EPOS 2020 Rhinosinusitis Diagnostic and Duration Classification | mode: flowchart | why: separates the symptom-plus-objective diagnostic gate from duration-based ARS, RARS, and CRS branching
flowchart TD
  N1(["Suspected Rhinosinusitis"]) --> N2["Symptom Arm: >=2 Symptoms (Must Include Nasal Blockage OR Discharge)"]
  N2 --> N3["Adult: +/- Facial Pain/Pressure +/- Smell Loss | Child: Cough Replaces Smell Loss"]
  N3 --> N4["Objective Arm: Endoscopy (Polyps/Pus/Middle Meatal Edema) AND/OR CT OMC/Sinus Changes"]
  N4 --> N5{"Duration & Interval Pattern"}
  N5 -->|"< 12 Weeks"| N6["Acute Rhinosinusitis (ARS)"]
  N5 -->|">= 4 Episodes/Yr with Symptom-Free Intervals"| N7["Recurrent ARS (Confirm >=1 Episode on Scope/CT)"]
  N5 -->|">= 12 Weeks"| N8["Chronic Rhinosinusitis (CRS)"]
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N2,N3,N4 blue
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N6,N7,N8 green
```

## Connected Concepts & Graph Traversal
- **Endoscopic Assessment**: [[Diagnostic rigid nasal endoscopy utilizes a standardized three-pass examination sequence|Three-Pass Nasal Endoscopy]]
- **Radiological Staging**: [[The Lund-Mackay CT scoring system quantifies sinonasal opacification and ostiomeatal occlusion|Lund-Mackay CT Score]]
- **Type 2 Endotype**: [[Type 2 CRS exhibits eosinophilic inflammation responsive to targeted biologics|Type 2 CRS]]
- **Non-Type 2 Endotype**: [[Non-Type 2 CRS features neutrophilic inflammation associated with cystic fibrosis and ciliopathies|Non-Type 2 CRS]]
- **Ostiomeatal Anatomy**: [[The hiatus semilunaris and infundibulum form the primary drainage channel of the ostiomeatal complex|Ostiomeatal Complex]]
