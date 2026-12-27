import type {
  QuartzComponent,
  QuartzComponentConstructor,
  QuartzComponentProps,
} from "../../../components/types";
// @ts-ignore: esbuild inlines it as text
import script from "./graph.inline.js";

/* The window itself opens from any [data-graph] button: this one, and the top bar's (SiteTopbar.tsx). */
export const LazyGraph: QuartzComponentConstructor = () => {
  const Component: QuartzComponent = (props: QuartzComponentProps) => (
    <div
      class={
        props.displayClass ? `${props.displayClass} lazy-graph` : "lazy-graph"
      }
    >
      <button
        type="button"
        class="lazy-graph-toggle"
        aria-haspopup="dialog"
        data-graph
      >
        See this note in the graph
      </button>
    </div>
  );
  Component.afterDOMLoaded = script;
  return Component;
};

export default LazyGraph;
