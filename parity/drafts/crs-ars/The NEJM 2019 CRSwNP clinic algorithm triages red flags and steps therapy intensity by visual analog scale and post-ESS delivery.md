---
title: "The NEJM 2019 CRSwNP clinic algorithm triages red flags and steps therapy intensity by visual analog scale and post-ESS delivery"
tags:
  - rhinology
  - crswnp
  - nejm-2019
  - steroid-irrigation
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
sources:
  - "Hopkins C, N Engl J Med 2019;381:55–63"
  - "EPOS 2020 (Fokkens et al., Rhinology 2020;58 Suppl 29:1–464)"
aliases:
  - "NEJM 2019 CRSwNP Algorithm"
  - "Post-ESS Steroid Delivery"
  - "VAS Severity Bands in CRSwNP"
---

# The NEJM 2019 CRSwNP clinic algorithm triages red flags and steps therapy intensity by visual analog scale and post-ESS delivery

## Active Recall

> [!question]- How does the NEJM 2019 CRSwNP clinic algorithm stratify bilateral disease by Visual Analog Scale (VAS) score?
> *Answer / Clinical Rationale*: VAS bands are **mild ($0\text{–}3$)**, **moderate ($>3\text{–}7$)**, and **severe ($>7$)**. Bilateral disease with **$\text{VAS} < 4$** receives intranasal steroid spray plus saline (stressing adherence); **$\text{VAS} \ge 4$** receives **steroid drops plus saline** and considers oral steroid and doxycycline ($100\text{ mg}$ daily for 3 weeks).

> [!question]- How are the NEJM 2019 recommendation for post-ESS high-volume steroid irrigation and EPOS 2020's pooled saline findings reconciled?
> *Answer / Clinical Rationale*: One RCT showed **high-volume ($240\text{ mL}$) steroid irrigation** (e.g., mometasone) beat the same steroid dose by spray for endoscopic recurrence after ESS, whereas EPOS 2020 found insufficient evidence that large-volume **saline** alone beats spray across pooled settings—different questions, so both can be true.

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
The **NEJM 2019 CRSwNP algorithm** (Hopkins) provides a pragmatic outpatient escalation pathway starting with urgent red-flag triage, followed by **Visual Analog Scale (VAS)** stratification and post-ESS topical delivery optimization.

- **Urgent Referral Red Flags**: Unilateral polyps, visual change, or blood-stained discharge require urgent ENT referral before medical trials.
- **VAS Stratification for Bilateral CRSwNP**:
  - **Mild ($\text{VAS } 0\text{–}3$, i.e., $<4$)**: Intranasal steroid spray plus saline; emphasize technique and adherence.
  - **Moderate ($>3\text{–}7$) to Severe ($>7$) ($\text{VAS } \ge 4$)**: Head-down **steroid drops** plus saline; consider a short course of **oral steroid** (e.g., 14 days) and **doxycycline $100\text{ mg}$ daily for 3 weeks** (caveat: doxycycline advice rests on one small RCT).
  - **Response Check**: Good response $\rightarrow$ maintenance spray plus saline; poor or short-lived response at 4 weeks $\rightarrow$ CT and [[RAND UCLA appropriateness criteria and EPOS 2020 surgical definitions govern endoscopic sinus surgery extent and outcomes in CRS|endoscopic sinus surgery (ESS)]].
- **Post-ESS Delivery & Early Recurrence**: After ESS, the open cavity improves mucosal access. One post-ESS RCT demonstrated **$240\text{ mL}$ high-volume mometasone irrigation** outperformed spray for endoscopic recurrence (budesonide and fluticasone also available). For early recurrence after surgery, change steroid delivery (devices, irrigations, [[Steroid-eluting sinus implants deliver localized anti-inflammatory therapy to prevent restenosis|stents]]) and consider long-term antibiotics or [[Biologic therapeutics in chronic rhinosinusitis target IgE, IL-4, IL-5, and IL-13 inflammatory pathways|biologics]].

```mermaid
%% NEJM 2019 CRSwNP Clinic Algorithm | mode: flowchart | why: maps urgent red-flag triage, VAS-based medical escalation, and post-ESS delivery optimization
flowchart TD
  N1(["Suspected CRSwNP"]) --> N2{"Unilateral Polyps, Visual Change, or Blood-Stained Discharge?"}
  N2 -->|"Yes"| N3["Urgent ENT Referral"]
  N2 -->|"No: Bilateral"| N4{"VAS Score (0-10)"}
  N4 -->|"< 4 (Mild)"| N5["INCS Spray + Saline + Adherence"]
  N4 -->|">= 4 (Mod-Severe)"| N6["Head-Down Steroid Drops + Saline +/- Oral Steroid (14d) & Doxycycline (3wk)"]
  N5 --> N7{"Good Response?"}
  N6 --> N7
  N7 -->|"Yes"| N8["Maintenance INCS Spray + Saline"]
  N7 -->|"No"| N9["Sinus CT -> ESS -> High-Volume (240 mL) Steroid Irrigation"]
  N9 -->|"Early Recurrence"| N10["Change Delivery (Devices/Irrigations/Stents), Long-Term Abx, or Biologics"]
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N3 red
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N8 green
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N5,N6,N9 blue
```

## Connected Concepts & Graph Traversal
- **Steroid-Eluting Stents**: [[Steroid-eluting sinus implants deliver localized anti-inflammatory therapy to prevent restenosis|Steroid-Eluting Sinus Implants]]
- **Surgical Appropriateness**: [[RAND UCLA appropriateness criteria and EPOS 2020 surgical definitions govern endoscopic sinus surgery extent and outcomes in CRS|ESS Appropriateness & Outcomes]]
- **Biologic Escalation**: [[Biologic therapeutics in chronic rhinosinusitis target IgE, IL-4, IL-5, and IL-13 inflammatory pathways|Biologic Therapeutics in CRS]]
- **Foundational Medical Therapy**: [[Intranasal corticosteroids, isotonic saline, and short-course oral steroids form the evidence-based medical therapy for CRS|CRS Medical Therapy]]
