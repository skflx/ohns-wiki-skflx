---
title: "Orbital floor blowout fractures with muscle entrapment or significant enophthalmos mandate reconstruction"
tags:
  - fprs
  - trauma
  - orbital-floor
  - blowout-fracture
  - surgical-technique
last_revised: 2026-11-20
modified: 2026-11-20
status: complete
sources:
  - "BakerFlaps3e, Facial Plastic and Reconstructive Surgery"
  - "AtlasESS19, part3_4_revision_orbit"
  - "OKSAT orbit-noe-trauma (Resident review decks: Baker 2020, Pandrangi, All of Facial Trauma)"
  - "AOCMF2012 (Cienfuegos R, et al. Principles of Internal Fixation of the Craniomaxillofacial Skeleton. AO Foundation; 2012)"
  - "Kolk A, et al. J Oral Maxillofac Surg 2007;65:1926-34"
aliases:
  - "Orbital Blowout Fracture"
  - "Orbital Floor Reconstruction"
  - "Trapdoor Orbital Fracture"
  - "Inferior Rectus Entrapment"
  - "Orbital floor reconstruction restores orbital volume to prevent late enophthalmos and diplopia"
  - "Enophthalmos Prevention"
  - "Porous Polyethylene & Titanium Mesh"
---

# Orbital floor blowout fractures with muscle entrapment or significant enophthalmos mandate reconstruction

## Active Recall

> [!question]- What clinical criteria establish the definitive surgical indications for repairing an isolated adult orbital floor blowout fracture?
> *Answer / Clinical Rationale*: (1) **Persistent symptomatic diplopia** within primary or down-gaze fields of view with a positive forced duction test; (2) **Significant early enophthalmos ($>2\text{ mm}$)** or hypoglobus; (3) **Large orbital floor fracture defect involving $>50\%$ of the orbital floor area** (or $>1.5\text{ cm}^2$, which carries a high risk for late fat atrophy and post-traumatic enophthalmos).

> [!question]- Why is the pediatric "white-eyed blowout fracture" considered a true surgical emergency requiring reduction within 24 to 48 hours?
> *Answer / Clinical Rationale*: Due to greater bone elasticity, pediatric orbital floors undergo greenstick "trapdoor" buckling that snaps shut, tightly entrapping the **inferior rectus / inferior oblique muscle complex and its autonomic nerve fibers**. This produces rapid ischemic muscle necrosis, permanent fibrosis, and severe **oculocardiac reflex** (profound bradycardia, syncope, nausea, and vomiting).

> [!question]- Why is identification of the posterior bony ledge essential during orbital floor reconstruction, and what intraoperative check must follow implant seating?
> *Answer / Clinical Rationale*: The posterior orbital floor slopes upward toward the apex; failing to seat the implant on the **stable posterior bony ledge** (palatine/ethmoid ledge anterior to the optic canal) leads to posterior implant drop into the maxillary sinus and recurrent enophthalmos. Immediately after implant seating, a **forced duction test** must be performed to confirm free passive globe excursion and rule out iatrogenic muscle/periorbital entrapment.

## Core Clinical & Mechanistic Principles
**Orbital floor blowout fractures** occur when hydraulic pressure or direct buckling forces to the orbital rim transmit energy to the thin bones of the orbital floor (maxillary bone medial to the infraorbital groove) and medial orbital wall (lamina papyracea):

- **Biomechanical Mechanisms**:
  - *Hydraulic Theory*: Blunt globe compression abruptly elevates intraorbital hydrostatic pressure, blowing out the thinnest bony walls.
  - *Buckling Theory*: Direct impact to the inferior orbital rim transmits a compressive stress wave along the orbital floor, causing structural collapse without rim disruption.
  - *Epidemiology & Anatomy*: The most common orbital fracture is the floor in association with other walls (often with zygoma or Le Fort fractures); intraorbital air on CT is an important imaging clue. The orbital floor is approximately **0.5 mm thick** posteromedial to the reinforced infraorbital groove/canal (the typical blowout site), while the thicker **inferomedial (maxillo-ethmoidal) strut** where the medial wall and floor meet serves as the posterior ledge supporting an orbital implant.
- **Consequences of Orbital Floor Collapse**:
  - Herniation of orbital fat and soft tissue into the maxillary sinus.
  - Increase in total orbital cavity volume: Each **$1\text{ cm}^3$ volume expansion** results in approximately **$1\text{ mm}$ of posterior globe displacement (enophthalmos)**.
  - (Empiric averages range from **0.8 to 1.0 mm per mL**; Kolk et al. 2007 measured **0.93 mm per cm³** in 36 postoperative enophthalmic orbits, though early edema masks enophthalmos and posteromedial volume expansion contributes disproportionately.)
  - Mechanical restriction of vertical gaze (diplopia on up-gaze and down-gaze) due to perimuscular fibrous connective tissue tethering.
- **Additional Surgical Indications & Timing Stratification (AO / Pandrangi)**:
  - Defects involving **50% of the floor or medial wall** (risk of late enophthalmos) and **inferior rectus height-to-width ratio > 1** on coronal CT.

