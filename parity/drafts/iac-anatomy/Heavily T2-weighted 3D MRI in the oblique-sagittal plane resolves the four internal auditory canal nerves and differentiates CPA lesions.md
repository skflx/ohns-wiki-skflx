---
title: "Heavily T2-weighted 3D MRI in the oblique-sagittal plane resolves the four internal auditory canal nerves and differentiates CPA lesions"
tags:
  - otology
  - skull-base
  - mri
  - temporal-bone-ct
  - cpa-tumors
last_revised: 2026-12-15
vetted: ""
status: complete
personal_status: empty
sources:
  - "Kirtane, Ch. 2, 9, 30, 31"
  - "House Clinic Atlas, Ch. 3, 6"
  - "Jackler, Ch. 9"
  - "Stjernholm C, Muren C, 2002 (PMID 11876597)"
aliases:
  - "IAC MRI Sequences"
  - "Oblique-Sagittal Four Dots"
  - "CPA Mass Differential"
  - "Temporal Bone CT Read Order"
---

# Heavily T2-weighted 3D MRI in the oblique-sagittal plane resolves the four internal auditory canal nerves and differentiates CPA lesions

## Active Recall

> [!question]- Which MRI sequence resolves the four nerves inside the IAC without contrast, and how are they arranged on oblique-sagittal slices?
> *Answer / Clinical Rationale*: Sub-millimetre **heavily T2-weighted 3D sequences (CISS, DRIVE, FIESTA)** show the nerves against bright CSF. On an **oblique-sagittal** plane perpendicular to the IAC's long axis (anterior on image left), **facial** is upper-front, **cochlear** is lower-front, **superior vestibular** is upper-back, and **inferior vestibular** is lower-back (with the two vestibular dots fusing medially).

> [!question]- What are the technical CT parameters and normal vestibular aqueduct limit when reading a temporal bone CT around the IAC?
> *Answer / Clinical Rationale*: Acquire **0.5–0.625 mm** slices with **0.3 mm** reconstruction for multiplanar reformats; a normal **vestibular aqueduct** is **no wider than the posterior semicircular canal** and **< 1.5 mm**.

> [!question]- How do vestibular schwannoma, meningioma, epidermoid cyst, and Bell's palsy differ on CPA/IAC MRI?
> *Answer / Clinical Rationale*: **Vestibular schwannoma**: enhancing "ice cream cone" centred on a flared porus with acute angles; **meningioma**: eccentric broad dural base with obtuse angles and **hyperostosis** (dural tail is non-specific); **epidermoid cyst**: CSF-like on T1/T2 but **bright (restricted diffusion) on DWI**; **Bell's palsy**: perigeniculate enhancement without mass enlargement lasting **≥ 4 months** (repeat MRI rather than operate).

## Personal Notes
```
```

## Core Clinical & Mechanistic Principles
Imaging of the internal auditory canal pairs high-resolution bone CT (**0.5–0.625 mm** slices with **0.3 mm** reconstruction) with sub-millimetre **heavily T2-weighted 3D MRI** (`Kirtane Ch. 9, 30, 31`; `House Clinic Atlas Ch. 3, 6`):
- **Systematic Temporal Bone CT Read Order (`K2`, `K9`, `K30`, `K31`, `HCA3`, `Stjernholm 2002`)**:
  1. Canal calibre, symmetry, and flaring (**4–8 mm** normal, **< 2 mm** stenosis, **> 2 mm** asymmetry).
  2. Transverse crest and Bill's bar.
  3. Labyrinthine segment of CN VII and geniculate ganglion.
  4. Basal turn of the cochlea.
  5. Jugular bulb height under the canal (high bulb restricts inferior translabyrinthine trough).
  6. Vestibular aqueduct: **no wider than the posterior semicircular canal** and **< 1.5 mm**.
  7. Petrous apex pneumatization.
  8. Bony cochlear nerve canal (**BCNC < 1.4 mm** suggests cochlear nerve abnormality).
