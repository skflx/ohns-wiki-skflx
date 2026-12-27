/* The Wiki's graph, drawn without libraries from Quartz's own content index (`fetchData`).
   "One note" puts one note in the middle: what links to it on the left, what it links to on the
   right, as readable titles. Choosing a title puts that note in the middle, so the graph is walked
   one step at a time. "Whole Wiki" is a map: a dot per note, bigger with more links, grouped by
   subspecialty; the most-linked notes are named first, and more names appear as you zoom in. */
(function () {
  if (window.__skGraph) return;
  window.__skGraph = true;

  /* Folder -> the site's subspecialty names and hues (js/quiz/manifest.js there). */
  const GROUPS = {
    otology: ["Otology", "#2F6E6A"],
    sinus: ["Rhinology", "#6E4A6B"],
    laryngology: ["Laryngology", "#C06A4A"],
    head_and_neck: ["Head & Neck", "#9A4B2E"],
    fprs: ["Facial Plastics", "#7A5A3A"],
    pediatrics: ["Pediatrics", "#7C7A3A"],
    trauma: ["Trauma", "#55606A"],
  };
  const KEYS = Object.keys(GROUPS);
  /* The curriculum notes link to nearly everything: they are maps themselves, so the map leaves them out. */
  const HUB = /knowledge-graph-provides-a/;

  let notes = null;
  let box = null;
  let stopMap = null;
  let ret = null;

  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const btn = (cls, text, fn) => {
    const b = el("button", cls, text);
    b.type = "button";
    b.addEventListener("click", fn);
    return b;
  };
  const isDark = () =>
    document.documentElement.getAttribute("saved-theme") === "dark";
  const hue = (g) => "var(--g-" + g + ")";
  const href = (slug) => (document.body.dataset.basepath || "") + "/" + slug;
  const cut = (s, n) =>
    s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n)) + "…";

  async function load() {
    if (notes) return notes;
    const raw = await fetchData;
    const index = raw.content || raw;
    const m = new Map();
    for (const slug of Object.keys(index)) {
      const g = slug.split("/")[0];
      if (GROUPS[g] && slug.split("/")[1] && slug.split("/")[1] !== "index")
        m.set(slug, {
          slug,
          g,
          title: index[slug].title,
          hub: HUB.test(slug),
          out: new Set(),
          in: new Set(),
        });
    }
    for (const n of m.values())
      for (const l of index[n.slug].links || []) {
        const t = m.get(l);
        if (t && t !== n) {
          n.out.add(t);
          t.in.add(n);
        }
      }
    for (const n of m.values()) n.all = new Set([...n.out, ...n.in]);
    if (m.size) notes = m; // an empty index means it failed to load: try again next time
    return m;
  }

  /* ---- One note ---- */
  function drawNote(stage, note, go) {
    const wrap = el(
      "div",
      "skg-note" +
        (Math.max(note.in.size, note.out.size) > 9 ? " is-long" : ""),
    );
    const lines = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    lines.setAttribute("aria-hidden", "true");
    const rows = [];
    const order = (a, b) =>
      a.hub - b.hub ||
      (b.g === note.g) - (a.g === note.g) ||
      KEYS.indexOf(a.g) - KEYS.indexOf(b.g) ||
      a.title.localeCompare(b.title);
    const column = (cls, head, list) => {
      const col = el("section", "skg-col " + cls);
      col.append(el("h3", "", head + " (" + list.length + ")"));
      list.sort(order).forEach((n) => {
        const b = btn("skg-row", n.title, () => go(n));
        b.style.setProperty("--h", hue(n.g));
        if (n.g !== note.g) b.append(el("small", "", GROUPS[n.g][0]));
        const mark = (on) => {
          wrap.classList.toggle("is-tracing", on);
          rows.forEach((r) =>
            r.b.classList.toggle(
              "is-near",
              on && (r.n === n || n.all.has(r.n)),
            ),
          );
          rows.forEach(
            (r) => r.path && r.path.classList.toggle("is-on", on && r.b === b),
          );
        };
        b.addEventListener(
          "pointerenter",
          (e) => e.pointerType === "mouse" && mark(true),
        );
        b.addEventListener("pointerleave", () => mark(false));
        b.addEventListener(
          "focus",
          () => b.matches(":focus-visible") && mark(true),
        );
        b.addEventListener("blur", () => mark(false));
        rows.push({ n, b, left: cls === "is-in" });
        col.append(b);
      });
      if (!list.length) col.append(el("p", "", "None"));
      return col;
    };
    const mid = el("div", "skg-mid");
    mid.style.setProperty("--h", hue(note.g));
    mid.append(el("small", "", GROUPS[note.g][0]), el("h2", "", note.title));
    if (note.slug === document.body.dataset.slug)
      mid.append(el("p", "", "You are reading this note"));
    else {
      const a = el("a", "skg-open", "Open note");
      a.href = href(note.slug);
      mid.append(a);
    }
    wrap.append(
      lines,
      column("is-in", "Links here", [...note.in]),
      mid,
      column("is-out", "Links to", [...note.out]),
    );
    stage.replaceChildren(wrap);

    const link = () => {
      const w = wrap.getBoundingClientRect();
      const m = mid.getBoundingClientRect();
      lines.setAttribute("width", w.width);
      lines.setAttribute("height", w.height);
      lines.replaceChildren();
      const stacked = getComputedStyle(wrap).display === "flex";
      rows.forEach((r) => {
        r.path = null;
        if (stacked) return;
        const b = r.b.getBoundingClientRect();
        const x1 = (r.left ? b.right : b.left) - w.left;
        const y1 = b.top + b.height / 2 - w.top;
        const x2 = (r.left ? m.left : m.right) - w.left;
        const y2 = m.top + m.height / 2 - w.top;
        const p = document.createElementNS(lines.namespaceURI, "path");
        const c = (x1 + x2) / 2;
        p.setAttribute("d", `M${x1},${y1}C${c},${y1} ${c},${y2} ${x2},${y2}`);
        p.style.stroke = hue(r.n.g);
        lines.append(p);
        r.path = p;
      });
    };
    link();
    const ro = new ResizeObserver(link);
    ro.observe(wrap);
    ro.observe(mid);
    // the middle card follows the scroll, and its lines with it
    stage.onscroll = link;
    return () => {
      ro.disconnect();
      stage.onscroll = null;
    };
  }

  /* ---- The whole Wiki ---- */
  let placed = null;
  function place(list, tall) {
    if (placed) return;
    const at = {};
    const R = tall ? [430, 760] : [820, 470];
    KEYS.forEach((k, i) => {
      const a = (i / KEYS.length) * Math.PI * 2 - Math.PI / 2;
      at[k] = { x: Math.cos(a) * R[0], y: Math.sin(a) * R[1], n: 0 };
    });
    list.forEach((n) => {
      const c = at[n.g];
      const i = c.n++;
      n.r = 2.5 + Math.sqrt(n.near.length) * 1.5;
      n.x = c.x + Math.cos(i * 2.4) * 15 * Math.sqrt(i);
      n.y = c.y + Math.sin(i * 2.4) * 15 * Math.sqrt(i);
      n.vx = n.vy = 0;
    });
    for (let step = 0; step < 140; step++) {
      const heat = 1 - step / 140;
      const grid = new Map();
      list.forEach((n) => {
        const k = Math.round(n.x / 48) + "," + Math.round(n.y / 48);
        (grid.get(k) || grid.set(k, []).get(k)).push(n);
      });
      list.forEach((n) => {
        n.vx += (at[n.g].x - n.x) * 0.004;
        n.vy += (at[n.g].y - n.y) * 0.004;
        n.near.forEach((m) => {
          const pull = m.g === n.g ? 0.003 : 0.0002;
          n.vx += (m.x - n.x) * pull;
          n.vy += (m.y - n.y) * pull;
        });
        const gx = Math.round(n.x / 48);
        const gy = Math.round(n.y / 48);
        for (let i = -1; i < 2; i++)
          for (let j = -1; j < 2; j++)
            (grid.get(gx + i + "," + (gy + j)) || []).forEach((m) => {
              if (m === n) return;
              const dx = n.x - m.x || 0.1;
              const dy = n.y - m.y || 0.1;
              const d = Math.hypot(dx, dy);
              const want = n.r + m.r + 15;
              if (d < want) {
                n.vx += (dx / d) * (want - d) * 0.35;
                n.vy += (dy / d) * (want - d) * 0.35;
              }
            });
      });
      list.forEach((n) => {
        n.x += n.vx * heat;
        n.y += n.vy * heat;
        n.vx *= 0.55;
        n.vy *= 0.55;
      });
    }
    KEYS.forEach((g) => {
      const own = list.filter((n) => n.g === g);
      at[g].top = own.map((n) => n.y - n.r).sort((a, b) => a - b)[2]; // past a stray or two
      at[g].x = own.reduce((t, n) => t + n.x, 0) / own.length;
    });
    placed = at;
  }

  function drawMap(stage, start, go) {
    const list = [...notes.values()].filter((n) => !n.hub);
    list.forEach((n) => (n.near = [...n.all].filter((m) => !m.hub)));
    list.sort((a, b) => b.near.length - a.near.length);
    place(list, stage.clientHeight > stage.clientWidth);

    const canvas = el("canvas");
    canvas.setAttribute("role", "img");
    canvas.setAttribute(
      "aria-label",
      "Map of all notes. Use the search box to reach a note by keyboard.",
    );
    const card = el("div", "skg-card");
    const only = new Set();
    const legend = el("div", "skg-legend");
    KEYS.forEach((k) => {
      const b = btn("", GROUPS[k][0], () => {
        only.has(k) ? only.delete(k) : only.add(k);
        b.setAttribute("aria-pressed", String(only.has(k)));
        draw();
      });
      b.style.setProperty("--h", hue(k));
      b.setAttribute("aria-pressed", "false");
      legend.append(b);
    });
    const zoomBox = el("div", "skg-zoom");
    zoomBox.append(
      btn("", "+", () => zoom(1.5)),
      btn("", "−", () => zoom(1 / 1.5)),
      btn("", "Fit", () => fit()),
    );
    zoomBox.children[0].setAttribute("aria-label", "Zoom in");
    zoomBox.children[1].setAttribute("aria-label", "Zoom out");
    stage.replaceChildren(canvas, legend, zoomBox, card);

    const ctx = canvas.getContext("2d");
    let W = 0;
    let H = 0;
    let k = 1;
    let ox = 0;
    let oy = 0;
    let hover = null;
    let picked = null;
    let fitK = 1;
    let moved = false;
    const X = (n) => n.x * k + ox;
    const Y = (n) => n.y * k + oy;
    const box = list.reduce(
      (b, n) => [
        Math.min(b[0], n.x),
        Math.min(b[1], n.y),
        Math.max(b[2], n.x),
        Math.max(b[3], n.y),
      ],
      [1e9, 1e9, -1e9, -1e9],
    );

    function fit() {
      moved = false;
      const pad = W < 700 ? 24 : 60;
      k = Math.min(
        (W - pad * 2) / (box[2] - box[0]),
        (H - pad * 2 - 60) / (box[3] - box[1]),
      );
      fitK = k;
      ox = W / 2 - ((box[0] + box[2]) / 2) * k;
      oy = H / 2 + 35 - ((box[1] + box[3]) / 2) * k;
      draw();
    }
    function zoom(f, x = W / 2, y = H / 2) {
      const next = Math.min(6, Math.max(0.2, k * f));
      ox = x - ((x - ox) * next) / k;
      oy = y - ((y - oy) * next) / k;
      k = next;
      moved = true;
      draw();
    }
    function draw() {
      const css = getComputedStyle(canvas);
      const c = (v) => css.getPropertyValue(v).trim();
      const ink = c("--dark");
      const paper = c("--light");
      const colors = {};
      KEYS.forEach((g) => (colors[g] = c("--g-" + g)));
      const focus = hover || picked;
      const near = focus && new Set(focus.near);
      const dim = (n) =>
        focus ? n !== focus && !near.has(n) : only.size > 0 && !only.has(n.g);
      ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
      ctx.clearRect(0, 0, W, H);

      ctx.lineWidth = 1;
      if (!focus) {
        KEYS.forEach((g) => {
          if (only.size && !only.has(g)) return;
          ctx.strokeStyle = colors[g];
          ctx.globalAlpha = isDark() ? 0.2 : 0.14;
          ctx.beginPath();
          list.forEach((n) => {
            if (n.g !== g) return;
            n.out.forEach((m) => {
              if (m.hub) return;
              ctx.moveTo(X(n), Y(n));
              ctx.lineTo(X(m), Y(m));
            });
          });
          ctx.stroke();
        });
      } else {
        ctx.globalAlpha = 0.75;
        ctx.lineWidth = 1.5;
        focus.near.forEach((m) => {
          ctx.strokeStyle = colors[m.g];
          ctx.beginPath();
          ctx.moveTo(X(focus), Y(focus));
          ctx.lineTo(X(m), Y(m));
          ctx.stroke();
        });
      }

      const size = Math.min(1.6, Math.max(0.35, k * 1.15));
      list.forEach((n) => {
        ctx.globalAlpha = dim(n) ? 0.16 : 1;
        ctx.fillStyle = colors[n.g];
        ctx.beginPath();
        ctx.arc(X(n), Y(n), n.r * size, 0, 7);
        ctx.fill();
        if (n === focus || (!focus && n === start)) {
          ctx.lineWidth = 2;
          ctx.strokeStyle = ink;
          ctx.stroke();
        }
      });
      ctx.globalAlpha = 1;

      /* Names: the middle of a group first, then notes by how linked they are, while there is room. */
      const taken = [];
      const write = (text, x, y, font, color, force) => {
        ctx.font = font;
        const w = ctx.measureText(text).width;
        if (force) x = Math.max(w / 2 + 10, Math.min(W - w / 2 - 10, x));
        const h = parseFloat(font.match(/([\d.]+)px/)[1]);
        const b = [x - w / 2 - 5, y - h, x + w / 2 + 5, y + 5];
        if (!force && (b[0] < 4 || b[2] > W - 4 || b[1] < 60 || b[3] > H - 4))
          return;
        if (
          !force &&
          taken.some(
            (t) => b[0] < t[2] && b[2] > t[0] && b[1] < t[3] && b[3] > t[1],
          )
        )
          return;
        taken.push(b);
        ctx.textAlign = "center";
        ctx.lineWidth = 4;
        ctx.lineJoin = "round";
        ctx.strokeStyle = paper;
        ctx.strokeText(text, x, y);
        ctx.fillStyle = color;
        ctx.fillText(text, x, y);
      };
      const face = css.fontFamily;
      if (focus)
        write(
          cut(focus.title, W < 700 ? 42 : 80),
          X(focus),
          Y(focus) - focus.r * size - 8,
          `600 14px ${face}`,
          ink,
          true,
        );
      else {
        KEYS.forEach((g) => {
          ctx.globalAlpha = only.size && !only.has(g) ? 0.3 : 1;
          write(
            GROUPS[g][0],
            placed[g].x * k + ox,
            placed[g].top * k + oy - 10,
            `600 ${W < 700 ? 14 : 18}px ${face}`,
            ink,
            k < fitK * 2,
          );
        });
        ctx.globalAlpha = 1;
        if (start && !start.hub)
          write(
            "You are here",
            X(start),
            Y(start) - start.r * size - 8,
            `600 13px ${face}`,
            ink,
            true,
          );
      }
      const room = focus
        ? 40
        : k < fitK * 1.4
          ? 0
          : Math.round(12 * (k / fitK) ** 2);
      let done = 0;
      for (const n of focus ? focus.near : list) {
        if (done >= room) break;
        if (dim(n)) continue;
        const before = taken.length;
        write(
          cut(n.title, k > 2.5 ? 60 : 38),
          X(n),
          Y(n) + n.r * size + 14,
          `500 12px ${face}`,
          ink,
        );
        done += taken.length > before;
      }
    }

    function showCard() {
      card.replaceChildren();
      card.hidden = !picked;
      if (!picked) return;
      const a = el("a", "skg-open", "Open note");
      a.href = href(picked.slug);
      const act = el("p");
      act.append(
        a,
        btn("skg-text", "Show its " + picked.all.size + " links", () =>
          go(picked),
        ),
      );
      card.style.setProperty("--h", hue(picked.g));
      card.append(
        el("small", "", GROUPS[picked.g][0]),
        el("h2", "", picked.title),
        act,
      );
    }
    const hit = (x, y, reach) => {
      let best = null;
      let bd = reach;
      list.forEach((n) => {
        const d = Math.hypot(X(n) - x, Y(n) - y) - n.r;
        if (d < bd) {
          bd = d;
          best = n;
        }
      });
      return best;
    };

    const fingers = new Map();
    let drag = 0;
    const pos = (e) => {
      const r = canvas.getBoundingClientRect();
      return [e.clientX - r.left, e.clientY - r.top];
    };
    canvas.addEventListener("pointerdown", (e) => {
      fingers.set(e.pointerId, pos(e));
      canvas.setPointerCapture(e.pointerId);
      drag = 0;
    });
    canvas.addEventListener("pointermove", (e) => {
      const [x, y] = pos(e);
      const was = fingers.get(e.pointerId);
      if (!was) {
        const h = e.pointerType === "mouse" ? hit(x, y, 6) : null;
        if (h !== hover) {
          hover = h;
          canvas.style.cursor = h ? "pointer" : "";
          draw();
        }
        return;
      }
      const other = [...fingers].find(([id]) => id !== e.pointerId);
      fingers.set(e.pointerId, [x, y]);
      drag += Math.hypot(x - was[0], y - was[1]);
      moved = true;
      if (other) {
        const o = other[1];
        const d0 = Math.hypot(was[0] - o[0], was[1] - o[1]);
        zoom(Math.hypot(x - o[0], y - o[1]) / (d0 || 1), o[0], o[1]);
      } else {
        ox += x - was[0];
        oy += y - was[1];
        draw();
      }
    });
    const up = (e) => {
      const p = fingers.get(e.pointerId);
      fingers.delete(e.pointerId);
      if (!p || e.type === "pointercancel" || drag > 6 || fingers.size) return;
      picked = hit(p[0], p[1], e.pointerType === "mouse" ? 6 : 16);
      hover = null;
      showCard();
      draw();
    };
    canvas.addEventListener("pointerup", up);
    canvas.addEventListener("pointercancel", up);
    canvas.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        zoom(Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0016)), ...pos(e));
      },
      { passive: false },
    );

    const ro = new ResizeObserver(() => {
      W = stage.clientWidth;
      H = stage.clientHeight;
      canvas.width = W * devicePixelRatio;
      canvas.height = H * devicePixelRatio;
      moved ? draw() : fit();
    });
    ro.observe(stage);
    showCard();
    document.addEventListener("themechange", draw);
    return () => {
      ro.disconnect();
      document.removeEventListener("themechange", draw);
    };
  }

  /* ---- The window ---- */
  function close() {
    if (!box) return;
    if (stopMap) stopMap();
    stopMap = null;
    box.remove();
    box = null;
    if (ret && ret.isConnected) ret.focus();
  }

  async function open(from) {
    close();
    ret = from;
    box = el("dialog", "skg");
    box.setAttribute("aria-label", "Graph of the Wiki");
    const stage = el("div", "skg-stage");
    stage.append(el("p", "skg-wait", "Loading the graph"));
    const trail = [];
    let here = null;

    const back = btn("skg-text", "Back", () => {
      here = trail.pop() || here;
      show("note");
    });
    const tabNote = btn("", "One note", () => show("note"));
    const tabMap = btn("", "Whole Wiki", () => show("map"));
    const tabs = el("div", "skg-tabs");
    tabs.append(tabNote, tabMap);
    const find = el("input");
    find.type = "search";
    find.placeholder = "Find a note";
    find.setAttribute("aria-label", "Find a note");
    const found = el("div", "skg-found");
    found.hidden = true;
    const search = el("div", "skg-find");
    search.append(find, found);
    const top = el("header");
    top.append(tabs, back, search, btn("skg-text", "Close", close));
    box.append(top, stage);
    document.body.append(box);
    box.addEventListener("close", close);
    // The diagrams' own Escape handler cancels the key for the whole page, so close here
    box.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      e.stopPropagation();
      close();
    });
    box.showModal();

    await load();
    if (!box || !box.contains(stage)) return;
    if (!notes) {
      stage.replaceChildren(
        el(
          "p",
          "skg-wait",
          "The list of notes did not load. Check your connection, then open the graph again.",
        ),
      );
      return;
    }
    here = notes.get(document.body.dataset.slug) || null;

    function go(n) {
      if (here && here !== n) trail.push(here);
      here = n;
      show("note");
    }
    function show(what) {
      if (stopMap) stopMap();
      if (what === "note" && !here) what = "map";
      tabNote.disabled = !here;
      tabNote.setAttribute("aria-pressed", String(what === "note"));
      tabMap.setAttribute("aria-pressed", String(what === "map"));
      back.hidden = what === "map" || !trail.length;
      stage.scrollTop = 0;
      stage.className = "skg-stage is-" + what;
      stopMap =
        what === "note" ? drawNote(stage, here, go) : drawMap(stage, here, go);
    }
    find.addEventListener("input", () => {
      const words = find.value.toLowerCase().split(/\s+/).filter(Boolean);
      const hits = words.length
        ? [...notes.values()]
            .filter((n) =>
              words.every((w) => n.title.toLowerCase().includes(w)),
            )
            .sort((a, b) => b.all.size - a.all.size)
        : [];
      found.hidden = !words.length;
      found.replaceChildren(
        ...hits.slice(0, 8).map((n) => {
          const b = btn("skg-row", n.title, () => {
            find.value = "";
            found.hidden = true;
            go(n);
          });
          b.style.setProperty("--h", hue(n.g));
          return b;
        }),
      );
      if (!hits.length)
        found.append(el("p", "", "No note has these words in its title."));
    });
    show("note");
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-graph]");
    if (b) open(b);
  });
  document.addEventListener("nav", () => {
    ret = null;
    close();
  });
})();
