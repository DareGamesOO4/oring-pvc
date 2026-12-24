import { hydrate } from "preact";
import { Site } from "./site";

const props = JSON.parse(document.getElementById("props").textContent);
// Open the home page at its introduction, including old catalog bookmarks.
// Keep native history restoration when returning from a product or another tab.
if (
  !props.slug &&
  ["", "#ponuda", "#proizvodi"].includes(location.hash) &&
  performance.getEntriesByType("navigation")[0]?.type !== "back_forward"
) {
  if (location.hash)
    history.replaceState(
      history.state,
      "",
      location.pathname + location.search,
    );
  const restoration = history.scrollRestoration;
  history.scrollRestoration = "manual";
  const home = location.href;
  const startAtTop = () => {
    if (location.href === home)
      window.scrollTo({ top: 0, behavior: "instant" });
  };
  startAtTop();
  // Some browsers restore scroll after the first paint, just after pageshow.
  window.addEventListener(
    "pageshow",
    () => {
      requestAnimationFrame(() => {
        startAtTop();
        history.scrollRestoration = restoration;
      });
    },
    { once: true },
  );
}
hydrate(<Site {...props} />, document.getElementById("root"));
