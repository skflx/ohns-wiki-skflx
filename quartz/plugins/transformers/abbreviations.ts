/**
 * What an abbreviation means in a given note. A wrong expansion in a clinical note is worse than none
 * (PTA is peritonsillar abscess in one folder and pure-tone average in another), so the order is:
 *   1. the note's own definition: "peritonsillar abscess (PTA)";
 *   2. the sense its folder agrees on, from the definitions in the folder's other notes;
 *   3. one sense shared by the whole wiki and the site lexicon;
 *   4. the site lexicon, when no note defines the abbreviation at all.
 * Anything ambiguous stays unmarked, as do general medical terms the site lexicon lists as plain.
 */
import fs from "node:fs"
import path from "node:path"
import { Terms } from "./site-lexicon"

// Site meanings that are local to a guide, or that mean something else in running clinical prose.
const NOT_FROM_LEXICON = new Set(["ES", "EE", "SS", "SE", "KJ", "UW", "A1", "SP", "AR", "PA", "CTA", "M0"])
// Neck levels and stages; the FPRS folder tag; CT, which a voice note uses for cricothyroid and for the scan;
// irAE, which the notes gloss ("immunotherapy toxicities") without spelling out.
const NEVER = /^(?:[IVX]+[ab]?|FPRS|CT|irAE)$/
// Capitals used for emphasis, or in too many senses: never taken from another note.
const LOCAL_ONLY = /^(?:IS|IT|IA|IB|LAST|MET|BET|TAP|COME|NO|OR|CO|ON|IN|TO|BE|AS|AM|US|ID)$/

const DEFINED = /\(([A-Za-z][A-Za-z0-9-]{1,9})\)/g
const caps = (s: string) => s.replace(/[^A-Z]/g, "").length
const isAlnum = (c: string) => /[\p{L}\p{N}]/u.test(c)

const LEADING = /^(?:an?|I|and|the|if|of|or|with|for|by|to|in)\s+/i
const SMALL = /^(?:of|the|and|with|in|on|to|for|a|an|&)$/i

