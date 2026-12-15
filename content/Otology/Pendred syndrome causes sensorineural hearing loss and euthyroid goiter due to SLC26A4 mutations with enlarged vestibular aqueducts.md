---
title: "Pendred syndrome causes sensorineural hearing loss and euthyroid goiter due to SLC26A4 mutations with enlarged vestibular aqueducts"
tags:
  - otology
  - pediatrics
  - genetic-hearing-loss
  - pendred
  - eva
last_revised: 2026-11-09
modified: 2026-11-09
status: complete
sources:
  - "KJLee, Ch17, p.340"
  - "CummingsPed2021, Ch13"
  - "CummingsPed2021, Ch14"
  - "CummingsReview2017, Ch6"
aliases:
  - "Pendred Syndrome"
  - "SLC26A4 Mutation"
  - "Pendrin Goiter"
  - "EVA and Pendred"
---

# Pendred syndrome causes sensorineural hearing loss and euthyroid goiter due to SLC26A4 mutations with enlarged vestibular aqueducts

## Active Recall

> [!question]- What is the genetic mutation and biochemical function of the defective protein in Pendred syndrome?
> *Answer / Clinical Rationale*: Pendred syndrome is an autosomal recessive disorder caused by biallelic mutations in **SLC26A4** (chromosome 7q22.3), which encodes **pendrin**, an apical sodium-independent **chloride-iodide and chloride-bicarbonate ($Cl^-/HCO_3^-$) transmembrane exchanger** expressed in the inner ear (stria vascularis and endolymphatic sac) and thyroid follicular cells.

> [!question]- What is the diagnostic hallmark in the thyroid, and what classic diagnostic test confirms impaired organification?
> *Answer / Clinical Rationale*: Development of a **multinodular euthyroid or hypothyroid goiter** in late childhood/puberty due to defective iodide organification. The historical diagnostic gold standard is the **perchlorate discharge test**, where administration of potassium perchlorate causes $>10\text{–}15\%$ washout of unbound radioactive iodine ($^{131}\text{I}$) from the thyroid gland.

> [!question]- What temporal bone imaging findings define Pendred syndrome, and what specific clinical counseling is essential regarding head trauma?
> *Answer / Clinical Rationale*: High-resolution temporal bone CT demonstrates **bilateral Enlarged Vestibular Aqueduct (EVA $>1.5\text{ mm}$ at midpoint or $>2.0\text{ mm}$ at operculum)** and **Mondini cochlear dysplasia** (incomplete partition Type II with $1.5$ cochlear turns and a confluent cystic apex). Patients and families must be counseled on **strict avoidance of contact sports and head trauma**, as minor barotrauma or blows to the head can trigger catastrophic, irreversible stepwise drops in hearing.

## Core Clinical & Mechanistic Principles
[[Syndromic pediatric sensorineural hearing loss encompasses Pendred, Usher, Waardenburg, and Jervell and Lange-Nielsen syndromes|Pendred syndrome]] is the most common syndromic form of hereditary sensorineural hearing loss, accounting for approximately $5\text{–}10\%$ of all prelingual deafness:

- **EVA Diagnostic Criteria & Third-Window Physiology (CummingsPed2021 Ch. 14; CummingsReview2017 Ch. 6)**:
  - Children with EVA frequently exhibit a **low-frequency air-bone gap with a normal tympanogram and normal-looking middle ear** (a third-window effect); evaluate for EVA before placing tympanostomy tubes in a dry ear.
  - **Normal vestibular aqueduct** measures **0.4–1.0 mm** at its midpoint. EVA continues to grow after birth (likely from failed fluid absorption in the endolymphatic sac), and **gene sequencing has replaced the perchlorate discharge test**.

| EVA Criteria System | Midpoint Diameter | Operculum Width |
| :--- | :--- | :--- |
| Classic Valvassori | >1.5 mm | — |
| Cincinnati | >=1.0 mm | >=2.0 mm |

- **Natural History & Intervention Outcomes (CummingsPed2021 Ch. 13–14)**:
  - Hearing course in EVA: **51% stable, 28% fluctuating, 21% progressive**, with **>=40%** reaching profound loss. **Endolymphatic sac obliteration or shunting** yielded poor results and **worsened hearing in ~half of ears**; no rigorous evidence supports steroids or any intervention to halt progression (though cochlear implantation works as well in EVA as in normal anatomy).
