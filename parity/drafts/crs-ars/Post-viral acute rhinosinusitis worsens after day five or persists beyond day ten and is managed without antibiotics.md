---
title: "Post-viral acute rhinosinusitis worsens after day five or persists beyond day ten and is managed without antibiotics"
tags:
  - rhinology
  - acute-rhinosinusitis
  - post-viral-ars
  - epos-2020
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
sources:
  - "EPOS 2020 (Fokkens et al., Rhinology 2020;58 Suppl 29:1–464)"
aliases:
  - "Viral vs Post-Viral ARS"
  - "Post-Viral Acute Rhinosinusitis"
  - "ARS Medical Management"
---

# Post-viral acute rhinosinusitis worsens after day five or persists beyond day ten and is managed without antibiotics

## Active Recall

> [!question]- Under EPOS 2020, what temporal criteria distinguish viral ARS (the common cold) from post-viral ARS?
> *Answer / Clinical Rationale*: **Viral ARS** resolves in **under 10 days**. **Post-viral ARS** is defined by an **increase in symptoms after day 5** or **persistence of symptoms beyond day 10** (still under 12 weeks total).

> [!question]- Why are antibiotics and systemic corticosteroids avoided in uncomplicated post-viral ARS?
> *Answer / Clinical Rationale*: Antibiotics carry **level $1\text{a}(-)$ evidence of no benefit** (good evidence of no effect), and oral steroids produce only a small reduction in facial pain at days 4–7 with potential harm and no change in recovery at 7–14 days.

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
The nasal [[Respiratory epithelium drives mucociliary clearance toward natural ostia|respiratory epithelium]] is the portal of entry for viral upper respiratory infections, triggering mucosal edema, vascular engorgement, extravasation, mucus hypersecretion, and [[The hiatus semilunaris and infundibulum form the primary drainage channel of the ostiomeatal complex|ostial obstruction]]. Most prolonged acute symptoms reflect persistent viral inflammation rather than bacterial superinfection—**duration alone never makes ARS bacterial**.

- **Diagnostic Timing**: Do not diagnose post-viral ARS before **day 10** unless symptoms clearly worsen after **day 5**.
- **Adult Post-Viral ARS Management (EPOS 2020)**:
  - **Antibiotics**: **$1\text{a}(-)$ evidence** of no benefit; avoid unless $\ge 3$ ABRS criteria are met.
  - **Intranasal Corticosteroids (INCS)**: Supported when symptom reduction is wanted (small effect, no quality-of-life effect).
  - **Herbal Preparations**: **BNO1016**, ***Pelargonium***, and **Myrtol** showed benefit in trials.
  - **Oral Corticosteroids**: Small effect on facial pain at days 4–7 with potential harm and no effect on recovery at 7–14 days; avoid.
- **Pediatric Post-Viral ARS Management**: Saline and symptomatic care; evidence is too weak to support intranasal corticosteroids or antihistamines.

```mermaid
%% Viral vs Post-Viral ARS Management Algorithm | mode: flowchart | why: separates time-based viral/post-viral classification from adult and pediatric non-antibiotic management
flowchart TD
  N1(["Acute Rhinosinusitis (<12 Weeks)"]) --> N2{"Symptom Trajectory"}
  N2 -->|"Resolves < 10 Days"| N3["Viral ARS (Common Cold): Symptomatic Care"]
  N2 -->|"Worsens After Day 5 OR Persists > 10 Days"| N4["Post-Viral ARS (Check ABRS Criteria)"]
  N4 -->|"< 3 ABRS Criteria"| N5{"Age Group"}
  N5 -->|"Adult"| N6["Symptomatic Care + Optional INCS (BNO1016/Pelargonium/Myrtol); No Antibiotics 1a(-) or Oral Steroids"]
  N5 -->|"Child"| N7["Saline + Symptomatic Care (Weak Evidence for INCS/Antihistamines)"]
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N3,N4 blue
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N6,N7 green
```

## Connected Concepts & Graph Traversal
- **Diagnostic Framework**: [[EPOS 2020 defines rhinosinusitis by two cardinal symptoms plus objective evidence and classifies ARS, recurrent ARS, and CRS by duration|EPOS 2020 Rhinosinusitis Definitions]]
- **Bacterial Progression**: [[Acute bacterial rhinosinusitis is diagnosed by three of five EPOS criteria and treated with beta-lactams|Acute Bacterial Rhinosinusitis]]
- **Mucosal Clearance**: [[Respiratory epithelium drives mucociliary clearance toward natural ostia|Mucociliary Clearance]]
- **Orbital Complication**: [[Orbital complications of acute sinusitis staged by the Chandler classification dictate medical versus surgical drainage|Chandler Orbital Complications]]
