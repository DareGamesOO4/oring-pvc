import { hydrate } from "preact";
import { Site } from "./site";
hydrate(
  <Site {...JSON.parse(document.getElementById("props").textContent)} />,
  document.getElementById("root"),
);
