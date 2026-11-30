/**
 * Build-time abbreviation expansion. Wraps known clinical abbreviations in prose as
 * <abbr class="term-abbr" title="FULL NAME">ABBR</abbr>, so the expansion ships in the HTML
 * with no client JS. Terms come from terms.json (snapshot of the OKSAT lexicon, written by
 * scripts/sync-terms.mjs); the build fetches nothing.
 *
 * Rules: whole words only, case-sensitive, longest match first, first occurrence per note,
 * terms under two characters ignored. Never inside headings, links, code, math (KaTeX) or
 * the topbar, and never inside an existing abbr.
 */
import type { Element, Root } from "hast"
import { findAndReplace } from "hast-util-find-and-replace"
import type { QuartzTransformerPlugin } from "../types"
import termsJson from "./terms.json" with { type: "json" }

const TERMS: Record<string, string> = termsJson

const keys = Object.keys(TERMS)
  .filter((k) => k.length >= 2)
  .sort((a, b) => b.length - a.length) // longest match first inside the alternation
const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
// Whole word: not preceded or followed by a letter or digit. Hyphenated terms match as one token.
const PATTERN = new RegExp(
  `(?<![\\p{L}\\p{N}])(?:${keys.map(escapeRe).join("|")})(?![\\p{L}\\p{N}])`,
  "gu",
)

const SKIP_TAGS = new Set(["a", "abbr", "code", "pre", "kbd", "h1", "h2", "h3", "h4", "h5", "h6", "math", "svg", "script", "style"])
const SKIP_CLASSES = new Set(["katex", "katex-display", "katex-html", "site-topbar"])

function isSkipped(node: Element): boolean {
  if (SKIP_TAGS.has(node.tagName)) return true
  const cls = node.properties?.className
  const list = Array.isArray(cls) ? cls : typeof cls === "string" ? cls.split(/\s+/) : []
  return list.some((c) => SKIP_CLASSES.has(String(c)))
}

const acronymsRehype = () => (tree: Root) => {
  const seen = new Set<string>() // first occurrence per note
  findAndReplace(
    tree,
    [
      [
        PATTERN,
        (match: string): Element | false => {
          if (seen.has(match)) return false
          seen.add(match)
          return {
            type: "element",
            tagName: "abbr",
            properties: { className: ["term-abbr"], title: TERMS[match] },
            children: [{ type: "text", value: match }],
          }
        },
      ],
    ],
    { ignore: isSkipped },
  )
}

// Quartz renders the frontmatter title as the article heading, and most notes repeat it as their
// first `# H1`. Drop that body H1 (and its ToC entry) only when its text matches the title, so a
// note that opens with a different heading keeps it.
const norm = (s: string) =>
  s
    .normalize("NFKC")
    .replace(/[\u2018\u2019\u02BC]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase()
const textOf = (n: Root["children"][number]): string =>
  n.type === "text" ? n.value : "children" in n ? n.children.map(textOf).join("") : ""

type TocEntry = { depth: number; text: string; slug: string }
const dropDuplicateTitle =
  () => (tree: Root, file: { data: { frontmatter?: { title?: unknown }; toc?: TocEntry[] } }) => {
    const title = file.data.frontmatter?.title
    if (typeof title !== "string") return
    const i = tree.children.findIndex((c) => c.type === "element")
    const first = tree.children[i]
    if (!first || first.type !== "element" || first.tagName !== "h1") return
    if (norm(textOf(first)) !== norm(title)) return
    tree.children.splice(i, 1)
    const toc = file.data.toc
    if (!toc) return
    const kept = toc.filter((e) => e.slug !== first.properties?.id)
    const min = Math.min(...kept.map((e) => e.depth))
    file.data.toc = kept.map((e) => ({ ...e, depth: e.depth - min }))
  }

// Strip per-note Tailwind classDef lines inside ```mermaid fences so _sk-mermaid.scss owns node colours.
const MERMAID_CLASSDEF_RE = /^\s*classDef\s+(?:green|orange|red|purple|blue|cyan|yellow)\b.*$/
const MERMAID_OPEN_RE = /^[ \t]*(`{3,})\s*mermaid\b.*$/i

function stripMermaidClassDef(_ctx: unknown, src: string): string {
  if (!src.includes("mermaid")) return src
  const eol = src.includes("\r\n") ? "\r\n" : "\n"
  const lines = src.split(/\r?\n/)
  const out: string[] = []
  let fenceLen = 0
  for (const line of lines) {
    if (fenceLen === 0) {
      const m = MERMAID_OPEN_RE.exec(line)
      if (m) fenceLen = m[1].length
      out.push(line)
    } else {
      const close = /^[ \t]*(`{3,})[ \t]*$/.exec(line)
      if (close && close[1].length >= fenceLen) {
        fenceLen = 0
        out.push(line)
      } else if (!MERMAID_CLASSDEF_RE.test(line)) {
        out.push(line)
      }
    }
  }
  return out.join(eol)
}

const Acronyms: QuartzTransformerPlugin = () => ({
  name: "Acronyms",
  textTransform: stripMermaidClassDef,
  htmlPlugins() {
    return [() => acronymsRehype(), dropDuplicateTitle]
  },
})

export { Acronyms }
export default Acronyms
