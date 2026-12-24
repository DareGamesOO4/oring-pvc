import { useEffect, useRef, useState } from "preact/hooks";

// Oblique orthographic camera. Positive z is towards the room, y points down.
// The pieces are painted from the shutter (outside) to the handle (inside).
function draw(canvas, view) {
  const ctx = canvas.getContext("2d"),
    scale = canvas.width / 540;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0, 0, 540, 470);
  const { theta, open, shutter, cut } = view;
  const c = Math.cos(theta),
    s = Math.sin(theta);
  const point = ([x, y, z]) => [
    270 + x * c + z * s,
    236 + y * 0.978 + (z * c - x * s) * 0.19,
  ];
  const gradient = (x, y, u, v, ...colors) => {
    const g = ctx.createLinearGradient(x, y, u, v);
    colors.forEach((color, i) =>
      g.addColorStop(i / (colors.length - 1), color),
    );
    return g;
  };
  const line = (pts, fill, stroke, width = 0.65) => {
    ctx.beginPath();
    for (const p of pts) ctx.lineTo(...point(p));
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.lineWidth = width;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  };
  const metal = gradient(
    160,
    105,
    385,
    310,
    "#6e7883",
    "#e4e9ed",
    "#8895a1",
    "#edf3f8",
    "#626e7a",
  );
  const pvc = gradient(120, 80, 340, 390, "#ffffff", "#f2f4f6", "#e2e7ec");
  const glass = gradient(
    146,
    55,
    370,
    360,
    "#8db9cd70",
    "#deeff87b",
    "#e9f7ff85",
    "#bdd9e556",
    "#83aeba55",
  );
  const ink = "#29353e",
    edge = "#8e9ca9";
  // Draw a box in its own coordinate system. Only the visible side and top
  // are needed for the limited orbit of the model.
  function box(
    x,
    y,
    z,
    w,
    h,
    d,
    front = pvc,
    side = "#a5b1bc",
    top = "#fff",
    map = (p) => p,
    outline = "#66788c80",
  ) {
    const q = (i, j, k) => map([x + w * i, y + h * j, z + d * k]);
    const a = q(0, 0, 1),
      b = q(1, 0, 1),
      f = q(0, 1, 1),
      g = q(1, 1, 1);
    const k = point(a)[0] > point(q(0, 0, 0))[0] ? 0 : 1;
    line([q(k, 0, 0), q(k, 1, 0), q(k, 1, 1), q(k, 0, 1)], side, outline);
    line([a, q(0, 0, 0), q(1, 0, 0), b], top, outline);
    line([a, b, g, f], front, outline);
  }
  function surround(x, y, z, w, h, d, t, map) {
    box(
      x + t,
      y + t,
      z,
      w - 2 * t,
      h - 2 * t,
      d * 0.63,
      "#dce5ec0c",
      "#b4bac5",
      "#c1d0dc",
      map,
    );
    box(x + t, y, z, w - 2 * t, t, d, pvc, edge, "#fff", map);
    box(x + t, y + h - t, z, w - 2 * t, t, d, pvc, edge, "#fff", map);
    for (const X of [x, x + w - t])
      box(X, y, z, t, h, d, pvc, edge, "#fff", map);
    const face = z + d;
    for (const [inset, color, weight] of [
      [t - 2, "#fff", 2],
      [t, ink, 2.6],
      [2, "#fff", 1],
    ]) {
      const a = x + inset,
        b = y + inset,
        r = x + w - inset,
        v = y + h - inset;
      line(
        [
          [a, b, face],
          [r, b, face],
          [r, v, face],
          [a, v, face],
          [a, b, face],
        ].map(map),
        null,
        color,
        weight,
      );
    }
  }
  function glazing(x, y, w, h, z, map) {
    for (let i = 0; i < 3; i++) {
      const Z = z + i * 5;
      box(
        x,
        y,
        Z,
        w,
        h,
        1.6,
        i === 2 ? glass : "#b7daeb15",
        "#478395",
        "#abecff",
        map,
        "#3f697899",
      );
    }
    for (const a of [0, 10]) {
      const offset = a ? 5 : 0;
      line(
        [
          [x + w * 0.52 + a, y, z + 12],
          [x + w * 0.68 + offset, y, z + 12],
          [x, y + h * 0.78 + offset, z + 12],
          [x, y + h * 0.61 + a, z + 12],
        ].map(map),
        a ? "#ffffff30" : "#ffffff36",
      );
    }
  }
  function windowView() {
    // Roller shutter and two broad guide channels sit outside the glazing.
    const blindBottom = -92 + shutter * 260;
    for (let y = blindBottom; y > -154; y -= 12) {
      box(
        -175,
        Math.max(-165, y - 11),
        -34,
        350,
        11,
        6,
        gradient(75, 0, 465, 0, "#4b5f73", "#33475c", "#5c7184"),
        ink,
        "#b1c2cf",
      );
      line(
        [
          [-175, y - 10, -28],
          [175, y - 10, -28],
        ],
        null,
        "#a8bbc8",
        1.2,
      );
    }
    box(-176, blindBottom, -34, 352, 8, 8, ink, ink, edge);
    for (const x of [-201, 170]) {
      box(x, -155, -51, 31, 330, 40, "#697d8d", "#465464", "#8a98a8");
      box(x + 5, -155, -12, 20, 330, 4, "#344452", ink, edge);
    }
    surround(-184, -162, -10, 368, 338, 25, 17, (p) => p);
    box(-8, -145, -5, 16, 304, 23);
    glazing(9, -144, 157, 302, 2, (p) => p);
    box(-201, -209, -57, 402, 52, 79, pvc, "#8999a7", "#f9fdff");
    box(-201, -167, 22, 402, 3, 1, "#9aa8b4");
    box(-193, 176, -13, 386, 9, 48);
    const angle = -Math.max(0, (open - 0.23) / 0.77) * 0.91;
    const swing = ([x, y, z]) => [
      -171 + (x + 171) * Math.cos(angle) + (z - 20) * Math.sin(angle),
      y,
      20 - (x + 171) * Math.sin(angle) + (z - 20) * Math.cos(angle),
    ];
    glazing(-155, -131, 132, 275, 17, swing);
    surround(-172, -148, 13, 166, 309, 23, 17, swing);
    for (const y of [-130, 113])
      box(-175, y, 32, 8, 28, 10, metal, edge, "white", swing);
    for (const y of [-104, 2, 109])
      box(-7, y, 16, 4, 14, 10, metal, "#445461", edge, swing);
    box(-21, -13, 36, 12, 40, 5, metal, edge, "white", swing);
    box(-19, 0, 41, 8, 8, 15, metal, ink, "white", swing);
    const turn = (Math.min(1, open / 0.23) * Math.PI) / 2;
    const handle = ([x, y, z]) =>
      swing([
        -15 + x * Math.cos(turn) - y * Math.sin(turn),
        4 + x * Math.sin(turn) + y * Math.cos(turn),
        z,
      ]);
    box(-4, -4, 53, 8, 45, 8, metal, "#73818a", "#fff", handle);
  }
  function section() {
    // Cross-section is schematic, intentionally independent of a specific series.
    // Each chamber has a recessed back and internal walls; the widest one holds steel.
    box(-180, 148, -96, 360, 12, 190, "#cbd5df", "#6d7d8b");
    box(-180, 30, -96, 360, 124, 190, pvc, edge, "#fff");
    const widths = [42, 42, 98, 43, 43, 43];
    let x = -172;
    widths.forEach((w, i) => {
      const y = 39,
        z = 94,
        h = 100;
      line(
        [
          [x, y, z],
          [x + w, y, z],
          [x + w, y + h, z],
          [x, y + h, z],
        ],
        gradient(0, 218, 0, 391, "#132234", "#4d6073", "#8396a6"),
        edge,
      );
      const side = s > 0 ? x + w : x;
      line(
        [
          [side, y, z],
          [side - (s > 0 ? 10 : -10), y, z],
          [side - (s > 0 ? 10 : -10), y + h, z],
          [side, y + h, z],
        ],
        "#33485c",
      );
      line(
        [
          [x, y + h, z],
          [x + 6, y + h - 13, z],
          [x + w - 6, y + h - 13, z],
          [x + w, y + h, z],
        ],
        "#bccbd5",
      );
      if (i === 2) {
        const steel = [
          [x + 5, y + 6, z],
          [x + w - 5, y + 6, z],
          [x + w - 5, y + h - 5, z],
          [x + 5, y + h - 5, z],
          [x + 5, y + 6, z],
        ];
        line(steel, null, "#273645", 11);
        line(steel, null, metal, 8);
        line(
          [
            [x + 10, y + 11, z],
            [x + w - 10, y + 11, z],
            [x + w - 10, y + h - 10, z],
          ],
          null,
          "#eef5fb",
          1.4,
        );
      }
      x += w + 7;
    });
    // Three separate glass panes with spacers and three sealing lips.
    for (const X of [-88, -10, 68]) {
      box(
        X,
        -169,
        -88,
        12,
        177,
        150,
        glass,
        "#6f9eab",
        "#d4f9ff",
        undefined,
        "#3c8899",
      );
      box(X, -169, 62, 12, 177, 1, "#72aebd", "#568395", "#adfcff");
      line(
        [
          [X + 2, -167, 64],
          [X + 2, 7, 64],
        ],
        null,
        "#edffff",
        2,
      );
      if (X < 68)
        box(X + 12, -15, -87, 66, 24, 149, metal, "#63788e", "#d4dfe0");
    }
    box(-180, -31, -96, 74, 61, 190);
    box(95, -31, -96, 85, 61, 190);
    box(-106, 12, -96, 201, 18, 190, "#d8e0e8");
    for (const [x, dir] of [
      [-106, 1],
      [95, -1],
      [-9, 1],
    ]) {
      const y = x === -9 ? 12 : -31;
      box(x - 6, y - 6, -95, 12, 19, 189, ink, "#142231", "#536273");
      line(
        [
          [x, y - 5, 96],
          [x + dir * 13, y - 14, 96],
          [x + dir * 16, y - 12, 96],
          [x + dir * 8, y + 8, 96],
          [x, y + 8, 96],
        ],
        ink,
      );
    }
  }
  ctx.save();
  ctx.translate(270, 439);
  ctx.scale(1, 0.105);
  const shadow = ctx.createRadialGradient(0, 0, 0, 0, 0, 239);
  shadow.addColorStop(0, "#233b5755");
  shadow.addColorStop(1, "#233b5700");
  ctx.fillStyle = shadow;
  ctx.fillRect(-240, -240, 480, 480);
  ctx.restore();
  for (const [amount, render] of [
    [1 - cut, windowView],
    [cut, section],
  ]) {
    if (amount < 0.001) continue;
    ctx.save();
    ctx.globalAlpha = amount;
    ctx.translate(270, 236);
    ctx.scale(0.8 + 0.2 * amount, 0.8 + 0.2 * amount);
    ctx.translate(-270, -236);
    render();
    ctx.restore();
  }
}
export function WindowStudy({ t, motion }) {
  const node = useRef(),
    current = useRef({ theta: -0.7, open: 0, shutter: 0.42, cut: 0 }),
    drag = useRef(),
    firstView = useRef(true);
  const [mode, setMode] = useState("full"),
    [rotation, rotate] = useState(-24);
  useEffect(() => {
    const canvas = node.current;
    let frame;
    const from = current.current;
    const goal = {
      theta: (rotation * Math.PI) / 180,
      open: +(mode === "open"),
      shutter: +(mode === "blind"),
      cut: +(mode === "cut"),
    };
    const duration =
      !motion ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      drag.current
        ? 0
        : 950;
    let start;
    const tick = (now) => {
      const v = duration
        ? Math.min(1, Math.max(0, (now - start) / duration))
        : 1;
      const t = v * v * (3 - 2 * v);
      const next = {};
      for (const k in goal) next[k] = from[k] + (goal[k] - from[k]) * t;
      current.current = next;
      draw(canvas, next);
      if (v < 1) frame = requestAnimationFrame(tick);
    };
    const begin = () => {
      start = performance.now();
      tick(start);
    };
    // Introduce the window once as it comes into view. Direct interaction
    // interrupts the intro and continues from the last rendered position.
    let observer;
    if (firstView.current && duration && "IntersectionObserver" in window) {
      draw(canvas, from);
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry.isIntersecting) return;
          observer.disconnect();
          begin();
        },
        { threshold: 0.25 },
      );
      observer.observe(canvas);
    } else begin();
    firstView.current = false;
    return () => {
      observer?.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [mode, rotation, motion]);
  return (
    <section class="study">
      <div class="wrap">
        <div class="studyCopy">
          <h2>{t("focus")}</h2>
          <p>{t("windowIntro")}</p>
        </div>
        <div class="model">
          <canvas
            ref={node}
            width="1080"
            height="940"
            role="img"
            aria-label={t("focus") + " · " + t(mode)}
            onPointerDown={(e) => {
              drag.current = { x: e.clientX, r: rotation };
              e.currentTarget.setPointerCapture(e.pointerId);
            }}
            onLostPointerCapture={() => (drag.current = null)}
            onPointerMove={(e) => {
              if (drag.current)
                rotate(
                  Math.round(
                    Math.max(
                      mode === "open" ? -28 : -48,
                      Math.min(
                        48,
                        drag.current.r + (e.clientX - drag.current.x) * 0.5,
                      ),
                    ),
                  ),
                );
            }}
          />
          <label class="rotation">
            {t("rotate")}
            <input
              type="range"
              min={mode === "open" ? -28 : -48}
              max="48"
              value={rotation}
              onInput={(e) => rotate(+e.target.value)}
            />
          </label>
        </div>
        <div class="interact">
          <div class="choiceset">
            {["full", "open", "blind", "cut"].map((x) => (
              <button
                type="button"
                key={x}
                aria-pressed={mode === x}
                onClick={() => {
                  setMode(x);
                  rotate({ full: -24, open: 13, blind: 19, cut: -32 }[x]);
                }}
              >
                {t(x)}
              </button>
            ))}
          </div>
          <p aria-live="polite">{t(mode + "Info")}</p>
          <small>{t("sample")}</small>
        </div>
      </div>
    </section>
  );
}
