---
title: "Paradoxical vocal fold motion causes inspiratory stridor from episodic adduction relieved by rescue breathing"
tier: "Tier S: Laryngeal Hypersensitivity, Functional Voice & Reflux"
tags:
  - laryngology
  - pvfm
  - ilo
  - stridor
  - airway
last_revised: 2026-12-14
modified: 2026-12-14
status: complete
sources:
  - "AtlasESS19, Frontal Sinus Surgery & Ostial Clearance"
  - "KJLee, Ch7"
  - "ENTSecrets"
aliases:
  - "Paradoxical Vocal Fold Motion"
  - "PVFM"
  - "Inducible Laryngeal Obstruction"
  - "VCD"
---

# Paradoxical vocal fold motion causes inspiratory stridor from episodic adduction relieved by rescue breathing

## Active Recall

> [!question]- Which flow-volume loop limb flattens in PVFM and why?
> *Answer / Clinical Rationale*: The **inspiratory** limb — extrathoracic variable obstruction from folds adducting during inspiration.

> [!question]- What is the physiologic rationale of sniff-based rescue breathing?
> *Answer / Clinical Rationale*: Rapid nasal inspiration reflexively drives posterior cricoarytenoid abduction, breaking the adductor spasm.

## Core Clinical & Mechanistic Principles
- Mechanism: episodic **inspiratory adduction** of the folds (often with a preserved posterior 'chink'), producing throat-localized inspiratory stridor, dyspnea, and tightness — modern umbrella term **inducible laryngeal obstruction (ILO)**, with exercise-induced (EILO) the athlete's variant.
- Discriminators from asthma: abrupt on/offset, inspiratory rather than expiratory limitation, normal oxygenation during dramatic episodes, flattened **inspiratory** flow-volume loop, poor bronchodilator response — and the two coexist often enough to keep both diagnoses live.
- Diagnosis is visual: flexible laryngoscopy during a spontaneous or provoked episode (exercise challenge for EILO); between episodes the exam is normal.
- Associations: [[Chronic refractory cough reflects laryngeal hypersensitivity treated with neuromodulators and behavioral suppression therapy|laryngeal hypersensitivity/chronic cough]], reflux, anxiety, high-performance athletics, irritant exposures — treat the neighbors.

```mermaid
%% PVFM Episodic Adduction and Rescue Breathing Cycle | mode: stateDiagram-v2 | why: PVFM cycles between normal interictal glottic motion and triggered inspiratory adduction reversed by rescue breathing
%% VERIFY: Anterior 2/3 vocal fold adduction on flexible laryngoscopy (checked: note body, KJLee, ENT Secrets)
%% VERIFY: Refractory specifically to albuterol and avoidance of unnecessary tracheostomy (checked: note body, KJLee, ENT Secrets; note body states poor bronchodilator response and avoiding intubation)
stateDiagram-v2
  direction TB
  state "Normal interictal baseline" as Baseline {
    state "Normal vocal fold abduction and exam between episodes" as NormalExam
  }
  state "Acute PVFM / ILO episode" as Episode {
    state "Paradoxical inspiratory vocal fold adduction" as Adduct
    state "Scopy: anterior 2/3 adduction ⚠︎ with posterior chink" as Scopy
    state "Spirometry: flat inspiratory, normal expiratory loop" as Spiro
    state "Vs asthma: inspiratory > expiratory, abrupt, normal SpO2, no albuterol ⚠︎" as Asthma
  }
  state "Acute rescue breathing" as Rescue {
    state "Rapid nasal sniffs / pursed-lip or straw breathing" as Sniff
    state "Reflex PCA abduction opens glottis" as PCA
    state "Avoids unnecessary intubation / tracheostomy ⚠︎" as AvoidAirway
  }
  state "Definitive laryngeal control" as Definitive {
    state "SLP respiratory retraining therapy" as SLP
    state "Treat reflux, allergies, hypersensitivity neighbors" as Neighbors
  }
  [*] --> Baseline : Abrupt offset / asymptomatic baseline
  Baseline --> Episode : Exercise (EILO), irritants, or stress / anxiety
  Episode --> Rescue : Coached rescue maneuver (+/- rare heliox)
  Rescue --> Baseline : Spasm broken, airway opens
  Baseline --> Definitive : Confirmed on laryngoscopy / spirometry
  Definitive --> Baseline : Reduced triggers and relapse frequency
  Definitive --> Episode : Breakthrough trigger exposure
```
*Figure: PVFM cycles between normal interictal glottic motion and episodic inspiratory adduction with a posterior chink; coached nasal sniffs or pursed-lip breathing trigger reflex PCA abduction to restore baseline without intubation, while SLP retraining and reflux/allergy control curb recurrences. Source: this note; KJLee, Ch7; ENTSecrets.*

### Management & Critical Safety Checks
- Acute rescue: coached **sniff or pursed-lip/straw breathing** (inspiratory nasal flow reflexively abducts), reassurance, heliox rarely; intubation is almost never the answer to a functional larynx.
- Definitive therapy is SLP-delivered laryngeal control therapy; refractory EILO with supraglottic collapse has surgical options in specialized hands.

## Connected Concepts & Graph Traversal
- **Chronic Cough Overlap**: [[Chronic refractory cough reflects laryngeal hypersensitivity treated with neuromodulators and behavioral suppression therapy|Chronic Cough]]
- **Muscle Tension Overlap**: [[Muscle tension dysphonia arises from supraglottic hyperfunction and responds to circumlaryngeal voice therapy|Muscle Tension Dysphonia]]
- **LPR Reflux Irritant**: [[Laryngopharyngeal reflux presents with globus and throat clearing but responds inconsistently to empiric PPIs|Laryngopharyngeal Reflux]]
- **Sole Abductor Muscle**: [[The posterior cricoarytenoid is the sole vocal fold abductor|Posterior Cricoarytenoid]]
- **Diagnostic Stroboscopy**: [[Videostroboscopy visualizes mucosal wave dynamics and glottal closure|Videostroboscopy]]
