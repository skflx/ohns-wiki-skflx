---
title: "RAND UCLA appropriateness criteria and EPOS 2020 surgical definitions govern endoscopic sinus surgery extent and outcomes in CRS"
tags:
  - rhinology
  - fess
  - rand-ucla
  - surgical-outcomes
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
sources:
  - "Rudmik L, et al., Int Forum Allergy Rhinol 2016 (PubMed 26970538)"
  - "EPOS 2020 (Fokkens et al., Rhinology 2020;58 Suppl 29:1–464)"
aliases:
  - "RAND/UCLA ESS Appropriateness Criteria"
  - "Full FESS vs Extended Surgery"
  - "CRSwNP ESS Outcomes and Predictors"
---

# RAND UCLA appropriateness criteria and EPOS 2020 surgical definitions govern endoscopic sinus surgery extent and outcomes in CRS

## Active Recall

> [!question]- What are the four RAND/UCLA minimum criteria for ESS in uncomplicated adult CRS, and how does the second agent differ by polyp status?
> *Answer / Clinical Rationale*: (1) **Lund–Mackay CT score $\ge 1$**, (2) **$\ge 8\text{ weeks}$ of topical intranasal corticosteroid**, (3) **second medical agent**: for **CRSwNP**, a short course of systemic steroid; for **CRSsNP**, either a short course of broad-spectrum/culture-directed systemic antibiotic or a prolonged course of low-dose anti-inflammatory antibiotic, and (4) **post-treatment $\text{SNOT-22} \ge 20$**.

> [!question]- What recurrence and revision rates should be counseled before ESS for CRSwNP, and what best predicts improvement vs. recurrence?
> *Answer / Clinical Rationale*: Approximately **$40\%$ endoscopic polyp recurrence at 18 months** and **$20\%$ revision surgery within 5 years** (though QoL gains are maintained to 5 years in national audit data, and big-data studies suggest reduced new asthma diagnoses). **Preoperative SNOT-22** best predicts improvement; **blood and tissue eosinophilia** ($\ge 10/\text{hpf}$) predict recurrence; smell response to oral steroids predicts surgical smell outcome.

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
Endoscopic sinus surgery (ESS) in uncomplicated adult CRS is governed by **RAND/UCLA appropriateness thresholds** (Rudmik 2016, scoring 624 scenarios) and **EPOS 2020 extent definitions**.

- **RAND/UCLA Minimum Criteria ("1, 8, Second Agent, 20")**: Meeting all four makes ESS an *appropriate option* (not mandatory); patients operated on outside these thresholds improved less in quality of life. Note that [[The Lund-Mackay CT scoring system quantifies sinonasal opacification and ostiomeatal occlusion|Lund–Mackay]] $\ge 1$ is the surgical threshold (whereas $\text{SNOT-22} \ge 40$ is an EPOS biologic criterion, not a surgical one).
- **EPOS 2020 Surgical Extent Definitions**:
  - **Functional surgery**: Creates a cavity incorporating the natural ostium, ventilates, supports mucociliary clearance, and enables topical therapy access.
  - **Full FESS**: Anterior and posterior ethmoidectomy, middle meatal antrostomies, sphenoidotomy, and a frontal opening such as [[Draf IIa frontal sinusotomy resects the sinus floor between middle turbinate and lamina|Draf IIa]].
  - **Extended surgery**: [[Draf III modified Lothrop unites both frontal sinuses into a common cavity|Draf III]] or surgery beyond the sinuses (skull base, orbit, pterygopalatine and infratemporal fossae).
  - **Radical surgery**: Adds significant removal of inflamed mucosa.
- **Outcomes & Counseling**: Surgery removes obstructing polyps and opens sinuses for topical delivery, but does not cure [[Type 2 CRS exhibits eosinophilic inflammation responsive to targeted biologics|Type 2 inflammation]]. Smell loss reflects both neuroepithelial inflammation and mechanical olfactory cleft blockage (surgery fixes only the latter). Postoperative intranasal steroids improve symptoms/endoscopy and cut prednisolone rescue (adherence fell to $42\%$ at 12 months in one study). Primary surgery outperforms revision surgery.

```mermaid
%% RAND/UCLA ESS Appropriateness and EPOS Surgical Extent | mode: flowchart | why: verifies the four minimum appropriateness criteria before selecting functional, full, or extended ESS
flowchart TD
  N1(["Uncomplicated Adult CRS"]) --> N2{"All 4 RAND/UCLA Criteria Met?"}
  N2 --> N3["1. Lund-Mackay >=1 | 2. >=8 Wk INCS | 3. CRSwNP: Systemic Steroid / CRSsNP: Abx | 4. Post-Tx SNOT-22 >=20"]
  N3 -->|"Not Met"| N4["Complete Medical Trial First"]
  N3 -->|"Met"| N5{"EPOS Surgical Extent"}
  N5 -->|"Full FESS"| N6["Ant/Post Ethmoidectomy + MMA + Sphenoidotomy + Frontal (e.g., Draf IIa)"]
  N5 -->|"Extended"| N7["Draf III or Beyond Sinuses (Skull Base / Orbit / PPF / ITF)"]
  N6 --> N8["Continue Post-Op Topical Steroids (~40% 18-mo Recurrence, ~20% 5-yr Revision)"]
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N3 blue
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N6,N8 green
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N7 orange
```

## Connected Concepts & Graph Traversal
- **CT Scoring**: [[The Lund-Mackay CT scoring system quantifies sinonasal opacification and ostiomeatal occlusion|Lund-Mackay CT Score]]
- **Frontal Sinusotomy**: [[Draf IIa frontal sinusotomy resects the sinus floor between middle turbinate and lamina|Draf IIa Sinusotomy]]
- **Extended Frontal Drill-Out**: [[Draf III modified Lothrop unites both frontal sinuses into a common cavity|Draf III Modified Lothrop]]
- **Post-ESS Topical Delivery**: [[The NEJM 2019 CRSwNP clinic algorithm triages red flags and steps therapy intensity by visual analog scale and post-ESS delivery|NEJM 2019 CRSwNP Algorithm]]
- **Revision Surgery**: [[Revision endoscopic sinus surgery systematically corrects recurrent middle turbinate lateralization, retained uncinate fragments, and persistent frontal recess cells to restore ostial patency|Revision ESS]]
