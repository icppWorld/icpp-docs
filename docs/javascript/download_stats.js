// The cumulative PyPI downloads of icpp-pro, on the home page.
// `make site-build` writes the numbers to download-stats.json
// (scripts/download_stats.py); this draws them into <div id="download-stats">.
(function () {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";
  const HEIGHT = 260;
  const MARGIN = { top: 12, right: 16, bottom: 28, left: 48 };
  const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  const number = new Intl.NumberFormat("en-US");

  function el(tag, attrs, parent) {
    const node = tag === "svg" || parent instanceof SVGElement
      ? document.createElementNS(SVG_NS, tag)
      : document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) node.setAttribute(k, v);
    if (parent) parent.appendChild(node);
    return node;
  }

  function text(tag, attrs, content, parent) {
    const node = el(tag, attrs, parent);
    node.textContent = content;
    return node;
  }

  // "2026-11-01" -> "Nov 1, 2026"
  function longDate(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return `${MONTHS[m - 1]} ${d}, ${y}`;
  }

  // 0, 25K, 50K, ...
  function compact(n) {
    return n >= 1000 ? `${number.format(n / 1000)}K` : number.format(n);
  }

  // A clean step for about 4 ticks: 1, 2, 2.5 or 5 times a power of ten
  function tickStep(max) {
    const raw = max / 4;
    const power = Math.pow(10, Math.floor(Math.log10(raw)));
    for (const f of [1, 2, 2.5, 5, 10]) {
      if (f * power >= raw) return f * power;
    }
    return 10 * power;
  }

  function drawChart(box, series) {
    box.textContent = "";
    const width = Math.max(box.clientWidth, 1);
    const plotW = width - MARGIN.left - MARGIN.right;
    const plotH = HEIGHT - MARGIN.top - MARGIN.bottom;
    const n = series.length;
    const total = series[n - 1][1];
    const step = tickStep(total);
    const yMax = Math.ceil(total / step) * step;
    const x = (i) => MARGIN.left + (n === 1 ? plotW : (i / (n - 1)) * plotW);
    const y = (v) => MARGIN.top + plotH - (v / yMax) * plotH;

    const svg = el("svg", { width, height: HEIGHT, viewBox: `0 0 ${width} ${HEIGHT}` }, box);
    // The drawing is one image to assistive tech; the hit area below stays
    // outside it, so it can take the focus
    const plot = el("g", {
      role: "img",
      "aria-label": `Cumulative downloads of icpp-pro from PyPI: ${number.format(total)} up to ${longDate(series[n - 1][0])}`,
    }, svg);

    // Gridlines and y ticks
    for (let v = 0; v <= yMax; v += step) {
      el("line", { class: "viz-grid", x1: MARGIN.left, x2: width - MARGIN.right, y1: y(v), y2: y(v) }, plot);
      text("text", { class: "viz-tick", x: MARGIN.left - 8, y: y(v), "text-anchor": "end", "dominant-baseline": "middle" }, compact(v), plot);
    }

    // x ticks at the start of each year
    series.forEach(([day], i) => {
      if (day.endsWith("-01-01")) {
        el("line", { class: "viz-axis", x1: x(i), x2: x(i), y1: MARGIN.top + plotH, y2: MARGIN.top + plotH + 4 }, plot);
        text("text", { class: "viz-tick", x: x(i), y: HEIGHT - 8, "text-anchor": "middle" }, day.slice(0, 4), plot);
      }
    });
    el("line", { class: "viz-axis", x1: MARGIN.left, x2: width - MARGIN.right, y1: y(0), y2: y(0) }, plot);

    // The area and its line
    const points = series.map(([, v], i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`);
    el("path", { class: "viz-area", d: `M${x(0)},${y(0)}L${points.join("L")}L${x(n - 1)},${y(0)}Z` }, plot);
    el("path", { class: "viz-line", d: `M${points.join("L")}` }, plot);
    el("circle", { class: "viz-dot", cx: x(n - 1), cy: y(total), r: 4 }, plot);

    // The hover layer: a crosshair that snaps to the nearest day
    const cross = el("g", { class: "viz-cross", visibility: "hidden" }, svg);
    const hair = el("line", { class: "viz-hair", y1: MARGIN.top, y2: MARGIN.top + plotH }, cross);
    const dot = el("circle", { class: "viz-dot", r: 4 }, cross);
    const tip = el("div", { class: "viz-tip", hidden: "", "aria-live": "polite" }, box);
    const tipValue = text("strong", {}, "", tip);
    const tipDate = text("span", {}, "", tip);
    const hit = el("rect", {
      class: "viz-hit", x: MARGIN.left, y: MARGIN.top, width: plotW, height: plotH,
      tabindex: "0", role: "slider", "aria-label": "Downloads by date",
      "aria-valuemin": "0", "aria-valuemax": String(n - 1), "aria-valuenow": String(n - 1),
    }, svg);
    let current = n - 1;

    function show(i) {
      current = Math.min(n - 1, Math.max(0, i));
      const [day, v] = series[current];
      hit.setAttribute("aria-valuenow", String(current));
      hit.setAttribute("aria-valuetext", `${number.format(v)} downloads up to ${longDate(day)}`);
      hair.setAttribute("x1", x(current));
      hair.setAttribute("x2", x(current));
      dot.setAttribute("cx", x(current));
      dot.setAttribute("cy", y(v));
      cross.setAttribute("visibility", "visible");
      tipValue.textContent = number.format(v);
      tipDate.textContent = longDate(day);
      tip.hidden = false;
      const left = Math.min(Math.max(x(current) - tip.offsetWidth / 2, 0), width - tip.offsetWidth);
      tip.style.left = `${left}px`;
      tip.style.top = `${Math.max(y(v) - tip.offsetHeight - 12, 0)}px`;
    }

    function hide() {
      cross.setAttribute("visibility", "hidden");
      tip.hidden = true;
    }

    hit.addEventListener("pointermove", (e) => {
      const px = e.clientX - svg.getBoundingClientRect().left;
      show(Math.round(((px - MARGIN.left) / plotW) * (n - 1)));
    });
    hit.addEventListener("pointerleave", hide);
    hit.addEventListener("focus", () => show(current));
    hit.addEventListener("blur", hide);
    hit.addEventListener("keydown", (e) => {
      const moves = { ArrowLeft: -1, ArrowRight: 1, PageDown: -30, PageUp: 30, Home: -n, End: n };
      if (!(e.key in moves)) return;
      e.preventDefault();
      show(current + moves[e.key]);
    });
  }

  // Downloads per year, and the total at the end of each year
  function drawTable(root, series) {
    const details = el("details", { class: "viz-table" }, root);
    text("summary", {}, "Downloads by year", details);
    const table = el("table", {}, details);
    const head = el("tr", {}, el("thead", {}, table));
    for (const h of ["Year", "Downloads", "Total"]) text("th", {}, h, head);
    const body = el("tbody", {}, table);
    let before = 0;
    series.forEach(([day, v], i) => {
      const last = i === series.length - 1;
      if (last || series[i + 1][0].slice(0, 4) !== day.slice(0, 4)) {
        const row = el("tr", {}, body);
        text("td", {}, last ? `${day.slice(0, 4)} (to ${longDate(day)})` : day.slice(0, 4), row);
        text("td", {}, number.format(v - before), row);
        text("td", {}, number.format(v), row);
        before = v;
      }
    });
  }

  function render(root, data) {
    const series = data.series;
    const [lastDay, total] = series[series.length - 1];
    root.textContent = "";
    const head = el("div", { class: "viz-head" }, root);
    text("div", { class: "viz-hero" }, number.format(total), head);
    text("div", { class: "viz-label" }, `downloads of icpp-pro from PyPI, up to ${longDate(lastDay)}`, head);
    const box = el("div", { class: "viz-box" }, root);
    drawChart(box, series);
    drawTable(root, series);
    let width = box.clientWidth;
    new ResizeObserver(() => {
      if (box.clientWidth !== width) {
        width = box.clientWidth;
        drawChart(box, series);
      }
    }).observe(box);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const root = document.getElementById("download-stats");
    if (!root) return;
    fetch("download-stats.json")
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(r.status))))
      .then((data) => {
        const s = data.series;
        if (!Array.isArray(s) || s.length === 0 || !(s[s.length - 1][1] > 0)) throw new Error("no data");
        render(root, data);
      })
      .catch(() => {
        root.textContent = "The download statistics are not available right now.";
        root.classList.add("viz-missing");
      });
  });
})();
