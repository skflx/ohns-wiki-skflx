---
title: "Lymphatic malformations are slow-flow vascular anomalies classified into macrocystic and microcystic lesions"
tags:
  - pediatrics
  - vascular-malformations
  - lymphatic-malformation
  - cystic-hygroma
last_revised: 2026-12-14
modified: 2026-12-14
status: complete
sources:
  - "CummingsReview2017, Ch10, p.211–212"
  - "CummingsPed, Ch25"
  - "KJLee, Ch35"
  - "Perkins2008, PMID 18503853"
  - "deSerres1995, PMID 7727093"
  - "QuintanillaDieck2018, Clin Perinatol 45:769-785"
  - "CummingsReview2017, Ch12, p.281"
aliases:
  - "Lymphatic Malformation"
  - "LM"
  - "Cystic Hygroma"
  - "Macrocystic vs Microcystic"
  - "ISSVA Classification"
---

# Lymphatic malformations are slow-flow vascular anomalies classified into macrocystic and microcystic lesions

## Active Recall

> [!question]- How do macrocystic and microcystic lymphatic malformations differ in cyst size and sclerotherapy response?
> *Answer / Clinical Rationale*: **Macrocystic LMs have cysts $>2.0\text{ cm}$ and respond excellently to sclerotherapy ($>85\%$)**; **microcystic LMs have cysts $<2.0\text{ cm}$ and respond poorly to sclerotherapy** (requiring Sirolimus).

> [!question]- Do lymphatic malformations spontaneously involute over time like infantile hemangiomas?
> *Answer / Clinical Rationale*: **Rarely**. Unlike hemangiomas they have no proliferative-involution cycle and most persist, but **small macrocystic posterior-neck lesions with few septations can regress spontaneously**, usually in the first year (~12.5% in one series), so they can be observed.

## Core Clinical & Mechanistic Principles
**Lymphatic Malformations (LMs / Cystic Hygromas)** are congenital, slow-flow vascular malformations resulting from abnormal sequestration of embryonic lymphatic channels:
- **Core Biological Characteristics**:
  - Present at birth (though may expand later); grow proportionally with the child; **rarely regress** and have no involution phase (unlike hemangiomas). **Exception**: small, unilocular or few-septated **macrocystic posterior-neck LMs can regress spontaneously**, often within the first year (CummingsPed Ch25; KJLee Ch35).
  - **GLUT-1 Negative**.
  - **Acute Swelling Trigger**: Rapid, painful enlargement occurs during viral upper respiratory infections or following intralesional hemorrhage.
  - **Epidemiology & MRI Features**: Vascular anomalies occur in up to 4.5% of children, and 75% of lymphatic malformations involve the head and neck (QuintanillaDieck2018). On MRI, lymphatic malformations show nonenhancing muscle signal on T1-weighted images and high signal on T2-weighted images without feeding or draining vessels, characteristically containing fluid-fluid levels (CummingsPed Ch25; CummingsReview2017 Ch12).
- **Morphological Classification (Macrocystic vs. Microcystic)**:
  1. **Macrocystic LM ($>2.0\text{ cm}$ Cyst Cavities - "Cystic Hygroma")**:
     - Large, discrete, fluid-filled cystic spaces; typically located in the **posterior cervical triangle and submandibular space**.
     - *Treatment*: **Highly responsive to percutaneous [[Bleomycin and OK-432 picibanil sclerotherapy provide targeted ablation of macrocystic lymphatic malformations|sclerotherapy]] ($>85\text{–}90\%$ response)**; surgical excision.
  2. **Microcystic LM ($<2.0\text{ cm}$ Cysts / Sponge-like)**:
     - Diffuse, infiltrative, honeycomb network of tiny cysts permeating normal muscle, tongue, floor of mouth, and cranial nerves.
     - *Treatment*: Poor response to sclerotherapy; managed with **Sirolimus (mTOR inhibitor)**, bleomycin, CO2/radiofrequency mucosal ablation, or targeted partial debulking.

