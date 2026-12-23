#!/usr/bin/env node
// Tests for the hover-card transformer: what an abbreviation means in a note, and what a source tag stands for.
// Run: npx tsx scripts/test-acronyms.mjs
import assert from "node:assert/strict"
import { annotate } from "../quartz/plugins/transformers/acronyms.ts"
import { buildDictionary, definitions, longForm } from "../quartz/plugins/transformers/abbreviations.ts"
import { identifiers, resolveCode, resolveSource } from "../quartz/plugins/transformers/citations.ts"
import { Terms } from "../quartz/plugins/transformers/site-lexicon.js"

const text = (value) => ({ type: "text", value })
const el = (tagName, children = [], properties = {}) => ({ type: "element", tagName, properties, children })
const note = (folder, md) => ({ folder, md })
const plain = (n) => (n.type === "text" ? n.value : (n.children ?? []).map(plain).join(""))
const find = (node, cls, out = []) => {
  if (node.properties?.className?.includes(cls)) out.push(node)
  for (const c of node.children ?? []) find(c, cls, out)
  return out
}

const PTA_HEAD = note("Head_and_Neck", "A peritonsillar abscess (PTA) is drained.")
const PTA_OTOL = note("Otology", "The pure-tone average (PTA) is 40 dB.")
const corpus = [PTA_HEAD, PTA_HEAD, PTA_HEAD, PTA_OTOL, PTA_OTOL, PTA_OTOL, note("Sinus", "CRS."), note("Pediatrics", "PTA.")]

// Run the transformer over one note; returns its marks as [label, card].
const run = (md, { folder = "Sinus", sources, tree, notes = corpus } = {}) => {
  const root = { type: "root", children: tree ?? [el("p", [text(md)])] }
  const before = plain(root)
  annotate(buildDictionary(notes))()(root, { value: md, data: { relativePath: `${folder}/n.md`, frontmatter: { sources } } })
  assert.equal(plain(root), before, "the visible text must not change")
  const pairs = (cls) => find(root, cls).map((n) => [plain(n), n.properties.title])
  return { root, abbr: pairs("term-abbr"), cite: pairs("note-cite") }
}

