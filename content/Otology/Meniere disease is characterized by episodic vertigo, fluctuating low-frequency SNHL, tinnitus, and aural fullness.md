---
title: "Meniere disease is characterized by episodic vertigo, fluctuating low-frequency SNHL, tinnitus, and aural fullness"
tier: "Tier V: Vestibular Disorders, Meniere Disease, BPPV & SCDS"
tags:
  - otology
  - vestibular
  - meniere-disease
  - endolymphatic-hydrops
last_revised: 2026-12-14
modified: 2026-12-14
status: complete
sources:
  - "CummingsReview2017, Ch2, p.15–16"
  - "KJLee, Ch1"
  - "KJLee, Ch16"
  - "ENTSecrets"
aliases:
  - "Meniere's Disease"
  - "Idiopathic Endolymphatic Hydrops"
  - "Meniere Symptom Tetrad"
---

# Meniere disease is characterized by episodic vertigo, fluctuating low-frequency SNHL, tinnitus, and aural fullness

## Active Recall

> [!question]- What are the four components of the classic Meniere's disease symptom tetrad?
> *Answer / Clinical Rationale*: **Episodic rotational vertigo (20 min–12 hr)**, **fluctuating low-frequency SNHL**, **tinnitus**, and **aural fullness**.

> [!question]- What is a Tumarkin crisis (drop attack) in Meniere's disease?
> *Answer / Clinical Rationale*: A sudden, unprovoked **drop to the ground without loss of consciousness**, caused by acute mechanical deformation of the otolith organs.

## Core Clinical & Mechanistic Principles
**Meniere's Disease (Idiopathic [[Endolymphatic hydrops results from impaired resorption of endolymph within the endolymphatic sac|Endolymphatic Hydrops]])** is a chronic inner ear disorder defined by the Barany Society diagnostic criteria:
- **The Classic Clinical Tetrad**:
  1. **Episodic True Vertigo**: At least two spontaneous episodes of rotational vertigo lasting **$20\text{ minutes to }12\text{ hours}$**.
  2. **Fluctuating Low-Frequency Sensorineural Hearing Loss (SNHL)**: Audiometrically documented low-to-mid frequency SNHL in the affected ear on at least one occasion before, during, or after an episode.
  3. **Fluctuating Tinnitus** (roaring / ocean-wave tinnitus).
  4. **Aural Fullness / Pressure** in the affected ear.
- **Natural History & Bilaterality**:
  - Early stage: Low-frequency "up-sloping" SNHL that fluctuates and recovers between attacks.
  - Late stage (Burn-out phase): Hearing loss becomes flat, severe ($50\text{–}70\text{ dB}$), and permanent; vertigo spells subside, replaced by chronic unsteadiness.
  - **Bilateral involvement occurs in $20\text{–}40\%$ of patients** over 10–20 years of follow-up.