- **MRI Sequences & Oblique-Sagittal Four Dots (`K9`)**:
  - A **standard brain MRI** without thin dedicated IAC sections **cannot exclude a small schwannoma**.
  - **CISS / DRIVE / FIESTA** resolve the four nerves in bright CSF without contrast; **gadolinium contrast** helps for fundal, cochlear, and vestibular tumours; **fat suppression** is essential after [[The translabyrinthine approach provides direct exposure of the internal auditory canal with complete hearing sacrifice|translabyrinthine]] fat grafting so the graft does not mask enhancement.
  - **Oblique-Sagittal Four Dots**: Cut perpendicular to the IAC's long axis (anterior on image left): **CN VII** upper-front, **cochlear** lower-front, **SVN** upper-back, **IVN** lower-back; the two vestibular dots **fuse medially** toward the porus.

*Figure: Oblique-Sagittal Four-Dot MRI Display and CPA Lesion Schematics (fundus-mri-right.svg, mri-vs.svg, mri-meningioma.svg) ↗ https://skflx.github.io/oksat-learn.html?g=iac-anatomy&c=imaging*

| Lesion / Pattern | Key MRI Features (`Kirtane Ch. 9, 30`; `HCA6`; `Jackler Ch. 9`) |
| :--- | :--- |
| Vestibular schwannoma | Avidly enhancing "ice cream cone" centred on a flared porus with acute angles; hemosiderin foci possible |
| Meningioma | Second commonest CPA mass; eccentric broad dural base with obtuse angles; **hyperostosis** is a strong sign (may be absent at CPA); dural tail is non-specific; displaces rather than invades CN VII/VIII |
| Epidermoid cyst | Third commonest CPA mass; follows CSF on T1/T2 but **bright (restricted diffusion) on DWI**, unlike arachnoid cyst |
| IAC lipoma | Bright on T1, suppresses with **fat saturation**; manage with conservative observation |
| Bell's palsy / Geniculate | Normal CN VII enhancement starts at **genu** distally (intracanalicular/labyrinthine is always abnormal); Bell's perigeniculate enhancement lasts **≥ 4 months** (repeat MRI); geniculate lesions include **hemangioma** and **schwannoma** |

```mermaid
%% IAC and CPA MRI Differential | mode: flowchart | why: separates common IAC/CPA lesions by enhancement, angles, and DWI
flowchart TD
  N1(["Dedicated Thin-Slice IAC/CPA MRI (CISS/FIESTA + T1+C + DWI)"]) --> N2{"Enhancement & Morphology"}
  N2 -->|"Enhancing, Centred on Flared Porus, Acute Angles"| N3["Vestibular Schwannoma"]
  N2 -->|"Enhancing, Eccentric Broad Dural Base, Obtuse Angles, Hyperostosis"| N4["CPA Meningioma"]
  N2 -->|"Non-Enhancing, CSF-Like on T1/T2"| N5{"DWI Signal"}
  N5 -->|"Bright (Restricted Diffusion)"| N6["Epidermoid Cyst"]
  N5 -->|"Dark (Free Diffusion)"| N7["Arachnoid Cyst"]
  N2 -->|"T1 Bright, Suppresses on Fat-Sat"| N8["IAC Lipoma (Observe)"]
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N1,N2,N5 blue
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N3,N4,N6,N7,N8 green
```

### Surgical Technique & Critical Safety Checks
- **Post-Translabyrinthine Surveillance**: Always order **fat-suppressed** post-contrast T1 sequences so the abdominal fat graft does not obscure residual or recurrent enhancing tumour (`K9`).

## Connected Concepts & Graph Traversal
- **Vestibular Schwannoma**: [[Vestibular schwannomas arise from the Schwann cell sheath of the inferior or superior vestibular nerve|Vestibular Schwannoma Pathology]]
- **IAC Lipoma**: [[Internal auditory canal lipomas demonstrate T1 hyperintensity with fat saturation signal loss and mandate conservative observation|IAC Lipoma Management]]
- **Facial Nerve Schwannoma**: [[Facial nerve schwannomas present with slow progressive paralysis or facial twitching along the Fallopian canal|Facial Nerve Schwannoma]]
- **Bell's Palsy**: [[Acute Bell's palsy presents with unilateral lower motor neuron facial paralysis treated with early oral steroids|Bell's Palsy Management]]
- **Translabyrinthine Approach**: [[The translabyrinthine approach provides direct exposure of the internal auditory canal with complete hearing sacrifice|Translabyrinthine Approach]]
