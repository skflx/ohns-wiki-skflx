---
title: "AERD manifests with asthma, nasal polyps, and severe aspirin-induced respiratory reactions"
tags:
  - rhinology
  - aerd
  - samters-triad
  - leukotrienes
last_revised: 2026-11-30
modified: 2026-11-30
status: complete
sources:
  - "CummingsReview2017, Ch4, p.60–61"
  - "Priessnitz et al., Clin Transl Allergy 2026;16:e70212"
  - "Dominas et al., Laryngoscope Investig Otolaryngol 2020;5:360–367"
  - "Chu et al., Int Forum Allergy Rhinol 2019 (PMID 31518069)"
  - "Cahill et al., Am J Respir Crit Care Med 2019 (PMID 30978291)"
aliases:
  - "AERD Pathophysiology"
  - "Samter's Triad"
  - "Aspirin-Exacerbated Respiratory Disease"
---

# AERD manifests with asthma, nasal polyps, and severe aspirin-induced respiratory reactions

## Active Recall

> [!question]- Why does ingestion of a selective COX-2 inhibitor (e.g., Celecoxib) NOT typically trigger a bronchospastic reaction in an AERD patient?
> *Answer / Clinical Rationale*: AERD reactions are specifically mediated by **COX-1 inhibition**, which halts protective $\text{PGE}_2$ synthesis and shunts arachidonate to 5-LOX. Selective COX-2 inhibitors spare COX-1 and do not deplete basal $\text{PGE}_2$.

> [!question]- What is the biochemical goal of high-dose daily aspirin therapy following aspirin desensitization?
> *Answer / Clinical Rationale*: Continued high-dose aspirin causes **progressive downregulation and internalization of leukotriene receptors** on target cells, depletes intracellular histamine stores, and reduces polyp recurrence.

## Core Clinical & Mechanistic Principles
**Aspirin-Exacerbated Respiratory Disease (AERD)**, historically known as **Samter’s Triad**, is a non-IgE-mediated, acquired pseudo-allergic metabolic disorder characterized by:
1. **Severe Recalcitrant [[Non-Type 2 CRS features neutrophilic inflammation associated with cystic fibrosis and ciliopathies|CRSwNP]]** (diffuse eosinophilic polyposis).
2. **Adult-Onset Bronchial Asthma**.
3. **Acute Bronchospasm & Upper Airway Reactions** following ingestion of cyclooxygenase-1 (COX-1) inhibitors (aspirin and nonsteroidal anti-inflammatory drugs / NSAIDs).

In Europe, AERD is termed **NSAID-exacerbated respiratory disease (N-ERD / NERD)** (Priessnitz 2026; Dominas 2020). Because the reaction is pharmacologic (**COX-1 inhibition**) rather than IgE-mediated, every COX-1 inhibitor cross-reacts and the reaction is dose-dependent, which permits desensitization; selective COX-2 inhibitors spare COX-1 and do not induce respiratory reactions, making them an option for analgesia (including challenge-proven meloxicam, though meloxicam is COX-2-preferential and loses selectivity at higher doses) (Dominas 2020). While patients may have eosinophilic or non-eosinophilic asthma on induced sputum, severe AERD typically exhibits systemic type 2 features (blood eosinophilia, elevated IL-4, IL-5, and IL-13) (Priessnitz 2026).

```mermaid
%% AERD Pathophysiology and Desensitization Protocol
flowchart TD
  N1(["Samter's Triad: Recalcitrant CRSwNP + Adult-Onset Asthma + NSAID Sensitivity"]) --> N2["Arachidonic Acid Shunting Cascade"]
  N2 -->|"COX-1 Inhibitor Ingestion (Aspirin/NSAIDs)"| N3{"COX1 Blockade"}
  N3 --> N4["Halts Synthesis of Protective Prostaglandin E2 (PGE2)"]
  N3 --> N5["Loss of PGE2 Braking Effect Triggers Unrestrained Mast Cell / Eosinophil Activation"]
  N3 --> N6{"5-LOX Substrate Shunt"}
  N6 --> N7["Arachidonate Shunted Entirely Down 5-Lipoxygenase (5-LOX) Pathway"]
  N6 --> N8["10 to 100-Fold Flood of Cysteinyl Leukotrienes (LTC4, LTD4, LTE4)"]
  N6 --> N9["Severe Bronchospasm, Laryngospasm, Profuse Rhinorrhea & Polyposis"]
  N6 --> N10{"TRIPARTITE MANAGEMENT CASCADE"}
  N10 --> N11["1. Complete Surgical Clearance: Wide FESS +/- Draf III Lothrop Cavity"]
  N10 --> N12["2. Aspirin Desensitization -> Daily High-Dose Aspirin (650-1300 mg/day)"]
  N10 --> N13["3. Targeted Biologics (Dupilumab Anti-IL4Ra) + 5-LOX Inhibitor (Zileuton)"]
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N11,N12,N13 green
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N7 orange
  classDef purple fill:#f3e8ff,stroke:#9333ea,color:#581c87
  class N8,N9 purple
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N4,N5 red
```

