// The C++ engine supplies all coordinates, values and legs. This file only
// lays out the occupied ordinal rows and attaches the interactions.
"use strict";
function createMountainView({ $, el, svg, icon, t }) {
  const root = document.documentElement;
  const view = $("mountScroll"),
    surface = $("mountain"),
    detail = $("cellDetail");
  const dialog = $("largeDiagram"),
    card = $("diagram");
  const anchor = document.createComment("omega-Y diagram");
  card.before(anchor);
  const superscript = (n) => String(n).replace(/[0-9]/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[+c]);
  const id = (x, r) => x + "-" + r;
  const truncate = (s) => (s.length <= 12 ? s : s.slice(0, 6) + "…" + s.slice(-4));
  let data = null,
    one = false,
    zoom = 1,
    pinned = null,
    focused = null,
    previous = null,
    drawing = null;
  let layoutWidth = 0,
    raw = false,
    centers = new Map(),
    rows = [],
    lookup = [],
    axis;
  const heightLabel = (row) => {
    if (one && (!row.length || row[0][0] === 0)) return String(1 + (row[0]?.[1] || 0));
    return (
      row
        .map(([power, k]) =>
          power === 0 ? String(k) : "ω" + (power === 1 ? "" : superscript(power)) + (k === 1 ? "" : "·" + k),
        )
        .join("+") || "0"
    );
  };
  const degree = (row) => (row.length ? row.at(-1)[0] : 0);
  const css = `
    .base { fill:var(--paper,#fff); }
    .axisRule { stroke:var(--line,#dbe2ee); }
    .marker { stroke:var(--ridge-rule,#9cbce4); stroke-width:1.05; }
    .guide { stroke:var(--ridge-grid,#e4eaf4); stroke-dasharray:1.5 5; }
    .leftLeg,.rightLeg { fill:none; stroke-linecap:round; stroke-linejoin:round; }
    .leftLeg { stroke:var(--ridge-left,#495fb5); stroke-width:1.8; }
    .rightLeg { stroke:var(--ridge-right,#7887a3); stroke-width:1.8; }
    .ridgeValue,.ridgeIndex,.ridgeAxis,.ridgeMult { text-anchor:middle; user-select:none; }
    .ridgeValue,.ridgeIndex,.ridgeMult { font-family:"IBM Plex Mono",Consolas,monospace; }
    .ridgeValue { fill:var(--ink,#19233c); }
    .ridgeIndex,.ridgeMult { fill:var(--muted,#5c6981); }
    .ridgeAxis { fill:var(--muted,#5c6981); font-family:"Cambria Math",Cambria,"Times New Roman",serif; }
    .ridgeCell { cursor:pointer; outline:none; }
    .ridgeCell .pad { fill:var(--paper,#fff); }
    .ridgeCell.bottom .pad { fill:var(--tint,#ebefff); stroke:var(--tone,#cdd7ff); }
    .ridgeCell.bottom text { font-weight:600; fill:var(--accent,#3453d8); }
    .ridgeCell.summit:not(.bottom) text { font-weight:600; fill:var(--ink,#19233c); }
    .ridgeCell:focus-visible .pad { stroke:var(--accent,#3453d8); stroke-width:2; }
    .ridgeCell.parent .pad { fill:var(--ridge-lbg,#e0ebff); }
    .ridgeCell.below .pad { fill:var(--ridge-rbg,#ccf6ed); }
    .ridgeCell.parent .ridgeValue { fill:var(--ridge-focus,#2342c8); }
    .ridgeCell.below .ridgeValue { fill:var(--ridge-vert,#067866); }
    .ridgeCell.selected .pad { fill:var(--button,#3453db); stroke:var(--button,#3453db); }
    .ridgeCell.selected text { fill:white; font-weight:600; }
    .ridgeAxis.active { fill:var(--accent,#3453d8); font-weight:bold; }
    .reading .branches { opacity:.25; }
    .reading .ridgeCell:not(.selected):not(.parent):not(.below) .ridgeValue { opacity:.6; }
    .emphasis .leftLeg,.emphasis .rightLeg {stroke-width:2.8;}
    .emphasis .leftLeg {stroke:var(--ridge-focus,#2342c8);}
    .emphasis .rightLeg {stroke:var(--ridge-vert,#067866);}
  `;
  function summary() {
    const n = data.columns.length,
      m = data.rows.length;
    $("mountainMeta").textContent = n + " " + t("column") + "  ·  " + m + " " + t("rowCount");
    const warnings = [];
    if (raw) warnings.push(t("inputOnly"));
    if (data.originalColumns > n)
      warnings.push(t("firstCols").replace("{n}", n).replace("{all}", data.originalColumns));
    if (data.moreRows) warnings.push(t("firstRows").replace("{n}", m));
    $("ridgeMessage").hidden = !warnings.length;
    $("ridgeMessage").textContent = warnings.join("  ·  ");
    $("rowBase").textContent = t("bottomRow") + " " + Number(one);
    $("rowBase").setAttribute("aria-pressed", one);
    $("zoomReset").textContent = Math.round(100 * zoom) + "%";
    $("zoomIn").disabled = zoom >= 2.5;
    $("zoomOut").disabled = zoom <= 0.5;
    $("enlarge").title = t(dialog.open ? "shrink" : "enlarge");
    $("enlarge").setAttribute("aria-label", $("enlarge").title);
    icon($("enlarge").querySelector("i"), dialog.open ? "shrink" : "expand");
  }

  function describe(cell) {
    detail.replaceChildren();
    if (!cell) {
      const what =
        view.scrollWidth > view.clientWidth + 1 || view.scrollHeight > view.clientHeight + 1
          ? "scrollMountain"
          : "selectCell";
      detail.append(icon(el("i"), "pointer"), el("span", t(what)));
      return;
    }
    const at = (p) => t("colAt").replace("#", p[0]) + " · " + t("rowAt").replace("#", rows[p[1]]);
    detail.append(el("strong", at([cell.col, cell.row])));
    if (!cell.left) {
      detail.append(el("span", t("baseDigit")), el("code", cell.value));
      return;
    }
    const get = (k) => centers.get(id(...k)).value;
    const math = el("span", undefined, "ridgeMath");
    math.append(
      el("code", get(cell.right), "verticalVal"),
      " − ",
      el("code", get(cell.left), "obliqueVal"),
      " = ",
      el("code", cell.value),
    );
    detail.append(
      math,
      el("span", t("leftLeg") + "  " + at(cell.left), "ridgeFrom"),
      el("span", t("rightLeg") + "  " + at(cell.right), "ridgeBelow"),
    );
  }

  function highlight(key) {
    if (!drawing) return;
    const cell = centers.get(key);
    if (previous) {
      previous.node.classList.remove("selected");
      previous.node.setAttribute("aria-pressed", "false");
      lookup[previous.row].classList.remove("active");
      if (previous.left) {
        centers.get(id(...previous.left)).node.classList.remove("parent");
        centers.get(id(...previous.right)).node.classList.remove("below");
      }
    }
    previous = cell || null;
    const extra = drawing.querySelector(".emphasis");
    extra.replaceChildren();
    drawing.classList.toggle("reading", !!cell?.left);
    if (cell) {
      cell.node.classList.add("selected");
      cell.node.setAttribute("aria-pressed", pinned === key);
      lookup[cell.row].classList.add("active");
      if (cell.left) {
        centers.get(id(...cell.left)).node.classList.add("parent");
        centers.get(id(...cell.right)).node.classList.add("below");
        for (const p of cell.legs) extra.append(p.cloneNode(false));
      }
    }
    describe(cell);
  }
  function select(key) {
    pinned = key === pinned ? null : key;
    highlight(pinned);
  }

  function addNode(parent, cell, size, stepY) {
    const { col, row, value, x, y } = cell;
    const key = id(col, row);
    const isBase = row === 0;
    const label = truncate(value);
    const w = Math.min(cell.width - 3, Math.max(size + 4, (label.length * 0.615 + 0.54) * size));
    const h = Math.min(stepY - 5, size + (isBase ? 10 : 6));
    const title = t("colAt").replace("#", col) + ", " + t("rowAt").replace("#", rows[row]) + " · " + value;
    const group = svg("g", {
      transform: "translate(" + x + " " + y + ")",
      class: "ridgeCell" + (isBase ? " bottom" : "") + (value === "1" ? " summit" : ""),
      tabindex: key === focused ? 0 : -1,
      role: "button",
      "aria-label": title,
      "data-cell": key,
      "aria-pressed": false,
    });
    group.append(
      svg("title", {}, title),
      svg("rect", {
        x: -cell.width / 2 + 1,
        y: -stepY / 2 + 1,
        width: cell.width - 2,
        height: stepY - 2,
        fill: "transparent",
      }),
      svg("rect", { x: -w / 2, y: -h / 2, width: w, height: h, rx: isBase ? 6 : 4, class: "pad" }),
      svg("text", { class: "ridgeValue", y: size * 0.34, "font-size": size }, label),
    );
    // Scrolling a focused cell into view can dispatch pointerenter on
    // another cell under a stationary mouse. Keyboard focus and a pinned
    // selection take priority over that incidental hover.
    const mayPreview = (e) =>
      e.pointerType === "mouse" &&
      pinned === null &&
      !(surface.contains(document.activeElement) && document.activeElement.matches(":focus-visible"));
    group.addEventListener("pointerenter", (e) => {
      if (mayPreview(e)) highlight(key);
    });
    group.addEventListener("pointerleave", (e) => {
      if (mayPreview(e)) highlight(null);
    });
    group.addEventListener("click", () => select(key));
    group.addEventListener("focus", () => {
      centers.get(focused)?.node?.setAttribute("tabindex", -1);
      focused = key;
      group.setAttribute("tabindex", 0);
      highlight(key);
    });
    group.addEventListener("blur", () => highlight(pinned));
    group.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        select(key);
        return;
      }
      if (e.key === "Escape" && pinned) {
        e.preventDefault();
        pinned = null;
        highlight(null);
        return;
      }
      if (!["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.key)) return;
      e.preventDefault();
      let next;
      if (e.key === "ArrowUp" || e.key === "ArrowDown") {
        const c = data.columns[col][cell.index + (e.key === "ArrowUp" ? 1 : -1)];
        if (c) next = centers.get(id(col, c.row));
      } else {
        const p = col + (e.key === "ArrowLeft" ? -1 : 1);
        if (!data.columns[p]) return;
        const c = data.columns[p].reduce((a, b) => (Math.abs(b.row - row) < Math.abs(a.row - row) ? b : a));
        next = centers.get(id(p, c.row));
      }
      if (next) {
        if (pinned !== null) pinned = id(next.col, next.row);
        next.node.focus({ preventScroll: true });
        // Only pan if the destination would be outside the visible plot
        // or behind the sticky ordinal labels.
        next.node.scrollIntoView({ block: "nearest", inline: "nearest" });
        const edge = axis.getBoundingClientRect().right;
        const left = next.node.getBoundingClientRect().left;
        if (left < edge) view.scrollLeft -= edge - left + 2;
      }
    });
    cell.node = group;
    parent.append(group);
  }

  function draw(reset = false) {
    if (!data || $("mountainView").hidden || !view.clientWidth) return;
    layoutWidth = view.clientWidth;
    const oldX = (view.scrollLeft + view.clientWidth / 2) / Math.max(1, view.scrollWidth);
    const oldY = (view.scrollTop + view.clientHeight / 2) / Math.max(1, view.scrollHeight);
    summary();
    rows = data.rows.map(heightLabel);
    const colCount = data.columns.length;
    const narrow = layoutWidth < 610;
    const tiny = narrow && colCount >= 12;
    const font = tiny ? 11 : narrow ? 13 : 15;
    const unit = tiny ? 32 : narrow ? 37 : 43;
    const axisFont = narrow ? 13 : 15;
    const axisWidth = Math.max(
      narrow ? 41 : 63,
      ...rows.map((s) => Math.ceil(s.length * axisFont * 0.57) + 19),
    );
    const margin = narrow ? 6 : 18;
    const natural = data.columns.map((c) => {
      const digits = truncate(c[0].value).length;
      return Math.ceil(Math.max(tiny ? 18 : narrow ? 32 : 43, font * 0.62 * digits + (tiny ? 6 : 14)));
    });
    const available = layoutWidth - 2 * margin - axisWidth;
    const spare = Math.max(0, available - natural.reduce((a, b) => a + b, 0)) / colCount;
    const widths = natural.map((v) => Math.max(v, Math.min(v + spare, narrow ? 88 : 126)));
    const width = Math.ceil(widths.reduce((a, b) => a + b, 0) + 2 * margin + axisWidth);
    const cx = [];
    let x = margin + axisWidth;
    for (const w of widths) {
      cx.push(x + w / 2);
      x += w;
    }
    const y = [0];
    for (let i = 1; i < rows.length; i++) {
      const d = degree(data.rows[i]);
      y.push(y.at(-1) + unit + (d ? Math.min(17, 5 + d * 3) : 0));
    }
    const top = narrow ? 20 : 25;
    const height = y.at(-1) + top + (narrow ? 49 : 57);
    const cy = y.map((r) => y.at(-1) - r + top);
    drawing = svg("svg", {
      xmlns: "http://www.w3.org/2000/svg",
      viewBox: "0 0 " + width + " " + height,
      width: Math.round(width * zoom),
      height: Math.round(height * zoom),
      role: "group",
      "aria-label": t("mountain"),
    });
    drawing.append(
      svg("title", {}, t("mountain")),
      svg("style", {}, css),
      svg("rect", { class: "base", width, height }),
    );
    const grid = svg("g", { "aria-hidden": "true" }),
      legs = svg("g", { class: "branches", "aria-hidden": "true" });
    const nodes = svg("g", { class: "mountCells" });
    axis = svg("g", { class: "mountAxis", "aria-hidden": "true" });
    axis.append(
      svg("rect", { class: "base", x: 0, y: 0, width: axisWidth, height }),
      svg("path", { d: "M " + axisWidth + " 0V" + height, class: "axisRule" }),
    );
    lookup = [];
    for (let i = 0; i < rows.length; ++i) {
      const d = degree(data.rows[i]);
      const tag = svg(
        "text",
        { class: "ridgeAxis", x: axisWidth / 2, y: cy[i] + axisFont * 0.34, "font-size": axisFont },
        rows[i],
      );
      lookup.push(tag);
      axis.append(tag);
      if (!i || !d) continue;
      // Every non-successor boundary is r -> r + omega^d. Draw d
      // separator strokes for small d, annotate large multiplicities.
      const lines = d > 5 ? 1 : d;
      const middle = (cy[i] + cy[i - 1]) / 2;
      const band = svg("g", { "data-degree": d, class: "ridgeBand" });
      for (let j = 0; j < lines; ++j)
        band.append(
          svg("line", {
            x1: axisWidth + 1,
            x2: width - margin / 2,
            y1: middle + (j - (lines - 1) / 2) * 3,
            y2: middle + (j - (lines - 1) / 2) * 3,
            class: "marker",
          }),
        );
      if (d > 5)
        axis.append(
          svg("text", { x: axisWidth / 2, y: middle + 3, class: "ridgeMult", "font-size": 10 }, "×" + d),
        );
      grid.append(band);
    }
    axis.append(
      svg(
        "text",
        { x: axisWidth / 2, y: height - 11, class: "ridgeIndex", "font-size": 11 },
        t("columnIndex"),
      ),
    );
    centers = new Map();
    previous = null;
    for (let j = 0; j < colCount; ++j) {
      grid.append(svg("line", { class: "guide", x1: cx[j], x2: cx[j], y1: top, y2: cy[0] + 7 }));
      grid.append(
        svg("text", { x: cx[j], y: height - 11, class: "ridgeIndex", "font-size": tiny ? 10 : 12 }, j),
      );
      data.columns[j].forEach((n, index) => {
        centers.set(id(j, n.row), { ...n, col: j, x: cx[j], y: cy[n.row], index, width: widths[j] });
      });
    }
    if (!centers.has(focused)) focused = "0-0";
    // Rise to the previous occupied row on the left, then lean toward
    // the upper value. Right legs always stay in their own column.
    for (const cell of centers.values()) {
      if (!cell.left) continue;
      const p = centers.get(id(...cell.left)),
        q = centers.get(id(...cell.right));
      // Put both upper endpoints on the same vertex below the number.
      // The oblique segment stays entirely in the empty space between
      // adjacent displayed rows, even if it crosses many columns.
      const gap = font * 0.5 + 3.3;
      const above = (n) => n.y - (n.row ? gap : font * 0.5 + 6.5);
      const apex = cell.y + gap;
      const knee = Math.min(above(p), cy[cell.row - 1] - gap);
      const left = svg("path", {
        d: "M " + p.x + " " + above(p) + " V " + knee + " L " + cell.x + " " + apex,
        class: "leftLeg",
      });
      const right = svg("path", { d: "M " + q.x + " " + above(q) + " V " + apex, class: "rightLeg" });
      cell.legs = [right, left];
      legs.append(right, left);
    }
    for (const cell of centers.values()) addNode(nodes, cell, font, unit);
    drawing.append(grid, legs, svg("g", { class: "emphasis", "aria-hidden": "true" }), nodes, axis);
    surface.replaceChildren(drawing);
    view.scrollLeft = reset ? 0 : oldX * view.scrollWidth - view.clientWidth / 2;
    view.scrollTop = reset ? view.scrollHeight : oldY * view.scrollHeight - view.clientHeight / 2;
    pinAxis();
    highlight(pinned);
  }
  function pinAxis() {
    if (axis) axis.setAttribute("transform", "translate(" + view.scrollLeft / zoom + " 0)");
  }
  view.addEventListener("scroll", pinAxis, { passive: true });
  view.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && pinned) {
      e.preventDefault();
      pinned = null;
      highlight(null);
    }
  });
  $("zoomIn").onclick = () => {
    zoom = Math.min(2.5, zoom + 0.25);
    draw();
  };
  $("zoomOut").onclick = () => {
    zoom = Math.max(0.5, zoom - 0.25);
    draw();
  };
  $("zoomReset").onclick = () => {
    zoom = 1;
    draw(true);
  };
  $("rowBase").onclick = () => {
    one = !one;
    draw();
  };
  $("closeDiagram").onclick = () => dialog.close();
  $("enlarge").onclick = () => {
    if (dialog.open) {
      dialog.close();
      return;
    }
    dialog.append(card);
    dialog.showModal();
    root.classList.add("expanded");
    draw();
    $("enlarge").focus();
  };
  dialog.addEventListener("close", () => {
    anchor.after(card);
    root.classList.remove("expanded");
    draw();
    $("enlarge").focus({ preventScroll: true });
  });
  $("download").onclick = () => {
    if (!drawing) return;
    const copy = drawing.cloneNode(true);
    copy.removeAttribute("class");
    copy.querySelector(".mountAxis").removeAttribute("transform");
    copy.querySelector(".emphasis").replaceChildren();
    copy.querySelectorAll(".ridgeCell,.ridgeAxis").forEach((g) => {
      g.classList.remove("selected", "below", "parent", "active");
      for (const key of ["aria-pressed", "tabindex", "role"]) g.removeAttribute(key);
    });
    const box = drawing.viewBox.baseVal;
    copy.setAttribute("width", box.width);
    copy.setAttribute("height", box.height);
    const note = $("ridgeMessage").textContent;
    if (note) {
      copy.setAttribute("viewBox", "0 -28 " + box.width + " " + (box.height + 28));
      copy.setAttribute("height", box.height + 28);
      copy.append(svg("text", { x: 9, y: -9, fill: "#526586", "font-size": 12 }, note));
    }
    const url = URL.createObjectURL(
      new Blob([new XMLSerializer().serializeToString(copy)], { type: "image/svg+xml;charset=utf-8" }),
    );
    const a = el("a");
    a.href = url;
    a.download =
      data.moreRows || data.originalColumns > data.columns.length
        ? "omega-y-mountain-partial.svg"
        : "omega-y-mountain.svg";
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 15000);
  };
  new ResizeObserver(() => {
    if (data && view.clientWidth && layoutWidth !== view.clientWidth) draw();
  }).observe(view);
  return {
    show(graph, unconverted = false) {
      const change = data !== graph;
      data = graph;
      raw = unconverted;
      if (change) {
        pinned = null;
        focused = "0-0";
        zoom = 1;
      }
      if (data) draw(change);
      else {
        if (dialog.open) dialog.close();
        surface.replaceChildren();
        detail.replaceChildren();
        drawing = null;
        axis = null;
        previous = null;
        centers.clear();
      }
    },
  };
}
