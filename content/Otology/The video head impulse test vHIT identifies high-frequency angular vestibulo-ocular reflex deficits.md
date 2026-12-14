---
title: "The video head impulse test vHIT identifies high-frequency angular vestibulo-ocular reflex deficits"
tier: "Tier I: Bedrock Foundations — Cochlear Micromechanics, Auditory Electrophysiology & Vestibular Testing"
tags:
  - otology
  - vestibular
  - vhit
  - vor
last_revised: 2026-12-14
modified: 2026-12-14
status: complete
sources:
  - "KJLee, Ch16"
aliases:
  - "Video Head Impulse Test"
  - "vHIT"
  - "High-Frequency VOR"
  - "Head Thrust Test"
---

# The video head impulse test vHIT identifies high-frequency angular vestibulo-ocular reflex deficits

## Active Recall

> [!question]- What is the normal VOR gain range on vHIT for the horizontal semicircular canals?
> *Answer / Clinical Rationale*: A VOR gain of **$0.80\text{ to }1.00$**.

> [!question]- What two coplanar canal pairs are evaluated in vertical vHIT testing?
> *Answer / Clinical Rationale*: The **LARP** (Left Anterior / Right Posterior) and **RALP** (Right Anterior / Left Posterior) pairs.

## Core Clinical & Mechanistic Principles
The **video Head Impulse Test (vHIT)** is the modern clinical gold standard for [[Bithermal caloric testing calculates Jongkees formula to quantify unilateral vestibular paresis|quantifying]] the high-frequency angular Vestibulo-Ocular Reflex (VOR) across all six individual semicircular canals:
- **Physiological Basis of the VOR**:
  - Head rotation stimulates endolymph flow in the coplanar semicircular canal, generating compensatory eye rotation of equal velocity and opposite direction to maintain foveal fixation.
  - Head impulses test high-frequency, high-acceleration angular motion (**$2\text{–}6\text{ Hz}$, $>150\text{–}250^\circ/\text{s}$**), reflecting real-world head movement.
- **vHIT Goggle Technology**:
  - High-speed digital camera ($250\text{ Hz}$) tracking pupil position paired with gyroscopes/accelerometers measuring head velocity.
- **Normal VOR Gain**:
  - $\text{Gain} = \frac{\text{Eye Velocity}}{\text{Head Velocity}}$.
  - **Normal Horizontal Canal Gain**: **$0.80\text{–}1.00$**.
  - **Normal Vertical Canal (LARP / RALP) Gain**: **$0.70\text{–}1.00$**.

```mermaid
%% vHIT Angular VOR Reflex Arc and Multi-Canal Testing | mode: sequenceDiagram | why: Traces the high-frequency angular VOR reflex arc across horizontal, LARP, and RALP planes with goggle gain and saccade outcomes
%% VERIFY: Head impulse amplitude 10-20 deg and acceleration >2000 deg/s2 (checked: note body, KJLee Ch16 p.318/324, entsecrets, cummings_raw, cummings_ped_raw, encyclo_raw, Study Guides)
%% VERIFY: Pathologic VOR gain threshold <0.7 across canals (checked: note body [lists normal horizontal 0.80-1.00, vertical 0.70-1.00], KJLee Ch16 p.324, entsecrets, cummings_raw, cummings_ped_raw, encyclo_raw, Study Guides)
sequenceDiagram
  autonumber
  participant E as Examiner
  participant C as Semicircular Canals Afferent
  participant V as VOR Relay and Eye Efferent
  participant G as 250 Hz IR vHIT Goggles

  par High-Acceleration Head Impulse and Gyroscope Capture
    E->>C: Passive unpredictable impulse 10-20 deg at >2000 deg/s2 ⚠︎
  and
    E->>G: Gyroscope tracks head rotation during high-frequency impulses
  end
  alt Horizontal Plane (Left or Right Yaw)
    C->>V: Endolymph flow activates horizontal SCCs and superior vestibular nerve
  else LARP Diagonal Pitch
    C->>V: Endolymph flow activates left anterior and right posterior SCCs
  else RALP Diagonal Pitch
    C->>V: Endolymph flow activates right anterior and left posterior SCCs
  end
  V->>G: Compensatory opposite eye rotation tracked by 250 Hz IR camera
  G->>E: Calculate canal-specific VOR gain and corrective saccades
  alt Normal - VOR gain 0.8-1.0 with smooth compensatory tracking
    G-->>E: Intact peripheral semicircular canal function
  else Pathologic - reduced VOR gain <0.7 with covert or overt catch-up saccades ⚠︎
    G-->>E: Localizes deficit to exact semicircular canal end-organ
  end
```
*Figure: vHIT evaluates the high-frequency angular VOR reflex arc across horizontal (superior vestibular nerve), LARP, and RALP planes using 250 Hz infrared goggles and gyroscopes (normal gain 0.80-1.00 horizontal, 0.70-1.00 vertical). Source: this note; KJLee, Ch16.*

### Surgical Technique & Critical Safety Checks
- **Canal Planes Tested**:
  1. Horizontal (Yaw plane).
  2. **LARP** (Left Anterior - Right Posterior).
  3. **RALP** (Right Anterior - Left Posterior).

## Connected Concepts & Graph Traversal
- **Covert & Overt Saccades**: [[Overt and covert saccades on vHIT indicate peripheral vestibular hypofunction|Overt & Covert Saccade Analysis]]
- **Caloric Low-Frequency Testing**: [[Bithermal caloric testing calculates Jongkees formula to quantify unilateral vestibular paresis|Bithermal Caloric Testing]]
- **Rotary Chair Comparison**: [[Rotary chair testing assesses low-frequency bilateral vestibular hypofunction and central compensation|Rotary Chair Diagnostics]]
- **Acute Neuritis Diagnosis**: [[Vestibular neuritis causes acute spontaneous prolonged vertigo without auditory symptoms|Vestibular Neuritis]]
- **HINTS Bedside Stroke Protocol**: [[The HINTS examination separates vestibular neuritis from posterior circulation stroke in acute vestibular syndrome|HINTS Stroke Protocol]]
