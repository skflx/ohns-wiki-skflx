import { QuartzComponentProps } from "./types";
import { QuartzPluginData } from "../plugins/vfile";
import { FullSlug, resolveRelative } from "../util/path";

/* Row, the list line shared with the site's Quiz page: hue tick, name, number on the right.
   Folder -> the site's subspecialty name; its hue is --g-<folder> (styles/_sk-graph.scss). */
const GROUPS: Record<string, string> = {
  otology: "Otology",
  sinus: "Rhinology",
  laryngology: "Laryngology",
  head_and_neck: "Head & Neck",
  fprs: "Facial Plastics",
  trauma: "Trauma",
  pediatrics: "Pediatrics",
};

export const folderOf = (slug = "") => slug.split("/")[0];
export const groupName = (folder: string) => GROUPS[folder] ?? folder;
const hue = (slug?: string) => `var(--g-${folderOf(slug)}, var(--dark))`;

/** Titles are full sentences, so a note goes by its first short alias; `sub` is then the sentence. */
export function nameOf(page: QuartzPluginData): { name: string; sub?: string } {
  const title = page.frontmatter?.title ?? "";
  const short = page.frontmatter?.aliases?.find((a) => a.length <= 60);
  return short && short !== title
    ? { name: short, sub: title }
    : { name: title };
}

type Notes = {
  all: QuartzPluginData[];
  folders: string[];
  from: (page: QuartzPluginData) => QuartzPluginData[];
};
const cache = new WeakMap<QuartzPluginData[], Notes>();

/** Every note, most linked first, and what links to each. */
export function notesOf({ allFiles }: QuartzComponentProps): Notes {
  const hit = cache.get(allFiles);
  if (hit) return hit;
  const all = allFiles.filter(
    ({ slug = "" }) => /^(?!tags\/).+\//.test(slug) && !slug.endsWith("/index"),
  );
  const links = new Map<string, QuartzPluginData[]>();
  for (const page of all)
    for (const to of new Set<string>(page.links))
      if (to !== page.slug) links.set(to, [...(links.get(to) ?? []), page]);
  const from = (page: QuartzPluginData) => links.get(page.slug!) ?? [];
  all.sort(
    (a, b) =>
      from(b).length - from(a).length ||
      nameOf(a).name.localeCompare(nameOf(b).name),
  );
  const known = Object.keys(GROUPS);
  const folders = [...new Set(all.map((p) => folderOf(p.slug)))].sort(
    (a, b) =>
      (known.indexOf(a) + 1 || 99) - (known.indexOf(b) + 1 || 99) ||
      a.localeCompare(b),
  );
  const notes = { all, folders, from };
  cache.set(allFiles, notes);
  return notes;
}

type RowProps = {
  href: string;
  hue?: string;
  name: string;
  sub?: string;
  n?: number;
  unit?: string;
  find?: string;
  internal?: boolean;
};

export const Row = ({ href, name, sub, n, unit, find, ...p }: RowProps) => (
  <li>
    <a
      class={p.internal ? "row internal" : "row"}
      href={href}
      style={`--h: ${p.hue ?? "var(--lightgray)"}`}
      data-find={find}
    >
      <span class="row-name">
        {name}
        {sub && <small>{sub}</small>}
      </span>
      {n !== undefined && (
        <span class="row-n">
          {n}
          <span class="sr-only"> {unit}</span>
        </span>
      )}
    </a>
  </li>
);

export const rowHue = hue;

/** A note as a row. `find` also holds its other names and tags, for the Finder. */
export const NoteRow = (
  p: QuartzComponentProps & { page: QuartzPluginData; n?: number },
) => (
  <Row
    internal
    href={resolveRelative(p.fileData.slug!, p.page.slug! as FullSlug)}
    hue={hue(p.page.slug)}
    {...nameOf(p.page)}
    n={p.n}
    unit="links to it"
    find={
      p.n === undefined
        ? undefined
        : [
            ...(p.page.frontmatter?.aliases ?? []).slice(1),
            ...(p.page.frontmatter?.tags ?? []),
          ].join(" ")
    }
  />
);

const SHOWN = 8;

/** Under a note: the notes that link to it, its own subspecialty first. */
export const LinkedFrom = (props: QuartzComponentProps) => {
  const own = folderOf(props.fileData.slug);
  const pages = notesOf(props).from(props.fileData);
  if (!pages.length) return null;
  const rows = [...pages]
    .sort(
      (a, b) =>
        +(folderOf(b.slug) === own) - +(folderOf(a.slug) === own) ||
        nameOf(a).name.localeCompare(nameOf(b).name),
    )
    .map((page) => <NoteRow {...props} page={page} />);
  const cut = rows.length > SHOWN + 2 ? SHOWN : rows.length;
  return (
    <section class="after" aria-labelledby="linked-from">
      <h2 class="after-head" id="linked-from">
        Linked from <small>{rows.length}</small>
      </h2>
      <ul class="rows">{rows.slice(0, cut)}</ul>
      {cut < rows.length && (
        <details class="after-more">
          <summary>Show {rows.length - cut} more</summary>
          <ul class="rows">{rows.slice(cut)}</ul>
        </details>
      )}
    </section>
  );
};
