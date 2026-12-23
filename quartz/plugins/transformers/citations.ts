/**
 * What a source string in a note stands for. The vault writes short tags ("CummingsReview2017, Ch4, p.60");
 * readers get the full citation. Book citations come from the site's source registry (site-lexicon.js),
 * so an edition is corrected in one place. A string that is already a citation is shown as written.
 */
import { Cite } from "./site-lexicon"

export type Citation = { name: string; where: string; url?: string; book?: boolean }
/** The Quiz question viewer: ?m=<module>[&q=<item>]. */
export const QUIZ = "https://skflx.github.io/quiz-study.html"

// A registry entry without its chapter template: "…, 2017, Ch. 1" -> "…, 2017"
const book = (tag: string, slug = "ear-anatomy") => {
  const hit = Cite.resolve(tag, [slug])
  if (!hit) throw new Error(`source registry has no "${tag}"`)
  return hit[0].name.replace(/, (?:Ch\. |§)1$/, "")
}

const CR = book("CR1")
const CP = book("CP1")
const KIRTANE = book("K1")
const HOUSE = book("HCA1")
// Vault tag -> citation, longest first. Books the site registry does not hold are written here, and only
// with what the notes themselves support: no edition is guessed.
const BOOKS: [string, string][] = [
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
  ["ENTSecrets", "ENT Secrets"],
]
BOOKS.sort((a, b) => b[0].length - a[0].length)

const tidyWhere = (s: string) =>
  s
    .replace(/^[\s,:]+/, "")
    .replace(/_/g, " ")
    .replace(/\bCh\.?\s*(?=\d)/g, "Ch. ")
    .replace(/\b(pp?)\.\s*(?=\d)/g, "$1. ")
    .trim()

/** PMIDs and DOIs in a citation, with where each one points. */
export function identifiers(s: string): { i: number; j: number; url: string }[] {
  const out: { i: number; j: number; url: string }[] = []
  for (const m of s.matchAll(/\b(?:PMID:?|PubMed) ?(\d{5,9})\b|\b10\.\d{4,9}\/[^\s"<>]*[^\s"<>.,;)]/g)) {
    const url = m[1] ? `https://pubmed.ncbi.nlm.nih.gov/${m[1]}/` : `https://doi.org/${m[0]}`
    out.push({ i: m.index, j: m.index + m[0].length, url })
  }
  return out
}

/** A line of a note's `sources:` list. */
export function resolveSource(raw: string): Citation {
  const s = raw.trim()
  // "OKSAT": the Quiz's old name, still in the vault's source lines.
  const quiz = /^(?:Quiz|OKSAT) ([a-z0-9-]+)\s*(?:\((.*)\))?$/.exec(s)
  if (quiz) {
    return {
      name: `Quiz module “${quiz[1]}”${quiz[2] ? `, built from: ${quiz[2]}` : ""}`,
      where: "Teaching material, not a primary source",
      url: `${QUIZ}?m=${quiz[1]}`,
    }
  }
  for (const [tag, name] of BOOKS) {
    if (s.startsWith(tag) && !/[\p{L}\p{N}]/u.test(s.charAt(tag.length))) {
      const where = tidyWhere(s.slice(tag.length))
      return { name, where: name.includes(where) ? "" : where, book: true }
    }
  }
  return { name: s.replace(/\bOKSAT\b/g, "Quiz"), where: "" }
}

const esc = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
/** A book tag in running text, with its chapter and page: "KJLee Ch16 p.318". */
export const BOOK_TAG = new RegExp(
  `(?<![\\p{L}\\p{N}])(?:${BOOKS.filter(([t]) => /^\w*[A-Z]\w*[A-Z0-9]\w*$/.test(t))
    .map(([t]) => esc(t))
    .join("|")})(?![\\p{L}\\p{N}])(?:,? Ch\\.? ?\\d+(?:\\.\\d+)?)?(?:,? pp?\\. ?\\d+(?:[–-]\\d+)?)?`,
  "gu",
)
/** "Dominas 2020", "Chu et al., 2019": a chip only when one of the note's own sources matches. */
export const NAME_YEAR =
  /(?<![\p{L}\p{N}])(\p{Lu}[\p{L}'’-]{2,})(?: et al\.?,?| (?:&|and) \p{Lu}[\p{L}'’-]+)?,? ((?:19|20)\d\d)(?!\d)/gu

export function matchNameYear(name: string, year: string, sources: string[]): Citation[] {
  const re = new RegExp(`(?<![\\p{L}\\p{N}])${esc(name)}(?![\\p{L}])`, "u")
  return sources.filter((s) => re.test(s) && s.includes(year)).map(resolveSource)
}

/** A Quiz source tag kept as inline code in a note: `HCA5 p. 65`, `K31`. */
export function resolveCode(tag: string): Citation[] | null {
  if (!/^\p{Lu}[^/]*$/u.test(tag)) return null
  const hit = Cite.resolve(tag, ["iac-anatomy", "ear-anatomy"])
  if (hit) return hit.map((c) => ({ ...c, where: tidyWhere(c.where) }))
  const c = resolveSource(tag) // `Jackler Ch. 9`
  return c.book ? [c] : null
}

/** The hover card's text: one citation per line. */
export const cardText = (cs: Citation[]) =>
  cs.map((c) => (c.where ? `${c.name}\nFound at: ${c.where}` : c.name)).join("\n\n")
