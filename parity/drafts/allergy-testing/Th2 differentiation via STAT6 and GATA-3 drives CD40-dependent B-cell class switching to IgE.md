---
title: "Th2 differentiation via STAT6 and GATA-3 drives CD40-dependent B-cell class switching to IgE"
tags:
  - rhinology
  - immunology
  - ige
  - th2
  - class-switching
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
aliases:
  - "IgE Class Switching"
  - "Th2 Lineage Commitment"
  - "FcεRI and FcεRII Receptors"
sources:
  - "ICAR-AR 2023 (Wise et al., Int Forum Allergy Rhinol 2023), Section VI"
---

# Th2 differentiation via STAT6 and GATA-3 drives CD40-dependent B-cell class switching to IgE

## Active Recall

> [!question]- Which signaling sequence commits a naive CD4+ T cell to the Th2 lineage, and which contact signal drives B-cell class switching to IgE?
> *Answer / Clinical Rationale*: **IL-4 signals through STAT6 to induce GATA-3** (the Th2 master switch). The resulting Th2 cell produces IL-4, IL-5, and IL-13, and **IL-4 or IL-13 plus CD40 ligand (CD40L)–CD40 contact** drives $\varepsilon$ germline transcription and B-cell class switching to IgE.

> [!question]- How do FcεRI and FcεRII (CD23) differ in structure, affinity, and cellular distribution?
> *Answer / Clinical Rationale*: **FcεRI** is a high-affinity receptor that is **tetrameric ($\alpha\beta\gamma_2$)** on mast cells and basophils and **trimeric ($\alpha\gamma_2$)** on dendritic cells and monocytes. **FcεRII (CD23)** is a low-affinity receptor expressed on B cells that regulates IgE synthesis.

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
Dendritic cells present processed allergen on MHC class II with CD28–CD80/CD86 costimulation (see [[Complement activation cascades, MHC antigen presentation, and leukocyte adhesion molecules orchestrate mucosal innate and adaptive immunity|MHC antigen presentation]]). In the presence of **IL-4**, **STAT6** induces **GATA-3**, committing the naive CD4+ T cell to the **Th2 lineage** (producing IL-4, IL-5, and IL-13). Subsequent **IL-4 or IL-13** signaling (sharing the **IL-4R$\alpha$** chain, the target of dupilumab) together with **CD40–CD40L costimulation** from the T cell drives B-cell class switching to IgE.

| CD4+ T-Cell Lineage | Polarizing Cytokine(s) | STAT / Master Transcription Factor |
| :--- | :--- | :--- |
| Th1 | IL-12 | STAT4 → T-bet |
| Th2 | IL-4 | STAT6 → GATA-3 |
| Th17 | IL-6 + TGF-β | STAT3 → RORγt |
| Treg | IL-2 + TGF-β | STAT5 → FOXP3 |

**Key Links**: [[Type 2 CRS exhibits eosinophilic inflammation responsive to targeted biologics|Type 2 CRS Endotype]] • [[Allergen immunotherapy induces regulatory T cells and IgG4 blocking antibodies to modulate allergic rhinitis and prevent asthma progression|Treg Induction in Immunotherapy]]

```mermaid
%% Th2 Commitment and IgE Class Switching | mode: flowchart | why: Maps the two-step T-cell polarization and B-cell class-switching cascade
flowchart TD
  N1(["Dendritic Cell: MHC II + CD80/CD86"]) --> N2["Naive CD4+ T Cell + IL-4"]
  N2 --> N3["STAT6 -> GATA-3 (Th2 Commitment)"]
  N3 --> N4["IL-4 / IL-13 + CD40L-CD40 Contact"]
  N4 --> N5["B-Cell Class Switching to IgE"]
  N5 --> N6["FcεRI (Mast Cells/Basophils) vs FcεRII/CD23 (B Cells)"]
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N2,N3 blue
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N4,N5 green
  classDef purple fill:#f3e8ff,stroke:#9333ea,color:#581c87
  class N6 purple
```

### IgE Receptors & Cross-Linking Requirement
- **FcεRI**: High-affinity receptor ($\alpha\beta\gamma_2$ tetramer on mast cells and basophils; $\alpha\gamma_2$ trimer on dendritic cells and monocytes). Degranulation requires cross-linking of at least two adjacent IgE molecules, so a monovalent hapten cannot trigger [[The Gell and Coombs classification delineates four distinct immunologic hypersensitivity mechanisms underlying otolaryngic disease|Type I degranulation]]. Free IgE upregulates FcεRI density; omalizumab lowers free IgE and downregulates FcεRI expression over weeks.
- **FcεRII (CD23)**: Low-affinity IgE receptor on B cells that regulates IgE synthesis.

## Connected Concepts & Graph Traversal
- **Effector Cascade**: [[The Gell and Coombs classification delineates four distinct immunologic hypersensitivity mechanisms underlying otolaryngic disease|Gell & Coombs Type I Hypersensitivity]]
- **Antigen Presentation**: [[Complement activation cascades, MHC antigen presentation, and leukocyte adhesion molecules orchestrate mucosal innate and adaptive immunity|MHC Class II Costimulation]]
- **Type 2 Effector Cytokines**: [[Type 2 CRS exhibits eosinophilic inflammation responsive to targeted biologics|Type 2 CRS]]
- **Tolerance Counter-Regulation**: [[Allergen immunotherapy induces regulatory T cells and IgG4 blocking antibodies to modulate allergic rhinitis and prevent asthma progression|Allergen Immunotherapy Tregs]]
- **Biologic Target**: [[Biologic therapeutics in chronic rhinosinusitis target IgE, IL-4, IL-5, and IL-13 inflammatory pathways|Dupilumab & Omalizumab]]
