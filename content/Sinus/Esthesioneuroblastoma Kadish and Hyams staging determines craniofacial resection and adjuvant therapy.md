---
title: "Esthesioneuroblastoma Kadish and Hyams staging determines craniofacial resection and adjuvant therapy"
tier: "Tier VII: Expanded Endoscopic Skull Base Surgery (EEA) & ICA Crisis"
tags:
  - rhinology
  - oncology
  - esthesioneuroblastoma
  - skull-base-resection
last_revised: 2026-11-09
modified: 2026-11-09
status: complete
sources:
  - "AtlasESS19, part5_tumors"
aliases:
  - "Esthesioneuroblastoma (ENB)"
  - "Olfactory Neuroblastoma"
  - "Kadish & Hyams Staging Systems"
---

# Esthesioneuroblastoma Kadish and Hyams staging determines craniofacial resection and adjuvant therapy

## Active Recall

> [!question]- What cell of origin gives rise to esthesioneuroblastoma?
> *Answer / Clinical Rationale*: **Basal neural crest stem cells of the olfactory neuroepithelium** within the cribriform plate and superior nasal vault.

> [!question]- What immunohistochemical marker profile confirms the diagnosis of esthesioneuroblastoma?
> *Answer / Clinical Rationale*: Strongly positive for **Synaptophysin, Chromogranin, and CD56**, with **S100 positivity in sustentacular cells** at the periphery of tumor lobules.

> [!question]- How do the Modified Kadish clinical staging system (Stages A–D) and the Hyams histopathological grading system (Grades I–IV) stratify esthesioneuroblastoma?
> *Answer / Clinical Rationale*: **Modified Kadish Staging**: **Stage A** is strictly confined to the nasal cavity; **Stage B** involves the nasal cavity and one or more paranasal sinuses; **Stage C** extends beyond the sinonasal cavities into the orbit, cribriform plate/skull base, or intracranial cavity; **Stage D** (Morita modification) denotes cervical lymph node or distant metastasis. **Hyams Grading (I–IV)** stratifies tumors by architectural lobularity, mitotic activity, nuclear pleomorphism, fibrillary matrix, rosettes (**Homer Wright pseudorosettes** in Grades I–II vs **Flexner-Wintersteiner true rosettes** and necrosis in Grades III–IV), directly predicting metastatic risk and need for trimodality chemoradiation.

## Core Clinical & Mechanistic Principles
**Esthesioneuroblastoma (ENB / Olfactory Neuroblastoma)** is a rare malignant neuroectodermal neoplasm arising from basal neural crest stem cells of the **[[Olfactory neuroepithelium contains bipolar sensory neurons and basal stem cells|olfactory neuroepithelium]]** in the cribriform plate, superior septum, and superior turbinate.

### Clinical Presentation & Diagnostic Pitfalls
- **Primary Presenting Symptom**: **Unilateral progressive nasal obstruction** is the single most common presenting complaint ($>70–85\%$ of patients), frequently accompanied by intermittent unilateral epistaxis ($50–60\%$) and anosmia/hyposmia ($5–10\%$).
- **Diagnostic Delay**: Because early-stage ENB mimics benign inflammatory sinonasal disease (allergic rhinitis, unilateral polyps, or chronic rhinosinusitis), the mean diagnostic delay ranges from 6 to 12 months, resulting in $>60–70\%$ of patients presenting with advanced disease (Kadish Stage C or D).
- **Physical Examination**: Rigid nasal endoscopy reveals an expansile, friable, hypervascular, reddish-pink polypoid mass centered high in the superior nasal vault / olfactory cleft.

### Modified Kadish Clinical Staging & Hyams Histopathological Grading
- **Modified Kadish Clinical Staging (Kadish / Morita)**:
  - **Stage A**: Tumor strictly confined to the **nasal cavity**.
  - **Stage B**: Tumor extending from the nasal cavity into one or more **paranasal sinuses**.
  - **Stage C**: Tumor extending beyond the nasal cavity and paranasal sinuses into the **lamina papyracea / orbit, cribriform plate, skull base, or intracranial compartment**.
  - **Stage D**: Tumor with **cervical lymph node metastasis ($N+$)** or **distant metastasis ($M+$)**.
