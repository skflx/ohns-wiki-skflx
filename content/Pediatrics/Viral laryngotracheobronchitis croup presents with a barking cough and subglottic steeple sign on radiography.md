---
title: "Viral laryngotracheobronchitis croup presents with a barking cough and subglottic steeple sign on radiography"
tier: "Tier III: Congenital & Pediatric Airway Disorders — Stridor, Laryngomalacia & Croup"
tags:
  - pediatrics
  - airway-infections
  - croup
  - steeple-sign
last_revised: 2026-11-20
modified: 2026-11-20
status: complete
sources:
  - "KJLee, Ch44, p.809"
aliases:
  - "Croup"
  - "Laryngotracheobronchitis"
  - "Steeple Sign"
  - "Barking Cough"
  - "Parainfluenza Croup"
---

# Viral laryngotracheobronchitis croup presents with a barking cough and subglottic steeple sign on radiography

## Active Recall

> [!question]- What pathogen is the most common cause of viral croup?
> *Answer / Clinical Rationale*: **Parainfluenza virus Type 1**.

> [!question]- What classic radiographic finding is seen on the AP neck X-ray of a child with croup?
> *Answer / Clinical Rationale*: The **'Steeple sign' (pencil-tip sign)**, representing symmetrical subglottic mucosal narrowing.

## Core Clinical & Mechanistic Principles
**Croup (Viral Laryngotracheobronchitis)** is the most common cause of acute upper airway obstruction in children aged 6 months to 3 years:
- **Etiology & Pathophysiology**:
  - Caused primarily by **Parainfluenza virus Type 1** ($>65\text{–}70\%$), followed by Parainfluenza Types 2/3, RSV, and Adenovirus.
  - Viral infection causes mucosal erythema, inflammatory edema, and excessive secretions localized specifically to the **subglottic space and trachea**.
  - Because the cricoid cartilage is non-distensible, $1.0\text{ mm}$ of subglottic mucosal edema reduces the subglottic cross-sectional area by **$>60\%$ in an infant** ($R \propto 1/r^4$).
- **The Classic Clinical Triad**:
  1. **Seal-like "Barking" Cough**.
  2. **Inspiratory / Biphasic Stridor**.
  3. **Hoarseness**, often preceded by 1–2 days of viral rhinorrhea and low-grade fever.
- **Radiological Pathognomonic Sign**:
  - **"Steeple Sign" (Pencil-Tip Sign)** on AP neck radiography: Symmetrical subglottic mucosal tapering and loss of the normal shouldering of the subglottis.

```mermaid
%% Croup Pathophysiology and Westley Protocol
flowchart TD
  N1(["Parainfluenza Type 1 Viral Laryngotracheobronchitis [Age 6 Mo to 3 Yr]"]) --> N2{"Subglottic Inflammation & Fluid Dynamics"}
  N2 --> N3["Submucosal Edema Enclosed by Rigid Unyielding Cricoid Cartilage Ring"]
  N2 --> N4["1.0 mm Edema Decreases Infant Lumen Area by >60% (Poiseuille Law: R ~ 1/r^4)"]
  N2 --> N5{"Clinical Triad & Radiographic Findings"}
  N5 --> N6["Seal-Like 'Barking' Cough + Inspiratory Stridor + Dysphonia"]
  N5 --> N7["AP Neck Radiograph: Loss of Shouldering -> Pathognomonic 'STEEPLE SIGN'"]
  N5 --> N8{"Westley Severity Triage & Therapy"}
  N8 -->|"Mild (Stridor Only with Agitation)"| N9["Single Dose Oral / IM Dexamethasone (0.6 mg/kg)"]
  N8 -->|"Moderate to Severe (Rest Stridor / Retractions)"| N10{"Emergency Nebulization"}
  N10 --> N11["Nebulized Racemic Epinephrine 2.25% (0.5 mL) + Dexamethasone (0.6 mg/kg)"]
  N10 --> N12["Alpha-1 Vasoconstriction Shrinks Mucosa -> Observe 2-3 Hours for Rebound"]
  classDef blue fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
  class N6 blue
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class N9 green
  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class N7 orange
  classDef purple fill:#f3e8ff,stroke:#9333ea,color:#581c87
  class N11,N12 purple
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class N3,N4 red
```

### Surgical Technique & Critical Safety Checks
- **Differential Diagnosis**: Spasmodic croup, bacterial tracheitis (toxic appearance, purulent tracheal secretions), and [[Tracheobronchial foreign body aspiration presents with choking and air trapping requiring rigid bronchoscopy|foreign body aspiration]].

## Connected Concepts & Graph Traversal
- **Croup Pharmacotherapy**: [[Nebulized racemic epinephrine and oral dexamethasone provide rapid treatment for acute croup|Croup Pharmacotherapy]]
- **Acute Epiglottitis**: [[Acute epiglottitis causes rapid supraglottic swelling with thumbprint sign and mandates controlled operating room intubation|Acute Epiglottitis]]
- **Stridor Localization**: [[Inspiratory, biphasic, and expiratory stridor localize pediatric airway obstruction to supraglottic, subglottic, and tracheobronchial subsites|Stridor Localization]]
- **Toxic Bacterial Mimic**: [[Bacterial tracheitis presents with toxic croup-like stridor, high fever, and thick subglottic mucopurulent pseudomembranes requiring urgent airway debridement|Bacterial Tracheitis]]