### Pathophysiological Cascade
- **COX-1 Blockade**: COX-1 inhibition shunts arachidonic acid entirely down the **5-lipoxygenase (5-LOX)** pathway.
- **PGE2 Depletion**: Patients have an intrinsic defect in prostaglandin E2 ($\text{PGE}_2$) production. Because $\text{PGE}_2$ normally acts as an endogenous "brake" on mast cells and eosinophils, its loss allows unrestrained mast cell degranulation.
- **Leukotriene Overproduction**: Cysteinyl leukotrienes ($\text{LTC}_4, \text{LTD}_4, \text{LTE}_4$) are overproduced by **$10\text{–}100\text{ fold}$**, triggering severe laryngospasm, rhinorrhea, and extensive mucosal polypoid expansion.
- **COX-1-Dependent $\text{PGE}_2$ Brake & $\text{LTE}_4$**: Baseline $\text{PGE}_2$ acts as a checkpoint on 5-lipoxygenase (5-LO) activity and mast cell activation, is deficient in AERD, and is disproportionately COX-1-dependent (Dominas 2020). Urinary **$\text{LTE}_4$** is the stable end-metabolite measured as the biomarker of cysteinyl leukotriene overproduction; it is elevated at baseline, rises further on aspirin ingestion, recruits eosinophils, and correlates with bronchoconstriction severity (Dominas 2020).
- **Epithelial Alarmins & Macrophages**: **IL-33** and **TSLP** (and **IL-25**, Priessnitz 2026) are overexpressed in AERD polyp tissue, activating group 2 innate lymphoid cells (ILC2s) and mast cells; TSLP drives mast-cell $\text{PGD}_2$ generation, and macrophages interact with epithelium and innate cells to sustain inflammation and remodelling (Dominas 2020; Priessnitz 2026).
- **Transcellular & Lipid Pathways**: See Platelet-leukocyte aggregates drive transcellular cysteinyl leukotriene synthesis in AERD (draft), Mast cell prostaglandin D2 drives extra-respiratory symptoms and effector cell recruitment in AERD (draft), and Epithelial 15-LOX-1 converts arachidonic acid to 15-HETE and 15-oxo-ETE in AERD (draft).

*Figure: eicosanoid-pathway ↗ https://skflx.github.io/oksat-study.html?m=aerd-biologics*

## Comprehensive Management Strategy
1. **Complete Surgical Clearance**: Aggressive complete FESS (often requiring [[Draf III modified Lothrop unites both frontal sinuses into a common cavity|Draf III modified Lothrop]]) to remove polyp burden and open sinus cavities for topical delivery.
   - Following ESS, **urinary $\text{LTE}_4$ falls**, **$\text{PGE}_2$ rises**, and subsequent aspirin desensitization reactions are less severe; because ESS alone carries high recurrence, greatest benefit occurs when combined with postoperative aspirin therapy, topical corticosteroids, or biologics (Dominas 2020).
