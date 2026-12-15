---
title: "Type 2 CRS exhibits eosinophilic inflammation responsive to targeted biologics"
tags:
  - rhinology
  - crs-endotypes
  - type-2-inflammation
  - biologics
last_revised: 2026-11-09
modified: 2026-11-09
status: complete
sources:
  - "CummingsReview2017, Ch8, p.177, 179–183"
  - "EPOS 2020 (Fokkens et al., Rhinology 2020;58 Suppl 29:1–464)"
  - "Hopkins C, N Engl J Med 2019;381:55–63"
aliases:
  - "Type 2 CRS Endotype"
  - "Biologic Therapies in CRSwNP"
  - "Eosinophilic Sinusitis Immunology"
---

# Type 2 CRS exhibits eosinophilic inflammation responsive to targeted biologics

## Active Recall

> [!question]- What is the molecular mechanism of action of Dupilumab in treating severe CRSwNP?
> *Answer / Clinical Rationale*: Dupilumab binds to the **IL-4R$\alpha$ subunit**, blocking downstream receptor signaling for both **IL-4 and IL-13**, thereby halting IgE synthesis, eosinophil tissue migration, and epithelial barrier breakdown.

> [!question]- What histologic finding in sinonasal mucin confirms intense eosinophil degranulation?
> *Answer / Clinical Rationale*: **Charcot-Leyden crystals** (composed of galectin-10) and high concentrations of Major Basic Protein (MBP).

## Core Clinical & Mechanistic Principles
Chronic Rhinosinusitis (CRS) is now pathologically classified by underlying [[Non-Type 2 CRS features neutrophilic inflammation associated with cystic fibrosis and ciliopathies|molecular endotype]] rather than purely phenotypic presence of polyps. **Type 2 (T2) High Inflammation** drives $>85\%$ of chronic rhinosinusitis with nasal polyps (CRSwNP) in Western populations.

```mermaid
%% Type 2 CRS Immunopathogenesis and Biologic Selection
flowchart TD
  N1(["Epithelial Barrier Disruption: Pollutants / Proteases / Staph Enterotoxin"]) --> N2["Epithelial Alarmins Released: TSLP, IL-25, IL-33"]
  N2 --> N3["Activation of Type 2 Helper T Cells (Th2) & Group 2 Innate Lymphoid Cells (ILC2)"]
  N3 --> N4{"Type 2 Effector Cytokine Cascade"}
  N4 -->|"IL-4 / IL-13 Overexpression (B-Cell IgE Class Switching & Mucus Hypersecretion)"| N5["Dupilumab (Anti-IL-4Ralpha Monoclonal Antibody)"]
  N4 -->|"IL-5 Overexpression (Eosinophil Maturation, Recruitment & Activation)"| N6["Mepolizumab / Benralizumab (Anti-IL-5 / IL-5Ralpha Biologics)"]
  N4 -->|"Circulating / Local IgE Elevation (Mast Cell Degranulation)"| N7["Omalizumab (Anti-IgE Monoclonal Antibody)"]
  N5 --> N8["Dramatically Shrinks Nasal Polyp Volume & Restores Olfaction"]
  N6 --> N8
  N7 --> N8
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N2 blue
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N5,N6,N7,N8 green
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N3 orange
```

### Clinical Definition & Histopathological Hallmarks (EPOS Guidelines)
- **EPOS / Clinical Diagnostic Criteria for CRS**:
  - Requires **$\ge 12\text{ consecutive weeks}$** of mucosal inflammation of the nose and paranasal sinuses characterized by **at least two cardinal symptoms**, one of which MUST be **nasal blockage/congestion** OR **nasal discharge** (anterior or posterior drip), $\pm$ facial pain/pressure, $\pm$ reduction or loss of smell (hyposmia/anosmia), PLUS objective endoscopic evidence (polyps, mucopurulent discharge, middle meatal edema) or sinus CT mucosal opacification.
- **Histopathological Triad of Allergic/Type 2 Polyps**:
  - Nasal polyps in CRSwNP characteristically display a distinctive microscopic triad:
    1. **Epithelial goblet cell hyperplasia** with basement membrane thickening.
    2. **Marked stromal edema (myxoid stroma)** with pseudo-cystic degeneration and sparse vascularity.
    3. **Dense eosinophilic leukocyte infiltration** (often $>10–20$ eosinophils per high-power field, releasing toxic major basic protein and eosinophil cationic protein).
- **Evidence-Based Medical Recommendations (EPOS / ICAR Consensus)**:
  - Intranasal corticosteroids (high-volume steroid irrigations) and oral steroid bursts form the bedrock of medical therapy.
  - *Recommendation Against Antifungals*: Systematic reviews demonstrate that **topical or systemic antifungal therapy is NOT effective and is strongly recommended AGAINST in routine CRSwNP**, as non-invasive fungal colonization does not drive primary disease in non-AFRS polyposis.
  - *Additional EPOS 2020 Recommendations Against*: EPOS 2020 also recommends against **probiotics**, **proton pump inhibitors (PPIs)**, **traditional Chinese medicine or acupuncture**, and **verapamil** ($1\text{b}(-)$). **Montelukast** is not recommended unless an intranasal steroid is not tolerated and should not be added to one; **antihistamines** have insufficient evidence for CRS (use only for comorbid allergic rhinitis); **decongestants** are reserved as a temporary add-on when the nose is fully blocked.
