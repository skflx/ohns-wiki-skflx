---
title: "Intraoperative ICA injury requires two-surgeon suction and crushed muscle patch hemostasis"
tier: "Tier VII: Expanded Endoscopic Skull Base Surgery (EEA) & ICA Crisis"
tags:
  - rhinology
  - emergencies
  - internal-carotid-artery
  - crushed-muscle-patch
last_revised: 2026-12-14
modified: 2026-12-14
status: complete
sources:
  - "AtlasESS19, Endoscopic Sinus & Skull Base Surgery"
  - "KJLee, Ch29"
  - "AtlasESS19, Ch30"
  - "Lum 2019, Acta Otorhinolaryngol Ital 39(2):130-136, doi:10.14639/0392-100X-1312"
aliases:
  - "Internal Carotid Artery Crisis Protocol"
  - "Crushed Muscle Patch Technique"
  - "Intraoperative ICA Hemostasis"
---

# Intraoperative ICA injury requires two-surgeon suction and crushed muscle patch hemostasis

## Active Recall

> [!question]- Why is blind bipolar electrocautery or aggressive packing with hard instruments strictly prohibited during an acute ICA laceration?
> *Answer / Clinical Rationale*: Blind cautery will enlarge the arterial laceration or transect adjacent cranial nerves, while hard packing can cause complete vessel occlusion or induce a **traumatic pseudoaneurysm** that ruptures postoperatively.

> [!question]- What biological factor released by crushed skeletal muscle promotes rapid arterial hemostasis?
> *Answer / Clinical Rationale*: Concentrated **Tissue Factor (Factor III)**, which rapidly triggers the extrinsic coagulation pathway and thrombin generation at the bleeding site.

## Core Clinical & Mechanistic Principles
Intraoperative laceration of the **Internal Carotid Artery (ICA)** during [[Diagnostic rigid nasal endoscopy utilizes a standardized three-pass examination sequence|endoscopic]] skull base surgery is a catastrophic, life-threatening emergency with high mortality ($>10\text{–}15\%$) and stroke rates. Blood exits the high-pressure artery at $>100\text{–}300\text{ mL/min}$, completely blinding the endoscopic view within seconds.

Immediate survival and cerebral perfusion depend on a rehearsed, step-by-step **two-surgeon crisis protocol**.

```mermaid
%% ICA Injury Two-Surgeon Crisis Drill | mode: sequenceDiagram | why: the drill is about who does what at the same moment, which par and alt show directly
%% VERIFY: 10-12 Fr suction size (checked: KJLee Ch29, AtlasESS19 Ch30; neither states it)
%% VERIFY: MAP > 75 mmHg is an owner rule (checked: Lum 2019 recommends normotension and its case held MAP 60 intra-op, 90-100 post-op; KJLee Ch29 and AtlasESS19 Ch30 say lower the BP / controlled hypotension; adenosine case reports use transient hypotension to seat the patch)
%% VERIFY: temporalis as muscle donor (checked: KJLee Ch29 names neck or thigh muscle only)
%% VERIFY: Cottle clamp as the crushing tool (checked: KJLee Ch29 meshed muscle, AtlasESS19 Ch30 crushed muscle plug; tool not named)
%% VERIFY: 10-15 minutes of pressure (checked: KJLee Ch29, AtlasESS19 Ch30; neither states it)
%% VERIFY: criterion for stent versus occlusion (checked: KJLee Ch29 stenting or embolization, AtlasESS19 Ch30 occlusion or stenting; no criterion given)
sequenceDiagram
  participant S1 as Primary surgeon
  participant S2 as Second surgeon
  participant An as Anaesthesia
  participant IR as Neurointerventional radiology
  Note over S1,IR: ICA tear in endoscopic skull base surgery bleeds 100-300 mL/min and blinds the scope in seconds
  S1->>An: ICA injury, call for help
  par Four hands
    S1->>S1: Two large-bore suctions (10-12 Fr ⚠︎) over the tear
  and
    S2->>S2: Hold the scope, warm irrigation clears the lens
  and
    An->>An: Activate massive transfusion protocol
  end
  S1->>S1: Firm cottonoid patty on the tear, no blind cautery, no rigid packing
  par Patch and perfusion
    Note over S1,S2: Harvest vastus lateralis or temporalis ⚠︎ muscle, crush it in a Cottle clamp ⚠︎ to lyse myocytes and release tissue factor (III)
  and
    An->>An: Resuscitate toward normotension, MAP > 75 ⚠︎, for cerebral perfusion
  end
  S1->>S1: Inset the crushed muscle patch on the arterial defect under suction control
  S1->>S1: Steady pressure on the patch for 10-15 minutes ⚠︎
  S1->>IR: Immediate transfer for angiography
  alt Vessel can be preserved ⚠︎
    IR->>IR: Covered stent
  else Vessel cannot be preserved ⚠︎
    IR->>IR: Endovascular occlusion or embolization
  end
```
*Figure: One surgeon holds suction on the tear while the other keeps the scope clear and anaesthesia resuscitates, all at once; a crushed muscle patch holds the bleed until angiography chooses stent or occlusion. KJLee and AtlasESS19 advise controlled hypotension; Lum 2019 recommends normotension to protect cerebral perfusion. Source: this note; KJLee, Ch29; AtlasESS19, Ch30; Lum 2019*

### Why Crushed Muscle Outperforms Synthetic Hemostatics
- **Tissue Factor (Factor III) Release**: Crushing skeletal muscle mechanically lyses myocytes, releasing massive concentrations of **Tissue Factor** directly onto the high-velocity arterial tear, rapidly initiating the extrinsic clotting cascade.
- **Biomechanical Seal**: The conformable, fibromuscular patch adheres tenaciously to the arterial adventitia and surrounding bone under continuous pressure, resisting arterial pulsatile displacement.

## Connected Concepts & Graph Traversal
- **Checklist Prevention**: [[The CLOSE checklist systematically evaluates critical radiological danger zones|CLOSE Checklist]]
- **Anatomy & Dehiscence**: [[Sphenoid sinus pneumatization patterns dictate carotid and optic canal exposure|Sphenoid Carotid Dehiscence]]
- **Corridors**: [[Transclival EEA provides midline access to clival chordomas and chondrosarcomas|Transclival EEA]]
- **Anatomical Foundation**: [[Transpterygoid EEA exposes juvenile nasopharyngeal angiofibromas and lateral sphenoid defects|Transpterygoid EEA]]
- **High-Stakes Safety**: [[Retrobulbar hematoma requires emergent bedside lateral canthotomy and cantholysis|Retrobulbar Hematoma Protocol]]
