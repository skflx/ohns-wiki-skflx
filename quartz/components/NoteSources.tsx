import { QuartzComponent, QuartzComponentProps } from "./types"
import { componentRegistry } from "./registry"
import { QUIZ, identifiers, resolveSource } from "../plugins/transformers/citations"
import quizQuestions from "./quiz-questions.json"
import { Row, rowHue } from "./NoteRows"

// Under every note: its Quiz questions, then its sources in full. The script is the hover card for
// abbreviations and citations in the text (marked by plugins/transformers/acronyms.ts); it behaves
// as the Quiz's does: hover, focus or tap, Escape closes.
type Question = { m: string; module: string; q: string; stem: string }
const QUESTIONS = quizQuestions as Record<string, Question[]>

function linked(text: string) {
  const out = []
  let from = 0
  for (const { i, j, url } of identifiers(text)) {
    out.push(text.slice(from, i), <a href={url}>{text.slice(i, j)}</a>)
    from = j
  }
  return [...out, text.slice(from)]
}

export const NoteSources: QuartzComponent = ({ fileData }: QuartzComponentProps) => {
  const raw = fileData.frontmatter?.sources
  const byName = new Map<string, { url?: string; where: string[] }>()
  for (const s of Array.isArray(raw) ? raw : []) {
    const c = resolveSource(String(s))
    const entry = byName.get(c.name) ?? { url: c.url, where: [] }
    if (c.where && !entry.where.includes(c.where)) entry.where.push(c.where)
    byName.set(c.name, entry)
  }
  const questions = QUESTIONS[(fileData.relativePath ?? "").replace(/\.md$/, "")] ?? []
  if (!byName.size && !questions.length) return null
  return (
    <div class="note-refs">
      {questions.length > 0 && (
        <details class="after note-quiz">
          <summary class="after-head">
            Quiz questions <small>{questions.length}</small>
          </summary>
          <ul class="rows">
            {questions.map(({ m, module, q, stem }) => (
              <Row
                href={`${QUIZ}?m=${encodeURIComponent(m)}&q=${encodeURIComponent(q)}`}
                hue={rowHue(fileData.slug)}
                name={stem}
                sub={module}
              />
            ))}
          </ul>
        </details>
      )}
      {byName.size > 0 && (
        <section class="after note-sources" aria-labelledby="note-sources">
          <h2 class="after-head" id="note-sources">Sources</h2>
          <p class="note-refs-where">For the note as a whole. A claim with its own source names it in the text.</p>
          <ul>
            {[...byName].map(([name, { url, where }]) => (
              <li>
                {url ? <a href={url}>{name}</a> : linked(name)}
                {where.length > 0 && (
                  <span class="note-refs-where">
                    {url ? "" : "Found at: "}
                    {where.join("; ")}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}

NoteSources.afterDOMLoaded = `
(function() {
  var tip = document.createElement('div');
  tip.className = 'term-tip';
  tip.id = 'term-tip';
  tip.setAttribute('role', 'tooltip');
  tip.hidden = true;
  var on = null, pinned = false;

  function at(e) { return e.target && e.target.closest ? e.target.closest('.term-abbr, .note-cite') : null; }
  function line(cls, text) {
    var s = document.createElement('span');
    s.className = cls;
    s.textContent = text;
    return s;
  }
  function place() {
    if (!on) return;
    var r = on.getClientRects()[0] || on.getBoundingClientRect();
    var vw = document.documentElement.clientWidth, w = tip.offsetWidth, h = tip.offsetHeight;
    var top = r.bottom + 6;
    if (top + h > window.innerHeight - 8 && r.top - 6 - h > 8) top = r.top - 6 - h;
    tip.style.left = Math.max(16, Math.min(r.left + r.width / 2 - w / 2, vw - 16 - w)) + 'px';
    tip.style.top = top + 'px';
  }
  function show(el, pin) {
    if (el.title) { el.dataset.tip = el.title; el.removeAttribute('title'); }
    if (!el.dataset.tip) return;
    hide();
    on = el;
    pinned = pin;
    if (el.classList.contains('term-abbr')) {
      tip.replaceChildren(line('term-tip-key', el.textContent), document.createTextNode(' ' + el.dataset.tip));
    } else {
      tip.replaceChildren.apply(tip, el.dataset.tip.split('\\n').filter(Boolean).map(function(t) {
        return line(t.indexOf('Found at: ') === 0 ? 'term-tip-where' : 'term-tip-cite', t);
      }));
    }
    if (!tip.isConnected) document.body.appendChild(tip);
    tip.hidden = false;
    el.setAttribute('aria-describedby', 'term-tip');
    place();
  }
  function hide() {
    if (!on) return;
    on.removeAttribute('aria-describedby');
    on = null;
    pinned = false;
    tip.hidden = true;
  }
  function toggle(el) { if (el === on && pinned) hide(); else show(el, true); }

  document.addEventListener('mouseover', function(e) { var t = at(e); if (t && !pinned && t !== on) show(t, false); });
  document.addEventListener('mouseout', function(e) { var t = at(e); if (t && t === on && !pinned && !t.contains(e.relatedTarget)) hide(); });
  document.addEventListener('focusin', function(e) { var t = at(e); if (t && t !== on) show(t, false); });
  document.addEventListener('focusout', function(e) { if (on && at(e) === on && !pinned) hide(); });
  document.addEventListener('click', function(e) {
    var t = at(e);
    if (!t) { if (pinned) hide(); return; }
    if (!t.closest('.callout-title')) toggle(t); // there a tap opens the callout
  });
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') { hide(); return; }
    var t = at(e);
    if (t && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(t); }
  });
  window.addEventListener('scroll', place, { passive: true, capture: true });
  window.addEventListener('resize', place);
  document.addEventListener('nav', hide);
})();
`

// Rendered directly by ReadingFrame; registered so the script is bundled (see NoteFeedback.tsx).
componentRegistry.register("note-sources", () => NoteSources, "quartz/components/NoteSources.tsx")

export default NoteSources
