---
title: "Zileuton inhibits 5-lipoxygenase to block all cysteinyl leukotrienes including LTE4 more completely than montelukast in AERD"
tags:
  - rhinology
  - aerd
  - leukotrienes
  - pharmacology
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
sources:
  - "Dominas et al., Laryngoscope Investig Otolaryngol 2020;5:360–367"
aliases:
  - "Zileuton vs Montelukast in AERD"
  - "Leukotriene Modifiers in AERD"
  - "5-Lipoxygenase Inhibition in AERD"
---

# Zileuton inhibits 5-lipoxygenase to block all cysteinyl leukotrienes including LTE4 more completely than montelukast in AERD

## Active Recall

> [!question]- Why is zileuton mechanistically more complete than montelukast in AERD?
> *Answer / Clinical Rationale*: **Zileuton** inhibits **5-lipoxygenase (5-LO)**, blocking downstream formation of all cysteinyl leukotrienes including **$\text{LTE}_4$**, whereas **montelukast** blocks only the **$\text{CysLT}_1$ receptor**, where $\text{LTE}_4$ acts weakly (Dominas 2020 §5.4).

> [!question]- How do the pulmonary and sinonasal clinical effects and safety monitoring of zileuton compare with montelukast?
> *Answer / Clinical Rationale*: **Zileuton** improves $\text{FEV}_1$ by **$>20\%$ within hours**, improves peak flows, reduces nasal dysfunction, restores smell, and inhibits aspirin-induced bronchoconstriction, but requires hepatic monitoring for potential self-limited liver injury. **Montelukast** improves $\text{FEV}_1$ by **10.2%** on average and PEF by **25.5 L/min** (Dominas 2020 §5.4).

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
Leukotriene-modifying drugs target the 5-lipoxygenase (5-LO) pathway that is constitutively overactive in [[AERD manifests with asthma, nasal polyps, and severe aspirin-induced respiratory reactions|AERD]], but they act at different levels of the cascade (Dominas 2020 §5.4):

| Agent | Mechanism | Clinical Effects in AERD | Key Limitation |
| :--- | :--- | :--- | :--- |
| Zileuton | 5-lipoxygenase (5-LO) inhibitor; blocks all CysLTs including LTE4 | FEV1 >20% within hours, higher PEF, less nasal dysfunction, return of smell, blocks ASA bronchoconstriction | Potential self-limited hepatic damage requiring monitoring |
| Montelukast | CysLT1 receptor antagonist; does not significantly affect LTE4 | FEV1 +10.2% average, PEF +25.5 L/min, fewer daytime symptoms, better asthma QoL | Incomplete blockade (misses LTE4) |

```mermaid
flowchart TD
  N1(["Arachidonic Acid"]) --> N2["5-Lipoxygenase (5-LO) -> Zileuton Blocks Here"]
  N2 --> N3["LTC4 -> LTD4 -> LTE4 (All Blocked by Zileuton)"]
  N3 --> N4["CysLT1 Receptor -> Montelukast Blocks Here Only"]
  N3 --> N5["Non-CysLT1 LTE4 Signalling (Unblocked by Montelukast)"]
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N2 green
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N4 blue
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N5 orange
```

### Clinical Efficacy & Hepatic Monitoring
- **Zileuton Superiority**: Zileuton is more effective than $\text{CysLT}_1$ antagonists because it reduces all downstream cysteinyl leukotrienes, whereas $\text{CysLT}_1$ antagonists do not significantly affect $\text{LTE}_4$ (White & Stevenson 2018; Dahlén 1998; Dominas 2020 §5.4).
- **Hepatic Monitoring**: Zileuton can cause potential, self-limited hepatocellular injury (mostly occurring within the first 2 to 3 months in Watkins 2007), so patients require liver enzyme monitoring (Dominas 2020 §5.4).
- **Challenge Pretreatment**: Both montelukast and zileuton can be used as pretreatment before oral aspirin challenge to blunt lower airway bronchospasm while preserving diagnostic utility (Dominas 2020 §4).

## Connected Concepts & Graph Traversal
- **Parent Disorder**: [[AERD manifests with asthma, nasal polyps, and severe aspirin-induced respiratory reactions|AERD Pathophysiology]]
- **Type 2 Endotype**: [[Type 2 CRS exhibits eosinophilic inflammation responsive to targeted biologics|Type 2 CRS]]
- **Biologic Escalation**: [[Biologic therapeutics in chronic rhinosinusitis target IgE, IL-4, IL-5, and IL-13 inflammatory pathways|Biologics in CRS]]