- **SLC26A4 Genotype Stratification (CummingsPed2021 Ch. 14, Table 14.1)**:

| Genotype Class | Frequency (NA White) | Phenotype & Thyroid Surveillance | Sibling Recurrence Risk |
| :--- | :--- | :--- | :--- |
| M2 (2 mutant alleles) | ~25% | Bilateral EVA, worse hearing loss, abnormal organification; thyroid US indicated | 1 in 4 |
| M1 (1 mutant allele) | ~25% | Intermediate; thyroid US possibly indicated (serology only for symptoms) | 1 in 4 |
| M0 (0 mutant alleles) | ~50% | Sporadic EVA; thyroid serology only for symptoms | ~0 |

```mermaid
%% Pendred Syndrome Genetics and Clinical Spectrum
flowchart TD
  N1(["Autosomal Recessive Mutations in SLC26A4 Gene (7q22.3) Encoding Pendrin Anion Exchanger"]) --> N2{"Loss of Pendrin Iodide/Chloride/Bicarbonate Transport"}
  N2 -->|"Inner Ear: Dysregulated Endolymphatic Fluid Homeostasis in Gestational Development"| N3{"Inner Ear Manifestation"}
  N3 --> N4["Bilateral Enlarged Vestibular Aqueduct (EVA: Aqueduct Diameter >1.5 mm at Midpoint)"]
  N3 --> N5["Mondini Dysplasia (Incomplete Partition IP-II: 1.5 Cochlear Turns)"]
  N3 --> N6["Progressive Fluctuating / Stepwise SNHL Triggered by Minor Head Trauma"]
  N2 -->|"Thyroid Follicles: Defective Iodide Organification across Apical Follicular Membrane"| N7{"Thyroid Manifestation"}
  N7 --> N8["Euthyroid Multinodular Goiter Developing in Adolescence / Early Adulthood"]
  N7 --> N9["Positive Perchlorate Discharge Test (>10-15% Iodide Washout)"]
  N6 --> N10["Early Cochlear Implantation (Scala Tympani Placement Achieves Outstanding Outcomes)"]
  classDef cyan fill:#cffafe,stroke:#0891b2,color:#164e63
  class N4,N5,N6 cyan
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N10 green
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N8 orange
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N9 red
```

### Auditory Management & Surgical Considerations
1. **Audiological Monitoring**:
   - Progressive, severe-to-profound asymmetric or symmetric SNHL.
   - Early hearing aid [[Hearing aid selection is driven by audiometric configuration and verified with real-ear measurement|amplification]] with aggressive audiometric tracking.
2. **Cochlear Implantation**:
   - Outstanding outcomes with cochlear implantation; high-resolution CT/MRI is essential preoperatively to anticipate **intraoperative CSF "gusher"** through the cochleostomy due to dysplastic communication between the subarachnoid space and vestibule/modiolus.
   - Requires perioperative lumbar drainage preparedness and tight soft tissue packing around the electrode entry site.
3. **Head Trauma Safeguards**:
   - Absolute contraindication to contact sports (football, boxing, rugby) and pressure activities (scuba diving).

## Connected Concepts & Graph Traversal
- **Perilymph Fistula & Inner Ear Anomalies**: [[Gushing footplate indicates a congenital perilymph fistula from an abnormally patent cochlear aqueduct|Cochlear Dysplasia & Perilymph Fistula]]
- **🔗 Syndromic SNHL Overview (Pediatrics)**: [[Syndromic pediatric sensorineural hearing loss encompasses Pendred, Usher, Waardenburg, and Jervell and Lange-Nielsen syndromes|Syndromic SNHL Overview]]
- **Cochlear Implantation Craft**: [[Cochlear implant candidacy criteria include severe to profound bilateral sensorineural hearing loss|Cochlear Implantation in EVA & Inner Ear Dysplasia]]
- **🔗 Thyroid Nodular Workup (Head and Neck)**: [[Bethesda cytology and molecular testing stratify thyroid nodule malignancy risk before surgery|Thyroid Nodule Evaluation in Goiter]]
- **🔗 Non-Syndromic SNHL (Pediatrics)**: [[Connexin 26 mutations in GJB2 and congenital CMV infection are leading causes of non-syndromic pediatric sensorineural hearing loss|Connexin 26 Comparison]]
