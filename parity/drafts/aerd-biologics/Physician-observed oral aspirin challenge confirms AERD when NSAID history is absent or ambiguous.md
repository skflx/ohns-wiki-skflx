---
title: "Physician-observed oral aspirin challenge confirms AERD when NSAID history is absent or ambiguous"
tags:
  - rhinology
  - aerd
  - aspirin-challenge
  - desensitization
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
sources:
  - "Dominas et al., Laryngoscope Investig Otolaryngol 2020;5:360–367"
  - "DeGregorio et al., J Allergy Clin Immunol Pract 2019 (PMID 30391549)"
aliases:
  - "Oral Aspirin Challenge Protocol"
  - "Brigham 1-Day Aspirin Challenge"
  - "AERD Diagnostic Criteria"
---

# Physician-observed oral aspirin challenge confirms AERD when NSAID history is absent or ambiguous

## Active Recall

> [!question]- When can AERD be diagnosed clinically without an aspirin challenge, and when is a physician-observed challenge required?
> *Answer / Clinical Rationale*: Clinical diagnosis can be made with reasonable certainty when a patient has **asthma**, **endoscopically confirmed nasal polyps**, and **more than one clear reaction** to aspirin or other NSAIDs. If there is no NSAID history or the history is ambiguous, a **physician-observed aspirin challenge** is required (Dominas 2020 §4).

> [!question]- What are the dosing steps, timing, and desensitization definition of the Brigham 1-day oral aspirin protocol?
> *Answer / Clinical Rationale*: Entry requires stable asthma and **$\text{FEV}_1 \ge 70\%$ predicted**. Doses of **40.5 mg → 81 mg → 162.5 mg → 325 mg** are given every **90 minutes** (mean duration 9 h 29 min; 93% finish in 1 day). Desensitization is defined as tolerating a repeat of the provoking dose plus at least one further dose, reaching **325 mg or more** (DeGregorio 2019; Dominas 2020 §4, §5.3).

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
In [[AERD manifests with asthma, nasal polyps, and severe aspirin-induced respiratory reactions|AERD]], there is no skin test because the reaction is non-IgE-mediated. Clinical diagnosis requires asthma, nasal polyps confirmed by anterior rhinoscopy or endoscopy, and **more than one unambiguous reaction** to aspirin or other NSAIDs; absent or ambiguous NSAID histories require a **physician-observed oral aspirin challenge** (Dominas 2020 §4).

### Challenge Setting & Pretreatment
- **Outpatient vs. Inpatient Setting**: Oral challenges can be performed safely as outpatients in established centres with experienced staff; an **inpatient setting** should be considered for patients on **beta-blockers**, with a **recent myocardial infarction**, or with **severe asthma** (Lee & Stevenson 2011; Dominas 2020 §4).
- **Leukotriene-Modifier Pretreatment**: Clinicians can pretreat with **montelukast and/or zileuton** during challenge protocols to limit reaction severity; pretreatment yields a **10% to 20% increase in $\text{FEV}_1$**, less severe asthma attacks, and fewer lower respiratory tract symptoms (White 2006; Li 2019; Dominas 2020 §4).

### Brigham 1-Day Protocol & Challenge Reading
In DeGregorio 2019 ($n=44$, entry **$\text{FEV}_1 \ge 70\%$ predicted** and stable asthma), **93%** completed the protocol in 1 day (mean **9 h 29 min**):
- **Escalation Schedule**: **40.5 mg → 81 mg → 162.5 mg → 325 mg** every **90 minutes** until a reaction occurs or 325 mg is reached. Symptom scores, vital signs, and spirometry are measured before each dose, with $\text{FEV}_1$ every 30 minutes up to 120 minutes after the final dose (Dominas 2020 §4, §5.3; DeGregorio 2019).
- **Typical Provoking Dose & Timing**: Reactions typically occur at **30 to 150 mg** (mean **60 to 75 mg**; most between 45 and 100 mg) within **30 to 60 minutes** of the dose (Szczeklik 2003; Dominas 2020 §4). In multi-day protocols, no additional reactions occur at **650 mg and greater** (Hope 2009).
- **Positive Bronchial Criterion**: Dominas 2020 §4 (citing Nizankowska 2000) defines a positive reaction as a **fall in $\text{FEV}_1 > 20\%$**.
- **Desensitization Endpoint**: After treating a reaction, repeating the provoking dose and tolerating at least one further escalation to **$\ge 325\text{ mg}$** establishes desensitization in the same visit.

*Figure: challenge-timeline ↗ https://skflx.github.io/oksat-study.html?m=aerd-biologics*

```mermaid
flowchart TD
  N1(["Suspected AERD: Asthma + CRSwNP + Absent/Ambiguous NSAID History"]) --> N2{"Check Safety: Stable Asthma, FEV1 >=70%, Beta-Blocker/Recent MI?"}
  N2 -->|"Beta-Blocker / Recent MI / Severe Asthma"| N3["Consider Inpatient Setting + Consider Montelukast/Zileuton Pretreatment"]
  N2 -->|"Stable Outpatient Candidate"| N4["1-Day Oral Protocol: 40.5 -> 81 -> 162.5 -> 325 mg q90min"]
  N3 --> N4
  N4 -->|"No Reaction Through Ceiling"| N5["Negative Challenge (Excludes AERD)"]
  N4 -->|"Reaction (Usually 30-150 mg at 30-60 min)"| N6["Positive Challenge -> Treat, Repeat Provoking Dose & Escalate to >=325 mg"]
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N2,N4 blue
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N3 orange
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N5,N6 green
```

## Connected Concepts & Graph Traversal
- **Parent Disorder**: [[AERD manifests with asthma, nasal polyps, and severe aspirin-induced respiratory reactions|AERD Pathophysiology]]
- **Type 2 Endotype**: [[Type 2 CRS exhibits eosinophilic inflammation responsive to targeted biologics|Type 2 CRS]]
- **Biologic Alternatives**: [[Biologic therapeutics in chronic rhinosinusitis target IgE, IL-4, IL-5, and IL-13 inflammatory pathways|Biologics in CRS]]