- **EPOS 2020 Histologic Threshold for eCRS**: Defined by **$\ge 10$ eosinophils per high-power field ($\times 400$)**, further stratified into **$10\text{–}100$ versus $>100/\text{hpf}$ in at least 2 fields**; higher counts predict worse disease and higher postoperative recurrence (distinct from the $25\%$ nasal cytology criterion for NARES).
- **Type 2 vs. Non-Type 2 Clinical Pattern (EPOS 2020)**: Pure or mixed Type 2 CRS (IL-4, IL-5, IL-13; ILC2 and Th2) recurs more after surgery than pure Type 1 or Type 3 disease (caveat: Type 2 predominance is described in Western CRSwNP cohorts and may not hold elsewhere).

| Feature | Type 2 Endotype | Non-Type 2 Endotype |
| :--- | :--- | :--- |
| Primary Symptom | Smell loss or nasal blockage | Nasal discharge or facial pain |
| Comorbidities | Asthma, N-ERD, atopy | Less asthma |
| Endoscopy & Mucin | Bilateral polyps, eosinophilic mucin | Purulence |
| Biomarkers | Raised total IgE, blood/tissue eosinophilia | Normal IgE |
| Escalation Options | Biologics, ATAD (if N-ERD), oral steroid taper, revision ESS | Xylitol rinses, long-term antibiotics, revision ESS |

### Cytokine Networks & Cellular Drivers
1. **IL-4 & IL-13**:
   - Drive B-cell class-switching to **IgE** production.
   - Stimulate goblet cell hyperplasia, mucin hypersecretion, and basement membrane remodeling.
   - *Polyp Fibrin Matrix (EPOS 2020, §5.2)*: **IL-13 suppresses tissue plasminogen activator (t-PA)**, reducing plasmin-mediated fibrinolysis so fibrin persists and forms the edematous polyp stroma, while **Factor XIIIa** (from M2 macrophages) is increased and cross-links fibrin. Type 1 polyps also exhibit a fibrin matrix, suggesting t-PA suppression may be shared across endotypes (IL-13 additionally increases MUC5AC and downregulates occludin).
2. **IL-5**:
   - The primary cytokine for **eosinophil differentiation, bone marrow release, recruitment, and survival**.
   - Eosinophils degranulate **Major Basic Protein (MBP)** and **Eosinophil Cationic Protein (ECP)**, inducing mucosal epithelial shedding and edema.
3. **Charcot-Leyden Crystals**: Formed from crystallized galectin-10 from degranulated eosinophils.

### Targeted Biologic Therapies (FDA-Approved in CRSwNP)
- **Dupilumab (Dupixent)**: Fully human monoclonal antibody against **IL-4 receptor alpha (IL-4R$\alpha$)**, simultaneously blocking both IL-4 and IL-13 signaling. Most potent overall reduction in polyp size and Lund-Mackay CT scores.
- **Omalizumab (Xolair)**: Anti-IgE antibody that binds free circulating IgE, preventing binding to Fc$\varepsilon$RI receptors on mast cells and basophils.
- **Mepolizumab (Nucala)**: Anti-IL-5 antibody that directly neutralizes circulating IL-5.
- **Benralizumab (Fasenra)**: Anti-IL-5 receptor alpha (IL-5R$\alpha$) antibody that induces direct antibody-dependent cell-mediated cytotoxicity (ADCC) of eosinophils.

## Connected Concepts & Graph Traversal
- **AERD Subtype**: [[AERD manifests with asthma, nasal polyps, and severe aspirin-induced respiratory reactions|AERD Clinical Triad]]
- **AFRS Subtype**: [[Allergic fungal rhinosinusitis presents with eosinophilic mucin and Charcot-Leyden crystals|AFRS Eosinophilic Mucin]]
- **Non-T2 Endotype**: [[Non-Type 2 CRS features neutrophilic inflammation associated with cystic fibrosis and ciliopathies|Non-Type 2 CRS]]
- **Surgical Platform**: [[Draf III modified Lothrop unites both frontal sinuses into a common cavity|Draf III for Severe T2 Polyposis]]
- **Innate Mucosal Immunity**: [[Nitric oxide produced in the paranasal sinuses provides host defense and ciliary stimulation|Sinonasal Nitric Oxide (nNO)]]
- **Disease Mechanism**: [[Complement activation cascades, MHC antigen presentation, and leukocyte adhesion molecules orchestrate mucosal innate and adaptive immunity|Eosinophil VLA-4/VCAM-1 Recruitment]]
