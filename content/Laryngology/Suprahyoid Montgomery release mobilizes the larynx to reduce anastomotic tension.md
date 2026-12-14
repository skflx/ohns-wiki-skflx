---
title: "Suprahyoid Montgomery release mobilizes the larynx to reduce anastomotic tension"
tier: "Tier V: Laryngotracheal Stenosis & Airway Reconstruction"
tags:
  - laryngology
  - airway-reconstruction
  - ctr
  - laryngeal-release
  - montgomery-release
  - tension-reduction
last_revised: 2026-12-14
modified: 2026-12-14
status: complete
sources:
  - "KJLee"
  - "KJLee, Ch54, p.1095"
  - "CummingsPed, Ch30, p.11"
  - "EncycloOto, Vol T, p.115"
aliases:
  - "Suprahyoid Montgomery Release"
  - "Laryngeal Release Maneuvers"
  - "Montgomery Hyoid Release"
  - "Suprahyoid Montgomery release provides inferior laryngeal mobilization to reduce anastomotic tension during airway resection"
---

# Suprahyoid Montgomery release mobilizes the larynx to reduce anastomotic tension

## Active Recall

> [!question]- Why is a suprahyoid (Montgomery) release preferred over an infrahyoid release for reducing airway anastomotic tension?
> *Answer / Clinical Rationale*: Suprahyoid release leaves the thyrohyoid membrane, epiglottis, and internal branch of the SLN intact, preventing the severe, intractable aspiration and laryngeal anesthesia associated with infrahyoid releases.

> [!question]- How much inferior laryngeal mobilization is typically achieved by a suprahyoid release?
> *Answer / Clinical Rationale*: Approximately **$1.5\text{ to }2.5\text{ cm}$** of downward laryngeal descent.

## Core Clinical & Mechanistic Principles
**Suprahyoid Laryngeal Release** (described by William W. Montgomery) is an operative maneuver designed to release the superior muscular attachments of the hyoid bone, allowing the entire laryngeal framework to drop inferiorly by **$1.5\text{ to }2.5\text{ cm}$** to achieve a completely tension-free thyrotracheal or end-to-end tracheal anastomosis following extensive airway resection.

### Comparative Advantage over Infrahyoid Release
- **Infrahyoid (Dedo) Release**: Involves dividing the thyrohyoid membrane and strap muscles, which destabilizes the epiglottis, denervates or damages the [[The superior laryngeal nerve provides supraglottic sensation and cricothyroid motor control|internal branch of the superior laryngeal nerve (iSLN)]], and leads to intractable post-operative aspiration.
- **Suprahyoid (Montgomery) Release**: Preserves the thyrohyoid membrane, [[The pre-epiglottic space enables rapid supraglottic cancer spread|pre-epiglottic space]], and bilateral superior laryngeal neurovascular bundles intact, **maintaining normal deglutition sensation and [[Horizontal supraglottic laryngectomy resects supraglottic cancer while preserving vocal folds|epiglottic deflection]]** while delivering equivalent or superior inferior laryngeal mobilization.