| Urgency Tier | Clinical & Radiographic Indications |
| :--- | :--- |
| Emergent | Partial or complete visual loss (direct or indirect optic nerve trauma); severely raised IOP; acute space-occupying lesion (retrobulbar hematoma, emphysema); severe shift of orbital contents; extraocular muscle entrapment (especially pediatric); severe nasal or oral bleeding; nonresolving oculocardiac reflex with entrapment |
| Urgent | Early enophthalmos or hypoglobus; pediatric "white-eyed" floor fracture with entrapment (minimal soft-tissue trauma) |
| Non-urgent | Symptomatic diplopia, enophthalmos, or hypoglobus |

```mermaid
%% Orbital Blowout Fracture Surgical Decision Tree
flowchart TD
  N1(["Blunt Orbital Trauma: Pure Internal Blowout Fracture on Coronal CT"]) --> N2{"Surgical Triage Indicators"}
  N2 -->|"Emergent Surgical Release (<24-48h: Muscle Entrapment / Oculocardiac Reflex / White-Eyed Trapdoor)"| N3["Immediate Transconjunctival Exploration & Release to Prevent Ischemic Muscle Necrosis"]
  N2 -->|"Semi-Urgent Reconstruction (Within 7-14 Days post-Edema Resolution)"| N4{"Semi-Urgent Criteria"}
  N4 -->|"Defect >50% of Orbital Floor Surface Area (>1.5-2.0 cm2)"| N5["Reconstruction"]
  N4 -->|"Early Enophthalmos >2 mm / Persistent Diplopia in Primary Gaze with Positive Forced Ductions"| N5
  N5 --> N6["Transconjunctival / Subciliary Exposure + Dissect 360-Degree Bony Ledge + Inset Porous Polyethylene / Titanium Mesh"]
  N2 -->|"Small Defect (<50%), Zero Diplopia, Intact Extraocular Motility, No Enophthalmos"| N7["Conservative Management: Oral Antibiotics, Nasal Decongestants, No Nose Blowing, Re-Evaluate at 2 Weeks"]
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N7 green
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N5 orange
  classDef purple fill:#f3e8ff,stroke:#9333ea,color:#581c87
  class N6 purple
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N3 red
```

### Surgical Technique & Craft Nuance
1. **Surgical Corridors**:
   - **Transconjunctival Approach** (pre-septal or retro-septal): Leaves no visible cutaneous scar; [[Acute retrobulbar hematoma in facial trauma requires immediate bedside lateral canthotomy|lateral canthotomy]] and inferior cantholysis can be added for wide exposure.
   - Its characteristic risk is **entropion**.
   - **Subciliary (Infraciliary) Approach**: Placed $2\text{ mm}$ below the lower lid lash line; carries a slightly higher risk of post-operative [[Lateral canthopexy and lateral tarsal strip suspension prevent post-blepharoplasty ectropion|ectropion]] or scleral show.
2. **Dissection & Herniation Reduction**:
   - Incise periorbita along the inferior orbital rim and elevate in a subperiosteal plane.
   - Trace the dissection posteriorly until the **stable posterior bony ledge** (anterior to the orbital apex and optic canal) is identified $360^\circ$ around the defect.
   - Seat the implant posteriorly on the **inferomedial strut**; an implant that stops short or tilts off the strut leaves the posteromedial bulge uncorrected, causing residual enophthalmos. Combined floor and medial wall defects require medial wall coverage as well, because volume expansion arises from both walls.
3. **Implant Selection & Placement**:
   - Pre-shaped or hand-bent **titanium mesh**, high-density porous polyethylene (Medpor®), or resorbable PLLA/PGA plates are contoured to recreate the gentle upward sloping "orbital hillock".
   - Additional autologous and alloplastic materials include **cartilage, bone, Teflon, and PDS**.
   - The implant must rest securely on the anterior, medial, and posterior bony ledges to prevent migration into the maxillary sinus.
4. **Mandatory Final Safeguards**:
   - Perform a **forced duction test** immediately after implant seating to confirm completely unhindered extraocular motility.
   - **Intraoperative CT**, where available, confirms implant position.
   - Re-approximate periorbita; close conjunctiva with buried absorbable sutures.
   - **Complications of Orbital Floor Repair**: **Ectropion, entropion, diplopia, implant malposition, V2 (infraorbital nerve) deficit, retrobulbar hematoma, and blindness**.
5. **Absolute Contraindication & Hyphema Timing**: Traumatic **hyphema** is an absolute contraindication to immediate elective blowout fracture repair. Surgical exploration must be delayed for **at least 5 days** under strict ophthalmologic care to permit clot stabilization and clearing. Orbital retraction and instrument manipulation in the presence of active hyphema causes acute spikes in intraocular pressure, risking secondary anterior chamber hemorrhage, corneal blood staining, and intractable secondary glaucoma.

## Connected Concepts & Graph Traversal
- **ZMC Tetrapod Fractures**: [[Zygomaticomaxillary complex fractures disrupt four buttress articulations requiring multi-point reduction|ZMC Complex Trauma]]
- **Pediatric Entrapment Emergency**: [[Pediatric white-eyed blowout fractures cause muscle entrapment requiring emergent surgical release|Pediatric White-Eyed Blowout]]
- **Acute Compartment Rescue**: [[Acute retrobulbar hematoma in facial trauma requires immediate bedside lateral canthotomy|Retrobulbar Hematoma Rescue]]
- **🔗 Medial Wall Fractures (Sinus)**: [[Lamina papyracea dehiscence predisposes to orbital fat herniation and medial rectus injury|Lamina Papyracea Dehiscence & Orbit]]
