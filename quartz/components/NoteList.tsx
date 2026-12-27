import { QuartzComponent, QuartzComponentProps } from "./types";
import { componentRegistry } from "./registry";
import { FullSlug, resolveRelative } from "../util/path";
import {
  NoteRow,
  Row,
  folderOf,
  groupName,
  nameOf,
  notesOf,
  rowHue,
} from "./NoteRows";

/* Home, folder and tag pages: the Finder, one large line that filters the rows under it. The rows
   are in the page, so they work without script. */
const count = (n: number, what: string) =>
  `${n.toLocaleString("en-US")} ${what}${n === 1 ? "" : "s"}`;

/** Each folder's curriculum note: its topics in reading order. */
const MAP = /knowledge-graph-provides/;

export const isList = (slug = "") =>
  slug === "index" || slug.endsWith("/index") || slug.startsWith("tags/");

export const NoteList: QuartzComponent = (props: QuartzComponentProps) => {
  const slug = props.fileData.slug!;
  const { all, folders, from } = notesOf(props);
  const to = (s: string) => resolveRelative(slug, s as FullSlug);

  let title = groupName(folderOf(slug));
  let hint = "Find a note";
  let say: string;
  let map;
  let rows;
  if (slug === "index") {
    title = "Wiki";
    hint = "Agger nasi, CLOSE, Draf III…";
    say = count(all.length, "note");
    rows = folders.map((folder) => {
      const own = all.filter((p) => folderOf(p.slug) === folder);
      return (
        <Row
          internal
          href={to(`${folder}/`)}
          hue={rowHue(folder)}
          name={groupName(folder)}
          sub={own
            .filter((p) => !MAP.test(p.slug!))
            .slice(0, 3)
            .map((p) => nameOf(p).name)
            .join(" · ")}
          n={own.length}
          unit="notes"
        />
      );
    });
  } else if (slug === "tags/index") {
    title = "Tags";
    hint = "Find a tag";
    const tags = new Map<string, number>();
    for (const p of all)
      for (const t of new Set(p.frontmatter?.tags))
        tags.set(t, (tags.get(t) ?? 0) + 1);
    say = count(tags.size, "tag");
    rows = [...tags]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([tag, n]) => (
        <Row href={to(`tags/${tag}`)} name={tag} n={n} unit="notes" />
      ));
  } else {
    const tag = slug.startsWith("tags/")
      ? slug.slice(5).replace(/\/index$/, "")
      : undefined;
    if (tag) title = tag;
    else
      map = all.find(
        (p) => p.slug!.startsWith(folderOf(slug)) && MAP.test(p.slug!),
      );
    const pages = all.filter((p) =>
      tag
        ? p.frontmatter?.tags?.includes(tag)
        : p.slug!.startsWith(slug.slice(0, -"index".length)),
    );
    say = `${count(pages.length, "note")}, most linked first`;
    rows = pages.map((page) => (
      <NoteRow {...props} page={page} n={from(page).length} />
    ));
  }

  return (
    <div class="note-list">
      <h1>{title}</h1>
      {map && (
        <p class="note-list-map">
          <a class="internal" href={to(map.slug!)}>
            {title} by topic
          </a>
        </p>
      )}
      <div class="finder">
        <input
          type="search"
          id="finder"
          aria-label={slug === "tags/index" ? "Find a tag" : "Find a note"}
          placeholder={hint}
          autocomplete="off"
          spellcheck={false}
        />
        <p>
          <span class="finder-say" role="status" data-say={say}>
            {say}
          </span>
          <button type="button" class="finder-all" data-search>
            Search inside the notes
          </button>
        </p>
      </div>
      <ul class="rows" id="rows">
        {rows}
      </ul>
      {slug === "index" && <ul class="rows" id="found" />}
    </div>
  );
};

/* Listeners sit on the document and read the page as it is now, so moving between pages in place
   adds none. On the home page the Finder reads the folder pages' own rows, fetched when it is first
   used; those hold each note's names and tags. */
