/* ==========================================================================
   ENERLYTIX — Interactive SVG Charting Engine
   Zero external CDN dependency; smooth curves, confidence bands & tooltips.
   ========================================================================== */

(function (global) {
  "use strict";

  const SVG_NS = "http://www.w3.org/2000/svg";

  function el(tag, attrs, parent) {
    const node = document.createElementNS(SVG_NS, tag);
    if (attrs) {
      Object.keys(attrs).forEach((k) => {
        node.setAttribute(k, String(attrs[k]));
      });
    }
    if (parent) parent.appendChild(node);
    return node;
  }

  function showTooltip(event, title, rows) {
    const tip = document.getElementById("chart-tooltip");
    if (!tip) return;
    tip.innerHTML =
      `<div class="tooltip-title">${escapeHtml(title)}</div>` +
      rows
        .map(
          (r) =>
            `<div class="tooltip-row"><span>${escapeHtml(r.label)}</span><strong>${escapeHtml(
              r.value
            )}</strong></div>`
        )
        .join("");
    tip.classList.add("visible");
    moveTooltip(event);
  }

  function moveTooltip(event) {
    const tip = document.getElementById("chart-tooltip");
    if (!tip) return;
    const x = Math.min(window.innerWidth - 95, Math.max(95, event.clientX));
    const y = Math.max(70, event.clientY - 12);
    tip.style.left = `${x}px`;
    tip.style.top = `${y}px`;
  }

  function hideTooltip() {
    const tip = document.getElementById("chart-tooltip");
    if (tip) tip.classList.remove("visible");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  function niceMax(val) {
    if (val <= 0) return 10;
    const mag = Math.pow(10, Math.floor(Math.log10(val)));
    const norm = val / mag;
    if (norm <= 1.2) return 1.2 * mag;
    if (norm <= 1.5) return 1.5 * mag;
    if (norm <= 2) return 2 * mag;
    if (norm <= 3) return 3 * mag;
    if (norm <= 5) return 5 * mag;
    if (norm <= 8) return 8 * mag;
    return 10 * mag;
  }

  function formatCompact(n) {
    if (n >= 100000) return `${(n / 100000).toFixed(1)}L`;
    if (n >= 10000) return `${(n / 1000).toFixed(1)}k`;
    return Math.round(n).toLocaleString("en-IN");
  }

  // Smooth Catmull-Rom-like cubic path through non-null segments
  function buildPathSegments(points) {
    const segments = [];
    let current = [];
    points.forEach((pt) => {
      if (pt === null || pt === undefined || Number.isNaN(pt.y)) {
        if (current.length) {
          segments.push(current);
          current = [];
        }
      } else {
        current.push(pt);
      }
    });
    if (current.length) segments.push(current);

    return segments
      .map((seg) => {
        if (seg.length === 1) return `M ${seg[0].x} ${seg[0].y}`;
        let d = `M ${seg[0].x.toFixed(1)} ${seg[0].y.toFixed(1)}`;
        for (let i = 0; i < seg.length - 1; i++) {
          const p0 = seg[i];
          const p1 = seg[i + 1];
          const cx = ((p0.x + p1.x) / 2).toFixed(1);
          d += ` C ${cx} ${p0.y.toFixed(1)}, ${cx} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`;
        }
        return d;
      })
      .join(" ");
  }

  /**
   * Line / Area / Forecast Chart
   * config: { labels, series: [{ name, data, color, dashed?, fill?, unit? }], band?, height?, unit? }
   */
  function renderLineChart(container, config) {
    if (!container) return;
    container.innerHTML = "";

    const W = config.width || 680;
    const H = config.height || 260;
    const pad = { top: 18, right: 20, bottom: 34, left: 54 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const labels = config.labels || [];
    const series = config.series || [];
    const unit = config.unit || "kWh";

    let allVals = [];
    series.forEach((s) => {
      s.data.forEach((v) => {
        if (v !== null && v !== undefined && !Number.isNaN(v)) allVals.push(v);
      });
    });
    if (config.band) {
      config.band.upper.forEach((v) => {
        if (v !== null && v !== undefined) allVals.push(v);
      });
    }
    const maxVal = niceMax(Math.max(...allVals, 10) * 1.08);
    const minVal = config.zeroBase === false ? Math.max(0, Math.min(...allVals) * 0.8) : 0;
    const range = maxVal - minVal || 1;

    const xAt = (i) =>
      labels.length <= 1 ? pad.left + plotW / 2 : pad.left + (i / (labels.length - 1)) * plotW;
    const yAt = (v) => pad.top + plotH - ((v - minVal) / range) * plotH;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);
    const defs = el("defs", {}, svg);

    // Horizontal Gridlines & Y Labels
    const ticks = 4;
    for (let t = 0; t <= ticks; t++) {
      const val = minVal + (range * t) / ticks;
      const y = yAt(val);
      el(
        "line",
        {
          x1: pad.left,
          y1: y,
          x2: W - pad.right,
          y2: y,
          stroke: t === 0 ? "rgba(244,239,230,0.16)" : "rgba(244,239,230,0.07)",
          "stroke-width": 1
        },
        svg
      );
      const label = el(
        "text",
        {
          x: pad.left - 10,
          y: y + 4,
          "text-anchor": "end",
          fill: "#a6a095",
          "font-size": 11,
          "font-family": "Plus Jakarta Sans, sans-serif"
        },
        svg
      );
      label.textContent = formatCompact(val);
    }

    // Optional Confidence Band
    if (config.band && config.band.upper && config.band.lower) {
      const upperPts = [];
      const lowerPts = [];
      for (let i = 0; i < labels.length; i++) {
        const u = config.band.upper[i];
        const l = config.band.lower[i];
        if (u !== null && u !== undefined && l !== null && l !== undefined) {
          upperPts.push(`${xAt(i).toFixed(1)},${yAt(u).toFixed(1)}`);
          lowerPts.unshift(`${xAt(i).toFixed(1)},${yAt(l).toFixed(1)}`);
        }
      }
      if (upperPts.length > 1) {
        el(
          "polygon",
          {
            points: upperPts.concat(lowerPts).join(" "),
            fill: "rgba(242, 159, 125, 0.14)",
            stroke: "rgba(242, 159, 125, 0.28)",
            "stroke-width": 0.8,
            "stroke-dasharray": "3 3"
          },
          svg
        );
      }
    }

    // Series Paths & Areas
    series.forEach((s, idx) => {
      const pts = s.data.map((v, i) =>
        v === null || v === undefined ? null : { x: xAt(i), y: yAt(v), val: v }
      );
      const pathD = buildPathSegments(pts);
      if (!pathD) return;

      if (s.fill) {
        const gradId = `grad-${Math.random().toString(36).slice(2, 8)}-${idx}`;
        const grad = el("linearGradient", { id: gradId, x1: "0", y1: "0", x2: "0", y2: "1" }, defs);
        el("stop", { offset: "0%", "stop-color": s.color, "stop-opacity": "0.28" }, grad);
        el("stop", { offset: "100%", "stop-color": s.color, "stop-opacity": "0.01" }, grad);

        const validPts = pts.filter(Boolean);
        if (validPts.length > 1) {
          const areaD = `${pathD} L ${validPts[validPts.length - 1].x.toFixed(1)} ${(
            pad.top + plotH
          ).toFixed(1)} L ${validPts[0].x.toFixed(1)} ${(pad.top + plotH).toFixed(1)} Z`;
          el("path", { d: areaD, fill: `url(#${gradId})` }, svg);
        }
      }

      el(
        "path",
        {
          d: pathD,
          fill: "none",
          stroke: s.color,
          "stroke-width": s.width || 2.4,
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "stroke-dasharray": s.dashed ? "6 5" : "none"
        },
        svg
      );

      // Subtle dots for sparse series
      if (labels.length <= 22 && !s.hideDots) {
        pts.forEach((p) => {
          if (!p) return;
          el(
            "circle",
            {
              cx: p.x,
              cy: p.y,
              r: 3,
              fill: "#0b1d17",
              stroke: s.color,
              "stroke-width": 1.8
            },
            svg
          );
        });
      }
    });

    // X-Axis Labels
    const step = labels.length > 12 ? Math.ceil(labels.length / 8) : 1;
    labels.forEach((lbl, i) => {
      if (i % step !== 0 && i !== labels.length - 1) return;
      const txt = el(
        "text",
        {
          x: xAt(i),
          y: H - 10,
          "text-anchor": "middle",
          fill: "#a6a095",
          "font-size": 11,
          "font-family": "Plus Jakarta Sans, sans-serif"
        },
        svg
      );
      txt.textContent = lbl;
    });

    // Interactive Crosshair & Hover Zones
    const crosshair = el(
      "line",
      {
        x1: 0,
        y1: pad.top,
        x2: 0,
        y2: pad.top + plotH,
        stroke: "rgba(242,159,125,0.45)",
        "stroke-width": 1,
        "stroke-dasharray": "3 3",
        visibility: "hidden"
      },
      svg
    );

    const colW = labels.length > 1 ? plotW / (labels.length - 1) : plotW;
    labels.forEach((lbl, i) => {
      const cx = xAt(i);
      const hit = el(
        "rect",
        {
          x: Math.max(pad.left, cx - colW / 2),
          y: pad.top,
          width: colW,
          height: plotH,
          fill: "transparent",
          style: "cursor: crosshair;"
        },
        svg
      );

      hit.addEventListener("mouseenter", (ev) => {
        crosshair.setAttribute("x1", cx);
        crosshair.setAttribute("x2", cx);
        crosshair.setAttribute("visibility", "visible");

        const rows = [];
        series.forEach((s) => {
          const val = s.data[i];
          if (val !== null && val !== undefined) {
            const u = s.unit || unit;
            const formatted =
              u === "₹"
                ? `₹${Math.round(val).toLocaleString("en-IN")}`
                : `${Math.round(val).toLocaleString("en-IN")} ${u}`;
            rows.push({ label: s.name, value: formatted });
          }
        });
        if (config.band && config.band.lower[i] != null && config.band.upper[i] != null) {
          rows.push({
            label: "90% Range",
            value: `${config.band.lower[i].toLocaleString("en-IN")}–${config.band.upper[i].toLocaleString("en-IN")} ${unit}`
          });
        }
        showTooltip(ev, lbl, rows);
      });

      hit.addEventListener("mousemove", moveTooltip);
      hit.addEventListener("mouseleave", () => {
        crosshair.setAttribute("visibility", "hidden");
        hideTooltip();
      });
    });
  }

  /**
   * Vertical Bar / Grouped Comparison Chart
   * config: { labels, series: [{ name, data, color }], colorsPerBar?, height?, unit? }
   */
  function renderBarChart(container, config) {
    if (!container) return;
    container.innerHTML = "";

    const W = config.width || 620;
    const H = config.height || 250;
    const pad = { top: 16, right: 16, bottom: 38, left: 54 };
    const plotW = W - pad.left - pad.right;
    const plotH = H - pad.top - pad.bottom;

    const labels = config.labels || [];
    const series = config.series || [];
    const unit = config.unit || "kWh";

    const allVals = series.flatMap((s) => s.data);
    const maxVal = niceMax(Math.max(...allVals, 10) * 1.1);
    const yAt = (v) => pad.top + plotH - (v / maxVal) * plotH;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);

    // Gridlines
    for (let t = 0; t <= 4; t++) {
      const val = (maxVal * t) / 4;
      const y = yAt(val);
      el(
        "line",
        {
          x1: pad.left,
          y1: y,
          x2: W - pad.right,
          y2: y,
          stroke: t === 0 ? "rgba(244,239,230,0.16)" : "rgba(244,239,230,0.07)",
          "stroke-width": 1
        },
        svg
      );
      const txt = el(
        "text",
        {
          x: pad.left - 10,
          y: y + 4,
          "text-anchor": "end",
          fill: "#a6a095",
          "font-size": 11,
          "font-family": "Plus Jakarta Sans, sans-serif"
        },
        svg
      );
      txt.textContent = unit === "₹" ? `₹${formatCompact(val)}` : formatCompact(val);
    }

    const groupCount = labels.length || 1;
    const groupW = plotW / groupCount;
    const barGap = 5;
    const innerPad = Math.min(18, groupW * 0.22);
    const availW = Math.max(12, groupW - innerPad * 2);
    const barW = Math.max(
      8,
      Math.min(38, (availW - barGap * (series.length - 1)) / series.length)
    );

    labels.forEach((lbl, i) => {
      const groupCenter = pad.left + groupW * (i + 0.5);
      const totalGroupBarsW = series.length * barW + (series.length - 1) * barGap;
      const startX = groupCenter - totalGroupBarsW / 2;

      series.forEach((s, sIdx) => {
        const val = s.data[i] || 0;
        const barH = Math.max(2, (val / maxVal) * plotH);
        const x = startX + sIdx * (barW + barGap);
        const y = pad.top + plotH - barH;
        const color =
          (config.colorsPerBar && config.colorsPerBar[i]) || s.color || "#f29f7d";

        const rect = el(
          "rect",
          {
            x,
            y,
            width: barW,
            height: barH,
            rx: 4,
            fill: color,
            opacity: "0.9",
            style: "cursor: pointer; transition: opacity 150ms ease;"
          },
          svg
        );

        rect.addEventListener("mouseenter", (ev) => {
          rect.setAttribute("opacity", "1");
          const rows = series.map((ser) => {
            const v = ser.data[i] || 0;
            const valStr =
              unit === "₹"
                ? `₹${Math.round(v).toLocaleString("en-IN")}`
                : `${Math.round(v).toLocaleString("en-IN")} ${unit}`;
            return { label: ser.name, value: valStr };
          });
          showTooltip(ev, lbl, rows);
        });
        rect.addEventListener("mousemove", moveTooltip);
        rect.addEventListener("mouseleave", () => {
          rect.setAttribute("opacity", "0.9");
          hideTooltip();
        });
      });

      const xLbl = el(
        "text",
        {
          x: groupCenter,
          y: H - 12,
          "text-anchor": "middle",
          fill: "#a6a095",
          "font-size": 11,
          "font-family": "Plus Jakarta Sans, sans-serif"
        },
        svg
      );
      xLbl.textContent = lbl.length > 12 ? `${lbl.slice(0, 11)}…` : lbl;
    });
  }

  /**
   * Donut Chart
   * config: { items: [{ label, value, color }], centerValue, centerSub, unit? }
   */
  function renderDonutChart(container, config) {
    if (!container) return;
    container.innerHTML = "";

    const items = config.items || [];
    const total = items.reduce((s, x) => s + x.value, 0) || 1;
    const unit = config.unit || "kWh";
    const size = 200;
    const cx = size / 2;
    const cy = size / 2;
    const r = 72;
    const circumference = 2 * Math.PI * r;

    const svg = el("svg", { viewBox: `0 0 ${size} ${size}`, role: "img" }, container);

    // Background track
    el(
      "circle",
      {
        cx,
        cy,
        r,
        fill: "none",
        stroke: "rgba(244,239,230,0.06)",
        "stroke-width": 20
      },
      svg
    );

    let offset = 0;
    items.forEach((item) => {
      const frac = item.value / total;
      const dashLen = Math.max(0, frac * circumference - 3);
      const circle = el(
        "circle",
        {
          cx,
          cy,
          r,
          fill: "none",
          stroke: item.color,
          "stroke-width": 20,
          "stroke-dasharray": `${dashLen} ${circumference}`,
          "stroke-dashoffset": -offset,
          transform: `rotate(-90 ${cx} ${cy})`,
          style: "cursor: pointer; transition: stroke-width 150ms ease;"
        },
        svg
      );

      circle.addEventListener("mouseenter", (ev) => {
        circle.setAttribute("stroke-width", "24");
        const valStr =
          unit === "₹"
            ? `₹${Math.round(item.value).toLocaleString("en-IN")}`
            : `${Math.round(item.value).toLocaleString("en-IN")} ${unit}`;
        showTooltip(ev, item.label, [
          { label: "Share", value: `${(frac * 100).toFixed(1)}%` },
          { label: "Value", value: valStr }
        ]);
      });
      circle.addEventListener("mousemove", moveTooltip);
      circle.addEventListener("mouseleave", () => {
        circle.setAttribute("stroke-width", "20");
        hideTooltip();
      });

      offset += frac * circumference;
    });

    const centerVal = el(
      "text",
      {
        x: cx,
        y: cy + 2,
        "text-anchor": "middle",
        fill: "#f4efe6",
        "font-size": 24,
        "font-family": "Instrument Serif, Georgia, serif"
      },
      svg
    );
    centerVal.textContent = config.centerValue || "";

    const centerSub = el(
      "text",
      {
        x: cx,
        y: cy + 20,
        "text-anchor": "middle",
        fill: "#a6a095",
        "font-size": 10.5,
        "font-family": "Plus Jakarta Sans, sans-serif"
      },
      svg
    );
    centerSub.textContent = config.centerSub || "";
  }

  /**
   * Efficiency Semi-Ring Gauge
   */
  function renderEfficiencyGauge(container, pct, label) {
    if (!container) return;
    container.innerHTML = "";
    const W = 210;
    const H = 128;
    const cx = 105;
    const cy = 108;
    const r = 78;
    const semiLen = Math.PI * r;
    const clamped = Math.max(0, Math.min(100, pct));
    const fillLen = (clamped / 100) * semiLen;

    const svg = el("svg", { viewBox: `0 0 ${W} ${H}`, role: "img" }, container);

    const arcPath = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;
    el(
      "path",
      {
        d: arcPath,
        fill: "none",
        stroke: "rgba(244,239,230,0.09)",
        "stroke-width": 14,
        "stroke-linecap": "round"
      },
      svg
    );

    el(
      "path",
      {
        d: arcPath,
        fill: "none",
        stroke: clamped >= 80 ? "#4ade80" : "#f29f7d",
        "stroke-width": 14,
        "stroke-linecap": "round",
        "stroke-dasharray": `${fillLen} ${semiLen}`
      },
      svg
    );

    const valTxt = el(
      "text",
      {
        x: cx,
        y: cy - 16,
        "text-anchor": "middle",
        fill: "#f4efe6",
        "font-size": 30,
        "font-family": "Instrument Serif, Georgia, serif"
      },
      svg
    );
    valTxt.textContent = `${clamped.toFixed(1)}%`;

    const subTxt = el(
      "text",
      {
        x: cx,
        y: cy + 4,
        "text-anchor": "middle",
        fill: "#a6a095",
        "font-size": 11,
        "font-family": "Plus Jakarta Sans, sans-serif"
      },
      svg
    );
    subTxt.textContent = label || "Efficiency Score";
  }

  global.ENERLYTIX_CHARTS = {
    renderLineChart,
    renderBarChart,
    renderDonutChart,
    renderEfficiencyGauge
  };
})(window);
