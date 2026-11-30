# sk.oto shared vocabulary

One meaning per word across the four repos: the sk.oto vault (source), the public wiki (its published copy), skflx.github.io (OKSAT) and skull-base-atlas. Field names stay as each repo has them; this file says what they mean.

## Places

**Vault**:
The owner's Obsidian knowledge base, and the only place clinical content is written.
_Avoid_: source repo, local wiki

**Wiki**:
The public, stripped copy of the vault, regenerated on every publish. Nobody edits it directly.
_Avoid_: sk.oto website, Quartz site

**Site**:
skflx.github.io: the one-pager plus the OKSAT study tools.

**Atlas**:
A spatial anatomy viewer: the 2D `atlas.html` on the site, or the 3D SSB and OLSB viewers in skull-base-atlas. A textbook is cited by its author or title, never as "the atlas".
_Avoid_: Atlas of ESS (say Wormald)

## Content

**Note**:
One atomic `.md` file in the vault, holding a single fact and titled with a declarative sentence.
_Avoid_: card, topic card, concept

**Subspecialty map**:
The master map of content (MOC) for one subspecialty folder. Site modules and guides link to it.
_Avoid_: guide, curriculum, knowledge graph (for this page)

**Module**:
An OKSAT question bank: one data file of recall and MCQ items.
_Avoid_: quiz, deck; in the atlas, say CT dataset or EEA corridor

**Guide**:
An OKSAT interactive lesson: a series of chapters with predict-then-reveal prompts.
_Avoid_: study guide (for a subspecialty map), module

**Concept**:
A topic key inside a module, used to group and drill its items.
_Avoid_: note, node

**Item**:
One question in a module.
_Avoid_: card, question

**Structure**:
A named piece of anatomy with a glossary id or an atlas `s.` id.

**Node**:
One typed entry in the atlas graph (a structure, variant, hazard, classification and so on).
_Avoid_: concept

**Draft**:
A note not yet promoted by the owner. It lives in the vault's drafts folder and is never published.

**Backfill**:
Writing a vault note for a fact that a module, guide or atlas node teaches and the vault lacks.

**High yield**:
Worth a vault note: surgical learning or boards. For atlas nodes, depth 1 or 2 and verified. The owner makes the final call.

## Review state

**Vetted**:
The owner has signed off on clinical accuracy. In the vault this is `vetted`, in OKSAT `verified`, in the atlas `review: "verified"`. Only the owner sets it.
_Avoid_: checked, approved

**Citation verified**:
On an atlas `src.` entry only: the source exists as cited. It does not mean the source supports the claim.

**Status**:
How complete a vault note is (`stub`, `in-progress`, `complete`). It says nothing about vetting.

**Tier**:
In the vault, a level of the 7-tier mastery pyramid (Tier I–VII).
_Avoid_: tier for atlas learner level

**Depth**:
Atlas learner level: 1 junior, 2 senior/boards, 3 fellow. The atlas JSON field is still called `tier`.

## Keys

A vault note lists the things that teach it in an optional `ids:` frontmatter field. Each entry reuses an id that already exists, unchanged. Ids are never renamed, so links survive retitled notes.

| Form | Points at | Owned by | Example |
| :--- | :--- | :--- | :--- |
| `<module>:<concept>` | a concept in an OKSAT module | site, `js/oksat/modules/<module>.js` | `allergy-testing:ige-sensitization` |
| `<glossary id>` | an anatomy structure | site, `js/oksat/glossary.js` (the one glossary; the atlas links to it) | `antrum` |
| `<prefix>.<slug>` | an atlas node | atlas `ssb/content/` | `s.lateral-lamella`, `c.keros` |

A fact taught in a module, guide or atlas node must also be written in the vault note. The `ids:` entry links to where the fact is taught and never replaces the fact itself.