NoteList.afterDOMLoaded = `
(function() {
  var MOST = 60, every = null, turn = 0;
  function $(id) { return document.getElementById(id); }
  function text(li) {
    var a = li.firstElementChild;
    return li.__find || (li.__find = (a.querySelector('.row-name').textContent + ' ' + (a.dataset.find || '')).toLowerCase());
  }
  function everyNote() {
    return every || (every = Promise.all([].map.call(document.querySelectorAll('#rows a'), function(link) {
      return fetch(link.href).then(function(r) {
        if (!r.ok) throw new Error(r.status);
        return r.text();
      }).then(function(html) {
        var rows = new DOMParser().parseFromString(html, 'text/html').querySelectorAll('#rows > li');
        return [].map.call(rows, function(li) {
          var a = li.firstElementChild;
          a.setAttribute('href', new URL(a.getAttribute('href'), link.href).href);
          return document.importNode(li, true);
        });
      });
    })).then(function(lists) {
      return [].concat.apply([], lists).sort(function(a, b) {
        return parseInt(b.querySelector('.row-n').textContent, 10) - parseInt(a.querySelector('.row-n').textContent, 10);
      });
    }).catch(function(e) { every = null; throw e; }));
  }
  function find() {
    var input = $('finder'), rows = $('rows'), found = $('found'), my = ++turn;
    if (!input) return;
    var q = input.value.trim(), words = q.toLowerCase().split(/\\s+/).filter(Boolean);
    var say = document.querySelector('.finder-say');
    function hit(li) { return words.every(function(w) { return text(li).indexOf(w) !== -1; }); }
    function tell(n, more) {
      say.textContent = !q ? say.dataset.say : !n ? 'No name matches \\u201c' + q + '\\u201d. Search inside the notes instead.' :
        n + (n === 1 ? ' match' : ' matches') + (more ? ', the ' + MOST + ' closest shown' : '');
    }
    var seen = 0;
    [].forEach.call(rows.children, function(li) {
      li.hidden = found ? !!q : !hit(li);
      if (!li.hidden) seen++;
    });
    if (!found) return tell(seen);
    $('syllabus').hidden = !!q;
    if (!q) { found.replaceChildren(); return tell(0); }
    everyNote().then(function(all) {
      if (my !== turn) return;
      // short names that hold every word come first, then the most linked
      function named(li) { var n = li.querySelector('.row-name').firstChild.textContent.toLowerCase(); return words.every(function(w) { return n.indexOf(w) !== -1; }); }
      var hits = all.filter(hit);
      hits = hits.filter(named).concat(hits.filter(function(li) { return !named(li); }));
      found.replaceChildren.apply(found, hits.slice(0, MOST));
      tell(hits.length, hits.length > MOST);
    }, function() {
      if (my !== turn) return;
      [].forEach.call(rows.children, function(li) { li.hidden = false; });
      say.textContent = 'The list of notes did not load. Choose a subspecialty, or try again.';
    });
  }
  function open() {
    var input = $('finder');
    if (!input) return;
    // keeps words typed before this script loaded
    input.value = new URLSearchParams(location.search).get('q') || input.value;
    // a search hit on the home page is inside its closed syllabus
    if ($('syllabus') && sessionStorage.getItem('search-term')) $('syllabus').open = true;
    find();
  }

  document.addEventListener('focusin', function(e) {
    if (e.target.id === 'finder' && $('found')) everyNote().catch(function() {});
  });
  document.addEventListener('input', function(e) {
    if (e.target.id !== 'finder') return;
    // the address keeps the words, so Back from a note returns to the same list
    var q = e.target.value.trim();
    history.replaceState(history.state, '', location.pathname + (q ? '?q=' + encodeURIComponent(q) : ''));
    find();
  });
  document.addEventListener('keydown', function(e) {
    if (e.target.id !== 'finder' || e.key !== 'Enter' || e.isComposing) return;
    var first = document.querySelector('.note-list li:not([hidden]) > a');
    if (first) first.focus();
  });
  document.addEventListener('nav', open);
  open();
})();
`;

// Rendered by ReadingFrame; registered so the script is bundled.
componentRegistry.register(
  "note-list",
  () => NoteList,
  "quartz/components/NoteList.tsx",
);

export default NoteList;