```mermaid
%% Meniere Disease Attack Cycle and Treatment Escalation | mode: stateDiagram-v2 | why: Meniere disease cycles between acute hydrops attacks and interictal recovery before burn-out or stepwise escalation
%% VERIFY: Old diagram cited AAO-HNS for 20 min-12 hr criteria while note body cites Barany Society and KJLee Ch16 p.307 lists >=20 min (checked: note body, KJLee, ENT Secrets)
%% VERIFY: Low-Na <1.5-2 g/day, thiazide, betahistine, and IT dexamethasone specifics (checked: note body, KJLee, ENT Secrets list low-salt, diuretics, IT steroids)
stateDiagram-v2
  direction TB
  state "Interictal early phase" as Interictal {
    state "Fluctuating low-freq SNHL recovers between attacks" as EarlySNHL
    state "AAO-HNS / Barany definite criteria ⚠︎" as Criteria
  }
  state "Acute Meniere attack" as Attack {
    state "Vertigo: >=2 episodes, 20 min to 12 hr" as Vertigo
    state "Low-to-mid freq SNHL on audiogram" as SNHL
    state "Roaring tinnitus and aural fullness" as Tinnitus
  }
  state "Lermoyez variant" as Lermoyez {
    state "Hydrops worsens SNHL then vertigo relieves hearing" as LermoyezTxt
  }
  state "Tumarkin otolithic crisis" as Tumarkin {
    state "Sudden drop attack without LOC" as Drop
  }
  state "Late burn-out phase" as Burnout {
    state "Permanent flat 50-70 dB SNHL, chronic unsteadiness" as BurnTxt
  }
  state "Tier 1: First-line medical control" as Tier1 {
    state "Low-Na <1.5-2 g/day ⚠︎, thiazide ⚠︎, betahistine ⚠︎" as Med1
  }
  state "Tier 2: Hearing-sparing salvage" as Tier2 {
    state "IT dexamethasone ⚠︎ or ELS decompression" as Med2
  }
  state "Tier 3: Ablative control" as Tier3 {
    state "IT gentamicin, labyrinthectomy, vestibular neurectomy" as Med3
  }
  [*] --> Interictal : Idiopathic endolymphatic hydrops
  Interictal --> Attack : Pressure buildup / trigger
  Attack --> Interictal : Attack resolves
  Interictal --> Lermoyez : Progressive scala media distension
  Lermoyez --> Interictal : Micro-rupture temporarily restores hearing
  Interictal --> Tumarkin : Acute otolith deformation
  Tumarkin --> Interictal : Immediate recovery
  Attack --> Tier1 : Initial medical therapy
  Tier1 --> Interictal : Symptoms controlled
  Tier1 --> Tier2 : Refractory to medical therapy
  Tier2 --> Interictal : Vertigo controlled, hearing spared
  Tier2 --> Tier3 : Disabling refractory vertigo
  Tier3 --> Burnout : Ablation stops vertigo spells
  Attack --> Burnout : Years of recurrent hydrops
```
*Figure: Meniere disease cycles between acute endolymphatic hydrops attacks and interictal recovery before either burn-out or stepwise escalation from medical control to hearing-sparing or ablative intervention. Source: this note; KJLee, Ch1, Ch16, p.307–308; ENTSecrets.*

### Surgical Technique & Critical Safety Checks
- **Atypical Variants & Syndromic Phenotypes**:
  - *Lermoyez Syndrome*: A rare, classic variant of Ménière disease characterized by the **paradoxical phenomenon where hearing improves and tinnitus clears following an attack of true vertigo**. Pathophysiologically, progressive endolymphatic hydrops dampens basilar membrane micromechanics with worsening SNHL and roaring tinnitus; subsequent micro-rupture or release decompressing the scala media triggers an acute vertiginous crisis while restoring mechanical compliance and temporarily improving hearing thresholds.
- **Tumarkin Otolithic Crisis (Drop Attacks)**: Sudden, catastrophic drop to the floor without loss of consciousness, caused by acute otolithic mechanical deformation.

## Connected Concepts & Graph Traversal
- **Underlying Pathophysiology**: [[Endolymphatic hydrops results from impaired resorption of endolymph within the endolymphatic sac|Endolymphatic Hydrops]]
- **Electrodiagnostic Biomarker**: [[Electrocochleography SP to AP ratio exceeding zero point four indicates endolymphatic hydrops|ECoG SP/AP Ratio]]
- **First-Line Medical Therapy**: [[Low-sodium diet, hydrochlorothiazide, and betahistine form the first-line medical therapy for Meniere disease|Medical Osmotic Therapy]]
- **Intratympanic Perfusion**: [[Intratympanic dexamethasone and gentamicin provide non-ablative and chemical ablative control of Meniere vertigo|Intratympanic Perfusion]]
- **Endolymphatic Sac Shunting**: [[Endolymphatic sac decompression and shunt surgery alleviate hydrops while preserving auditory function|Endolymphatic Sac Shunting]]
