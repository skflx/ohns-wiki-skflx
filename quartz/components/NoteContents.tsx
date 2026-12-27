import { QuartzComponent, QuartzComponentProps } from "./types";
import { componentRegistry } from "./registry";
import { notesOf } from "./NoteRows";

/* A note's contents: a column on the left, or one line that opens on small screens. */
export const NoteContents: QuartzComponent = (props: QuartzComponentProps) => {
  const { fileData } = props;
  const items = (fileData.toc ?? []).map(({ slug, text }) => ({ slug, text }));
  if (([] as unknown[]).concat(fileData.frontmatter?.sources ?? []).length)
    items.push({ slug: "note-sources", text: "Sources" });
  if (notesOf(props).from(fileData).length)
    items.push({ slug: "linked-from", text: "Linked from" });
  if (items.length < 2) return null;
  return (
    <nav class="contents" aria-label="Contents">
      <details>
        <summary>Contents</summary>
        <ol>
          {items.map(({ slug, text }) => (
            <li>
              <a href={`#${slug}`}>{text}</a>
            </li>
          ))}
        </ol>
      </details>
    </nav>
  );
};

/* Marks the section being read, closes the small-screen list after a choice, and gives the
   recall questions a keyboard (Quartz opens them by click only). */
NoteContents.afterDOMLoaded = `
(function() {
  var due = 0;
  function mark() {
    due = 0;
    var links = [].slice.call(document.querySelectorAll('.contents a')), at = links[0];
    if (!at) return;
    var end = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
    links.forEach(function(a) {
      var head = document.getElementById(decodeURIComponent(a.hash.slice(1)));
      if (head && head.getBoundingClientRect().top < innerHeight * (end ? 1 : 0.35)) at = a;
    });
    links.forEach(function(a) {
      if (a === at) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  function soon() { due = due || requestAnimationFrame(mark); }
  function say(title) {
    title.setAttribute('aria-expanded', String(!title.parentElement.classList.contains('is-collapsed')));
  }
  function ready() {
    document.querySelectorAll('.callout.is-collapsible > .callout-title').forEach(function(title) {
      title.setAttribute('role', 'button');
      title.tabIndex = 0;
      say(title);
    });
    soon();
  }
  document.addEventListener('scroll', soon, { passive: true });
  window.addEventListener('resize', soon, { passive: true });
  document.addEventListener('click', function(e) {
    var title = e.target.closest('.callout.is-collapsible > .callout-title');
    if (title) say(title);
    var link = e.target.closest('.contents a');
    if (link) link.closest('details').open = false;
  });
  document.addEventListener('keydown', function(e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.callout.is-collapsible > .callout-title')) {
      e.preventDefault();
      e.target.click();
    }
  });
  document.addEventListener('nav', ready);
  ready();
})();
`;

// Rendered by ReadingFrame; registered so the script is bundled.
componentRegistry.register(
  "note-contents",
  () => NoteContents,
  "quartz/components/NoteContents.tsx",
);

export default NoteContents;