/** "American Association of Oral and Maxillofacial Surgeons (AAOMS)": one word per letter, small words free. */
function byInitials(letters: string, left: string): string | null {
  const words = [...left.matchAll(/[\p{L}\p{N}'’&]+/gu)]
  let k = letters.length - 1
  for (let w = words.length - 1; w >= 0; w--) {
    const word = words[w][0]
    if (word[0].toLowerCase() === letters[k]) {
      if (--k < 0) return left.slice(words[w].index)
    } else if (!SMALL.test(word)) return null
  }
  return null
}

/** The words before "(ABBR)" that spell it, or null: initials first, else Schwartz & Hearst's right-to-left match. */
export function longForm(abbr: string, before: string): string | null {
  const sf = abbr.replace(/([A-Z0-9])s$/, "$1")
  const words = before.trim().replace(/["“”]/g, "").split(/\s+/)
  const l = words.slice(-Math.min(sf.length + 5, sf.length * 2)).join(" ")
  const letters = sf.replace(/[^A-Za-z0-9]/g, "").toLowerCase()
  const exact = byInitials(letters, l)
  if (exact && exact.length >= abbr.length + 3 && !/[():;]/.test(exact)) return exact

  let i = l.length - 1
  for (let s = letters.length - 1; s >= 0; s--, i--) {
    while (i >= 0 && (l[i].toLowerCase() !== letters[s] || (s === 0 && i > 0 && isAlnum(l[i - 1])))) i--
    if (i < 0) return null
    // The last letter has to come from the last word: "expanded skull base surgery (EEA)" does not spell it.
    if (s === letters.length - 1 && l.slice(i).includes(" ")) return null
  }
  let start = i + 1
  // "sudden sensorineural hearing loss (SSNHL)": the match stops at the nearer S. Take the word before too.
  for (;;) {
    const prev = /(\S+)\s$/.exec(l.slice(0, start))
    const count = l.slice(start).split(/[\s-]+/).length
    if (!prev || count >= caps(sf) || /^non-/i.test(prev[1]) || prev[1][0].toLowerCase() !== letters[0]) break
    start -= prev[0].length
  }
  const form = l.slice(start).replace(LEADING, "")
  if (/[():;,]/.test(form) || form[0].toLowerCase() !== letters[0]) return null
  if (form.length < abbr.length + 3 || form.split(/\s+/).length > sf.length + 2) return null
  return form
}

const plainText = (md: string) =>
  md
    .replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n/, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/%%[\s\S]*?%%/g, "")
    .replace(/\[\[[^\]|]*\|([^\]]*)\]\]/g, "$1")
    .replace(/\[\[([^\]]*)\]\]/g, "$1")
    .replace(/[*_`]/g, "")

/** Every "long form (ABBR)" in one note. One that the note defines in two senses is left out. */
export function definitions(md: string): Map<string, string> {
  const out = new Map<string, string>()
  const twoSenses = new Set<string>()
  for (const line of plainText(md).split("\n")) {
    for (const m of line.matchAll(DEFINED)) {
      if (caps(m[1]) < 2) continue
      const left = line.slice(0, m.index).split(/[.;:()|]\s/).pop() ?? ""
      const form = longForm(m[1], left)
      const key = m[1].replace(/([A-Z0-9])s$/, "$1")
      if (!form || NEVER.test(key)) continue
      // "fork adjacent to the external auditory canal (AC)": the bracket names the test, air conduction.
      if (key === "AC" && /canal$/i.test(form)) continue
      const first = out.get(key)
      if (!first) out.set(key, sameSense(form, lexiconSense(key) ?? "") ? lexiconSense(key)! : form)
      else if (!sameSense(first, form)) twoSenses.add(key)
    }
  }
  for (const key of twoSenses) out.delete(key)
  return out
}

const tokens = (s: string) =>
  new Set(
    s
      .toLowerCase()
      .split(/[^\p{L}\p{N}]+/u)
      .filter((w) => w.length > 2)
      .map((w) => w.replace(/(?:ies|y|es|s|ation|ing|ic|al)$/, "")),
  )
function sameSense(a: string, b: string): boolean {
  const [x, y] = [tokens(a), tokens(b)]
  if (!x.size || !y.size) return false
  const shared = [...x].filter((w) => y.has(w)).length
  return shared / Math.min(x.size, y.size) > 0.6
}
const lexiconSense = (key: string) =>
  NOT_FROM_LEXICON.has(key) ? null : (Terms.get(key)?.split(";")[0].trim() ?? null)

type Uses = Map<string, number> // long form -> notes that define it so
const total = (u: Uses) => [...u.values()].reduce((a, b) => a + b, 0)
/** The most used wording when all wordings mean the same thing, else null. */
function agreed(uses: Uses): string | null {
  const forms = [...uses].sort((a, b) => b[1] - a[1] || caps(a[0]) - caps(b[0]) || a[0].length - b[0].length)
  return forms.every(([f]) => sameSense(f, forms[0][0])) ? forms[0][0] : null
}

export type Dictionary = Map<string, Map<string, string>> // folder -> abbreviation -> meaning

/** Meanings a folder's notes may borrow from other notes. */
export function buildDictionary(notes: { folder: string; md: string }[]): Dictionary {
  const byKey = new Map<string, Map<string, Uses>>()
  const folders = new Set<string>()
  for (const { folder, md } of notes) {
    folders.add(folder)
    for (const [key, form] of definitions(md)) {
      if (LOCAL_ONLY.test(key)) continue
      if (!byKey.has(key)) byKey.set(key, new Map())
      const per = byKey.get(key)!
      if (!per.has(folder)) per.set(folder, new Map())
      const uses = per.get(folder)!
      uses.set(form, (uses.get(form) ?? 0) + 1)
    }
  }
  const dict: Dictionary = new Map([...folders].map((f) => [f, new Map()]))
  for (const [key, per] of byKey) {
    const lex = lexiconSense(key)
    const all: Uses = new Map()
    for (const uses of per.values()) for (const [f, n] of uses) all.set(f, (all.get(f) ?? 0) + n)
    const everywhere = agreed(all)
    const oneSense = everywhere !== null && (!lex || sameSense(everywhere, lex))
    const need = key.length > 2 ? 2 : 3 // a two-letter abbreviation is easily something else
    for (const folder of folders) {
      const uses = per.get(folder)
      const here = uses && agreed(uses)
      const backed = here && lex && sameSense(here, lex)
      const count = uses ? total(uses) + (backed ? 1 : 0) : 0
      // Where another folder or the lexicon disagrees, ask for a third definition.
      if (here && count >= (oneSense ? need : 3)) dict.get(folder)!.set(key, backed ? lex! : here)
      else if (oneSense && key.length > 2 && total(all) + (lex ? 2 : 0) >= 3) {
        dict.get(folder)!.set(key, lex ?? everywhere!)
      }
    }
  }
  for (const key of Terms.keys()) {
    const lex = lexiconSense(key)
    if (lex && !byKey.has(key)) for (const d of dict.values()) d.set(key, lex)
  }
  return dict
}

/** Read the vault copy once per build. */
export function readDictionary(contentDir: string): Dictionary {
  const notes = (fs.readdirSync(contentDir, { recursive: true }) as string[])
    .filter((f) => f.endsWith(".md"))
    .map((f) => ({ folder: f.split(path.sep)[0], md: fs.readFileSync(path.join(contentDir, f), "utf8") }))
  return buildDictionary(notes)
}

const isPlain = (word: string) => {
  const r = Terms.scan(word)
  return r.hits.length === 0 && r.unknown.length === 0
}
const WORD = /[\p{L}\p{N}]+(?:-[\p{L}\p{N}]+)*/gu

/** Marked abbreviations in a run of text; the longest hyphenated match wins (IP-III before IP). */
export function mark(
  text: string,
  own: Map<string, string>,
  shared: Map<string, string> | undefined,
): { i: number; j: number; meaning: string }[] {
  const meaning = (w: string): string | null => {
    for (const k of [w, w.replace(/([A-Z0-9])s$/, "$1")]) {
      if (caps(k) < 2 && !Terms.get(k)) continue
      const [mine, theirs] = [own.get(k), shared?.get(k)]
      // "periosteum of the pterygopalatine fossa (PPF)": the folder's shorter wording is the term itself.
      if (mine) return theirs && mine.toLowerCase().endsWith(" " + theirs.toLowerCase()) ? theirs : mine
      if (isPlain(k)) return null
      if (theirs) return theirs
    }
    return null
  }
  const out: { i: number; j: number; meaning: string }[] = []
  for (const m of text.matchAll(WORD)) {
    const parts = m[0].split("-")
    let at = m.index
    if (m[0] === "CI" && /%\s*$/.test(text.slice(0, at))) continue // a confidence interval, not an implant
    for (let a = 0; a < parts.length; ) {
      let b = parts.length
      let hit: string | null = null
      for (; b > a; b--) if ((hit = meaning(parts.slice(a, b).join("-")))) break
      const end = Math.max(b, a + 1)
      const len = parts.slice(a, end).join("-").length
      if (hit) out.push({ i: at, j: at + len, meaning: hit })
      at += len + 1
      a = end
    }
  }
  return out
}