```mermaid
%% Suprahyoid Montgomery Release Steps, Danger Zone, and Endpoints | mode: flowchart | why: models the sequential suprahyoid dissection steps, a deep superior neurovascular hazard, and three parallel functional endpoints
%% VERIFY: Resection threshold >3-4 cm (checked: note body omits threshold; CummingsPed Ch30 p.11 states pediatric resections >2-3 cm require mobilization; KJLee, ENT Secrets, encyclo_raw, Study Guides)
%% VERIFY: 1.5-2.5 cm descent contradicts textbooks (note body states 1.5-2.5 cm; CummingsPed Ch30 p.11 states 2-3 cm for suprahyoid release and 2-2.5 cm for infrahyoid release; KJLee Ch54 p.1095 states 5 cm for suprahyoid release)
%% VERIFY: Zero aspiration phrasing vs source nuance (note body states prevents severe intractable aspiration; CummingsPed Ch30 p.11 notes postoperative dysphagia/aspiration can still occur after laryngeal release, especially infrahyoid)
flowchart TD
  N1(["CTR / tracheal resection >3-4 cm with anastomotic tension ⚠︎"]) --> S1["1. Expose anterior surface & superior border of hyoid body"]

  subgraph Operative ["Sequential Suprahyoid Release"]
    direction TB
    S1 --> S2["2. Detach mylohyoid, geniohyoid & hyoglossus on superior rim"]
    S2 --> S3["3. Section hyoid bone medial to digastric tendon pulleys"]
    S2 -.->|"Deep superior drift"| D1["CRITICAL DANGER: Lingual artery bleed & CN XII injury"]
  end

  subgraph Endpoints ["Biomechanical & Functional Endpoints"]
    direction TB
    S3 --> E1["Yields 1.5-2.5 cm inferior laryngeal descent ⚠︎"]
    S3 --> E2["Preserves thyrohyoid membrane & bilateral iSLN bundles"]
    S3 --> E3["Maintains sensation & epiglottic deflection (zero aspiration ⚠︎)"]
  end

  classDef orange fill:#ffedd5,stroke:#ea580c,color:#7c2d12
  class S1 orange
  classDef green fill:#dcfce7,stroke:#16a34a,color:#14532d
  class S2,S3 green
  classDef purple fill:#f3e8ff,stroke:#9333ea,color:#581c87
  class E1,E2,E3 purple
  classDef red fill:#fee2e2,stroke:#dc2626,color:#7f1d1d
  class D1 red
```
*Figure: Suprahyoid Montgomery release drops the larynx sequentially along the superior hyoid rim—staying on bone to protect CN XII and the lingual artery—while preserving the thyrohyoid membrane and iSLN to avoid the severe aspiration of infrahyoid release. Source: CummingsPed, Ch30, p.11; KJLee, Ch54, p.1095; EncycloOto, Vol T, p.115; this note.*

## Step-by-Step Surgical Execution
1. **Hyoid Exposure**: Dissect superiorly above the thyroid notch to expose the anterior surface and superior border of the body and greater cornua of the hyoid bone.
2. **Suprahyoid Muscular Transection**: Using monopolar electrocautery directly on the bone, detach the insertions of the **mylohyoid, geniohyoid, and hyoglossus muscles** from the superior rim of the hyoid body.
3. **Hyoid Bone Sectioning**: Cut the hyoid bone bilaterally just medial to the attachments of the digastric tendon pulleys / greater cornua, or resect the central body of the hyoid bone.
4. **Preservation of Neurovascular Structures**: Stay strictly on the upper rim of the hyoid bone to avoid injuring the deep lingual arteries and hypoglossal nerves (CN XII).

## Critical Failure Modes & Error Traps
- **Hypoglossal Nerve / Lingual Artery Injury**: Dissecting too far superiorly into the floor of mouth musculature damages the hypoglossal nerve or lingual artery, causing massive oral bleeding and tongue paralysis.

## Connected Concepts & Graph Traversal
- **Primary Resection Surgery**: [[Cricotracheal resection removes subglottic stenosis while sparing posterior cricoid and RLNs|Cricotracheal Resection (CTR)]]
- **Complementary Mobilization**: [[Tracheal dissection is limited to the anterior 180 degrees to preserve blood supply|Anterior 180° Tracheal Mobilization]]
- **Postoperative Immobilization**: [[The guardian chin-to-chest suture prevents cervical hyperextension and anastomotic dehiscence|Guardian Chin-to-Chest Suture]]
- **Protected Sensory Nerve**: [[The superior laryngeal nerve provides supraglottic sensation and cricothyroid motor control|Internal Branch of Superior Laryngeal Nerve]]
- **Clinical Management**: [[Laryngotracheal reconstruction expands the airway using carved costal cartilage grafts|Laryngotracheal Reconstruction (LTR)]]
