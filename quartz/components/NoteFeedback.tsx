import { QuartzComponent, QuartzComponentProps } from "./types"
import { componentRegistry } from "./registry"

// "Suggest a fix" under every note: inline zero-login form posting to the
// skflx-feedback Cloudflare Worker (surface: "wiki"), with GitHub issue link fallback.
const REPO = "https://github.com/skflx/ohns-wiki-skflx"
const FEEDBACK_ENDPOINT = "https://skflx-feedback.skflx-feedback.workers.dev/feedback"

export const NoteFeedback: QuartzComponent = ({ fileData, cfg }: QuartzComponentProps) => {
  const slug = fileData.slug ?? ""
  const title = fileData.frontmatter?.title
  // Notes only: not the home page, tag listings or folder indexes
  if (!title || slug === "index" || slug.startsWith("tags/") || slug.endsWith("/index")) return null

  const noteUrl = `https://${cfg.baseUrl}/${slug}`
  const subspecialty = slug.split("/")[0]?.toLowerCase() ?? ""
  const issueTitle = `[note] ${title.length > 100 ? title.slice(0, 99) + "…" : title}`
  const params = new URLSearchParams({ template: "note-feedback.yml", title: issueTitle, note: noteUrl })
  return (
    <aside
      class="note-feedback"
      aria-label="Feedback on this note"
      data-slug={slug}
      data-title={title}
      data-url={noteUrl}
      data-subspecialty={subspecialty}
      data-endpoint={FEEDBACK_ENDPOINT}
    >
      <span class="note-feedback-label">Spot an error?</span>
      <button type="button" class="note-feedback-toggle" aria-expanded="false" hidden>
        Suggest a fix
      </button>
      <a class="note-feedback-link note-feedback-fallback" href={`${REPO}/issues/new?${params.toString()}`} rel="noopener">
        Suggest a correction
      </a>
      <span class="note-feedback-note">Opens a GitHub issue (free account) prefilled with this note.</span>
    </aside>
  )
}

