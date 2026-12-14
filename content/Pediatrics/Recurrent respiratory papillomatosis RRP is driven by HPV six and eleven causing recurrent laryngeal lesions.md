---
title: "Recurrent respiratory papillomatosis RRP is driven by HPV six and eleven causing recurrent laryngeal lesions"
tier: "Tier III: Congenital & Pediatric Airway Disorders — Stridor, Laryngomalacia & Croup"
tags:
  - pediatrics
  - rrp
  - hpv-papilloma
  - airway-neoplasms
last_revised: 2026-12-14
modified: 2026-12-14
status: complete
sources:
  - "CummingsPed, Ch29, p.17"
  - "CummingsPed, Ch29, p.2–5"
  - "CummingsPed, Ch29, p.8–9"
  - "CummingsPed, Ch29, p.15"
aliases:
  - "Recurrent Respiratory Papillomatosis"
  - "RRP"
  - "Laryngeal Papilloma"
  - "HPV 6 and 11"
  - "Juvenile RRP"
---

# Recurrent respiratory papillomatosis RRP is driven by HPV six and eleven causing recurrent laryngeal lesions

## Active Recall

> [!question]- Which two HPV subtypes are responsible for $>95\%$ of recurrent respiratory papillomatosis cases?
> *Answer / Clinical Rationale*: **HPV Type 6 and HPV Type 11** (with HPV-11 causing more aggressive disease).

> [!question]- Why is tracheostomy avoided in children with juvenile-onset RRP?
> *Answer / Clinical Rationale*: Because the tracheostomy stoma creates an iatrogenic squamociliary junction that **promotes distal dissemination of papillomas into the trachea and lungs**.

## Core Clinical & Mechanistic Principles
**Recurrent Respiratory Papillomatosis (RRP)** is the most common benign laryngeal neoplasm in children, characterized by recurrent exophytic squamous papillomas along the respiratory tract:
- **Virological Etiology**:
  - Driven by **Human Papillomavirus (HPV) Types 6 and 11** (low-risk, non-oncogenic types).
  - **HPV-11** is associated with more aggressive disease, higher recurrence rates, extensive subglottic/tracheal spread, and higher risk of malignant transformation.
  - *Transmission*: Vertical transmission from mother to infant during vaginal delivery in mothers with genital condylomata.
- **Predilection Sites & Squamociliary Junctions**:
  - Papillomas develop preferentially at **squamociliary junctional transitions**:
    1. Undersurface of the true vocal folds.
    2. Junction of the true and false vocal folds (ventricle).
    3. Lingual surface of the epiglottis.
    4. Carina and tracheostomy stoma sites.
- **Clinical Presentation & Derkay Staging**:
  - Progressive dysphonia / hoarseness, followed by biphasic stridor and life-threatening airway obstruction.
  - **Derkay Severity Score**: Standardized scoring system grading lesion extent across 25 anatomical airway sites, used to monitor disease trajectory.

```mermaid
%% Juvenile RRP Airway Course and Regrowth Cycle | mode: stateDiagram-v2 | why: Juvenile RRP cycles through debulking, regrowth, or remission with subtype-dependent recurrence and airway risk
%% VERIFY: HPV-6 is the single most common subtype (checked: note body, CummingsPed Ch29, KJLee, ENT Secrets)
stateDiagram-v2
  direction TB
  state "Perinatal HPV-6 or HPV-11 exposure" as Exposure
  state "Active junctional papillomas" as Active {
    state "Sites: TVF undersurface, ventricle, lingual epiglottis, carina, stoma" as Sites
    state "Course: hoarseness to biphasic stridor and dyspnea" as Airway
    state "Derkay score tracks 25 airway subsites" as Derkay
  }
  state "HPV-6 indolent trajectory" as HPV6 {
    state "HPV-6 most common ⚠︎, slower inter-surgical regrowth" as Course6
  }
  state "HPV-11 aggressive trajectory" as HPV11 {
    state "Rapid recurrence, subglottic spread, malignant risk" as Course11
  }
  state "Endoscopic debulking clearance" as Debulk
  state "Clinical remission or latency" as Remission
  state "Tracheostomy avoided: iatrogenic seeding hazard" as Trach {
    state "Stoma creates squamociliary junction" as Stoma
    state "Distal tracheal and bronchopulmonary seeding" as Seed
  }
  [*] --> Exposure : Birth canal vertical transmission
  Exposure --> Active : Squamociliary junction tropism
  Active --> HPV6 : HPV-6 infection
  Active --> HPV11 : HPV-11 infection
  HPV6 --> Debulk : Periodic airway debulking
  HPV11 --> Debulk : Frequent debulking and adjuvant therapy
  Debulk --> Remission : Airway cleared
  Remission --> Active : Latent HPV reactivation and regrowth
  Active --> Trach : Severe obstruction if trach placed
  Trach --> Active : Stoma sites accelerate distal spread
```
*Figure: Juvenile RRP cycles between active squamociliary papillomas, endoscopic debulking, and remission or regrowth; HPV-11 drives aggressive subglottic spread, and tracheostomy is avoided to prevent iatrogenic distal seeding. Source: this note; CummingsPed, Ch29, p.2–5, p.8–9, p.15.*

### Surgical Technique & Critical Safety Checks
- **The Tracheostomy Seeding Hazard**: Tracheostomy is strictly avoided whenever possible, as the stoma creates a new squamociliary junction that promotes **distal tracheal and bronchopulmonary seeding** (see [[Microdebrider debulking and intralesional cidofovir provide surgical and adjuvant control of RRP|RRP Surgical Management]]).

## Connected Concepts & Graph Traversal
- **RRP Surgical Craft**: [[Microdebrider debulking and intralesional cidofovir provide surgical and adjuvant control of RRP|RRP Surgical Management]]
- **Stridor Localization**: [[Inspiratory, biphasic, and expiratory stridor localize pediatric airway obstruction to supraglottic, subglottic, and tracheobronchial subsites|Stridor Localization]]
- **Subglottic Stenosis**: [[Congenital subglottic stenosis results from incomplete recanalization of the laryngeal lumen during embryogenesis|Subglottic Stenosis]]
