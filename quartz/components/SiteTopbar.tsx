import {
  QuartzComponent,
  QuartzComponentConstructor,
  QuartzComponentProps,
} from "./types";

import { folderOf, groupName } from "./NoteRows";

/* The site's bar: the wordmark, where you are, then the tools. */
export const SiteTopbar: QuartzComponent = ({
  cfg,
  ctx,
  fileData,
}: QuartzComponentProps) => {
  // from the root, so the links also work on the 404 page
  const home = ctx.argv.serve
    ? "/"
    : `${new URL(`https://${cfg.baseUrl}`).pathname}/`;
  const slug = fileData.slug ?? "";
  const folder = slug.includes("/") ? folderOf(slug) : undefined;
  return (
    <header class="site-topbar">
      <a href="https://skflx.github.io/" class="site-wordmark">
        skflx<span class="wm-md">.MD</span>
      </a>
      <ol class="site-crumbs" aria-label="Where you are">
        <li>
          <a href={home} aria-current={slug === "index" ? "page" : undefined}>
            Wiki
          </a>
        </li>
        {folder && (
          <li>
            <a
              href={`${home}${folder}/`}
              aria-current={slug === `${folder}/index` ? "page" : undefined}
            >
              {groupName(folder)}
            </a>
          </li>
        )}
      </ol>
      <div class="site-topbar-actions">
        <button
          type="button"
          class="site-graph-btn"
          aria-label="Open the graph of the Wiki"
          title="Graph"
          aria-haspopup="dialog"
          data-graph
        >
          <svg
            viewBox="0 0 24 24"
            width="17"
            height="17"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            aria-hidden="true"
          >
            <path d="M7.5 7.5l3 3M13.5 10.5l3.5-3.5M13 14.5l2 3M9.8 13.5l-3.3 2.5"></path>
            <circle cx="6" cy="6" r="2"></circle>
            <circle cx="12" cy="12" r="2.5"></circle>
            <circle cx="18.5" cy="5.5" r="2"></circle>
            <circle cx="16" cy="19.5" r="2"></circle>
            <circle cx="5" cy="17.5" r="2"></circle>
          </svg>
        </button>
        <button
          type="button"
          class="site-search-btn"
          data-search
          title="Search the Wiki (Ctrl/⌘ K)"
        >
          Search
        </button>
        <button
          type="button"
          class="site-theme-toggle"
          id="sk-theme-toggle"
          aria-label="Toggle dark/light mode"
        >
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <circle
              cx="8"
              cy="8"
              r="6.5"
              fill="none"
              stroke="currentColor"
              stroke-width="1.25"
            />
            <path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor" />
          </svg>
        </button>
      </div>
    </header>
  );
};

SiteTopbar.beforeDOMLoaded = `
(function() {
  try {
    const theme = localStorage.getItem('sk_theme') || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', theme);
    document.documentElement.setAttribute('saved-theme', theme);
  } catch (e) { /* storage blocked: fallback gracefully */ }
})();
`;

SiteTopbar.afterDOMLoaded = `
(function() {
  function bindTopbar() {
    const toggle = document.getElementById('sk-theme-toggle');
    if (toggle && !toggle.__wired) {
      toggle.__wired = true;
      toggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', current);
        document.documentElement.setAttribute('saved-theme', current);
        try { localStorage.setItem('sk_theme', current); } catch (e) {}
        const ev = new CustomEvent('themechange', { detail: { theme: current } });
        document.dispatchEvent(ev);
        window.dispatchEvent(ev);
      });
    }
  }

  // Opens Quartz's search, with the Finder's words. Its index takes a few seconds to load on a
  // new page, and a click before then does nothing, so the button says so and tries again.
  let trying = 0;
  document.addEventListener('click', (e) => {
    const from = e.target.closest('[data-search]');
    if (!from || from.ariaBusy) return;
    const label = from.textContent, words = from.matches('.finder-all') ? document.getElementById('finder').value : '';
    let tries = 0;
    const stop = () => { clearInterval(trying); from.textContent = label; from.ariaBusy = null; };
    const open = () => {
      const box = document.querySelector('.search');
      if (!box || !from.isConnected) return stop();
      // moving between pages while the index loads can stop it for good; a reload starts it again
      if (++tries > 100) {
        stop();
        from.textContent = 'Reload';
        from.onclick = () => location.reload();
        return;
      }
      box.querySelector('.search-button').click();
      if (!box.querySelector('.search-container.active')) return;
      stop();
      const bar = box.querySelector('.search-bar');
      bar.value = words;
      if (words) bar.dispatchEvent(new Event('input', { bubbles: true }));
    };
    from.ariaBusy = 'true';
    from.textContent = 'Loading\u2026';
    trying = setInterval(open, 200);
    open();
    document.addEventListener('nav', stop, { once: true });
  });
  document.addEventListener('nav', bindTopbar);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindTopbar);
  } else {
    bindTopbar();
  }
})();
`;

import { componentRegistry } from "./registry";
export const SiteTopbarCtor: QuartzComponentConstructor = () => SiteTopbar;
componentRegistry.register(
  "site-topbar",
  SiteTopbarCtor,
  "quartz/components/SiteTopbar.tsx",
);
export default SiteTopbarCtor;
