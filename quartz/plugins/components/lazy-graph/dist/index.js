// lazy-graph.tsx
import { Graph } from "@quartz-community/graph";
import { jsx, jsxs } from "preact/jsx-runtime";
var buildAfterDOMLoaded = (graphScript) => `
(function () {
  if (window.__skLazyGraphInit) return;
  window.__skLazyGraphInit = true;
  var GRAPH_SCRIPT = ${JSON.stringify(graphScript)};
  // Quartz stores the page slug on <body data-slug>; the graph script expects exactly that
  function currentSlug() {
    return document.body.dataset.slug;
  }
  document.addEventListener("click", function (ev) {
    var target = ev.target;
    var btn = target && target.closest ? target.closest(".lazy-graph-toggle") : null;
    if (!btn) return;
    var wrap = btn.closest(".lazy-graph");
    var panel = wrap ? wrap.querySelector(".lazy-graph-panel") : null;
    if (!panel) return;
    var open = panel.hidden;
    panel.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    if (!open) return;
    if (!window.__skLazyGraphLoaded) {
      window.__skLazyGraphLoaded = true;
      // Indirect eval runs @quartz-community/graph's afterDOMLoaded IIFE once on first click
      (0, eval)(GRAPH_SCRIPT);
      document.dispatchEvent(new CustomEvent("nav", { detail: { url: currentSlug() } }));
    } else {
      var canvas = panel.querySelector("canvas");
      if (!canvas || canvas.width === 0) {
        document.dispatchEvent(new CustomEvent("render", { detail: { url: currentSlug() } }));
      }
    }
  });
})();
`;
var LazyGraph = (userOpts) => {
  const InnerGraph = Graph(userOpts);
  const panelId = "lazy-graph-panel";
  const Component = (props) => {
    const cls = props.displayClass ? `${props.displayClass} lazy-graph` : "lazy-graph";
    return /* @__PURE__ */ jsxs("div", { class: cls, children: [
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          class: "lazy-graph-toggle",
          "aria-expanded": "false",
          "aria-controls": panelId,
          children: "Graph view"
        }
      ),
      /* @__PURE__ */ jsx("div", { id: panelId, class: "lazy-graph-panel", hidden: true, children: /* @__PURE__ */ jsx(InnerGraph, { ...props }) })
    ] });
  };
  Component.css = InnerGraph.css;
  Component.afterDOMLoaded = buildAfterDOMLoaded(InnerGraph.afterDOMLoaded ?? "");
  return Component;
};
var lazy_graph_default = LazyGraph;
export {
  LazyGraph,
  lazy_graph_default as default
};