2. **Aspirin Desensitization & Daily Maintenance Therapy (Timing Protocol)**:
   - *Optimal Postoperative Window*: Aspirin desensitization is ideally performed **2 to 4 weeks following complete surgical polyp debulking (FESS)**, after mucosal re-epithelialization has begun but prior to recurrent polypoid regrowth. Performing desensitization with active massive polyposis or uncontrolled baseline asthma ($\text{FEV}_1 < 70\%$) markedly increases the risk of catastrophic lower airway bronchospasm.
   - *Escalation & Maintenance Protocol*: Conducted in a monitored clinical setting equipped with emergency resuscitation gear; starts with incremental oral aspirin dosing ($20.25\text{ mg}$ up to $325\text{ mg}$ over 24–48 hours) until provocative tolerance is established, transitioning to **long-term daily maintenance aspirin ($650–1300\text{ mg/day}$ divided BID)**.
   - *Receptor Downregulation*: Chronic high-dose aspirin downregulates cysteinyl leukotriene receptors ($\text{CysLT}_1$) on target inflammatory cells, significantly reducing polyp recurrence, asthma exacerbations, and systemic corticosteroid dependence.
   - Oral aspirin challenge followed by daily high-dose aspirin therapy ($650\text{–}1300\text{ mg/day}$).
   - Downregulates cysteinyl leukotriene receptors ($\text{CysLT}_1$) and restores balance.
   - *48-Hour Maintenance Rule*: Aspirin must be taken daily in perpetuity; desensitization is lost if aspirin is discontinued for **more than 48 hours**, requiring supervised redesensitization in an equipped clinic (Dominas 2020). Real-world discontinuation of aspirin therapy after desensitization (ATAD) is approximately **40%** (Kumar 2026).

*Figure: atad-timeline ↗ https://skflx.github.io/oksat-study.html?m=aerd-biologics*

   - *ATAD Efficacy, Harms & Biomarker Paradox*: In a meta-analysis of 5 RCTs ($n=233$, mean 800 mg/day; Chu 2019), ATAD improved quality of life (RR 2.00) and SNOT-22 by a mean of **10.27 points** (95% CI 6.39–14.15; SNOT-22 MCID = 9.0, so the lower bound does not exclude a clinically unimportant average effect), while increasing adverse events severe enough to stop treatment (**RR 4.39**, 95% CI 1.43–13.50; risk difference +11%), mainly gastritis (RR 3.84) and bleeding, plus asthma exacerbation and rash (Dominas 2020; Chu 2019). In Cahill 2019 ($n=42$ AERD on 1,300 mg/day for 8 weeks), nasal symptoms improved and urinary $\text{PGE}$, $\text{PGD}_2$, and thromboxane metabolites fell, yet **urinary $\text{LTE}_4$, FeNO, plasma tryptase, and blood eosinophil and basophil counts rose** ("aspirin biomarker paradox"), indicating the mechanism of ATAD remains incompletely understood (Dominas 2020; Cahill 2019).

*Figure: atad-snot22-mcid ↗ https://skflx.github.io/oksat-study.html?m=aerd-biologics*
3. **Biologic & Anti-Leukotriene Adjuncts**:
   - **Dupilumab (Anti-IL-4R$\alpha$)**: Markedly suppresses T2 inflammation.
   - **Zileuton**: 5-lipoxygenase inhibitor; **Montelukast / Zafirlukast**: Leukotriene receptor antagonists.
4. **Non-Drug & Adjunctive Measures**: Topical steroid sprays and budesonide saline irrigations improve congestion and smell and shrink polyps, though alone they rarely control AERD (Dominas 2020). About **75%** of patients experience nasal or bronchial symptoms after any amount of alcohol, so avoidance may help; a 2-week high omega-3 / low omega-6 diet pilot reduced leukotriene production (Schneider 2018); and in a survey of AERD patients receiving allergen immunotherapy for concomitant allergy, more than half found it ineffective for AERD symptoms and only 8% found it very effective (Dominas 2020).

## Connected Concepts & Graph Traversal
- **Parent Endotype**: [[Type 2 CRS exhibits eosinophilic inflammation responsive to targeted biologics|Type 2 CRS]]
- **Surgical Approach**: [[Draf III modified Lothrop unites both frontal sinuses into a common cavity|Draf III for AERD]]
- **Differential Pathology**: [[Allergic fungal rhinosinusitis presents with eosinophilic mucin and Charcot-Leyden crystals|Allergic Fungal Rhinosinusitis]]
- **Anatomical Foundation**: [[Nitric oxide produced in the paranasal sinuses provides host defense and ciliary stimulation|Sinonasal Nitric Oxide (nNO)]]
- **Eosinophilic Precursor Phenotype**: [[Nonallergic rhinitis with eosinophilia syndrome NARES features nasal eosinophilia without IgE sensitization and represents a precursor to Samter triad|NARES]]
