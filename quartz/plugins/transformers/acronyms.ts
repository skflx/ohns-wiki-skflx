/**
 * Build-time hover cards. In a note's prose:
 *   - an abbreviation becomes <abbr class="term-abbr" title="FULL NAME"> (meaning: abbreviations.ts);
 *   - "(Dominas 2020)", "KJLee Ch16 p.318" and a Quiz tag in inline code (`HCA5 p. 65`) become
 *     <span class="note-cite" title="CITATION"> (citations.ts).
 * The text ships in `title`, so it works without script; quartz/components/NoteSources.tsx turns it into
 * the same card the Quiz shows on hover, focus and tap. The build fetches nothing.
 *
 * Never inside headings, links, code, math (KaTeX) or an existing abbr.
 */
import type { Element, ElementContent, Root } from "hast"
import { findAndReplace } from "hast-util-find-and-replace"
import type { QuartzTransformerPlugin } from "../types"
import { definitions, mark, readDictionary, type Dictionary } from "./abbreviations"
import { BOOK_TAG, NAME_YEAR, cardText, matchNameYear, resolveCode, resolveSource, type Citation } from "./citations"

const SKIP_TAGS = new Set(["a", "abbr", "code", "pre", "kbd", "h1", "h2", "h3", "h4", "h5", "h6", "math", "svg", "script", "style"])
const SKIP_CLASSES = new Set(["katex", "katex-display", "katex-html", "site-topbar", "note-cite"])

function isSkipped(node: Element): boolean {
  if (SKIP_TAGS.has(node.tagName)) return true
  const cls = node.properties?.className
  return Array.isArray(cls) && cls.some((c) => SKIP_CLASSES.has(String(c)))
}

const cite = (label: string, cs: Citation[]): Element => ({
  type: "element",
  tagName: "span",
  properties: { className: ["note-cite"], title: cardText(cs), tabIndex: 0 },
  children: [{ type: "text", value: label }],
})

function citeCode(node: Root | Element) {
  node.children.forEach((child, i) => {
    if (child.type !== "element" || child.tagName === "pre" || child.tagName === "a") return
    const only = child.children[0]
    if (child.tagName === "code" && child.children.length === 1 && only.type === "text") {
      const cs = resolveCode(only.value)
      if (cs) node.children[i] = cite(only.value, cs)
    } else citeCode(child)
  })
}

type NoteFile = {
  value: unknown
  data: { relativePath?: string; frontmatter?: Record<string, unknown> }
}
export const annotate = (dictionary: Dictionary) => () => (tree: Root, file: NoteFile) => {
  const listed = file.data.frontmatter?.sources
  const sources = Array.isArray(listed) ? listed.map(String) : []
  citeCode(tree)
  findAndReplace(
    tree,
    [
      [BOOK_TAG, (tag: string) => cite(tag, [resolveSource(tag)])],
      [
        NAME_YEAR,
        (label: string, name: string, year: string) => {
          const cs = matchNameYear(name, year, sources)
          return cs.length ? cite(label, cs) : false
        },
      ],
    ],
    { ignore: isSkipped },
  )

  const own = definitions(String(file.value))
  const shared = dictionary.get((file.data.relativePath ?? "").split("/")[0])
  const reachable = new Set<string>() // the first use of each is a tab stop; the rest answer hover and tap
  const walk = (node: Root | Element) => {
    node.children = node.children.flatMap((child): ElementContent[] => {
      if (child.type === "element" && !isSkipped(child)) walk(child)
      if (child.type !== "text") return [child as ElementContent]
      const out: ElementContent[] = []
      let from = 0
      for (const { i, j, meaning } of mark(child.value, own, shared)) {
        const value = child.value.slice(i, j)
        if (i > from) out.push({ type: "text", value: child.value.slice(from, i) })
        out.push({
          type: "element",
          tagName: "abbr",
          properties: {
            className: ["term-abbr"],
            title: meaning,
            ...(reachable.has(value) ? {} : { tabIndex: 0 }),
          },
          children: [{ type: "text", value }],
        })
        reachable.add(value)
        from = j
      }
      if (from < child.value.length || !out.length) out.push({ type: "text", value: child.value.slice(from) })
      return out
    }) as typeof node.children
  }
  walk(tree)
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

let dictionary: Dictionary | undefined // read once per build process
const Acronyms: QuartzTransformerPlugin = () => ({
  name: "Acronyms",
  textTransform: stripMermaidClassDef,
  htmlPlugins(ctx) {
    dictionary ??= readDictionary(ctx.argv.directory)
    return [annotate(dictionary), dropDuplicateTitle]
  },
})

export { Acronyms }
export default Acronyms