- **Hyams Histopathological Grading System (Grades I–IV)**:
  - **Low Grade (Hyams I–II)**: Preserved lobular architecture, prominent neurofibrillary matrix, **Homer Wright pseudorosettes**, minimal mitotic activity, and absence of necrosis (5-year survival $>80\%$).
  - **High Grade (Hyams III–IV)**: Loss of lobular architecture, marked nuclear pleomorphism, high mitotic index, **Flexner-Wintersteiner true neural rosettes**, and geographic **tumor necrosis** (high propensity for cervical nodal/distant metastasis; 5-year survival $\approx 40\text{–}50\%$).

```mermaid
%% ENB Staging and Transcribriform Protocol
flowchart TD
  N1(["Olfactory Neuroepithelium Malignancy: Esthesioneuroblastoma / ENB"]) --> N2{"Diagnostic Histopathology & IHC"}
  N2 --> N3["IHC: Synaptophysin (+), Chromogranin (+), CD56 (+), Peripheral S100 (+)"]
  N2 --> N4{"Kadish & Morita Clinical Staging"}
  N4 -->|"Localized Disease (Stage A/B: Nasal / Sinus Limit)"| N5["Stage A/B: Transcribriform EEA + Adjuvant IMRT (54-60 Gy)"]
  N4 -->|"Advanced Disease (Stage C/D: Dural / Nodal Metastasis)"| N6["Stage C/D: Expanded EEA + Neck Dissection + High-Dose CRT"]
  N4 --> N7{"ENDOSCOPIC TRANSCRIBRIFORM SURGICAL EXECUTION"}
  N7 --> N8["Step 1: Bilateral Transcribriform EEA with Crista Galli Drill-Out"]
  N7 --> N9["Step 2: En-Bloc Resection of Olfactory Bulbs, Cribriform Plates & Dura"]
  N7 --> N10["Step 3: Multi-Layer Reconstruction with Pedicled Nasoseptal Flap"]
  N7 --> N11["Adjuvant Escalation Protocol"]
  N11 --> N12["Postoperative IMRT + Cisplatin/Etoposide for Kadish B/C or Hyams III/IV"]
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N3 blue
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N8,N9,N10 green
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N5,N6 orange
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N12 red
```

### Multimodal Treatment Paradigm
- **Surgical Gold Standard**: **Endoscopic Transcribriform Craniofacial Resection** with en-bloc resection of bilateral cribriform plates, crista galli, olfactory bulbs, and anterior cranial fossa dura to obtain microscopic negative margins.
- **Adjuvant Therapy**: Postoperative Intensity-Modulated Radiation Therapy (IMRT) $\pm$ Platinum-based Chemotherapy for Kadish B/C or Hyams III/IV.

## Connected Concepts & Graph Traversal
- **Surgical Corridor**: [[Transcribriform EEA provides access to olfactory groove meningiomas and esthesioneuroblastomas|Transcribriform EEA]]
- **Olfactory Anatomy**: [[Olfactory neuroepithelium contains bipolar sensory neurons and basal stem cells|Olfactory Neuroepithelium]]
- **Dural Reconstruction**: [[The Hadad-Bassagasteguy nasoseptal flap is pedicled on the posterior septal artery|Nasoseptal Flap Reconstruction]]
- **Pathological Mechanism**: [[Sinonasal inverting papilloma requires subperiosteal excision and hyperostotic bone drill-out|Inverting Papilloma Resection]]
- **Anatomical Foundation**: [[Sinonasal exophytic and oncocytic papillomas differ from inverting papilloma in malignant potential|Exophytic & Oncocytic Papillomas]]
- **Therapeutic Management**: [[Sinonasal undifferentiated carcinoma exhibits aggressive neuroendocrine features requiring multimodal therapy|Sinonasal Undifferentiated Carcinoma (SNUC)]]
- **Staging System**: [[Endoscopic craniofacial olfactory cleft resection achieves clear margins for anterior skull base malignancies while avoiding open craniotomy morbidity|Craniofacial Olfactory Cleft Resection]]