NoteFeedback.afterDOMLoaded = `
(function() {
  var WHO_KEY = 'oksat:fb_who';
  var KINDS = [
    { id: 'error', label: 'Factual error' },
    { id: 'wording', label: 'Unclear wording' },
    { id: 'outdated', label: 'Outdated' },
    { id: 'suggestion', label: 'Suggestion' }
  ];

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function loadWho() {
    try { return localStorage.getItem(WHO_KEY) || ''; } catch (e) { return ''; }
  }
  function saveWho(v) {
    try {
      if (v) localStorage.setItem(WHO_KEY, v);
      else localStorage.removeItem(WHO_KEY);
    } catch (e) {}
  }

  function bindFeedback() {
    var bars = document.querySelectorAll('.note-feedback');
    bars.forEach(function(wrap) {
      if (wrap.__wired) return;
      wrap.__wired = true;

      var toggle = wrap.querySelector('.note-feedback-toggle');
      var fallback = wrap.querySelector('.note-feedback-fallback');
      var noteHint = wrap.querySelector('.note-feedback-note');
      if (!toggle) return;

      toggle.hidden = false;
      if (fallback) fallback.hidden = true;
      if (noteHint) noteHint.hidden = true;

      var panel = el('div', 'note-feedback-panel');
      panel.hidden = true;

      var selectedKind = 'error';
      var kindsGroup = el('div', 'note-feedback-kinds');
      kindsGroup.setAttribute('role', 'radiogroup');
      kindsGroup.setAttribute('aria-label', 'Feedback type');

      var kindBtns = KINDS.map(function(k) {
        var b = el('button', 'note-feedback-kind', k.label);
        b.type = 'button';
        b.setAttribute('role', 'radio');
        b.setAttribute('aria-checked', k.id === selectedKind ? 'true' : 'false');
        b.dataset.kind = k.id;
        b.addEventListener('click', function() { selectKind(k.id); });
        b.addEventListener('keydown', function(e) {
          var idx = KINDS.findIndex(function(x) { return x.id === k.id; });
          if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            var next = (idx + 1) % KINDS.length;
            selectKind(KINDS[next].id);
            kindBtns[next].focus();
          } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            var prev = (idx - 1 + KINDS.length) % KINDS.length;
            selectKind(KINDS[prev].id);
            kindBtns[prev].focus();
          }
        });
        kindsGroup.appendChild(b);
        return b;
      });

      function selectKind(id) {
        selectedKind = id;
        kindBtns.forEach(function(b) {
          b.setAttribute('aria-checked', b.dataset.kind === id ? 'true' : 'false');
        });
      }

      var msg = el('textarea', 'note-feedback-msg');
      msg.rows = 2;
      msg.maxLength = 2000;
      msg.placeholder = 'What should change? (cite a source if factual)…';

      var row = el('div', 'note-feedback-row');
      var src = el('input', 'note-feedback-src');
      src.type = 'text';
      src.placeholder = 'Source (optional)';

      var who = el('input', 'note-feedback-who');
      who.type = 'text';
      who.placeholder = 'Your name/initials (optional)';
      who.value = loadWho();

      var hp = el('input', 'note-feedback-hp');
      hp.type = 'text';
      hp.tabIndex = -1;
      hp.autocomplete = 'off';
      hp.setAttribute('aria-hidden', 'true');

      row.appendChild(src);
      row.appendChild(who);
      row.appendChild(hp);

      var actions = el('div', 'note-feedback-actions');
      var send = el('button', 'note-feedback-send', 'Send');
      send.type = 'button';
      var cancel = el('button', 'note-feedback-cancel', 'Cancel');
      cancel.type = 'button';
      var status = el('span', 'note-feedback-status');
      status.setAttribute('role', 'status');
      actions.appendChild(send);
      actions.appendChild(cancel);
      actions.appendChild(status);

      panel.appendChild(kindsGroup);
      panel.appendChild(msg);
      panel.appendChild(row);
      panel.appendChild(actions);
      wrap.appendChild(panel);

      function setOpen(open) {
        panel.hidden = !open;
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
        if (open) msg.focus();
      }

      toggle.addEventListener('click', function() { setOpen(panel.hidden); });
      cancel.addEventListener('click', function() { setOpen(false); });

      send.addEventListener('click', function() {
        var text = msg.value.trim();
        if (text.length < 3) {
          status.textContent = 'Please enter at least 3 characters.';
          msg.focus();
          return;
        }
        saveWho(who.value.trim());
        send.disabled = true;
        status.textContent = 'Sending…';

        var payload = {
          surface: 'wiki',
          slug: wrap.dataset.slug || '',
          title: wrap.dataset.title || '',
          url: wrap.dataset.url || window.location.href,
          subspecialty: wrap.dataset.subspecialty || '',
          kind: selectedKind,
          message: text,
          source: src.value.trim(),
          who: who.value.trim(),
          hp: hp.value
        };

        fetch(wrap.dataset.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload)
        }).then(function(res) {
          return res.json().catch(function() { return {}; }).then(function(data) {
            if (!res.ok || !data.ok) throw new Error(data.error || ('HTTP ' + res.status));
            msg.value = '';
            src.value = '';
            status.textContent = '';
            if (data.number && data.html_url) {
              status.appendChild(document.createTextNode('Filed '));
              var a = el('a', 'note-feedback-link', '#' + data.number);
              a.href = data.html_url;
              a.target = '_blank';
              a.rel = 'noopener';
              status.appendChild(a);
              status.appendChild(document.createTextNode(' — thanks!'));
            } else {
              status.textContent = 'Sent — thanks!';
            }
          });
        }).catch(function(err) {
          status.textContent = (err && err.message ? err.message : 'Failed to send') + ' ';
          if (fallback && fallback.href) {
            var a = el('a', 'note-feedback-link', 'Open GitHub issue instead');
            a.href = fallback.href;
            a.target = '_blank';
            a.rel = 'noopener';
            status.appendChild(a);
          }
        }).finally(function() {
          send.disabled = false;
        });
      });
    });
  }

  document.addEventListener('nav', bindFeedback);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindFeedback);
  } else {
    bindFeedback();
  }
})();
`

// Rendered directly by DefaultFrame (not via the layout), so register it or its
// afterDOMLoaded script is never bundled and the form never appears.
componentRegistry.register("note-feedback", () => NoteFeedback, "quartz/components/NoteFeedback.tsx")

export default NoteFeedback
