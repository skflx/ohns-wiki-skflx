// acronyms.ts
import { findAndReplace } from "hast-util-find-and-replace";

// abbreviations.ts
import fs from "node:fs";
import path from "node:path";

// site-lexicon.js
var window = {};
(function() {
  "use strict";
  const TERMS = {
    /* ---- sources, societies, scales of evidence ---- */
    "ARIA": "Allergic Rhinitis and its Impact on Asthma (guideline)",
    "CTA": "Clinical and Translational Allergy (journal)",
    "EPOS": "European Position Paper on Rhinosinusitis and Nasal Polyps",
    "EUFOREA": "European Forum for Research and Education in Allergy and Airway Diseases",
    "ICAR": "International Consensus statement on Allergy and Rhinology",
    "ICAR-AR": "International Consensus statement on Allergy and Rhinology: Allergic Rhinitis",
    "HRCT": "high-resolution computed tomography",
    "UW": "University of Washington (Department of Radiology temporal bone CT module)",
    "KJ": "KJ Lee, Essential Otolaryngology (board review textbook)",
    "LIO": "Laryngoscope Investigative Otolaryngology (journal)",
    "LoE": "level of evidence",
    "RAND": "RAND Corporation (RAND/UCLA appropriateness method)",
    "UCLA": "University of California, Los Angeles (RAND/UCLA appropriateness method)",
    /* ---- statistics and study design ---- */
    "MCID": "minimal clinically important difference",
    "PROM": "patient-reported outcome measure",
    "SMD": "standardized mean difference",
    /* ---- disease names ---- */
    "ABRS": "acute bacterial rhinosinusitis",
    "AECRS": "acute exacerbation of chronic rhinosinusitis",
    "AERD": "aspirin-exacerbated respiratory disease; N-ERD, Samter\u2019s triad",
    "AFRS": "allergic fungal rhinosinusitis",
    "AR": "allergic rhinitis",
    "ARS": "acute rhinosinusitis",
    "CCAD": "central compartment atopic disease",
    "CRS": "chronic rhinosinusitis",
    "CRSsNP": "chronic rhinosinusitis without nasal polyps",
    "CRSwNP": "chronic rhinosinusitis with nasal polyps",
    "eCRS": "eosinophilic chronic rhinosinusitis (\u226510 eosinophils/hpf)",
    "ETD": "eustachian tube dysfunction",
    "LAR": "local allergic rhinitis (entopy)",
    "N-ERD": "NSAID-exacerbated respiratory disease; AERD",
    "NAR": "non-allergic rhinitis",
    "NARES": "non-allergic rhinitis with eosinophilia syndrome",
    "PCD": "primary ciliary dyskinesia; Kartagener syndrome with situs inversus",
    "RARS": "recurrent acute rhinosinusitis",
    /* ---- clinical, tests and scores ---- */
    "ACQ-6": "Asthma Control Questionnaire, 6-item",
    "ACT": "Asthma Control Test",
    "BAT": "basophil activation test",
    "CRD": "component-resolved diagnostics",
    "FeNO": "fractional exhaled nitric oxide",
    "HDM": "house dust mite",
    "HSA": "human serum albumin",
    "LMS": "Lund\u2013Mackay score (CT)",
    "MQT": "modified quantitative testing (skin testing)",
    "NCS": "nasal congestion score",
    "nNO": "nasal nitric oxide",
    "NPS": "nasal polyp score",
    "RQLQ": "Rhinoconjunctivitis Quality of Life Questionnaire",
    "sIgE": "allergen-specific IgE",
    "sIgG4": "allergen-specific IgG4",
    "SNOT": "Sino-Nasal Outcome Test",
    "SNOT-22": "Sino-Nasal Outcome Test, 22-item (0\u2013110, higher is worse)",
    "SPT": "skin prick test",
    "TNSS": "total nasal symptom score",
    "UPSIT": "University of Pennsylvania Smell Identification Test",
    /* ---- treatment and procedures ---- */
    "AIT": "allergen immunotherapy (SCIT or SLIT)",
    "AMT": "appropriate medical therapy",
    "ATAD": "aspirin therapy after desensitization",
    "BNO1016": "standardized five-herb extract (Sinupret)",
    "EMLP": "endoscopic modified Lothrop procedure; Draf III",
    "ESS": "endoscopic sinus surgery",
    "FESS": "functional endoscopic sinus surgery",
    "ILIT": "intralymphatic immunotherapy",
    "INAH": "intranasal antihistamine",
    "INCS": "intranasal corticosteroid",
    "LTRA": "leukotriene receptor antagonist",
    "SCIT": "subcutaneous immunotherapy",
    "SLIT": "sublingual immunotherapy",
    "TCM": "traditional Chinese medicine",
    /* ---- trials ---- */
    "EVEREST": "head-to-head trial: dupilumab vs omalizumab in CRSwNP with asthma",
    "NAVIGATOR": "phase 3 trial: tezepelumab in severe asthma",
    "OSTRO": "phase 3 trial: benralizumab in CRSwNP",
    "POLYP": "phase 3 trials (POLYP 1 and 2): omalizumab in CRSwNP",
    "SINUS": "SINUS-24 and SINUS-52, the phase 3 trials of dupilumab in CRSwNP",
    "SINUS-24": "phase 3 trial: dupilumab in CRSwNP, 24 weeks",
    "SINUS-52": "phase 3 trial: dupilumab in CRSwNP, 52 weeks",
    "SYNAPSE": "phase 3 trial: mepolizumab in CRSwNP",
    "WAYPOINT": "phase 3 trial: tezepelumab in CRSwNP",
    /* ---- anatomy and nerves ---- */
    "AICA": "anterior inferior cerebellar artery",
    "BCNC": "bony cochlear nerve canal",
    "CPA": "cerebellopontine angle",
    "EAC": "external auditory canal",
    "GSPN": "greater (superficial) petrosal nerve",
    "IAC": "internal auditory canal",
    "IP-III": "incomplete partition type III; X-linked incomplete partition",
    "IVN": "inferior vestibular nerve",
    "MCF": "middle cranial fossa",
    "OMC": "ostiomeatal complex",
    "PGY": "postgraduate year",
    "PNN": "posterior nasal nerve",
    "SVN": "superior vestibular nerve",
    /* ---- IAC imaging, approaches, clinical correlations ---- */
    "AAO-HNS": "American Academy of Otolaryngology\u2013Head and Neck Surgery",
    "ABI": "auditory brainstem implant",
    "ANSD": "auditory neuropathy spectrum disorder",
    "CISS": "constructive interference in steady state (heavily T2-weighted 3D MRI sequence)",
    "CND": "cochlear nerve deficiency",
    "DRIVE": "driven equilibrium radiofrequency reset pulse (heavily T2-weighted 3D MRI sequence)",
    "DWI": "diffusion-weighted imaging",
    "ENoG": "electroneuronography",
    "FIESTA": "fast imaging employing steady-state acquisition (heavily T2-weighted 3D MRI sequence)",
    "HB": "House\u2013Brackmann (facial nerve grading scale)",
    "MF": "middle fossa (approach)",
    "NF2": "neurofibromatosis type 2",
    "PF": "posterior fossa (retrosigmoid approach)",
    "POU3F4": "POU domain class 3 transcription factor 4",
    "PTA": "pure-tone average",
    "SNHL": "sensorineural hearing loss",
    "TL": "translabyrinthine (approach)",
    "VEMP": "vestibular evoked myogenic potential",
    "vHIT": "video head impulse test",
    /* ---- cells ---- */
    "ADCC": "antibody-dependent cell-mediated cytotoxicity",
    "ILC": "innate lymphoid cell",
    "ILC1": "group 1 innate lymphoid cell",
    "ILC2": "group 2 innate lymphoid cell (type 2: IL-5, IL-13)",
    "ILC3": "group 3 innate lymphoid cell",
    "Th0": "naive (uncommitted) CD4 helper T cell",
    "Tr1": "type 1 regulatory T cell (IL-10-producing)",
    /* ---- receptors, ligands, cytokines ---- */
    "B7-1": "CD80; costimulatory ligand on the APC for CD28",
    "B7-2": "CD86; costimulatory ligand on the APC for CD28",
    "CCL5": "RANTES; chemokine for eosinophils and T cells",
    "5R\u03B1": "IL-5R\u03B1; IL-5 receptor \u03B1 chain (benralizumab target)",
    "CD16": "Fc\u03B3RIIIa; NK-cell receptor that benralizumab engages for ADCC",
    "CD23": "Fc\u03B5RII; low-affinity IgE receptor",
    "CD28": "T-cell costimulatory receptor for CD80/CD86",
    "CD40": "B-cell receptor for CD40L; class switching",
    "CD40L": "CD154; T-cell ligand for CD40 on B cells",
    "CD80": "B7-1; costimulatory ligand on the APC for CD28",
    "CD86": "B7-2; costimulatory ligand on the APC for CD28",
    "CD124": "IL-4R\u03B1; shared chain of the type I and II IL-4 receptors",
    "CD125": "IL-5R\u03B1; benralizumab target",
    "CD132": "\u03B3c; common gamma chain (IL-2R\u03B3)",
    "CD154": "CD40L; T-cell ligand for CD40",
    "CD213a1": "IL-13R\u03B11; type II IL-4/IL-13 receptor chain",
    "EP2": "prostaglandin E2 receptor 2",
    "Fc\u03B5RI": "high-affinity IgE receptor (\u03B1\u03B2\u03B3\u2082); no CD number",
    "Fc\u03B5RII": "CD23; low-affinity IgE receptor",
    "Fc\u03B5RIII": "a third IgE receptor as listed by ICAR; standard immunology names only Fc\u03B5RI and Fc\u03B5RII",
    "Fc\u03B3RIIIa": "CD16; NK-cell receptor that benralizumab engages for ADCC",
    "GITRL": "glucocorticoid-induced TNF receptor ligand",
    "HMGB1": "high-mobility group box 1 (alarmin)",
    "IL-2R\u03B3": "CD132; common gamma chain (\u03B3c)",
    "IL-4R\u03B1": "CD124; shared chain of the type I and II IL-4 receptors (dupilumab target)",
    "IL-5R\u03B1": "CD125; IL-5 receptor \u03B1 chain (benralizumab target)",
    "IL-13R\u03B11": "CD213a1; type II IL-4/IL-13 receptor chain",
    "IL1RL1": "ST2; the IL-33 receptor",
    "ITAM": "immunoreceptor tyrosine-based activation motif",
    "LSR": "lipolysis-stimulated lipoprotein receptor; angulin-1 (tricellular tight junction)",
    "PR-10": "pathogenesis-related protein family 10 (birch Bet v 1 homologs)",
    "SP": "substance P",
    "ST2": "IL1RL1; the IL-33 receptor",
    "TL1A": "TNF-like ligand 1A",
    "TRP": "transient receptor potential (ion channel)",
    "TRPA1": "transient receptor potential ankyrin 1",
    "TRPV1": "transient receptor potential vanilloid 1 (capsaicin receptor)",
    "TSLP": "thymic stromal lymphopoietin (epithelial alarmin)",
    "VIP": "vasoactive intestinal peptide",
    /* ---- signalling and transcription ---- */
    "AP-1": "activator protein 1 (transcription factor)",
    "EGR-2": "early growth response 2 (transcription factor)",
    "GATA-3": "GATA-binding protein 3; Th2 master transcription factor",
    "NFAT": "nuclear factor of activated T cells",
    "STAT4": "signal transducer and activator of transcription 4 (Th1)",
    "STAT5": "signal transducer and activator of transcription 5",
    "STAT6": "signal transducer and activator of transcription 6 (IL-4/IL-13 \u2192 Th2)",
    "ZO-1": "zonula occludens-1 (tight-junction protein)",
    /* ---- eicosanoids ---- */
    "5-LO": "5-lipoxygenase (ALOX5); zileuton target",
    "15-HETE": "15-hydroxyeicosatetraenoic acid",
    "15-LOX-1": "15-lipoxygenase-1",
    "15-oxo-ETE": "15-oxo-eicosatetraenoic acid",
    "ALOX5": "5-lipoxygenase gene",
    "CysLT": "cysteinyl leukotriene (LTC4, LTD4, LTE4)",
    "CysLT1": "cysteinyl leukotriene receptor 1 (montelukast target)",
    "LTC4": "leukotriene C4",
    "LTD4": "leukotriene D4",
    "LTE4": "leukotriene E4 (urinary marker in AERD)",
    "PGD2": "prostaglandin D2",
    "PGE2": "prostaglandin E2",
    "PGF2": "prostaglandin F2",
    /* ---- molecules and genes ---- */
    "ECP": "eosinophil cationic protein",
    "FCER1A": "gene for the Fc\u03B5RI \u03B1 chain",
    "MS4A2": "gene for the Fc\u03B5RI \u03B2 chain",
    /* ---- journal club: auditory neuroscience ---- */
    "SPL": "sound pressure level",
    "A1": "primary auditory cortex",
    "AAF": "anterior auditory field",
    "ROC": "receiver operating characteristic",
    "AUC": "area under the curve",
    "GCaMP": "genetically encoded calcium indicator (green fluorescent protein, calmodulin, M13 peptide)",
    "GCaMP6": "GCaMP, generation 6 (genetically encoded calcium indicator)",
    "CaMKII\u03B1": "calcium/calmodulin-dependent protein kinase II alpha",
    "DeepLabCut": "DeepLabCut (markerless pose-estimation software)",
    "ES": "excited by spontaneous whisking, suppressed by sound-triggered whisking",
    "EE": "excited by spontaneous whisking, excited by sound-triggered whisking",
    "SS": "suppressed by spontaneous whisking, suppressed by sound-triggered whisking",
    "SE": "suppressed by spontaneous whisking, excited by sound-triggered whisking",
    "C57BL": "C57 black (inbred laboratory mouse strain)",
    /* ---- cholesteatoma and chronic ear ---- */
    "ABG": "air-bone gap",
    "AOM": "acute otitis media",
    "BCD": "bone conduction device",
    "CHL": "conductive hearing loss",
    "COM": "chronic otitis media",
    "CSOM": "chronic suppurative otitis media",
    "CWD": "canal wall down (mastoidectomy)",
    "CWR": "canal wall reconstruction (Gantz)",
    "CWU": "canal wall up (mastoidectomy)",
    "EPI": "echo-planar imaging",
    "ET": "Eustachian tube",
    "HASTE": "half-Fourier acquisition single-shot turbo spin-echo (non-EPI DWI MRI sequence)",
    "ICW": "intact canal wall (mastoidectomy)",
    "LSCC": "lateral semicircular canal",
    "LST": "lateral sinus thrombosis (sigmoid sinus thrombophlebitis)",
    "MIB-1": "mindbomb E3 ubiquitin protein ligase 1 (Ki-67 proliferation marker)",
    "MMP": "matrix metalloproteinase",
    "MRV": "magnetic resonance venography",
    "OCR": "ossicular chain reconstruction",
    "OM": "otitis media",
    "PORP": "partial ossicular replacement prosthesis",
    "RP": "retraction pocket",
    "SCM": "sternocleidomastoid",
    "TM": "tympanic membrane",
    "TORP": "total ossicular replacement prosthesis",
    /* ---- pediatric OSA guide ---- */
    "AHI": "apnea-hypopnea index (events per hour of sleep)",
    "PSG": "polysomnography; overnight sleep study",
    "SDB": "sleep-disordered breathing",
    "UARS": "upper airway resistance syndrome",
    "DISE": "drug-induced sleep endoscopy",
    "CPAP": "continuous positive airway pressure",
    "BiPAP": "bilevel positive airway pressure",
    "RDI": "respiratory disturbance index",
    "RFA": "radiofrequency ablation",
    "VOTE": "velum, oropharynx, tongue base, epiglottis (DISE scoring system)",
    "PSQ": "Pediatric Sleep Questionnaire",
    "NEPSY": "Developmental Neuropsychological Assessment",
    "CHAT": "Childhood Adenotonsillectomy Trial (NEJM 2013)",
    "PATS": "Pediatric Adenotonsillectomy Trial for Snoring",
    "AAP": "American Academy of Pediatrics",
    "ATS": "American Thoracic Society",
    "AASM": "American Academy of Sleep Medicine",
    "CPG": "clinical practice guideline",
    "CP3": "Cummings Pediatric Otolaryngology (2021), Ch. 3",
    "MK": "Miller and Kim, OHSU pediatric otolaryngology teaching notes",
    "LAM": "Dr. Lam, diagnosis of sleep apnea teaching notes",
    "OHSU": "Oregon Health & Science University",
    /* ---- salivary tumors guide ---- */
    "PA": "pleomorphic adenoma; benign mixed tumor",
    "MEC": "mucoepidermoid carcinoma",
    "ACC": "adenoid cystic carcinoma",
    "SDC": "salivary duct carcinoma",
    "CexPA": "carcinoma ex pleomorphic adenoma",
    "SCC": "squamous cell carcinoma",
    "NOS": "not otherwise specified",
    "MALT": "mucosa-associated lymphoid tissue (lymphoma)",
    "FNA": "fine-needle aspiration",
    "SUMP": "salivary gland neoplasm of uncertain malignant potential (Milan cytology category)",
    "HER2": "human epidermal growth factor receptor 2",
    "NTRK": "neurotrophic tyrosine receptor kinase gene family (fusion target)",
    "ENE": "extranodal extension",
    "cN0": "clinically node-negative neck",
    "cN": "clinical nodal category",
    /* ---- congenital hearing loss guide ---- */
    "CMV": "cytomegalovirus",
    "cCMV": "congenital cytomegalovirus infection",
    "EVA": "enlarged vestibular aqueduct",
    "OAE": "otoacoustic emission",
    "TEOAE": "transient evoked otoacoustic emission",
    "ABR": "auditory brainstem response",
    "AABR": "automated auditory brainstem response (screening)",
    "ASSR": "auditory steady-state response",
    "VRA": "visual reinforcement audiometry (about 6 months to 2 years)",
    "NICU": "neonatal intensive care unit",
    "ECMO": "extracorporeal membrane oxygenation",
    "TORCH": "toxoplasmosis, other, rubella, cytomegalovirus, herpes simplex (congenital infections)",
    "JCIH": "Joint Committee on Infant Hearing",
    "AAA": "American Academy of Audiology",
    "JLN": "Jervell and Lange-Nielsen syndrome",
    "BOR": "branchio-oto-renal syndrome",
    "CHARGE": "coloboma, heart defects, choanal atresia, retarded growth and development, genital and ear anomalies (CHD7)",
    "ERG": "electroretinography",
    "IP-I": "incomplete partition type I (cystic cochleovestibular malformation)",
    "IP-II": "incomplete partition type II; Mondini dysplasia",
    "AAV": "adeno-associated virus (gene therapy vector)",
    "PCV13": "13-valent pneumococcal conjugate vaccine",
    "PCV15": "15-valent pneumococcal conjugate vaccine",
    "PCV20": "20-valent pneumococcal conjugate vaccine",
    "PPSV23": "23-valent pneumococcal polysaccharide vaccine",
    "SRT": "speech reception threshold",
    "M0": "no mutant SLC26A4 allele found (EVA genotype)",
    "AJCC": "American Joint Committee on Cancer (staging manual)",
    "ASCO": "American Society of Clinical Oncology",
    "WHO": "World Health Organization (tumor classification)",
    /* ---- brow lift guide ---- */
    "MRD1": "margin reflex distance 1 (corneal light reflex to upper lid margin)",
    "PDS": "polydioxanone suture (absorbable monofilament)",
    /* ---- operative guides ---- */
    "ESMO": "European Society for Medical Oncology",
    "NCCN": "National Comprehensive Cancer Network",
    "SMAS": "superficial musculoaponeurotic system",
    "SSO": "Society of Surgical Oncology"
  };
  const PLAIN = /* @__PURE__ */ new Set([
    "ACE",
    "AIDS",
    "ALP",
    "ANCA",
    "APC",
    "BPH",
    "c-ANCA",
    "CD",
    "CF",
    "CFTR",
    "cGMP",
    "CGRP",
    "CI",
    "CNS",
    "COPD",
    "COVID-19",
    "COX-1",
    "COX-2",
    "CPK",
    "CRP",
    "CSF",
    "CT",
    "DAMP",
    "DC",
    "DNA",
    "EGPA",
    "EM",
    "ENT",
    "EoE",
    "ESR",
    "FDA",
    "CDC",
    "FEV1",
    "FOXP3",
    "GERD",
    "GI",
    "GM-CSF",
    "GPA",
    "GRADE",
    "H1",
    "H2",
    "HIV",
    "HPA",
    "hpf",
    "HTN",
    "ICS",
    "ID",
    "IFN-\u03B3",
    "IgA",
    "IgE",
    "IgG",
    "IgG4",
    "IgM",
    "IV",
    "LFT",
    "M2",
    "MHC",
    "MI",
    "mL",
    "MRI",
    "NEJM",
    "NF-\u03BAB",
    "NGF",
    "NK",
    "nL",
    "NO",
    "NPV",
    "NSAID",
    "OCS",
    "OH",
    "OSA",
    "OTC",
    "P450",
    "PAF",
    "PCR",
    "PDE5",
    "PEF",
    "PFT",
    "PKG",
    "PM2",
    "PND",
    "PPI",
    "PPV",
    "PR3",
    "QOL",
    "RCT",
    "RF",
    "RR",
    "SABA",
    "SES",
    "sGC",
    "SSRI",
    "t-PA",
    "T1",
    "T2",
    "TCA",
    "TGF-\u03B2",
    "Th1",
    "Th17",
    "Th2",
    "Treg",
    "UK",
    "URI",
    "URTI",
    "US",
    "VAS",
    "C2",
    "C3",
    "CN",
    "dB",
    "TMJ",
    "V3",
    /* journal club: units, citation tokens, general statistics */
    "kHz",
    "DOI",
    "CC",
    "BY",
    "SD",
    "JNEUROSCI",
    "ANOVA",
    /* IAC guide: units, modalities, author initials */
    "3D",
    "EMG",
    "RK",
    /* cholesteatoma guide: proliferation marker & general clinical terms */
    "EAONO",
    "GA",
    "ICP",
    "JOS",
    "Ki-67",
    "LP",
    "Quiz",
    /* pediatric OSA guide: gases, units, general clinical terms */
    "EtCO\u2082",
    "SpO\u2082",
    "CO\u2082",
    "H\u2082O",
    "REM",
    "PMID",
    "CYP2D6",
    "C1",
    "dL",
    "PEEP",
    "OR",
    "ADH",
    /* salivary tumors guide: imaging, gene symbols, receptors, T categories */
    "PET",
    "FDG",
    "CRTC1",
    "MAML2",
    "MECT1",
    "MYB",
    "NFIB",
    "ETV6",
    "NTRK3",
    "ER",
    "PR",
    "T3",
    "T4",
    "T4a",
    "T4b",
    "T1a",
    "T1b",
    "M1",
    "M3",
    "PLAG1",
    "HMGA2",
    /* congenital hearing loss guide: gene symbols, loci, variants, general labs */
    "OTOF",
    "GJB2",
    "SLC26A4",
    "TCOF1",
    "PAX3",
    "MITF",
    "CHD7",
    "COL11A2",
    "COL11A1",
    "COL2A1",
    "COL4A5",
    "COL4A3",
    "DFNB9",
    "DFNB1",
    "DFNA6",
    "DFN3",
    "WFS1",
    "SIX1",
    "MYO7A",
    "KCNQ1",
    "KCNE1",
    "EYA1",
    "MT",
    "RNR1",
    "1555A",
    "35delG",
    "QT",
    "ECG",
    "CBC",
    "CMP",
    "HL",
    /* brow lift guide: database name */
    "PubMed"
  ]);
  const PLAIN_RE = /^(?:(?:I{1,3}|IV|VI{0,3}|IX|XI{0,3})[ab]?|IL-\d+[A-F]?|[DE]4|S?\d[A-J]?)$/;
  const WORD2 = /[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/gu;
  const SHAPED = /[A-Z].*[A-Z\d]|^[a-z]+[A-Z]|\d.*[A-Z]/;
  function lookup(s) {
    if (Object.prototype.hasOwnProperty.call(TERMS, s)) return { key: s };
    if (PLAIN.has(s) || PLAIN_RE.test(s)) return { plain: true };
    if (/[^s]s$/.test(s)) {
      const one = s.slice(0, -1);
      if (Object.prototype.hasOwnProperty.call(TERMS, one)) return { key: one };
      if (PLAIN.has(one)) return { plain: true };
    }
    return null;
  }
  function scan(text) {
    const s = String(text == null ? "" : text);
    const hits = [], unknown = [];
    let m;
    WORD2.lastIndex = 0;
    while (m = WORD2.exec(s)) {
      const parts = m[0].split("-");
      const at = [];
      let pos = m.index;
      parts.forEach((p) => {
        at.push(pos);
        pos += p.length + 1;
      });
      let a = 0;
      while (a < parts.length) {
        let found = null, b;
        for (b = parts.length; b > a; b--) {
          found = lookup(parts.slice(a, b).join("-"));
          if (found) break;
        }
        if (found) {
          if (found.key) hits.push({ i: at[a], j: at[b - 1] + parts[b - 1].length, key: found.key });
          a = b;
        } else {
          if (SHAPED.test(parts[a])) unknown.push(parts[a]);
          a++;
        }
      }
    }
    return { hits, unknown };
  }
  window.QuizTerms = {
    get: (k) => Object.prototype.hasOwnProperty.call(TERMS, k) ? TERMS[k] : null,
    scan,
    keys: () => Object.keys(TERMS)
  };
})();
(function() {
  "use strict";
  const CR2 = "Lin HW, Roberts DS, Harris JP. Cummings Review of Otolaryngology. Elsevier, 2017";
  const CP2 = "Cummings Pediatric Otolaryngology. Elsevier, 2021";
  const COMMON = {
    "C#": CR2 + ", Ch. #",
    "CR#": CR2 + ", Ch. #",
    "P#": CP2 + ", Ch. #",
    "CP#": CP2 + ", Ch. #",
    "K#": "Kirtane MV, de Souza CE, Sanna M, eds. Otology and Neurotology. Thieme, 2013, Ch. #",
    "J#": "Jackler RK. Ear Surgery Illustrated. Thieme, 2019, Ch. #",
    "E#": "Sanna M, et al. Color Atlas of Endo-Otoscopy. Thieme, 2017, \xA7#",
    "HCA#": "Friedman RA, Slattery WH, Brackmann DE, eds. Lateral Skull Base Surgery: The House Clinic Atlas. Thieme, 2012, Ch. #",
    "Owner": "The site owner\u2019s own teaching or decision (unpublished)",
    "OWN": "The site owner\u2019s own teaching or decision (unpublished)",
    "Constructed case": "A teaching case written for this guide, not a real patient",
    "sk.oto": "The owner\u2019s own notes, published as the Wiki (study notes, not a primary source)",
    "Radiopaedia": "Radiopaedia.org (online radiology reference)"
  };
  const SOURCES = {
    "congenital-hearing-loss": {
      "MK": "Miller and Kim, pediatric otolaryngology teaching notes, OHSU (Dr. Yuna Kim: congenital CMV and Oregon House Bill 2685)",
      "JCIH19": "Joint Committee on Infant Hearing. Year 2019 position statement. J Early Hear Detect Interv 2019;4(2):1-44",
      "NAD13": "Nadaraja GS, Gurgel RK, Kim J, Chang KW. Atresia surgery vs osseointegrated bone conduction device in congenital aural atresia: a systematic review. Otol Neurotol 2013;34:1394-9 (PMID 24005171)",
      "OTOF26": "Selvasingh, Shinn. OTOF gene therapy. Otolaryngol Head Neck Surg 2026;175:1165-8 (PMID 42470357)",
      "AAP26": "Tesini BL, et al; AAP Committee on Infectious Diseases et al. Care of the infant with congenital cytomegalovirus infection: clinical report. Pediatrics 2026;158(4):e2026078595 (PMID 42764165)",
      "ECCI24": "Leruez-Ville M, et al. European congenital infection initiative consensus on congenital CMV. Lancet Reg Health Eur 2024;40:100892 (PMID 38590940)",
      "CDC26": "CDC. Pneumococcal vaccination for people with cochlear implants. cdc.gov/pneumococcal/vaccines/cochlear-implants.html, reviewed 25 Feb 2026",
      "OHA26": "Oregon Health Authority. Congenital CMV screening under House Bill 2685 (2025). oregon.gov/oha hearing screening pages, accessed Dec 2026",
      "FDA25": "FDA PMA P000025/S134: MED-EL cochlear implant indication expanded to bilateral SNHL from 7 months, Dec 2025",
      "FDA26": "FDA accelerated approval of lunsotogene parvec (Otarmeni) for biallelic OTOF hearing loss, Apr 2026 (ASGCT news report)",
      "CHU24": "Chung PK, et al. Valganciclovir in infants with hearing loss and clinically inapparent congenital CMV: a nonrandomized controlled trial. J Pediatr 2024;268:113945"
    },
    "ar-crs-aerd": {
      "ICAR": "Wise SK, et al. International Consensus Statement on Allergy and Rhinology: Allergic Rhinitis 2023. Int Forum Allergy Rhinol 2023 (PMID 36878860)",
      "EPOS": "Fokkens WJ, et al. European Position Paper on Rhinosinusitis and Nasal Polyps 2020. Rhinology 2020;58(Suppl 29):1\u2013464 (PMID 32077450)",
      "NEJM": "Hopkins C. Chronic Rhinosinusitis with Nasal Polyps. N Engl J Med 2019;381:55\u201363 (PMID 31269366)",
      "LIO": "Dominas C, et al. Aspirin-exacerbated respiratory disease: a review. Laryngoscope Investig Otolaryngol 2020;5:360\u2013367",
      "CTA 2026": "Priessnitz JK, et al. Efficacy of Biologics in Aspirin Exacerbated Respiratory Disease. Clin Transl Allergy 2026;16:e70212",
      "Chu 2019": "Chu, Int Forum Allergy Rhinol 2019 (PMID 31518069), as cited in Dominas 2020",
      "Cahill 2019": "Cahill, Am J Respir Crit Care Med 2019 (PMID 30978291), as cited in Dominas 2020",
      "Wangberg 2022": "Wangberg, J Allergy Clin Immunol Pract 2022 (PMID 34597850)",
      "Wu 2022 via CTA": "Wu 2022 network meta-analysis, as cited in Priessnitz 2026 (Clin Transl Allergy)",
      "Bavaro 2021": "Bavaro 2021, as cited in Priessnitz 2026 (Clin Transl Allergy)"
    },
    "ear-anatomy": {
      "Cummings Review": CR2,
      "Glasscock": "Glasscock ME, Gulya AJ, eds. Glasscock-Shambaugh Surgery of the Ear, 5e. BC Decker, 2003",
      "Handbook": "Goldenberg D, Goldstein BJ. Handbook of Otolaryngology\u2013Head and Neck Surgery, 2e. Thieme, 2018",
      "Myers": "MacDonald CB, Wood JW. Mastoid surgery. In: Myers EN, Snyderman CH, eds. Operative Otolaryngology, 3e. Elsevier, 2017",
      "Vula": "Harris T, Linder T. Mastoidectomy and epitympanectomy. Open Access Atlas of Otolaryngology, Head and Neck Operative Surgery (Vula, University of Cape Town)",
      "ENT Secrets": "Roby BB, Yoon PJ. Tympanomastoidectomy and ossicular chain reconstruction. In: ENT Secrets",
      "Secrets": "Roby BB, Yoon PJ. Tympanomastoidectomy and ossicular chain reconstruction. In: ENT Secrets, Ch. 39",
      "Baker": "Baker SR. Local Flaps in Facial Reconstruction, 3e",
      "Gray's Anatomy, cited secondhand": "Gray\u2019s Anatomy, as cited by another source (not read directly)",
      "Clujul Med 2013": "Maniu A, et al. Anatomical variants of tympanic compartments and their aeration pathways. Clujul Med 2013;86:352-6",
      "Laryngoscope 2010": "Marchioni D, et al. Selective epitympanic dysventilation syndrome. Laryngoscope 2010;120:1028-33",
      "Laryngoscope 2013": "Marchioni D, et al. Prevalence of ventilation blockages in patients affected by attic pathology. Laryngoscope 2013;123:2845-53",
      "Laryngoscope 2016": "Monsanto RC, et al. Epitympanum volume and tympanic isthmus area in temporal bones with retraction pockets. Laryngoscope 2016;126:E369-74",
      "Laryngoscope 2020": "Veugen CCAFM, Dikkers FG, de Bakker BS. The developmental origin of the auricula revisited. Laryngoscope 2020;130(10):2467-2474",
      "Otol Neurotol 2021": "Li H, et al. Aeration of the human Prussak space: a synchrotron imaging study. Otol Neurotol 2021;42:e894-904",
      "Otol Neurotol 2020": "Rubini A, et al. The endoscopic relationship of the stapedius muscle to the facial nerve. Otol Neurotol 2020;41:e64-9",
      "Auris Nasus Larynx 2021": "Wojciechowski T, Skadorwa T. Radiologic anatomy of the pediatric sinus tympani. Auris Nasus Larynx 2021;49:606-12",
      "Auris Nasus Larynx 2025": "Minakata T, et al. Auris Nasus Larynx 2025;52(2):132-136",
      "Eur Arch Otorhinolaryngol 2025": "Wojciechowski T, et al. Posterior-inferior recess of the sinus tympani. Eur Arch Otorhinolaryngol 2025;282:6139-47",
      "Eur Arch Otorhinolaryngol 2021": "Comert E, Comert A. Eur Arch Otorhinolaryngol 2021;279(1):159-168",
      "World Neurosurg 2022": "Porto E, et al. World Neurosurg 2022;169",
      "ORL J Otorhinolaryngol Relat Spec 2023": "Kosec A, et al. ORL J Otorhinolaryngol Relat Spec 2023;85(3):172-176",
      "Ann Otol Rhinol Laryngol 2000": "Ishijima K, et al. Ann Otol Rhinol Laryngol 2000;109(6):542-548",
      "Ann Otol Rhinol Laryngol 2002": "Ishijima K, et al. Ann Otol Rhinol Laryngol 2002;111(6):530-536",
      "Otolaryngol Head Neck Surg 2021": "Magro I, et al. Otolaryngol Head Neck Surg 2021;165(6):862-867",
      "Int J Pediatr Otorhinolaryngol 2010": "Doyle WJ, Swarts JD. Int J Pediatr Otorhinolaryngol 2010;74(9):986-990",
      "Otolaryngol Clin North Am 2016": "Leuwer R. Otolaryngol Clin North Am 2016;49(5):1097-1106",
      "Acta Otolaryngol 2016": "Lin C, et al. Acta Otolaryngol 2016;136(11):1130-1136",
      "Indian J Otolaryngol Head Neck Surg 2021": "Ishita, Bhagat S, et al. Indian J Otolaryngol Head Neck Surg 2021;74(Suppl 3):4183-4188",
      "Indian J Otolaryngol Head Neck Surg 2022": "Kumar P, Motwani G, Jaitly S. Indian J Otolaryngol Head Neck Surg 2022;75(Suppl 1):93-96",
      "Indian J Otolaryngol Head Neck Surg 2024": "Mathur A, et al. Indian J Otolaryngol Head Neck Surg 2024;76(6):5098-5103",
      "Surg Radiol Anat 2024": "Asghar A, et al. Surg Radiol Anat 2024;46(9):1501-1516",
      "Head Face Med 2025": "Ocak M, et al. Head Face Med 2025;21(1):33",
      "J Craniofac Surg 2025": "Chrysanthou I, et al. J Craniofac Surg 2025;37(3-4):736-739",
      "Hear Res 2013": "Sienknecht UJ. Developmental origin and fate of middle ear structures. Hear Res 2013;301:19-26",
      "Am J Otol 1994": "Goode RL, et al. New knowledge about the function of the human middle ear. Am J Otol 1994;15(2):145-154",
      "Folia Morphol 2024": "Stapes footplate morphometry. Folia Morphologica 2024;83(2)",
      "J Otolaryngol Head Neck Surg 2021": "Micro-CT of Thiel-embalmed temporal bones. J Otolaryngol Head Neck Surg 2021"
    },
    "iac-anatomy": {
      "ST#": "Jackler RK, Gralapp C. Stanford Skull Base Surgery Atlas, Surgical anatomy, Fig. #",
      "Stjernholm 2002": "Stjernholm C, Muren C, 2002 (PMID 11876597)",
      "McClay 2008": "McClay JE, et al., 2008 (PMID 18794439)",
      "Valero 2012": "Valero J, et al. (PMID 21750462)",
      "Jeong 2013": "Jeong SW, Kim LS (PMID 23768056)",
      "Parlak 2022": "Parlak S, et al., 2022 (PMID 34914607)",
      "Xu 2024": "Xu L / Xu W, et al., 2024 (PMID 38498189)",
      "B\xFCki & Ward 2021": "B\xFCki B, Ward BK. Voit\u2019s nerve supply to the superior saccule, 2021 (PMID 34260510)",
      "Silverstein 1986": "Silverstein H, et al., 1986 (PMID 3108792)",
      "Schefter & Harner 1986": "Schefter RP, Harner SG, 1986 (PMID 3963686)",
      "Tian 2008": "Tian GY, et al., 2008 (full citation not recorded)",
      "Xenellis & Linthicum 2003": "Xenellis JE, Linthicum FH, 2003 (PMID 12544018)",
      "Gupta 2023": "Gupta S, et al., 2023 (PMID 37399929)",
      "McDermott 2003": "McDermott AL, et al., 2003 (PMID 12680822)",
      "Gorrie 2010": "Gorrie A, et al., 2010 (PMID 19887989)",
      "Haidara 2015": "Haidara A, et al., 2015 (PMID 26242329)",
      "Mazzoni 1990": "Mazzoni A, 1990 (full citation not recorded)",
      "House 1961": "House WF. Surgical exposure of the internal auditory canal and its contents through the middle cranial fossa. Laryngoscope 1961 (cited in House Clinic Atlas Ch. 3)",
      "Sahana 2023": "Sahana BN, et al. World Neurosurg 2023 (PMID 37141941)",
      "Maina 2007": "Maina R, et al., 2007 (PMID 18449332)",
      "Komatsuzaki 2001": "Komatsuzaki A, Tsunoda A, 2001 (PMID 11410128)",
      "Rahne 2021": "Rahne T, et al., 2021 (PMID 33883565)",
      "Gantz 1999": "Gantz BJ, et al., 1999 (PMID 10443817)",
      "G\xF6zen 2026": "G\xF6zen A, et al. Morphometric analysis of the internal auditory canal on CT (162 patients) (PMID 41682992)",
      "Marques 2012": "Marques SR, et al. Morphometric analysis of the internal acoustic meatus (110 normal CTs). Surg Radiol Anat 2012 (PMID 23329967)",
      "El Sadik 2017": "El Sadik AO, Shaaban MH, 2017 (PMID 27665959)",
      "Ionescu 2023": "Ionescu E, et al., 2023 (PMID 38137649)",
      "Fatterpekar 2000": "Fatterpekar GM, et al., 2000 (PMID 10751494)",
      "Proctor & Nager 1982, via K30": "Proctor & Nager 1982, as cited in Kirtane, Otology and Neurotology, Ch. 30",
      "Fisch & Esslen 1972, via K30": "Fisch & Esslen 1972, as cited in Kirtane, Otology and Neurotology, Ch. 30"
    },
    "jc-whisking-auditory-cortex": {
      "*": "Zimmer-Harwood P, Picard S, King AJ, Dahmen JC. Auditory Cortex Distinguishes between Spontaneous and Sound-Evoked Movements. J Neurosci 2026;46(26):e1874252026",
      "Zimmer-Harwood 2026": "Zimmer-Harwood P, Picard S, King AJ, Dahmen JC. Auditory Cortex Distinguishes between Spontaneous and Sound-Evoked Movements. J Neurosci 2026;46(26):e1874252026"
    },
    "pediatric-osa": {
      "CHAT": "Marcus CL, et al. A randomized trial of adenotonsillectomy for childhood sleep apnea (CHAT). N Engl J Med 2013;368:2366\u20132376 (PMID 23692173)",
      "CPG 2019": "Mitchell RB, et al. Clinical Practice Guideline: Tonsillectomy in Children (Update), Executive Summary. Otolaryngol Head Neck Surg 2019;160:187\u2013205 (PMID 30921525)"
    }
  };
  const parsed = {};
  function fromModule(slug) {
    if (parsed[slug]) return parsed[slug];
    const mod = window.QUIZ_MODULES && window.QUIZ_MODULES[slug];
    const list = mod && mod.meta && Array.isArray(mod.meta.sources) ? mod.meta.sources : null;
    if (!list) return null;
    const map = {};
    list.forEach((line) => {
      const m = /^([\s\S]*?)\s*\[([^\[\]]+)\]\s*$/.exec(String(line));
      if (!m) return;
      m[2].split(",").forEach((t) => {
        t = t.trim();
        if (t) map[t] = m[1].trim();
      });
    });
    return parsed[slug] = map;
  }
  function one(label, maps) {
    const p = label.trim();
    if (!p) return null;
    for (const m of maps) if (m[p]) return { name: m[p], where: "" };
    for (const m of maps) {
      let best = "";
      Object.keys(m).forEach((k) => {
        if (k.length > best.length && p.indexOf(k) === 0 && /[\s,:]/.test(p.charAt(k.length))) best = k;
      });
      if (best) return { name: m[best], where: p.slice(best.length).replace(/^[\s,:]+/, "") };
    }
    const head = /^(\S+?)(?:[\s,]+([\s\S]*))?$/.exec(p);
    if (head) {
      const num = /^([A-Za-z]+)(\d+)$/.exec(head[1]);
      if (num) {
        for (const m of maps) if (m[num[1] + "#"]) return { name: m[num[1] + "#"].replace("#", num[2]), where: head[2] || "" };
      }
    }
    const v = /^V-(.+)$/.exec(p);
    if (v) return { name: "The owner\u2019s own note \u201C" + v[1] + "\u201D (study notes, not a primary source)", where: "" };
    const pm = /(?:^PM-|PMID\s*)(\d{5,9})/.exec(p);
    if (pm) {
      const who = p.replace(/,?\s*(?:PM-|PMID\s*)\d+.*$/, "").trim();
      for (const m of maps) if (who && m[who]) return { name: m[who], where: "" };
      return { name: (who ? who + ", " : "") + "PubMed PMID " + pm[1], where: "" };
    }
    for (const m of maps) if (m["*"]) return { name: m["*"], where: p };
    return null;
  }
  function resolve(label, slugs) {
    const maps = [];
    (slugs || []).forEach((s) => {
      if (SOURCES[s]) maps.push(SOURCES[s]);
      const m = fromModule(s);
      if (m) maps.push(m);
    });
    maps.push(COMMON);
    const parts = String(label == null ? "" : label).split(" \xB7 ");
    const out = parts.map((p) => one(p, maps));
    if (!out.every(Boolean)) return null;
    out.forEach((r) => {
      if (r.where && r.name.indexOf(r.where) !== -1) r.where = "";
    });
    return out;
  }
  function chip(label, slugs) {
    const el = document.createElement("span");
    el.className = "lr-src lr-cite";
    el.textContent = label;
    el.tabIndex = 0;
    el.dataset.cite = label;
    el.dataset.slugs = (slugs || []).join(" ");
    return el;
  }
  function brackets(text, slugs) {
    const s = String(text == null ? "" : text), out = [];
    const re = /\[([^\[\]\n]{1,60})\]/g;
    let i = 0, m;
    while (m = re.exec(s)) {
      if (!resolve(m[1], slugs)) continue;
      if (m.index > i) out.push({ text: s.slice(i, m.index) });
      out.push({ cite: m[1] });
      i = re.lastIndex;
    }
    if (i < s.length) out.push({ text: s.slice(i) });
    return out;
  }
  function fill(tip, el) {
    const r = resolve(el.dataset.cite, (el.dataset.slugs || "").split(" ").filter(Boolean));
    if (!r) return false;
    tip.replaceChildren();
    r.forEach((c) => {
      const row = document.createElement("span");
      row.className = "lr-tip-cite";
      const b = document.createElement("b");
      b.textContent = c.name;
      row.appendChild(b);
      if (c.where) {
        const w = document.createElement("span");
        w.className = "lr-tip-where";
        w.textContent = "Found at: " + c.where;
        row.appendChild(w);
      }
      tip.appendChild(row);
    });
    return true;
  }
  window.QUIZ_SOURCES = SOURCES;
  window.QuizCite = { resolve, chip, brackets, fill };
})();
var Terms = window.QuizTerms;
var Cite = window.QuizCite;

// abbreviations.ts
var NOT_FROM_LEXICON = /* @__PURE__ */ new Set(["ES", "EE", "SS", "SE", "KJ", "UW", "A1", "SP", "AR", "PA", "CTA", "M0"]);
var NEVER = /^(?:[IVX]+[ab]?|FPRS|CT|irAE)$/;
var LOCAL_ONLY = /^(?:IS|IT|IA|IB|LAST|MET|BET|TAP|COME|NO|OR|CO|ON|IN|TO|BE|AS|AM|US|ID)$/;
var DEFINED = /\(([A-Za-z][A-Za-z0-9-]{1,9})\)/g;
var caps = (s) => s.replace(/[^A-Z]/g, "").length;
var isAlnum = (c) => /[\p{L}\p{N}]/u.test(c);
var LEADING = /^(?:an?|I|and|the|if|of|or|with|for|by|to|in)\s+/i;
var SMALL = /^(?:of|the|and|with|in|on|to|for|a|an|&)$/i;
function byInitials(letters, left) {
  const words = [...left.matchAll(/[\p{L}\p{N}'’&]+/gu)];
  let k = letters.length - 1;
  for (let w = words.length - 1; w >= 0; w--) {
    const word = words[w][0];
    if (word[0].toLowerCase() === letters[k]) {
      if (--k < 0) return left.slice(words[w].index);
    } else if (!SMALL.test(word)) return null;
  }
  return null;
}
function longForm(abbr, before) {
  const sf = abbr.replace(/([A-Z0-9])s$/, "$1");
  const words = before.trim().replace(/["“”]/g, "").split(/\s+/);
  const l = words.slice(-Math.min(sf.length + 5, sf.length * 2)).join(" ");
  const letters = sf.replace(/[^A-Za-z0-9]/g, "").toLowerCase();
  const exact = byInitials(letters, l);
  if (exact && exact.length >= abbr.length + 3 && !/[():;]/.test(exact)) return exact;
  let i = l.length - 1;
  for (let s = letters.length - 1; s >= 0; s--, i--) {
    while (i >= 0 && (l[i].toLowerCase() !== letters[s] || s === 0 && i > 0 && isAlnum(l[i - 1]))) i--;
    if (i < 0) return null;
    if (s === letters.length - 1 && l.slice(i).includes(" ")) return null;
  }
  let start = i + 1;
  for (; ; ) {
    const prev = /(\S+)\s$/.exec(l.slice(0, start));
    const count = l.slice(start).split(/[\s-]+/).length;
    if (!prev || count >= caps(sf) || /^non-/i.test(prev[1]) || prev[1][0].toLowerCase() !== letters[0]) break;
    start -= prev[0].length;
  }
  const form = l.slice(start).replace(LEADING, "");
  if (/[():;,]/.test(form) || form[0].toLowerCase() !== letters[0]) return null;
  if (form.length < abbr.length + 3 || form.split(/\s+/).length > sf.length + 2) return null;
  return form;
}
var plainText = (md) => md.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "").replace(/```[\s\S]*?```/g, "").replace(/%%[\s\S]*?%%/g, "").replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g, "$1").replace(/\[\[([^\]]*)\]\]/g, "$1").replace(/[*_`]/g, "");
function definitions(md) {
  const out = /* @__PURE__ */ new Map();
  const twoSenses = /* @__PURE__ */ new Set();
  for (const line of plainText(md).split("\n")) {
    for (const m of line.matchAll(DEFINED)) {
      if (caps(m[1]) < 2) continue;
      const left = line.slice(0, m.index).split(/[.;:()|]\s/).pop() ?? "";
      const form = longForm(m[1], left);
      const key = m[1].replace(/([A-Z0-9])s$/, "$1");
      if (!form || NEVER.test(key)) continue;
      if (key === "AC" && /canal$/i.test(form)) continue;
      const first = out.get(key);
      if (!first) out.set(key, sameSense(form, lexiconSense(key) ?? "") ? lexiconSense(key) : form);
      else if (!sameSense(first, form)) twoSenses.add(key);
    }
  }
  for (const key of twoSenses) out.delete(key);
  return out;
}
var tokens = (s) => new Set(
  s.toLowerCase().split(/[^\p{L}\p{N}]+/u).filter((w) => w.length > 2).map((w) => w.replace(/(?:ies|y|es|s|ation|ing|ic|al)$/, ""))
);
function sameSense(a, b) {
  const [x, y] = [tokens(a), tokens(b)];
  if (!x.size || !y.size) return false;
  const shared = [...x].filter((w) => y.has(w)).length;
  return shared / Math.min(x.size, y.size) > 0.6;
}
var lexiconSense = (key) => NOT_FROM_LEXICON.has(key) ? null : Terms.get(key)?.split(";")[0].trim() ?? null;
var total = (u) => [...u.values()].reduce((a, b) => a + b, 0);
function agreed(uses) {
  const forms = [...uses].sort((a, b) => b[1] - a[1] || caps(a[0]) - caps(b[0]) || a[0].length - b[0].length);
  return forms.every(([f]) => sameSense(f, forms[0][0])) ? forms[0][0] : null;
}
function buildDictionary(notes) {
  const byKey = /* @__PURE__ */ new Map();
  const folders = /* @__PURE__ */ new Set();
  for (const { folder, md } of notes) {
    folders.add(folder);
    for (const [key, form] of definitions(md)) {
      if (LOCAL_ONLY.test(key)) continue;
      if (!byKey.has(key)) byKey.set(key, /* @__PURE__ */ new Map());
      const per = byKey.get(key);
      if (!per.has(folder)) per.set(folder, /* @__PURE__ */ new Map());
      const uses = per.get(folder);
      uses.set(form, (uses.get(form) ?? 0) + 1);
    }
  }
  const dict = new Map([...folders].map((f) => [f, /* @__PURE__ */ new Map()]));
  for (const [key, per] of byKey) {
    const lex = lexiconSense(key);
    const all = /* @__PURE__ */ new Map();
    for (const uses of per.values()) for (const [f, n] of uses) all.set(f, (all.get(f) ?? 0) + n);
    const everywhere = agreed(all);
    const oneSense = everywhere !== null && (!lex || sameSense(everywhere, lex));
    const need = key.length > 2 ? 2 : 3;
    for (const folder of folders) {
      const uses = per.get(folder);
      const here = uses && agreed(uses);
      const backed = here && lex && sameSense(here, lex);
      const count = uses ? total(uses) + (backed ? 1 : 0) : 0;
      if (here && count >= (oneSense ? need : 3)) dict.get(folder).set(key, backed ? lex : here);
      else if (oneSense && key.length > 2 && total(all) + (lex ? 2 : 0) >= 3) {
        dict.get(folder).set(key, lex ?? everywhere);
      }
    }
  }
  for (const key of Terms.keys()) {
    const lex = lexiconSense(key);
    if (lex && !byKey.has(key)) for (const d of dict.values()) d.set(key, lex);
  }
  return dict;
}
function readDictionary(contentDir) {
  const notes = fs.readdirSync(contentDir, { recursive: true }).filter((f) => f.endsWith(".md")).map((f) => ({ folder: f.split(path.sep)[0], md: fs.readFileSync(path.join(contentDir, f), "utf8") }));
  return buildDictionary(notes);
}
var isPlain = (word) => {
  const r = Terms.scan(word);
  return r.hits.length === 0 && r.unknown.length === 0;
};
var WORD = /[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/gu;
function mark(text, own, shared) {
  const meaning = (w) => {
    for (const k of [w, w.replace(/([A-Z0-9])s$/, "$1")]) {
      if (caps(k) < 2 && !Terms.get(k)) continue;
      const [mine, theirs] = [own.get(k), shared?.get(k)];
      if (mine) return theirs && mine.toLowerCase().endsWith(" " + theirs.toLowerCase()) ? theirs : mine;
      if (isPlain(k)) return null;
      if (theirs) return theirs;
    }
    return null;
  };
  const out = [];
  for (const m of text.matchAll(WORD)) {
    const parts = m[0].split("-");
    let at = m.index;
    if (m[0] === "CI" && /%\s*$/.test(text.slice(0, at))) continue;
    for (let a = 0; a < parts.length; ) {
      let b = parts.length;
      let hit = null;
      for (; b > a; b--) if (hit = meaning(parts.slice(a, b).join("-"))) break;
      const end = Math.max(b, a + 1);
      const len = parts.slice(a, end).join("-").length;
      if (hit) out.push({ i: at, j: at + len, meaning: hit });
      at += len + 1;
      a = end;
    }
  }
  return out;
}

// citations.ts
var QUIZ = "https://skflx.github.io/quiz-study.html";
var book = (tag, slug = "ear-anatomy") => {
  const hit = Cite.resolve(tag, [slug]);
  if (!hit) throw new Error(`source registry has no "${tag}"`);
  return hit[0].name.replace(/, (?:Ch\. |§)1$/, "");
};
var CR = book("CR1");
var CP = book("CP1");
var KIRTANE = book("K1");
var HOUSE = book("HCA1");
var BOOKS = [
  ["Kirtane, Otology and Neurotology (2013)", KIRTANE],
  ["Sanna, Color Atlas of Endo-Otoscopy (2017)", book("E1")],
  ["Jackler, Ear Surgery Illustrated (2019)", book("J1")],
  ["Baker, Local Flaps in Facial Reconstruction, 3e", book("Baker")],
  ["Vula, Mastoidectomy and epitympanectomy", book("Vula")],
  ["CummingsReview2017", CR],
  ["Cummings Review", CR],
  ["CummingsPed2021", CP],
  ["CummingsPed", CP],
  ["House Clinic Atlas", HOUSE],
  ["Kirtane2013", KIRTANE],
  ["Kirtane", KIRTANE],
  ["Jackler", book("J1")],
  ["Glasscock", book("Glasscock")],
  ["Handbook", book("Handbook")],
  ["Myers", book("Myers")],
  ["BakerFlaps3e", book("Baker")],
  ["KJLee", "KJ Lee, Essential Otolaryngology"],
  ["EncycloOto", "Encyclopedia of Otolaryngology, Head and Neck Surgery"],
  ["AtlasESS19", "Atlas of Endoscopic Sinus and Skull Base Surgery, 2019"],
  ["AOCMF2012", "Principles of Internal Fixation of the Craniomaxillofacial Skeleton. AO Foundation, 2012"],
  ["ENTSecrets", "ENT Secrets"]
];
BOOKS.sort((a, b) => b[0].length - a[0].length);
var tidyWhere = (s) => s.replace(/^[\s,:]+/, "").replace(/_/g, " ").replace(/\bCh\.?\s*(?=\d)/g, "Ch. ").replace(/\b(pp?)\.\s*(?=\d)/g, "$1. ").trim();
function resolveSource(raw) {
  const s = raw.trim();
  const quiz = /^(?:Quiz|OKSAT) ([a-z0-9-]+)\s*(?:\((.*)\))?$/.exec(s);
  if (quiz) {
    return {
      name: `Quiz module \u201C${quiz[1]}\u201D${quiz[2] ? `, built from: ${quiz[2]}` : ""}`,
      where: "Teaching material, not a primary source",
      url: `${QUIZ}?m=${quiz[1]}`
    };
  }
  for (const [tag, name] of BOOKS) {
    if (s.startsWith(tag) && !/[\p{L}\p{N}]/u.test(s.charAt(tag.length))) {
      const where = tidyWhere(s.slice(tag.length));
      return { name, where: name.includes(where) ? "" : where, book: true };
    }
  }
  return { name: s.replace(/\bOKSAT\b/g, "Quiz"), where: "" };
}
var esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
var BOOK_TAG = new RegExp(
  `(?<![\\p{L}\\p{N}])(?:${BOOKS.filter(([t]) => /^\w*[A-Z]\w*[A-Z0-9]\w*$/.test(t)).map(([t]) => esc(t)).join("|")})(?![\\p{L}\\p{N}])(?:,? Ch\\.? ?\\d+(?:\\.\\d+)?)?(?:,? pp?\\. ?\\d+(?:[\u2013-]\\d+)?)?`,
  "gu"
);
var NAME_YEAR = /(?<![\p{L}\p{N}])(\p{Lu}[\p{L}'’-]{2,})(?: et al\.?,?| (?:&|and) \p{Lu}[\p{L}'’-]+)?,? ((?:19|20)\d\d)(?!\d)/gu;
function matchNameYear(name, year, sources) {
  const re = new RegExp(`(?<![\\p{L}\\p{N}])${esc(name)}(?![\\p{L}])`, "u");
  return sources.filter((s) => re.test(s) && s.includes(year)).map(resolveSource);
}
function resolveCode(tag) {
  if (!/^\p{Lu}[^/]*$/u.test(tag)) return null;
  const hit = Cite.resolve(tag, ["iac-anatomy", "ear-anatomy"]);
  if (hit) return hit.map((c2) => ({ ...c2, where: tidyWhere(c2.where) }));
  const c = resolveSource(tag);
  return c.book ? [c] : null;
}
var cardText = (cs) => cs.map((c) => c.where ? `${c.name}
Found at: ${c.where}` : c.name).join("\n\n");

// acronyms.ts
var SKIP_TAGS = /* @__PURE__ */ new Set(["a", "abbr", "code", "pre", "kbd", "h1", "h2", "h3", "h4", "h5", "h6", "math", "svg", "script", "style"]);
var SKIP_CLASSES = /* @__PURE__ */ new Set(["katex", "katex-display", "katex-html", "site-topbar", "note-cite"]);
function isSkipped(node) {
  if (SKIP_TAGS.has(node.tagName)) return true;
  const cls = node.properties?.className;
  return Array.isArray(cls) && cls.some((c) => SKIP_CLASSES.has(String(c)));
}
var cite = (label, cs) => ({
  type: "element",
  tagName: "span",
  properties: { className: ["note-cite"], title: cardText(cs), tabIndex: 0 },
  children: [{ type: "text", value: label }]
});
function citeCode(node) {
  node.children.forEach((child, i) => {
    if (child.type !== "element" || child.tagName === "pre" || child.tagName === "a") return;
    const only = child.children[0];
    if (child.tagName === "code" && child.children.length === 1 && only.type === "text") {
      const cs = resolveCode(only.value);
      if (cs) node.children[i] = cite(only.value, cs);
    } else citeCode(child);
  });
}
var annotate = (dictionary2) => () => (tree, file) => {
  const listed = file.data.frontmatter?.sources;
  const sources = Array.isArray(listed) ? listed.map(String) : [];
  citeCode(tree);
  findAndReplace(
    tree,
    [
      [BOOK_TAG, (tag) => cite(tag, [resolveSource(tag)])],
      [
        NAME_YEAR,
        (label, name, year) => {
          const cs = matchNameYear(name, year, sources);
          return cs.length ? cite(label, cs) : false;
        }
      ]
    ],
    { ignore: isSkipped }
  );
  const own = definitions(String(file.value));
  const shared = dictionary2.get((file.data.relativePath ?? "").split("/")[0]);
  const reachable = /* @__PURE__ */ new Set();
  const walk = (node) => {
    node.children = node.children.flatMap((child) => {
      if (child.type === "element" && !isSkipped(child)) walk(child);
      if (child.type !== "text") return [child];
      const out = [];
      let from = 0;
      for (const { i, j, meaning } of mark(child.value, own, shared)) {
        const value = child.value.slice(i, j);
        if (i > from) out.push({ type: "text", value: child.value.slice(from, i) });
        out.push({
          type: "element",
          tagName: "abbr",
          properties: {
            className: ["term-abbr"],
            title: meaning,
            ...reachable.has(value) ? {} : { tabIndex: 0 }
          },
          children: [{ type: "text", value }]
        });
        reachable.add(value);
        from = j;
      }
      if (from < child.value.length || !out.length) out.push({ type: "text", value: child.value.slice(from) });
      return out;
    });
  };
  walk(tree);
};
var norm = (s) => s.normalize("NFKC").replace(/[\u2018\u2019\u02BC]/g, "'").replace(/[\u201C\u201D]/g, '"').replace(/\s+/g, " ").trim().toLowerCase();
var textOf = (n) => n.type === "text" ? n.value : "children" in n ? n.children.map(textOf).join("") : "";
var dropDuplicateTitle = () => (tree, file) => {
  const title = file.data.frontmatter?.title;
  if (typeof title !== "string") return;
  const i = tree.children.findIndex((c) => c.type === "element");
  const first = tree.children[i];
  if (!first || first.type !== "element" || first.tagName !== "h1") return;
  if (norm(textOf(first)) !== norm(title)) return;
  tree.children.splice(i, 1);
  const toc = file.data.toc;
  if (!toc) return;
  const kept = toc.filter((e) => e.slug !== first.properties?.id);
  const min = Math.min(...kept.map((e) => e.depth));
  file.data.toc = kept.map((e) => ({ ...e, depth: e.depth - min }));
};
var MERMAID_CLASSDEF_RE = /^\s*classDef\s+(?:green|orange|red|purple|blue|cyan|yellow)\b.*$/;
var MERMAID_OPEN_RE = /^[ \t]*(`{3,})\s*mermaid\b.*$/i;
function stripMermaidClassDef(_ctx, src) {
  if (!src.includes("mermaid")) return src;
  const eol = src.includes("\r\n") ? "\r\n" : "\n";
  const lines = src.split(/\r?\n/);
  const out = [];
  let fenceLen = 0;
  for (const line of lines) {
    if (fenceLen === 0) {
      const m = MERMAID_OPEN_RE.exec(line);
      if (m) fenceLen = m[1].length;
      out.push(line);
    } else {
      const close = /^[ \t]*(`{3,})[ \t]*$/.exec(line);
      if (close && close[1].length >= fenceLen) {
        fenceLen = 0;
        out.push(line);
      } else if (!MERMAID_CLASSDEF_RE.test(line)) {
        out.push(line);
      }
    }
  }
  return out.join(eol);
}
var dictionary;
var Acronyms = () => ({
  name: "Acronyms",
  textTransform: stripMermaidClassDef,
  htmlPlugins(ctx) {
    dictionary ??= readDictionary(ctx.argv.directory);
    return [annotate(dictionary), dropDuplicateTitle];
  }
});
var acronyms_default = Acronyms;
export {
  Acronyms,
  annotate,
  acronyms_default as default
};
