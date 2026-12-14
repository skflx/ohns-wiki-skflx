---
title: "Malignant hyperthermia is triggered by volatile anesthetics and succinylcholine and treated with immediate intravenous dantrolene"
tier: "Tier I: Bedrock Foundations — Laryngeal Anatomy, Vocal Fold Microstructure & Laser Biophysics"
tags:
  - laryngology
  - head-and-neck
  - anesthesia
  - malignant-hyperthermia
  - emergency-rescue
last_revised: 2026-12-14
modified: 2026-12-14
status: complete
sources:
  - "KJLee, Ch4, p.91"
  - "KJLee, Ch54"
  - "CummingsPed, Ch2, p.11"
aliases:
  - "Malignant Hyperthermia"
  - "MH Protocol & Dantrolene"
  - "Ryanodine Receptor Malignant Hyperthermia"
  - "Anesthetic Crisis Management"
---

# Malignant hyperthermia is triggered by volatile anesthetics and succinylcholine and treated with immediate intravenous dantrolene

## Active Recall

> [!question]- What is the earliest and most sensitive clinical sign of malignant hyperthermia (MH) during general anesthesia?
> *Answer / Clinical Rationale*: **Unexplained rapid rise in end-tidal $\text{CO}_2$ ($Et\text{CO}_2$) refractory to hyperventilation**, accompanied by sinus tachycardia and **masseter muscle rigidity (MMR)** following succinylcholine administration. Hyperthermia is a *late* sign (core temperature can climb at $1\text{–}2^\circ\text{C}$ every 5 minutes).

> [!question]- What is the molecular pathophysiology and pharmacological mechanism of dantrolene sodium in aborting an MH crisis?
> *Answer / Clinical Rationale*: MH is an autosomal dominant pharmacogenetic disorder of the **ryanodine receptor type 1 ($RYR1$)** or $CACNA1S$ gene. Trigger agents (**volatile inhalational anesthetics like sevoflurane, desflurane, isoflurane and the depolarizing muscle relaxant succinylcholine**) cause uncontrolled sarcoplasmic reticulum calcium release, inducing continuous muscle contraction, hypermetabolism, and rhabdomyolysis. **Dantrolene sodium** directly binds to the $RYR1$ receptor, inhibiting sarcoplasmic calcium efflux.

> [!question]- What are the immediate sequential resuscitation steps when an MH crisis is recognized in the operating room?
> *Answer / Clinical Rationale*: 1. **Discontinue all trigger agents immediately** and call for the MH cart/help. 2. **Hyperventilate with $100\%\text{ O}_2$** at maximum fresh gas flows ($\ge 10\text{ L/min}$). 3. **Administer IV Dantrolene**: Initial bolus **$2.5\text{ mg/kg}$ rapid IV push**, repeated every 5–10 minutes up to $10\text{ mg/kg}$ until hypermetabolism abates. 4. **Active cooling** (cold IV saline, surface ice packs, gastric lavage) to core temp $<38.5^\circ\text{C}$. 5. **Treat hyperkalemia and metabolic acidosis** (IV sodium bicarbonate, calcium chloride, glucose + insulin).

## Core Clinical & Mechanistic Principles
**Malignant Hyperthermia (MH)** is a life-threatening, hypermetabolic pharmacogenetic emergency triggered by exposure to halogenated volatile [[Local anesthetic systemic toxicity LAST is managed with airway stabilization and twenty percent intravenous lipid emulsion|anesthetics]] and succinylcholine:

```mermaid
%% Malignant Hyperthermia OR Crisis Resuscitation Drill | mode: sequenceDiagram | why: Coordinates simultaneous multi-role OR resuscitation across anesthesiology, surgery, and nursing during RYR1-mediated hypermetabolic crisis
%% VERIFY: Late hyperthermia threshold >40 deg C (checked: note body [states 1-2 deg C per 5 min rise], KJLee Ch4 p.91 & Ch54 p.1138, CummingsPed Ch2 p.11, entsecrets, cummings_raw, encyclo_raw, Study Guides)
sequenceDiagram
  autonumber
  participant A as Anesthesiologist
  participant P as Patient RYR1 Muscle
  participant S as Surgeon
  participant T as OR Team and Nurse

  A->>P: Trigger exposure (volatile anesthetics or succinylcholine)
  Note over P: Uncontrolled SR Ca2+ efflux causes continuous contraction and hypermetabolism
  P->>A: Early signs - refractory EtCO2 spike, tachycardia, masseter spasm (MMR)
  Note over P: Late signs - rhabdomyolysis, acidosis, hyperkalemia, hyperthermia >40 C ⚠︎
  par Immediate OR Crisis Intervention
    A->>P: HALT trigger gases and succinylcholine, hyperventilate 100% O2 (>=10 L/min)
  and
    S->>T: Halt procedure, call for MH cart and additional help
  and
    T->>A: Mix IV Dantrolene sodium and prepare cold saline with ice packs
  end
  par Targeted Pharmacologic and Supportive Rescue
    A->>P: IV Dantrolene 2.5 mg/kg rapid push (repeat q5-10m up to 10 mg/kg)
  and
    T->>P: Active body cooling (cold saline, ice packs) to core temp <38.5 C
  and
    A->>P: Treat hyperkalemia and acidosis (bicarb, insulin/D50, CaCl2)
  end
  alt Hypermetabolism Abates
    P-->>A: EtCO2, heart rate, and muscle rigidity stabilize
  else Persistent Crisis
    A->>P: Repeat IV Dantrolene up to 10 mg/kg and continue active rescue
  end
```
*Figure: Malignant hyperthermia triggered by volatile anesthetics or succinylcholine in RYR1-susceptible patients requires simultaneous cessation of triggers, 100% O2 hyperventilation, rapid IV dantrolene (2.5 mg/kg q5-10m up to 10 mg/kg), active cooling (<38.5 C), and hyperkalemia/acidosis rescue. Source: this note; KJLee, Ch4, p.91; KJLee, Ch54; CummingsPed, Ch2, p.11.*

### Preoperative Preparation for Susceptible Patients
- Patients with known family history of MH, central core disease, or prior unexplained masseter spasm require a **"clean machine"** (flushed with $10\text{ L/min O}_2$ for 20–90 minutes with vaporizers removed/locked and new charcoal filters placed), total intravenous anesthesia (TIVA), and avoidance of succinylcholine.

## Connected Concepts & Graph Traversal
- **Local Anesthetic Toxicity**: [[Local anesthetic systemic toxicity LAST is managed with airway stabilization and twenty percent intravenous lipid emulsion|LAST Emergency Management]]
- **Difficult Airway Prediction**: [[Airway assessment classifications predict difficult direct laryngoscopy using anatomical landmarks|Difficult Airway Assessment]]
- **🔗 Pediatric Airway Safety (Pediatrics)**: [[High-risk pediatric criteria mandate overnight inpatient admission following adenotonsillectomy|High-Risk Airway Admission]]
