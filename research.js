// Conjunction: persistent atoms, changing spatial relationships.
(() => {
  const root = document.getElementById("research"),
    layer = document.getElementById("research-chambers"),
    detail = document.getElementById("research-detail"),
    triangle = document.getElementById("research-triangle");
  const ns = "http://www.w3.org/2000/svg";
  const names = [
    "Substrates of Intelligence",
    "Philosophy of Soft Matter",
    "Material Cultures of Technology",
  ];
  const descriptions = window.RESEARCH_TEXT;
  const centers = [
    [170, 82],
    [87, 237],
    [253, 237],
  ];
  const compactCenters = [
    [59, 35],
    [176, 35],
    [293, 35],
  ];
  const shortScreen = matchMedia("(min-width:470px) and (max-height:540px)");
  const shortCenters = [
    [36, 40],
    [36, 126],
    [36, 212],
  ];
  const verticalCenters = [
    [85, 51],
    [85, 194],
    [85, 337],
  ];
  const verticalLayout = matchMedia("(min-width:581px), (min-width:470px) and (max-height:540px)");
  // Touch browsers can synthesize mouse events after a tap.
  const hoverDevice = matchMedia("(hover: hover) and (pointer: fine)");
  const canHover = () => verticalLayout.matches && hoverDevice.matches;
  const diagram = root.querySelector(".conjunction");
  const polar = (r, a) => [r * Math.cos(a), r * Math.sin(a)];
  const states = [
    [
      Array.from({ length: 12 }, (_, i) => polar(i < 6 ? 34 : 17, ((i % 6) * Math.PI) / 3)),
      Array.from({ length: 12 }, (_, i) => [((i % 4) - 1.5) * 19, (Math.floor(i / 4) - 1) * 24]),
    ],
    [
      Array.from({ length: 12 }, (_, i) => {
        const k = i % 6;
        return [(k - 2.5) * 13, (i < 6 ? -23 : 23) + 7 * Math.sin(k * 1.6)];
      }),
      Array.from({ length: 12 }, (_, i) => {
        const k = i % 6;
        return [(k - 2.5) * 13, (i < 6 ? -1 : 1) * (12 + 7 * Math.cos(k * 1.5))];
      }),
    ],
    [
      Array.from({ length: 12 }, (_, i) => polar(i < 6 ? 34 : 15, ((i % 6) * Math.PI) / 3 + Math.PI / 6)),
      Array.from({ length: 12 }, (_, i) =>
        polar(i < 6 ? 36 : 20, ((i % 6) * Math.PI) / 3 + (i < 6 ? 0 : Math.PI / 6)),
      ),
    ],
  ];
  function el(tag, attrs, parent) {
    let e = document.createElementNS(ns, tag);
    for (let k in attrs) e.setAttribute(k, attrs[k]);
    parent.append(e);
    return e;
  }
  let active = -1,
    hover = -1,
    frame = 0;
  const layout = root.querySelector(".research-layout");
  const close = root.querySelector(".research-close");
  const reading = root.querySelector(".research-reading");
  let contraction = 0;
  close.onclick = () => {
    const previous = active;
    choose(previous);
    chambers[previous].g.focus({ preventScroll: true });
  };
  const sealRing = (r, offset = -Math.PI / 2) =>
    Array.from({ length: 7 }, (_, i) => polar(r, offset + (i * 2 * Math.PI) / 7));
  states[2] = [
    [...sealRing(36), ...sealRing(17.5)],
    [...sealRing(33, -Math.PI / 2 + Math.PI / 7), ...sealRing(22.5, -Math.PI / 2 + (2 * Math.PI) / 7)],
  ];
  const sealEdges = (outer, inner, shift) =>
    new Set(
      Array.from({ length: 7 }, (_, i) => [
        [i, (i + outer) % 7],
        [7 + i, 7 + ((i + inner) % 7)],
        [i, 7 + ((i + shift) % 7)],
      ])
        .flat()
        .map(([a, b]) => `${Math.min(a, b)},${Math.max(a, b)}`),
    );
  const sealStart = sealEdges(2, 3, 0),
    sealEnd = sealEdges(1, 2, 1);
  let sealProgress = 0;
  const chambers = centers.map(([x, y], i) => {
    let g = el(
      "g",
      {
        transform: `translate(${x} ${y})`,
        class: "chamber",
        role: "button",
        tabindex: 0,
        "aria-label": names[i],
        "aria-pressed": "false",
        "aria-controls": "research-detail",
      },
      layer,
    );
    el("rect", { class: "hit-zone", x: -33, y: -36, width: 201, height: 72, fill: "transparent" }, g);
    let rim = el(
      "circle",
      { r: 51, fill: "#18171c", stroke: "#c4b4ff", "stroke-width": 0.85, class: "rim" },
      g,
    );

    let geometry = el("g", {}, g);
    geometry.append(rim);
    let bonds = [];
    for (let a = 0; a < states[i][0].length; a++)
      for (let b = a + 1; b < states[i][0].length; b++)
        bonds.push({ a, b, e: el("line", { stroke: "#c4b4ff", "stroke-width": 0.65 }, geometry) });
    let atoms = states[i][0].map(() =>
      el("circle", { r: 2.5, fill: "#18171c", stroke: "#c4b4ff", "stroke-width": 1 }, geometry),
    );
    let words = [
      ["Substrates of", "Intelligence"],
      ["Philosophy of", "Soft Matter"],
      ["Material Cultures", "of Technology"],
    ][i];
    words.forEach((s, j) => {
      let t = el(
        "text",
        {
          x: 0,
          y: 63 + j * 13,
          fill: "#dfdde5",
          "font-size": 11.5,
          "font-family": "IBM Plex Sans, sans-serif",
          "text-anchor": "middle",
        },
        g,
      );
      t.textContent = s;
    });
    let c = { g, geometry, rim, bonds, atoms, pos: states[i][0].map((p) => p.slice()), center: [x, y], i };
    g.onclick = (e) => choose(i, canHover() && e.pointerType === "mouse");
    g.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        choose(i);
      }
    };
    g.onpointerenter = (e) => {
      if (canHover() && e.pointerType === "mouse") {
        hover = i;
        animate();
      }
    };
    g.onpointerleave = () => {
      if (hover === i) {
        hover = -1;
        animate();
      }
    };
    return c;
  });
  function draw(c) {
    const side = shortScreen.matches ? contraction : 0;
    const phone = verticalLayout.matches ? 0 : contraction;
    const scale = 1 - 0.22 * contraction - 0.21 * side - 0.2 * phone;
    c.geometry.setAttribute("transform", `scale(${scale})`);
    c.g.querySelectorAll("text").forEach((label, j) => {
      const expanded = verticalLayout.matches ? contraction : 0;
      label.setAttribute("x", 102 * side);
      label.setAttribute(
        "y",
        63 -
          12 * contraction +
          8 * expanded -
          62 * side +
          2 * phone +
          j * (13 + 2 * expanded + 3 * side + 2 * phone),
      );
      label.setAttribute("font-size", 11.5 + 2 * side + 1.5 * expanded + 1 * phone);
    });
    c.g.setAttribute("transform", `translate(${c.center.join(" ")})`);
    c.atoms.forEach((e, i) => {
      e.setAttribute("cx", c.pos[i][0]);
      e.setAttribute("cy", c.pos[i][1]);
    });
    c.bonds.forEach(({ a, b, e }) => {
      let p = c.pos[a],
        q = c.pos[b],
        d = Math.hypot(p[0] - q[0], p[1] - q[1]);
      e.setAttribute("x1", p[0]);
      e.setAttribute("y1", p[1]);
      e.setAttribute("x2", q[0]);
      e.setAttribute("y2", q[1]);
      e.setAttribute(
        "opacity",
        c.i === 2
          ? 0.8 *
              ((sealStart.has(`${a},${b}`) ? 1 - sealProgress : 0) +
                (sealEnd.has(`${a},${b}`) ? sealProgress : 0))
          : c.i === 1
            ? Math.floor(a / 6) === Math.floor(b / 6) && b === a + 1
              ? 0.85
              : b === a + 6 && [1, 3, 4].includes(a)
                ? Math.max(0, Math.min(0.85, (39 - d) / 15))
                : 0
            : Math.max(0, Math.min(0.8, (34 - d) / 12)),
      );
    });
  }
  function render() {
    chambers.forEach(draw);
    const points = chambers.map((c) => c.center.join(" "));
    // Draw the open mobile row once, without a return stroke.
    const row = !verticalLayout.matches && contraction === 1;
    triangle.setAttribute("d", "M" + points.join("L") + (row ? "" : "Z"));
  }
  function showDetail() {
    chambers.forEach((c) => {
      c.g.setAttribute("aria-pressed", String(c.i === active));
      c.rim.setAttribute("stroke-width", c.i === active ? 1.6 : 0.85);
    });
    close.hidden = active < 0;
    layout.classList.toggle("has-selection", active >= 0);
    if (active >= 0) reading.hidden = false;
    detail.classList.remove("visible");
    if (active < 0) {
      if (!verticalLayout.matches) reading.hidden = true;
      return;
    }
    detail.replaceChildren();
    detail.setAttribute("aria-label", names[active]);
    descriptions[active].forEach((text) => {
      const p = document.createElement("p");
      formatNote(p, text);
      detail.append(p);
    });
    detail.hidden = false;
  }
  function choose(i, keepHover = false) {
    active = active === i ? -1 : i;
    hover = keepHover ? i : -1;
    detail.scrollTop = 0;
    readingPane.scrollTop = 0;
    if (innerWidth <= 580 && verticalLayout.matches) window.scrollTo({ top: 0, behavior: "instant" });
    showDetail();
    animate();
  }
  function animate() {
    cancelAnimationFrame(frame);
    if (!canHover()) hover = -1;
    const start = performance.now(),
      sealFrom = sealProgress,
      from = chambers.map((c) => c.pos.map((p) => p.slice())),
      orig = chambers.map((c) => c.center.slice());
    const fromContraction = contraction,
      toContraction = active < 0 ? 0 : 1;
    const vertical = verticalLayout.matches;
    const base =
      active < 0 ? centers : shortScreen.matches ? shortCenters : vertical ? verticalCenters : compactCenters;
    const targetCenters = base.map((p, i) =>
      hover < 0
        ? p.slice()
        : [p[0] + (i === hover ? 0 : (p[0] - base[hover][0]) * 0.045), p[1] + (i === hover ? -5 : 3)],
    );
    const lerp = (a, b, t) => a + (b - a) * t;
    function tick(now) {
      const t = motion.matches ? 1 : Math.min(1, (now - start) / 1350),
        s = t * t * (3 - 2 * t);
      contraction = lerp(fromContraction, toContraction, s);
      layout.style.setProperty("--contraction", contraction);
      diagram.setAttribute(
        "viewBox",
        `0 0 ${lerp(340, shortScreen.matches ? 205 : vertical ? 170 : 352, contraction)} ${lerp(320, shortScreen.matches ? 252 : vertical ? 424 : 114, contraction)}`,
      );
      const closedWidth = Math.min(590, innerHeight * 0.62);
      diagram.style.maxWidth = `${lerp(closedWidth, shortScreen.matches ? 220 : vertical ? Math.min(210, Math.max(100, ((innerHeight - (innerHeight <= 420 ? 88 : 180)) * 170) / 424)) : 425, contraction)}px`;
      sealProgress = lerp(sealFrom, active === 2 ? 1 : 0, s);
      chambers.forEach((c, j) => {
        const target = states[j][j === active ? 1 : 0];
        const wobble = j === active ? Math.sin(Math.PI * t) * 5 : 0;
        const hoverOffset = (k, a) => (j === hover ? 3.8 * Math.sin(k * 1.7 + a * 2) : 0);
        c.pos = from[j].map((p, k) =>
          p.map((v, a) => lerp(v, target[k][a] + hoverOffset(k, a), s) + wobble * Math.sin(k * 1.7 + a * 2)),
        );
        if (j === 2) {
          c.pos = states[2][0].map((p, k) => {
            const u = sealProgress;
            const q =
              k < 7
                ? p.map((v, a) => lerp(v, states[2][1][k][a], u))
                : polar(17.5 + 5 * u, -Math.PI / 2 + ((k - 7 + u) * 2 * Math.PI) / 7);
            return q.map((v, a) => {
              const prevU = sealFrom;
              const prev =
                k < 7
                  ? p.map((w, b) => lerp(w, states[2][1][k][b], prevU))
                  : polar(17.5 + 5 * prevU, -Math.PI / 2 + ((k - 7 + prevU) * 2 * Math.PI) / 7);
              return (
                v + lerp(from[j][k][a] - prev[a], hoverOffset(k, a), s) + wobble * Math.sin(k * 1.7 + a * 2)
              );
            });
          });
        }
        c.center = orig[j].map((v, a) => lerp(v, targetCenters[j][a], s));
      });
      render();
      if (active >= 0 && contraction > 0.85) detail.classList.add("visible");
      if (active < 0 && contraction < 0.85) {
        detail.hidden = true;
        reading.hidden = true;
      }
      if (t < 1 && !root.hidden && !document.hidden) frame = requestAnimationFrame(tick);
    }
    frame = requestAnimationFrame(tick);
  }
  shortScreen.addEventListener("change", () => {
    if (!root.hidden) animate();
  });
  verticalLayout.addEventListener("change", () => {
    if (!root.hidden) animate();
  });
  window.addEventListener("hashchange", () => {
    cancelAnimationFrame(frame);
    hover = -1;
    if (!root.hidden) {
      if (mobile.matches && active >= 0) choose(active);
      else animate();
    }
  });
  // Press Escape to return focus to the selected sigil.
  root.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && active >= 0) {
      event.preventDefault();
      close.click();
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) cancelAnimationFrame(frame);
    else if (!root.hidden) animate();
  });
  showDetail();
  render();
  if (!root.hidden) animate();
})();