const tests = {
  "the long form is read from the words before the bracket": () => {
    for (const [abbr, before, want] of [
      ["OCR", "the lateral opticocarotid recess", "opticocarotid recess"],
      ["RERAs", "plus Respiratory Effort-Related Arousals", "Respiratory Effort-Related Arousals"],
      ["AAOMS", "the American Association of Oral and Maxillofacial Surgeons", "American Association of Oral and Maxillofacial Surgeons"],
      ["SSNHL", "idiopathic sudden sensorineural hearing loss", "sudden sensorineural hearing loss"],
      ["NPC", "non-keratinizing nasopharyngeal carcinoma", "nasopharyngeal carcinoma"],
      ["TA", "the thyroarytenoid", "thyroarytenoid"],
      ["PPIs", "recommends proton pump inhibitors", "proton pump inhibitors"],
    ]) assert.equal(longForm(abbr, before), want)
  },

  "words that do not spell the abbreviation are refused": () => {
    assert.equal(longForm("EEA", "expanded skull base surgery"), null)
    assert.equal(longForm("TEES", "tympanoplasty, requiring 45-degree angled endoscopes"), null)
    assert.equal(longForm("VI", "Virchow (left VB), and Delphian"), null)
    assert.equal(definitions("Level encompasses the inferior vagus (IV).").size, 0)
  },

  "a definition that says more than the term is cut back to it": () => {
    assert.equal(definitions("Hold the fork by the external auditory canal (AC); normal is AC > BC.").has("AC"), false)
    const ppf = note("Sinus", "The pterygopalatine fossa (PPF).")
    const { abbr } = run("The periosteum of the pterygopalatine fossa (PPF).", { notes: [ppf, ppf, ppf] })
    assert.deepEqual(abbr, [["PPF", "pterygopalatine fossa"]])
  },

  "a note's own definition wins, and one defined in two senses is dropped": () => {
    assert.equal(definitions("A peritonsillar abscess (PTA).").get("PTA"), "peritonsillar abscess")
    assert.equal(definitions("Hyaluronic acid (HA) then a hearing aid (HA).").has("HA"), false)
  },

  "one abbreviation, two senses: each folder keeps its own, others get none": () => {
    assert.deepEqual(run("PTA here.", { folder: "Head_and_Neck" }).abbr, [["PTA", "peritonsillar abscess"]])
    assert.deepEqual(run("PTA here.", { folder: "Otology" }).abbr, [["PTA", "pure-tone average"]])
    assert.deepEqual(run("PTA here.", { folder: "Pediatrics" }).abbr, [])
  },

  "lexicon senses that mean something else in a note are never borrowed": () => {
    assert.deepEqual(run("CTA in Philadelphia, PA; ES; SP; AR; 95% CI.").abbr, [])
  },

  "every use is marked, the first is a tab stop, plurals and compounds keep their label": () => {
    const { root, abbr } = run("CRS, then CRS and OAEs and CRSwNP and IP-III, not XCRS.")
    assert.deepEqual(abbr.map(([label]) => label), ["CRS", "CRS", "OAEs", "CRSwNP", "IP-III"])
    assert.deepEqual(find(root, "term-abbr").map((n) => n.properties.tabIndex), [0, undefined, 0, 0, 0])
  },

  "headings, links, code, pre, kbd, KaTeX and an existing abbr are left alone": () => {
    const skipped = ["h2", "a", "code", "pre", "kbd", "abbr"].map((t) => el(t, [text("CRS")]))
    const { abbr } = run("", { tree: [...skipped, el("span", [text("CRS")], { className: ["katex"] })] })
    assert.deepEqual(abbr, [])
  },

  "a name and year becomes a citation only when the note lists that source": () => {
    const sources = ["Dominas et al., Laryngoscope Investig Otolaryngol 2020;5:360–367"]
    const { cite } = run("Relief lasts (Dominas 2020; Chu 2019).", { sources })
    assert.deepEqual(cite, [["Dominas 2020", sources[0]]])
  },

  "book tags resolve to the citation, chapter and page": () => {
    const { cite } = run("Grading (CummingsReview2017, Ch10, p.211–212).")
    assert.equal(cite[0][0], "CummingsReview2017, Ch10, p.211–212")
    assert.match(cite[0][1], /^Lin HW.*Cummings Review.*2017\nFound at: Ch\. 10, p\. 211–212$/)
    assert.deepEqual(resolveSource("KJLee, Ch5, p.138"), {
      name: "KJ Lee, Essential Otolaryngology",
      where: "Ch. 5, p. 138",
      book: true,
    })
  },

  "inline-code source tags resolve; other code does not": () => {
    assert.match(resolveCode("HCA5 p. 65")[0].name, /House Clinic Atlas/)
    for (const t of ["Head_and_Neck/", "/i/", "0 to +", "sk.oto"]) assert.equal(resolveCode(t), null)
  },

  "PMIDs and DOIs are linked where they stand": () => {
    const s = "Bruce 1993 (PMID 8336228); Luhr 1996, 10.1016/s0278-2391(96)90745-1."
    assert.deepEqual(identifiers(s).map(({ i, j }) => s.slice(i, j)), ["PMID 8336228", "10.1016/s0278-2391(96)90745-1"])
  },

  "the snapshot holds a usable lexicon": () => {
    assert.ok(Terms.keys().length > 200)
    assert.match(Terms.get("CRS"), /chronic rhinosinusitis/)
  },
}

let failed = 0
for (const [name, fn] of Object.entries(tests)) {
  try {
    fn()
    console.log(`ok   ${name}`)
  } catch (err) {
    failed++
    console.error(`FAIL ${name}\n     ${err.message}`)
  }
}
if (failed) {
  console.error(`${failed} test(s) failed`)
  process.exit(1)
}
console.log(`all ${Object.keys(tests).length} tests passed`)