```mermaid
%% Lymphatic Malformation Classification and Therapy Protocol | mode: flowchart | why: cyst type branches to its treatment
flowchart TD
  N1(["Congenital Slow-Flow Vascular Malformation (GLUT-1 Negative, Rarely Regresses)"]) --> N2{"Morphological Classification on MRI T2-STIR"}
  N2 -->|"Macrocystic LM (Cyst Cavities > 2.0 cm - Cystic Hygroma)"| N3{"Macrocystic Pathway"}
  N2 -->|"Microcystic LM (Infiltrative Cysts < 2.0 cm - Honeycomb / Sponge)"| N4{"Microcystic Pathway"}
  N2 -->|"Mixed Macrocystic / Microcystic LM"| N5["Mixed Pathway"]
  N3 --> N6["Location: Posterior Cervical Triangle & Submandibular Space"]
  N3 --> N7["FIRST-LINE THERAPY: Percutaneous Sclerotherapy (Doxycycline, OK-432, Bleomycin)"]
  N3 --> N8[">85-90% Complete Volumetric Ablation with Minimal Nerve Risk"]
  N4 --> N9["Location: Infiltrates Tongue Body, Floor of Mouth, Facial Musculature"]
  N4 --> N10["Poor Response to Sclerotherapy / Surgical Resection Causes Severe Morbidity"]
  N4 --> N11["FIRST-LINE MEDICAL THERAPY: Sirolimus (mTOR Inhibitor) + Mucosal Laser Ablation"]
  N5 --> N12["Hybrid Protocol: Sclerotherapy for Large Cysts + Targeted Surgical/Medical Control"]
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N12 blue
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N6 green
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N9,N10 orange
  classDef purple fill:#f3e8ff,stroke:#9333ea,color:#581c87
  class N7,N8 purple
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N11 red
```

### Surgical Technique & Critical Safety Checks
- **De Serres Staging (Stage I to V)**: Grades LMs based on unilateral vs. bilateral and suprahyoid vs. infrahyoid involvement; predicts surgical complication rates and tracheostomy requirements.

| Stage | Anatomical Extent |
| :--- | :--- |
| Stage 1 | Unilateral infrahyoid |
| Stage 2 | Unilateral suprahyoid |
| Stage 3 | Unilateral suprahyoid and infrahyoid |
| Stage 4 | Bilateral suprahyoid |
| Stage 5 | Bilateral suprahyoid and infrahyoid |

Low-stage macrocystic lesions respond well to sclerotherapy or surgical excision, whereas high-stage suprahyoid lesions are difficult to treat and frequently cause macroglossia (CummingsPed Ch25).

- **Bilateral Suprahyoid Surgery & Sirolimus Toxicity**: For bilateral suprahyoid (de Serres Stage 4 or 5) LMs, delaying surgery and performing staged unilateral excision helps reduce the risk of permanent macroglossia (CummingsPed Ch25). Sirolimus (an mTOR inhibitor) is a viable systemic therapy for suprahyoid microcystic LMs with mucosal involvement and recurrent inflammation, carrying a 27% rate of blood and bone marrow toxicity requiring routine CBC monitoring (CummingsPed Ch25).

*Figure: Lymphatic Malformation Depth and de Serres Staging (lm-depth-stage.svg) ↗ https://skflx.github.io/oksat-study.html?m=congenital-neck-masses*

### Primary Literature
- **Spontaneous regression** — Perkins et al., *Otolaryngol Head Neck Surg* 2008: of 104 children with cervicofacial LMs, 13 (12.5%) regressed in 2–7 months, all macrocystic, mostly posterior neck with <5 septations, so such lesions can be observed. [doi:10.1016/j.otohns.2008.02.016](https://doi.org/10.1016/j.otohns.2008.02.016)
- **Staging** — de Serres, Sie & Richardson, *Arch Otolaryngol Head Neck Surg* 1995: 56 patients staged I–V by side and hyoid level; complication rates rose from 17% (stage I) to 100% (stage V). [doi:10.1001/archotol.1995.01890050065012](https://doi.org/10.1001/archotol.1995.01890050065012)

## Connected Concepts & Graph Traversal
- **Sclerotherapy**: [[Bleomycin and OK-432 picibanil sclerotherapy provide targeted ablation of macrocystic lymphatic malformations|Sclerotherapy]]
- **Infantile Hemangiomas**: [[Infantile hemangiomas exhibit rapid neonatal proliferation followed by slow involution driven by GLUT-1 positivity|Infantile Hemangiomas]]
- **First Branchial Cleft**: [[First branchial cleft anomalies present as periauricular cysts or sinus tracts parallel to the external auditory canal|First Branchial Cleft]]
- **🔗 Fast-Flow Vascular Anomaly Differential (Head & Neck)**: [[Head and neck arteriovenous malformations are staged by the Schobinger classification to guide embolization and complete surgical nidus resection|AVM & Schobinger Staging]]
- **Slow-Flow Venous Differential**: [[Venous malformations are slow-flow vascular anomalies characterized by bluish compressible swelling, dependent engorgement, and pathognomonic phleboliths|Venous Malformations]]
