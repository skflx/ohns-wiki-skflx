---
title: "Peritonsillar abscess presents with unilateral palatal fullness, uvular deviation, and trismus requiring drainage"
tier: "Tier II: Adenotonsillar Disease, Pediatric OSA & Drug-Induced Sleep Endoscopy (DISE)"
tags:
  - pediatrics
  - tonsillitis-complications
  - peritonsillar-abscess
  - quinsy
last_revised: 2026-12-14
modified: 2026-12-14
status: complete
sources:
  - "KJLee, Ch32, p.618"
  - "KJLee, Ch32, p.593, 601"
  - "CummingsReview2017, Ch6, p.144"
  - "ENTSecrets"
aliases:
  - "Peritonsillar Abscess"
  - "PTA"
  - "Quinsy"
  - "Weber Glands"
  - "Hot Potato Voice"
---

# Peritonsillar abscess presents with unilateral palatal fullness, uvular deviation, and trismus requiring drainage

## Active Recall

> [!question]- What muscle is irritated and spasms to cause trismus in a peritonsillar abscess?
> *Answer / Clinical Rationale*: The **internal (medial) pterygoid muscle**.

> [!question]- What major vascular structure lies approximately $2.0\text{ to }2.5\text{ cm}$ posterolateral to the tonsillar fossa that must be avoided during incision and drainage?
> *Answer / Clinical Rationale*: The **internal carotid artery**.

## Core Clinical & Mechanistic Principles
**Peritonsillar Abscess (PTA / Quinsy)** is the most common deep head and neck infection in children and young adults, occurring when suppurative infection penetrates the tonsillar capsule into the potential space between the **capsule of the palatine tonsil and the superior pharyngeal constrictor muscle**:
- **Pathophysiology & Microbiology**:
  - Arises from acute exudative tonsillitis or suppuration of the **Weber salivary glands** (minor salivary glands in the supratonsillar fossa).
  - *Microbiology*: Polymicrobial infection with **Group A Streptococcus (*Streptococcus pyogenes*)**, *Fusobacterium necrophorum*, *Streptococcus anginosus* group, and oral anaerobes.
- **The Cardinal Clinical Quartet**:
  1. **Severe Unilateral Sore Throat & Otalgia** (referred via CN IX).
  2. **Trismus**: Inability to open the mouth due to inflammatory irritation and spasm of the adjacent **internal pterygoid muscle**.
  3. **"Hot Potato" (Muffled) Voice**: Due to palatal edema and splinting.
  4. **Unilateral Superior Palatal Bulging with Contralateral Uvular Deviation**: Downward and medial displacement of the tonsil with uvula pushed to the opposite side.
- **Surgical Craft & Drainage Techniques**:
  - **Needle Aspiration vs. Incision and Drainage (I&D)**:
    - Topical/local anesthetic infiltration (1% lidocaine with 1:100,000 epinephrine).
    - Incise at the point of maximal fluctuance (typically superior-lateral to the tonsil pole) using a #11 blade wrapped with tape leaving only $0.5\text{ cm}$ of exposed tip (to **prevent laceration of the internal carotid artery** situated $2.0\text{–}2.5\text{ cm}$ posterolateral).
    - Spread with a curved Kelly clamp to evacuate all pus.
  - **Quinsy Tonsillectomy (Abscess Tonsillectomy)**: Indicated in uncooperative young children, recurrent tonsillitis, or failure of drainage.

```mermaid
%% Peritonsillar Abscess Presentation, Drainage & ICA Safety | mode: flowchart | why: Clinical presentation feeding into age- and cooperation-based drainage decision with carotid safety guard
flowchart TD
  N1(["Suppurative Cellulitis Penetrates Tonsillar Capsule"]) --> N2["Exam: Superior Palatal Bulge, Pole Fluctuance & Uvular Shift"]
  N1 --> N3["Symptoms: Trismus (Int. Pterygoid), Hot Potato Voice, CN IX Otalgia"]
  N2 --> N4{"Cooperative Adult / Adolescent?"}
  N3 --> N4
  N4 -->|"Yes: Awake Drainage"| N5["Local Infiltration + Incision at Max Fluctuance"]
  N4 -->|"No: Uncooperative Child / Recurrent"| N6["Quinsy Tonsillectomy Under General Anesthesia"]
  N5 --> N7["Curved Kelly Clamp Spread to Evacuate Pus"]
  N5 -.->|"ICA Safeguard: 2.0-2.5 cm Posterolateral"| N8["Guard Blade/Needle with Tape: Expose <=0.5 cm"]
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N4 blue
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N5,N7 green
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N2,N3 orange
  classDef purple fill:#f3e8ff,stroke:#9333ea,color:#581c87
  class N6 purple
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N8 red
```
*Figure: Peritonsillar abscess irritates the internal pterygoid and CN IX while displacing the tonsil and uvula; awake I&D requires guarding the blade or needle to <=0.5 cm to avoid the internal carotid artery 2.0–2.5 cm posterolaterally, whereas uncooperative children or recurrent cases require quinsy tonsillectomy. Source: KJLee, Ch32, p.593, 601; CummingsReview2017, Ch6, p.144; ENTSecrets; this note.*

### Surgical Technique & Critical Safety Checks
- **Pharmacotherapy**: IV Ampicillin-Sulbactam or Clindamycin + a single dose of IV Dexamethasone ($0.6\text{ mg/kg}$) to rapidly reduce pain and trismus (see [[Paradise criteria define evidence-based indications for pediatric tonsillectomy in recurrent throat infections|Paradise Tonsillectomy Criteria]]).

## Connected Concepts & Graph Traversal
- **Paradise Tonsillectomy Criteria**: [[Paradise criteria define evidence-based indications for pediatric tonsillectomy in recurrent throat infections|Paradise Tonsillectomy Criteria]]
- **Acute Tonsillitis Centor Score**: [[Pediatric acute bacterial tonsillitis is differentiated from viral pharyngitis using modified Centor criteria|Bacterial Tonsillitis Centor Score]]
- **Primary vs Secondary Hemorrhage**: [[Post-tonsillectomy hemorrhage is classified into primary within twenty-four hours and secondary beyond twenty-four hours|Post-Tonsillectomy Hemorrhage Timing]]
- **Severe Hemorrhage Resuscitation**: [[Severe secondary post-tonsillectomy hemorrhage requires urgent airway stabilization and surgical electrocautery|Severe Hemorrhage Airway Stabilization]]
