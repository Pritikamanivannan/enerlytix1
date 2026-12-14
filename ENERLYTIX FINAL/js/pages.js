/* ==========================================================================
   ENERLYTIX — Page Renderers & Interactive Handlers (8 Application Pages)
   ========================================================================== */

(function (global) {
  "use strict";

  const DATA = global.ENERLYTIX_DATA;
  const CHARTS = global.ENERLYTIX_CHARTS;
  const FORECAST = global.ENERLYTIX_FORECAST;

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function fmtInr(num) {
    return `₹${Math.round(num).toLocaleString("en-IN")}`;
  }

  function fmtKwh(num) {
    return `${Math.round(num).toLocaleString("en-IN")} kWh`;
  }

  /* ------------------------------------------------------------------------
     Page 1: Landing Page (Overview)
     ------------------------------------------------------------------------ */
  function renderOverview(container, app) {
    const activeAlerts = app.getActiveAlertCount();
    const totalRecSavingsInr = app.state.recommendations.reduce((s, r) => s + r.savingsInr, 0);

    container.innerHTML = `
      <div class="stack-lg">
        <section class="hero-section">
          <div>
            <div class="hero-eyebrow">
              <span>ENERLYTIX Platform</span>
              <span>·</span>
              <span>Commercial Energy Intelligence</span>
            </div>
            <h2 class="hero-title">
              AI-Powered Energy Management and <em>Optimization</em> System
            </h2>
            <p class="hero-desc">
              Centralize scattered meter readings, forecast upcoming demand spikes, detect energy wastage automatically, and turn facility telemetry into measurable electricity cost savings across commercial buildings, offices, and factories.
            </p>
            <div class="hero-actions">
              <button class="btn btn-primary btn-lg" id="hero-explore-btn" type="button">
                Explore Dashboard
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
                  <path d="M4.5 10H15.5M11 5.5L15.5 10L11 14.5" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </button>
              <button class="btn btn-secondary btn-lg" data-nav="realtime" type="button">
                Open Live Monitoring
              </button>
              <button class="btn btn-ghost btn-lg" data-nav="predictions" type="button">
                View AI Predictions
              </button>
            </div>
            <div class="hero-metrics-strip">
              <div>
                <div class="hero-metric-val tabular">2,450 kWh</div>
                <div class="hero-metric-lbl">Daily Baseline Tracked</div>
              </div>
              <div>
                <div class="hero-metric-val tabular" style="color: var(--status-green)">12%</div>
                <div class="hero-metric-lbl">Identified Efficiency Gain</div>
              </div>
              <div>
                <div class="hero-metric-val tabular" style="color: var(--accent-coral)">${fmtInr(totalRecSavingsInr)}/mo</div>
                <div class="hero-metric-lbl">Optimization Opportunity</div>
              </div>
            </div>
          </div>

          <div class="hero-preview" aria-label="ENERLYTIX dashboard preview">
            <div class="preview-header">
              <div class="preview-dots"><span></span><span></span><span></span></div>
              <span class="badge badge-teal">Preview · ${esc(app.state.settings.facilityName)}</span>
            </div>
            <div class="preview-kpis">
              <div class="preview-kpi">
                <small>Total Consumption</small>
                <strong class="tabular">2,450 kWh</strong>
              </div>
              <div class="preview-kpi">
                <small>Estimated Cost</small>
                <strong class="tabular">₹18,500</strong>
              </div>
              <div class="preview-kpi">
                <small>Potential Savings</small>
                <strong class="tabular" style="color: var(--status-green)">12%</strong>
              </div>
              <div class="preview-kpi">
                <small>Active Alerts</small>
                <strong class="tabular" style="color: var(--accent-coral)">${activeAlerts}</strong>
              </div>
            </div>
            <div class="preview-chart-box">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <span style="font-size:0.76rem;color:var(--text-muted);font-weight:600;">24h Load vs Previous Cycle (kW)</span>
                <span class="badge badge-green">-6.4% vs Prev</span>
              </div>
              <div class="chart-wrap" id="hero-preview-chart" style="min-height:155px;"></div>
            </div>
          </div>
        </section>

        <section class="grid-2">
          <article class="card statement-card">
            <span class="statement-tag" style="color: var(--accent-coral);">01 · Problem Statement</span>
            <h3 style="font-size:1.75rem;">Fragmented Data &amp; Hidden Wastage</h3>
            <p>
              Many commercial buildings, offices, and factories struggle to monitor and manage electricity consumption because data is scattered across utility bills, isolated sub-meters, and manual spreadsheets.
            </p>
            <ul class="statement-list">
              <li>Facility managers cannot pinpoint which floor, department, or machine drives wastage.</li>
              <li>Unnoticed idle loads during non-working hours inflate monthly electricity bills.</li>
              <li>Sudden peak-hour demand triggers expensive Time-of-Day utility surcharges.</li>
              <li>Sustainability teams lack consistent metrics to measure efficiency improvements.</li>
            </ul>
          </article>

          <article class="card statement-card">
            <span class="statement-tag" style="color: var(--status-green);">02 · Proposed Solution</span>
            <h3 style="font-size:1.75rem;">Unified Telemetry, Forecasting &amp; Action</h3>
            <p>
              ENERLYTIX unifies energy monitoring, statistical/AI demand prediction, automated anomaly detection, prioritized saving actions, and tariff-aware cost analytics into a single executive workspace.
            </p>
            <ul class="statement-list">
              <li>Live departmental, floor-level, and equipment telemetry with meter health visibility.</li>
              <li>7-day forecasting engine that highlights peak-demand days and projected costs.</li>
              <li>Instant alerts for off-hours drift, equipment overload, and sudden power spikes.</li>
              <li>Actionable recommendations quantified directly in monthly kWh and ₹ savings.</li>
            </ul>
          </article>
        </section>

        <section>
          <div class="page-header" style="margin-bottom:14px;">
            <div class="page-header-text">
              <h2 style="font-size:1.85rem;">Core Platform Capabilities</h2>
              <p>Select any module below or use the sidebar to inspect live operational pages.</p>
            </div>
          </div>
          <div class="grid-3">
            <div class="card card-interactive feature-card" data-nav="dashboard">
              <span class="badge badge-coral" style="align-self:flex-start;">Executive View</span>
              <h4>Main Energy Dashboard</h4>
              <p>Track daily, weekly, and monthly kWh consumption, efficiency scores, peak demand windows, and floor/department splits.</p>
            </div>
            <div class="card card-interactive feature-card" data-nav="realtime">
              <span class="badge badge-green" style="align-self:flex-start;">Simulated Stream</span>
              <h4>Real-Time Energy Monitoring</h4>
              <p>Inspect live kW load by department, individual machinery, building floor, and smart meter health with timeframe filters.</p>
            </div>
            <div class="card card-interactive feature-card" data-nav="predictions">
              <span class="badge badge-teal" style="align-self:flex-start;">Forecast Prototype</span>
              <h4>AI Consumption Prediction</h4>
              <p>Compare 14-day history against a 7-day forecast, detect peak risk days, and simulate occupancy or temperature shifts.</p>
            </div>
            <div class="card card-interactive feature-card" data-nav="alerts">
              <span class="badge badge-orange" style="align-self:flex-start;">Anomaly Detection</span>
              <h4>Smart Energy Alerts</h4>
              <p>Triage high-draw equipment, sudden power ramps, and overnight base-load drift with severity filters and resolution tracking.</p>
            </div>
            <div class="card card-interactive feature-card" data-nav="recommendations">
              <span class="badge badge-green" style="align-self:flex-start;">ROI Engine</span>
              <h4>Energy-Saving Recommendations</h4>
              <p>Prioritized optimization playbooks showing root cause, suggested fix, kWh reduction, and ₹ monthly savings.</p>
            </div>
            <div class="card card-interactive feature-card" data-nav="cost">
              <span class="badge badge-coral" style="align-self:flex-start;">Tariff Analytics</span>
              <h4>Electricity Cost Analysis</h4>
              <p>Break down monthly bills by department, peak vs off-peak tariff slabs, prior-month comparisons, and CSV reporting.</p>
            </div>
          </div>
        </section>
      </div>
    `;

    CHARTS.renderLineChart(document.getElementById("hero-preview-chart"), {
      height: 155,
      labels: DATA.DASHBOARD_SERIES.daily.labels,
      unit: "kW",
      series: [
        { name: "Current", data: DATA.DASHBOARD_SERIES.daily.current, color: "#f29f7d", fill: true, hideDots: true },
        { name: "Previous", data: DATA.DASHBOARD_SERIES.daily.previous, color: "#5eead4", dashed: true, hideDots: true }
      ]
    });

    document.getElementById("hero-explore-btn").addEventListener("click", () => app.navigate("dashboard"));
    container.querySelectorAll("[data-nav]").forEach((el) => {
      el.addEventListener("click", () => app.navigate(el.getAttribute("data-nav")));
    });
  }

  /* ------------------------------------------------------------------------
     Page 2: Main Energy Dashboard
     ------------------------------------------------------------------------ */
  function renderDashboard(container, app) {
    const tf = app.state.dashboardTimeframe || app.state.settings.defaultTimeframe || "daily";
    const series = DATA.DASHBOARD_SERIES[tf] || DATA.DASHBOARD_SERIES.daily;
    const activeAlerts = app.getActiveAlertCount();

    // Scale daily baseline cost if user altered tariff in Settings while preserving exact ₹18,500 at default 7.55
    const tariffScale = app.state.settings.tariffRate / DATA.DEFAULT_SETTINGS.tariffRate;
    const displayCost =
      tf === "daily" && Math.abs(tariffScale - 1) < 0.001
        ? 18500
        : Math.round(series.estimatedCost * tariffScale);

    const deltaPct = (((series.totalKwh - series.prevKwh) / series.prevKwh) * 100).toFixed(1);
    const deptMultiplier = tf === "daily" ? 1 : tf === "weekly" ? 6.87 : 29.06;

    container.innerHTML = `
      <div class="stack-lg">
        <div class="page-header">
          <div class="page-header-text">
            <h2>Executive Energy Overview</h2>
            <p>Consolidated building performance for <strong>${esc(app.state.settings.facilityName)}</strong> · ${esc(series.label)}.</p>
          </div>
          <div class="page-actions">
            <div class="segmented" role="group" aria-label="Dashboard timeframe filter">
              <button class="seg-btn ${tf === "daily" ? "active" : ""}" data-tf="daily" type="button">Daily</button>
              <button class="seg-btn ${tf === "weekly" ? "active" : ""}" data-tf="weekly" type="button">Weekly</button>
              <button class="seg-btn ${tf === "monthly" ? "active" : ""}" data-tf="monthly" type="button">Monthly</button>
            </div>
            <button class="btn btn-secondary btn-sm" id="dash-view-cost" type="button">Cost Breakdown</button>
          </div>
        </div>

        <!-- Top 4 Required Summary Cards -->
        <section class="grid-4">
          <div class="card kpi-card card-interactive" data-nav="realtime" title="Click to inspect real-time breakdown">
            <div class="kpi-top">
              <span class="kpi-label">Total Energy Consumption</span>
              <span class="kpi-icon" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7">
                  <path d="M11 2.5L5.5 11H10L9 17.5L14.5 9H10L11 2.5Z" stroke-linejoin="round"/>
                </svg>
              </span>
            </div>
            <div class="kpi-value tabular">${fmtKwh(series.totalKwh)}</div>
            <div class="kpi-foot">
              <span class="badge badge-green">${deltaPct}% vs prior</span>
              <span>Prev: ${fmtKwh(series.prevKwh)}</span>
            </div>
          </div>

          <div class="card kpi-card card-interactive" data-nav="cost" title="Click to open Electricity Cost Analysis">
            <div class="kpi-top">
              <span class="kpi-label">Estimated Electricity Cost</span>
              <span class="kpi-icon" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7">
                  <path d="M6 4.5H14M6 8.5H14M6 4.5C8.8 4.5 10.5 5.9 10.5 8.5C10.5 11.1 8.8 12.2 6 12.2L12.5 16.5" stroke-linecap="round"/>
                </svg>
              </span>
            </div>
            <div class="kpi-value tabular">${fmtInr(displayCost)}</div>
            <div class="kpi-foot">
              <span>Rate: ₹${app.state.settings.tariffRate.toFixed(2)}/kWh</span>
              <span style="color:var(--accent-peach);">View bill →</span>
            </div>
          </div>

          <div class="card kpi-card card-interactive" data-nav="recommendations" title="Click to review Energy Recommendations">
            <div class="kpi-top">
              <span class="kpi-label">Potential Energy Savings</span>
              <span class="kpi-icon green" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7">
                  <path d="M10 3V17M5 8L10 3L15 8" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </span>
            </div>
            <div class="kpi-value tabular" style="color:var(--status-green);">${series.potentialSavingsPct}%</div>
            <div class="kpi-foot">
              <span class="badge badge-green">~${fmtKwh(Math.round(series.totalKwh * 0.12))} saveable</span>
              <span>Optimize →</span>
            </div>
          </div>

          <div class="card kpi-card card-interactive" data-nav="alerts" title="Click to manage Smart Energy Alerts">
            <div class="kpi-top">
              <span class="kpi-label">Active Energy Alerts</span>
              <span class="kpi-icon ${activeAlerts > 0 ? "orange" : "green"}" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7">
                  <path d="M10 3.2L17 16H3L10 3.2Z" stroke-linejoin="round"/>
                  <path d="M10 8V11.5" stroke-linecap="round"/>
                </svg>
              </span>
            </div>
            <div class="kpi-value tabular" style="color:${activeAlerts > 0 ? "var(--accent-coral)" : "var(--status-green)"};">${activeAlerts}</div>
            <div class="kpi-foot">
              <span class="badge ${activeAlerts > 0 ? "badge-coral" : "badge-green"}">
                ${activeAlerts > 0 ? "Attention required" : "All clear"}
              </span>
              <span>Manage →</span>
            </div>
          </div>
        </section>

        <!-- Daily / Weekly / Monthly Summary Strip + Peak + Efficiency -->
        <section class="grid-3">
          <div class="card">
            <div class="card-head" style="margin-bottom:10px;">
              <div>
                <h3 class="card-title">Cycle Comparison</h3>
                <p class="card-subtitle">Daily, weekly &amp; monthly consumption</p>
              </div>
              <span class="badge badge-neutral">Current vs Prev</span>
            </div>
            <div style="display:flex;flex-direction:column;gap:10px;">
              <div class="toggle-row" style="padding:10px 12px;">
                <div>
                  <div style="font-size:0.8rem;color:var(--text-muted);">Daily Consumption</div>
                  <strong class="tabular" style="font-size:1.05rem;">2,450 kWh</strong>
                </div>
                <span class="badge badge-green">-6.4% vs 2,618</span>
              </div>
              <div class="toggle-row" style="padding:10px 12px;">
                <div>
                  <div style="font-size:0.8rem;color:var(--text-muted);">Weekly Consumption</div>
                  <strong class="tabular" style="font-size:1.05rem;">16,840 kWh</strong>
                </div>
                <span class="badge badge-green">-6.0% vs 17,910</span>
              </div>
              <div class="toggle-row" style="padding:10px 12px;">
                <div>
                  <div style="font-size:0.8rem;color:var(--text-muted);">Monthly Consumption</div>
                  <strong class="tabular" style="font-size:1.05rem;">71,200 kWh</strong>
                </div>
                <span class="badge badge-green">-6.1% vs 75,850</span>
              </div>
            </div>
          </div>

          <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div class="card-head" style="margin-bottom:6px;">
              <div>
                <h3 class="card-title">Energy Efficiency</h3>
                <p class="card-subtitle">Composite facility utilization score</p>
              </div>
              <span class="badge badge-green">+2.3% MoM</span>
            </div>
            <div class="chart-wrap" id="dash-efficiency-gauge" style="min-height:130px;display:grid;place-items:center;"></div>
            <div style="display:flex;justify-content:space-between;font-size:0.78rem;color:var(--text-muted);border-top:1px solid var(--border-subtle);padding-top:10px;">
              <span>Target Benchmark: 88.0%</span>
              <span style="color:var(--status-green);">Good Operating Band</span>
            </div>
          </div>

          <div class="card" style="display:flex;flex-direction:column;justify-content:space-between;">
            <div class="card-head" style="margin-bottom:8px;">
              <div>
                <h3 class="card-title">Peak Electricity Usage</h3>
                <p class="card-subtitle">Maximum demand &amp; tariff window</p>
              </div>
              <span class="badge badge-orange">Peak Window</span>
            </div>
            <div>
              <div class="kpi-value tabular" style="font-size:2.15rem;color:var(--accent-peach);">${series.peakDemandKw} kW</div>
              <p style="font-size:0.84rem;color:var(--text-muted);margin-top:6px;">
                Peak Window: <strong style="color:var(--text-cream);">${esc(series.peakWindow)}</strong>
              </p>
            </div>
            <div class="suggested-action-box" style="margin-top:12px;">
              <strong>Tariff Impact:</strong> Peak demand occurs during the ${app.state.settings.peakMultiplier.toFixed(2)}x TOD surcharge slab, driven primarily by HVAC Chillers &amp; Floor 1 CNC startup.
            </div>
          </div>
        </section>

        <!-- Usage Trend Graph & Department Donut -->
        <section class="grid-2-1">
          <div class="card">
            <div class="card-head">
              <div>
                <h3 class="card-title">Electricity Usage Trend</h3>
                <p class="card-subtitle">Current period vs previous period (${tf === "daily" ? "kW load" : "kWh"})</p>
              </div>
              <span class="badge badge-coral">Hover points for details</span>
            </div>
            <div class="chart-wrap" id="dash-trend-chart"></div>
            <div class="chart-legend">
              <span class="legend-item"><span class="legend-swatch" style="background:#f29f7d;"></span>Current Period</span>
              <span class="legend-item"><span class="legend-swatch" style="background:#5eead4;"></span>Previous Period (Baseline)</span>
            </div>
          </div>

          <div class="card">
            <div class="card-head">
              <div>
                <h3 class="card-title">Energy Distribution</h3>
                <p class="card-subtitle">Share by department (${tf})</p>
              </div>
            </div>
            <div class="donut-layout">
              <div class="chart-wrap" id="dash-donut-chart" style="min-height:190px;"></div>
              <div class="donut-list">
                ${DATA.DEPARTMENTS.map(
                  (d) => `
                  <div class="donut-row">
                    <span class="donut-row-left">
                      <span class="legend-swatch" style="background:${d.color};"></span>
                      <span class="donut-row-name">${esc(d.name)}</span>
                    </span>
                    <span class="donut-row-val">${d.sharePct}%</span>
                  </div>`
                ).join("")}
              </div>
            </div>
          </div>
        </section>

        <!-- Department & Floor Comparison Bar Charts -->
        <section class="grid-2">
          <div class="card">
            <div class="card-head">
              <div>
                <h3 class="card-title">Consumption by Department</h3>
                <p class="card-subtitle">Scaled to selected ${tf} timeframe (kWh)</p>
              </div>
            </div>
            <div class="chart-wrap" id="dash-dept-bar"></div>
          </div>

          <div class="card">
            <div class="card-head">
              <div>
                <h3 class="card-title">Consumption by Building Floor</h3>
                <p class="card-subtitle">Floor-level energy allocation (${tf})</p>
              </div>
            </div>
            <div class="chart-wrap" id="dash-floor-bar"></div>
          </div>
        </section>
      </div>
    `;

    CHARTS.renderEfficiencyGauge(
      document.getElementById("dash-efficiency-gauge"),
      series.efficiencyPct,
      "Facility Efficiency"
    );

    CHARTS.renderLineChart(document.getElementById("dash-trend-chart"), {
      labels: series.labels,
      unit: tf === "daily" ? "kW" : "kWh",
      series: [
        { name: "Current", data: series.current, color: "#f29f7d", fill: true },
        { name: "Previous", data: series.previous, color: "#5eead4", dashed: true }
      ]
    });

    CHARTS.renderDonutChart(document.getElementById("dash-donut-chart"), {
      items: DATA.DEPARTMENTS.map((d) => ({
        label: d.name,
        value: Math.round(d.dailyKwh * deptMultiplier),
        color: d.color
      })),
      centerValue: `${Math.round(series.totalKwh).toLocaleString("en-IN")}`,
      centerSub: "Total kWh",
      unit: "kWh"
    });

    CHARTS.renderBarChart(document.getElementById("dash-dept-bar"), {
      labels: DATA.DEPARTMENTS.map((d) => d.name.split(" ")[0]),
      colorsPerBar: DATA.DEPARTMENTS.map((d) => d.color),
      series: [
        {
          name: "Consumption",
          data: DATA.DEPARTMENTS.map((d) => Math.round(d.dailyKwh * deptMultiplier)),
          color: "#f29f7d"
        }
      ],
      unit: "kWh"
    });

    CHARTS.renderBarChart(document.getElementById("dash-floor-bar"), {
      labels: DATA.FLOORS.map((f) => f.name.split(" · ")[0]),
      series: [
        {
          name: "Floor Usage",
          data: DATA.FLOORS.map((f) => Math.round(f.dailyKwh * deptMultiplier)),
          color: "#5eead4"
        }
      ],
      unit: "kWh"
    });

    container.querySelectorAll("[data-tf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        app.state.dashboardTimeframe = btn.getAttribute("data-tf");
        app.renderCurrentPage();
      });
    });

    container.querySelectorAll("[data-nav]").forEach((card) => {
      card.addEventListener("click", () => app.navigate(card.getAttribute("data-nav")));
    });

    document.getElementById("dash-view-cost").addEventListener("click", () => app.navigate("cost"));
  }

  /* ------------------------------------------------------------------------
     Page 3: Real-Time Energy Monitoring
     ------------------------------------------------------------------------ */
  function renderRealtime(container, app) {
    const tf = app.state.realtimeTimeframe || "daily";
    const query = (app.state.realtimeSearch || "").toLowerCase();
    const sim = app.state.sim;

    const totalLiveKw = sim.departments.reduce((s, d) => s + d.liveKw, 0);
    const simSeries = getRealtimeSeries(tf, sim.hourlyBuffer);

    const filteredEquipment = sim.equipment.filter(
      (eq) =>
        eq.name.toLowerCase().includes(query) ||
        eq.dept.toLowerCase().includes(query) ||
        eq.floor.toLowerCase().includes(query) ||
        eq.status.toLowerCase().includes(query)
    );

    container.innerHTML = `
      <div class="stack-lg">
        <div class="page-header">
          <div class="page-header-text">
            <h2>Real-Time Energy Monitoring</h2>
            <p>Live power draw across departments, floors, and machinery with simulated smart meter telemetry.</p>
          </div>
          <div class="page-actions">
            <div class="segmented" role="group" aria-label="Monitoring timeframe filter">
              <button class="seg-btn ${tf === "daily" ? "active" : ""}" data-rtf="daily" type="button">Daily</button>
              <button class="seg-btn ${tf === "weekly" ? "active" : ""}" data-rtf="weekly" type="button">Weekly</button>
              <button class="seg-btn ${tf === "monthly" ? "active" : ""}" data-rtf="monthly" type="button">Monthly</button>
            </div>
            <button class="btn btn-secondary btn-sm" id="rt-toggle-sim" type="button">
              ${app.state.settings.liveSimulation ? "Pause Simulation" : "Resume Simulation"}
            </button>
            <button class="btn btn-primary btn-sm" id="rt-step-sim" type="button">
              Sample Tick
            </button>
          </div>
        </div>

        <div class="notice-banner">
          <div class="notice-banner-left">
            <span class="badge badge-teal">Simulated Telemetry Mode</span>
            <span>
              Actual smart meter hardware is not attached; readings refresh every <strong>${(app.state.settings.simIntervalMs / 1000).toFixed(1)}s</strong> using realistic commercial load profiles. Last updated: <strong class="tabular" id="rt-last-updated">${esc(sim.lastUpdated)}</strong>.
            </span>
          </div>
          <span class="badge ${app.state.settings.liveSimulation ? "badge-green" : "badge-orange"}">
            ${app.state.settings.liveSimulation ? "Stream Active" : "Stream Paused"}
          </span>
        </div>

        <!-- Live KPIs -->
        <section class="grid-4">
          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Current Instantaneous Load</span>
              <span class="badge badge-green">Live Sim</span>
            </div>
            <div class="kpi-value tabular">${totalLiveKw.toFixed(1)} kW</div>
            <div class="kpi-foot">
              <span>Capacity Utilization: ${Math.round((totalLiveKw / 165) * 100)}%</span>
              <span>415 V 3-Phase</span>
            </div>
          </div>

          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Today's Cumulative Usage</span>
              <span class="badge badge-neutral">Simulated</span>
            </div>
            <div class="kpi-value tabular">${sim.todayKwh.toLocaleString("en-IN")} kWh</div>
            <div class="kpi-foot">
              <span>Budget: ${app.state.settings.dailyBudgetKwh.toLocaleString("en-IN")} kWh</span>
              <span style="color:var(--status-green);">Within Limit</span>
            </div>
          </div>

          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Average Power Factor</span>
              <span class="badge badge-teal">Quality</span>
            </div>
            <div class="kpi-value tabular">${sim.powerFactor.toFixed(2)}</div>
            <div class="kpi-foot">
              <span>Target ≥ 0.95 PF</span>
              <span>Low reactive penalty</span>
            </div>
          </div>

          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Active Smart Meters</span>
              <span class="badge badge-green">4 / 4 Online</span>
            </div>
            <div class="kpi-value tabular">4 Meters</div>
            <div class="kpi-foot">
              <span>Simulated Modbus / BACnet</span>
              <span>99.8% uptime</span>
            </div>
          </div>
        </section>

        <!-- Hourly / Daily / Weekly / Monthly Graph + Floor Usage -->
        <section class="grid-2-1">
          <div class="card">
            <div class="card-head">
              <div>
                <h3 class="card-title">${esc(simSeries.title)}</h3>
                <p class="card-subtitle">${esc(simSeries.subtitle)}</p>
              </div>
              <span class="badge badge-coral">Simulated Stream</span>
            </div>
            <div class="chart-wrap" id="rt-main-chart"></div>
          </div>

          <div class="card">
            <div class="card-head">
              <div>
                <h3 class="card-title">Usage by Building Floor</h3>
                <p class="card-subtitle">Live kW draw vs floor feeder capacity</p>
              </div>
            </div>
            <div style="display:flex;flex-direction:column;gap:14px;">
              ${sim.floors
                .map((f) => {
                  const pct = Math.min(100, Math.round((f.liveKw / f.capacityKw) * 100));
                  return `
                    <div>
                      <div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:5px;">
                        <span style="color:var(--text-cream);font-weight:500;">${esc(f.name)}</span>
                        <span class="tabular" style="color:var(--accent-peach);font-weight:600;">${f.liveKw.toFixed(1)} kW (${pct}%)</span>
                      </div>
                      <div class="meter-bar-track">
                        <div class="meter-bar-fill ${pct > 75 ? "coral" : ""}" style="width:${pct}%"></div>
                      </div>
                    </div>`;
                })
                .join("")}
            </div>
          </div>
        </section>

        <!-- Department Live Usage & Smart Meter Status -->
        <section class="grid-2">
          <div class="card">
            <div class="card-head">
              <div>
                <h3 class="card-title">Power Usage by Department</h3>
                <p class="card-subtitle">Real-time simulated load (kW)</p>
              </div>
            </div>
            <div class="chart-wrap" id="rt-dept-chart"></div>
          </div>

          <div class="card">
            <div class="card-head">
              <div>
                <h3 class="card-title">Smart Energy Meter Status</h3>
                <p class="card-subtitle">Simulated sub-metering bus health</p>
              </div>
            </div>
            <div class="table-scroll">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Meter ID</th>
                    <th>Location</th>
                    <th>Load %</th>
                    <th>PF / Voltage</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  ${sim.meters
                    .map(
                      (m) => `
                    <tr>
                      <td class="tabular" style="font-weight:600;color:var(--text-cream);">${esc(m.id)}</td>
                      <td>
                        <div>${esc(m.location)}</div>
                        <div style="font-size:0.74rem;color:var(--text-muted);">${esc(m.protocol)}</div>
                      </td>
                      <td class="tabular">${m.loadPct}%</td>
                      <td class="tabular">${m.powerFactor.toFixed(2)} · ${esc(m.voltage)}</td>
                      <td><span class="badge ${m.status === "Online" ? "badge-green" : "badge-teal"}">${esc(m.status)}</span></td>
                    </tr>`
                    )
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <!-- Equipment Consumption Table -->
        <section class="card">
          <div class="toolbar">
            <div>
              <h3 class="card-title">Machine &amp; Equipment Consumption</h3>
              <p class="card-subtitle">Live simulated draw, daily cumulative kWh, and operating status</p>
            </div>
            <div class="search-input-wrap">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <circle cx="9" cy="9" r="5.5"/>
                <path d="M13.5 13.5L17 17" stroke-linecap="round"/>
              </svg>
              <input
                type="search"
                class="input"
                id="rt-eq-search"
                placeholder="Filter equipment, floor, or status..."
                value="${esc(app.state.realtimeSearch || "")}"
              />
            </div>
          </div>

          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Equipment</th>
                  <th>Department</th>
                  <th>Floor</th>
                  <th>Live Draw (kW)</th>
                  <th>Rated (kW)</th>
                  <th>Daily kWh</th>
                  <th>Efficiency</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${
                  filteredEquipment.length
                    ? filteredEquipment
                        .map((eq) => {
                          const badgeCls =
                            eq.status === "Optimal"
                              ? "badge-green"
                              : eq.status === "High Load"
                              ? "badge-coral"
                              : "badge-orange";
                          return `
                            <tr>
                              <td style="font-weight:600;color:var(--text-cream);">${esc(eq.name)}</td>
                              <td>${esc(eq.dept)}</td>
                              <td>${esc(eq.floor)}</td>
                              <td class="tabular" style="font-weight:600;color:var(--accent-peach);">${eq.liveKw.toFixed(1)} kW</td>
                              <td class="tabular">${eq.ratedKw} kW</td>
                              <td class="tabular">${eq.dailyKwh.toLocaleString("en-IN")} kWh</td>
                              <td class="tabular">${eq.efficiency}%</td>
                              <td><span class="badge ${badgeCls}">${esc(eq.status)}</span></td>
                            </tr>`;
                        })
                        .join("")
                    : `<tr><td colspan="8" style="text-align:center;color:var(--text-muted);padding:24px;">No equipment matches "${esc(app.state.realtimeSearch)}".</td></tr>`
                }
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;

    CHARTS.renderLineChart(document.getElementById("rt-main-chart"), {
      labels: simSeries.labels,
      unit: simSeries.unit,
      series: [{ name: simSeries.seriesLabel, data: simSeries.data, color: "#4ade80", fill: true }]
    });

    CHARTS.renderBarChart(document.getElementById("rt-dept-chart"), {
      labels: sim.departments.map((d) => d.name.split(" ")[0]),
      colorsPerBar: sim.departments.map((d) => d.color),
      series: [{ name: "Live kW", data: sim.departments.map((d) => Number(d.liveKw.toFixed(1))), color: "#f29f7d" }],
      unit: "kW"
    });

    container.querySelectorAll("[data-rtf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        app.state.realtimeTimeframe = btn.getAttribute("data-rtf");
        app.renderCurrentPage();
      });
    });

    document.getElementById("rt-toggle-sim").addEventListener("click", () => {
      app.state.settings.liveSimulation = !app.state.settings.liveSimulation;
      app.saveState();
      app.syncSimulationTimer();
      app.showToast(
        app.state.settings.liveSimulation ? "Simulated live stream resumed." : "Simulated live stream paused.",
        app.state.settings.liveSimulation ? "ok" : "warn"
      );
      app.renderCurrentPage();
    });

    document.getElementById("rt-step-sim").addEventListener("click", () => {
      app.tickSimulation(true);
    });

    const searchEl = document.getElementById("rt-eq-search");
    searchEl.addEventListener("input", (e) => {
      const pos = e.target.selectionStart;
      app.state.realtimeSearch = e.target.value;
      app.renderCurrentPage();
      const refreshed = document.getElementById("rt-eq-search");
      if (refreshed) {
        refreshed.focus();
        refreshed.setSelectionRange(pos, pos);
      }
    });
  }

  function getRealtimeSeries(tf, hourlyBuffer) {
    if (tf === "weekly") {
      return {
        title: "Weekly Consumption Profile",
        subtitle: "Last 7 days total consumption (kWh)",
        labels: DATA.DASHBOARD_SERIES.weekly.labels,
        data: DATA.DASHBOARD_SERIES.weekly.current,
        unit: "kWh",
        seriesLabel: "Daily Total"
      };
    }
    if (tf === "monthly") {
      return {
        title: "Monthly Consumption Profile",
        subtitle: "Current 30-day cycle by week (kWh)",
        labels: DATA.DASHBOARD_SERIES.monthly.labels,
        data: DATA.DASHBOARD_SERIES.monthly.current,
        unit: "kWh",
        seriesLabel: "Weekly Total"
      };
    }
    return {
      title: "Hourly Load Curve (Simulated Today)",
      subtitle: "Real-time simulated kW trajectory across 24h intervals",
      labels: DATA.DASHBOARD_SERIES.daily.labels,
      data: hourlyBuffer,
      unit: "kW",
      seriesLabel: "Instantaneous Load"
    };
  }

  /* ------------------------------------------------------------------------
     Page 4: AI Energy Consumption Prediction
     ------------------------------------------------------------------------ */
  function renderPredictions(container, app) {
    const scenario = app.state.forecastScenario;
    const result = FORECAST.predictNext7Days(DATA.HISTORICAL_21D, {
      tariffRate: app.state.settings.tariffRate,
      peakMultiplier: app.state.settings.peakMultiplier,
      occupancyFactor: scenario.occupancyPct / 100,
      coolingDeltaC: scenario.coolingDeltaC
    });

    const hist = result.historyUsed; // 14 days
    const preds = result.predictions; // 7 days

    const combinedLabels = hist.map((h) => h.date).concat(preds.map((p) => p.date));
    const histSeries = hist.map((h) => h.kwh).concat(preds.map(() => null));
    // Bridge last historical point into forecast so curves connect cleanly
    const predSeries = hist
      .map((_, i) => (i === hist.length - 1 ? hist[hist.length - 1].kwh : null))
      .concat(preds.map((p) => p.kwh));
    const bandLower = hist
      .map((_, i) => (i === hist.length - 1 ? hist[hist.length - 1].kwh : null))
      .concat(preds.map((p) => p.lowerKwh));
    const bandUpper = hist
      .map((_, i) => (i === hist.length - 1 ? hist[hist.length - 1].kwh : null))
      .concat(preds.map((p) => p.upperKwh));

    container.innerHTML = `
      <div class="stack-lg">
        <div class="page-header">
          <div class="page-header-text">
            <h2>AI Energy Consumption Prediction</h2>
            <p>7-day electricity demand forecast derived from 21 days of historical facility data.</p>
          </div>
          <div class="page-actions">
            <button class="btn btn-secondary btn-sm" id="pred-reset-scenario" type="button">Reset Scenario</button>
          </div>
        </div>

        <div class="notice-banner">
          <div class="notice-banner-left">
            <span class="badge badge-teal">Statistical Forecasting Prototype</span>
            <span>
              <strong>Model Disclosure:</strong> ${esc(result.model.name)}. Predictions run locally using weighted day-of-week seasonality and trend decomposition — structured via <code>EnerlytixForecastEngine</code> for future ML API integration.
            </span>
          </div>
        </div>

        <!-- Forecast Summary Cards -->
        <section class="grid-4">
          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Next 7 Days Forecast</span>
              <span class="badge badge-coral">Projected</span>
            </div>
            <div class="kpi-value tabular">${fmtKwh(result.summary.totalPredictedKwh)}</div>
            <div class="kpi-foot">
              <span>Daily Avg: ${fmtKwh(result.summary.avgDailyKwh)}</span>
              <span>90% Confidence Band</span>
            </div>
          </div>

          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Estimated 7-Day Cost</span>
              <span class="badge badge-neutral">Tariff-Adjusted</span>
            </div>
            <div class="kpi-value tabular">${fmtInr(result.summary.totalEstimatedCost)}</div>
            <div class="kpi-foot">
              <span>Base ₹${app.state.settings.tariffRate.toFixed(2)}/kWh</span>
              <span>Includes peak TOD</span>
            </div>
          </div>

          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Highest Predicted Day</span>
              <span class="badge badge-orange">Peak Demand</span>
            </div>
            <div class="kpi-value tabular" style="color:var(--accent-peach);">${esc(result.summary.peakDay.day)} · ${esc(result.summary.peakDay.date)}</div>
            <div class="kpi-foot">
              <span>${fmtKwh(result.summary.peakDay.kwh)}</span>
              <span>Window: ${esc(result.summary.peakDay.peakWindow)}</span>
            </div>
          </div>

          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">High-Demand Alert Days</span>
              <span class="badge ${result.summary.highDemandCount > 0 ? "badge-coral" : "badge-green"}">
                ${result.summary.highDemandCount > 0 ? "Actionable" : "Optimal"}
              </span>
            </div>
            <div class="kpi-value tabular">${result.summary.highDemandCount} Days</div>
            <div class="kpi-foot">
              <span>Threshold: ≥ 2,520 kWh/day</span>
              <span>Stagger heavy loads</span>
            </div>
          </div>
        </section>

        <!-- Historical vs Predicted Chart + What-If Controls -->
        <section class="grid-2-1">
          <div class="card">
            <div class="card-head">
              <div>
                <h3 class="card-title">Historical vs Predicted Consumption</h3>
                <p class="card-subtitle">14-day observed history + 7-day statistical forecast with 90% uncertainty band</p>
              </div>
              <span class="badge badge-coral">kWh / day</span>
            </div>
            <div class="chart-wrap" id="pred-main-chart"></div>
            <div class="chart-legend">
              <span class="legend-item"><span class="legend-swatch" style="background:#5eead4;"></span>Historical Consumption</span>
              <span class="legend-item"><span class="legend-swatch" style="background:#f29f7d;"></span>Predicted Consumption</span>
              <span class="legend-item"><span class="legend-swatch" style="background:rgba(242,159,125,0.28);"></span>90% Forecast Band</span>
            </div>
          </div>

          <div class="card" style="display:flex;flex-direction:column;gap:16px;">
            <div>
              <h3 class="card-title">Prediction Explanation</h3>
              <p class="card-subtitle">Key statistical drivers behind the 7-day curve</p>
            </div>
            <div class="suggested-action-box">
              <strong>${esc(result.explanation.headline)}</strong>
              <p style="margin-top:6px;font-size:0.82rem;color:var(--text-beige);">${esc(result.explanation.body)}</p>
            </div>
            <ul class="statement-list" style="font-size:0.81rem;">
              ${result.explanation.drivers.map((d) => `<li>${esc(d)}</li>`).join("")}
            </ul>

            <div style="border-top:1px solid var(--border-subtle);padding-top:14px;display:flex;flex-direction:column;gap:12px;">
              <div style="font-size:0.78rem;text-transform:uppercase;letter-spacing:0.08em;color:var(--accent-coral);font-weight:700;">
                What-If Scenario Simulator
              </div>
              <div class="field">
                <label for="sc-occupancy">Expected Occupancy: <strong class="tabular">${scenario.occupancyPct}%</strong></label>
                <input class="range-input" id="sc-occupancy" type="range" min="75" max="125" step="5" value="${scenario.occupancyPct}" />
              </div>
              <div class="field">
                <label for="sc-temp">Ambient Temperature Shift: <strong class="tabular">${scenario.coolingDeltaC > 0 ? "+" : ""}${scenario.coolingDeltaC}°C</strong></label>
                <input class="range-input" id="sc-temp" type="range" min="-2" max="4" step="1" value="${scenario.coolingDeltaC}" />
              </div>
            </div>
          </div>
        </section>

        <!-- 7-Day Detailed Forecast Table -->
        <section class="card">
          <div class="card-head">
            <div>
              <h3 class="card-title">Next 7 Days Forecast Breakdown</h3>
              <p class="card-subtitle">Daily kWh prediction, confidence range, high-demand risk, and projected electricity bill</p>
            </div>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Day</th>
                  <th>Predicted Usage</th>
                  <th>Confidence Range</th>
                  <th>Peak Risk Window</th>
                  <th>Demand Status</th>
                  <th>Estimated Cost</th>
                </tr>
              </thead>
              <tbody>
                ${preds
                  .map((p) => {
                    const lvlBadge =
                      p.demandLevel === "Peak Risk"
                        ? "badge-critical"
                        : p.demandLevel === "Elevated"
                        ? "badge-orange"
                        : "badge-green";
                    return `
                      <tr>
                        <td style="font-weight:600;color:var(--text-cream);">${esc(p.date)}</td>
                        <td>${esc(p.day)}</td>
                        <td class="tabular" style="font-weight:700;color:var(--accent-peach);">${fmtKwh(p.kwh)}</td>
                        <td class="tabular">${p.lowerKwh.toLocaleString("en-IN")} – ${p.upperKwh.toLocaleString("en-IN")} kWh</td>
                        <td class="tabular">${esc(p.peakWindow)}</td>
                        <td><span class="badge ${lvlBadge}">${esc(p.demandLevel)}</span></td>
                        <td class="tabular" style="font-weight:600;">${fmtInr(p.estimatedCost)}</td>
                      </tr>`;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;

    CHARTS.renderLineChart(document.getElementById("pred-main-chart"), {
      height: 280,
      labels: combinedLabels,
      unit: "kWh",
      band: { lower: bandLower, upper: bandUpper },
      series: [
        { name: "Historical", data: histSeries, color: "#5eead4", fill: true },
        { name: "Predicted", data: predSeries, color: "#f29f7d", dashed: true }
      ]
    });

    document.getElementById("sc-occupancy").addEventListener("input", (e) => {
      app.state.forecastScenario.occupancyPct = Number(e.target.value);
      app.renderCurrentPage();
    });
    document.getElementById("sc-temp").addEventListener("input", (e) => {
      app.state.forecastScenario.coolingDeltaC = Number(e.target.value);
      app.renderCurrentPage();
    });
    document.getElementById("pred-reset-scenario").addEventListener("click", () => {
      app.state.forecastScenario = { occupancyPct: 100, coolingDeltaC: 0 };
      app.showToast("Forecast scenario reset to baseline.", "ok");
      app.renderCurrentPage();
    });
  }

  /* ------------------------------------------------------------------------
     Page 5: Smart Energy Alerts
     ------------------------------------------------------------------------ */
  function renderAlerts(container, app) {
    const f = app.state.alertFilter;
    const search = (f.search || "").toLowerCase();

    const activeCount = app.state.alerts.filter((a) => !a.resolved).length;
    const resolvedCount = app.state.alerts.filter((a) => a.resolved).length;
    const criticalCount = app.state.alerts.filter((a) => !a.resolved && a.severity === "Critical").length;

    const visibleAlerts = app.state.alerts.filter((a) => {
      if (f.status === "active" && a.resolved) return false;
      if (f.status === "resolved" && !a.resolved) return false;
      if (f.severity !== "all" && a.severity !== f.severity) return false;
      if (
        search &&
        !(
          a.title.toLowerCase().includes(search) ||
          a.target.toLowerCase().includes(search) ||
          a.category.toLowerCase().includes(search) ||
          a.description.toLowerCase().includes(search)
        )
      ) {
        return false;
      }
      return true;
    });

    container.innerHTML = `
      <div class="stack-lg">
        <div class="page-header">
          <div class="page-header-text">
            <h2>Smart Energy Alerts</h2>
            <p>Automated notifications for excessive load, off-hours consumption drift, sudden spikes, and wastage.</p>
          </div>
          <div class="page-actions">
            ${
              activeCount > 0
                ? `<button class="btn btn-success btn-sm" id="alerts-resolve-all" type="button">Mark All Resolved</button>`
                : `<button class="btn btn-secondary btn-sm" id="alerts-restore-demo" type="button">Restore Active Demo Alerts</button>`
            }
          </div>
        </div>

        <section class="grid-3">
          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Active Unresolved Alerts</span>
              <span class="badge ${activeCount > 0 ? "badge-coral" : "badge-green"}">${activeCount > 0 ? "Open" : "Clear"}</span>
            </div>
            <div class="kpi-value tabular" style="color:${activeCount > 0 ? "var(--accent-coral)" : "var(--status-green)"};">${activeCount}</div>
            <div class="kpi-foot"><span>Synced with Dashboard KPI</span></div>
          </div>
          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Critical Severity</span>
              <span class="badge badge-critical">Immediate</span>
            </div>
            <div class="kpi-value tabular">${criticalCount}</div>
            <div class="kpi-foot"><span>Requires facility action</span></div>
          </div>
          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Resolved Notifications</span>
              <span class="badge badge-green">Closed</span>
            </div>
            <div class="kpi-value tabular" style="color:var(--status-green);">${resolvedCount}</div>
            <div class="kpi-foot"><span>Audited &amp; logged</span></div>
          </div>
        </section>

        <section class="card">
          <div class="toolbar">
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
              <div class="segmented" role="group" aria-label="Filter alerts by status">
                <button class="seg-btn ${f.status === "all" ? "active" : ""}" data-astatus="all" type="button">All (${app.state.alerts.length})</button>
                <button class="seg-btn ${f.status === "active" ? "active" : ""}" data-astatus="active" type="button">Active (${activeCount})</button>
                <button class="seg-btn ${f.status === "resolved" ? "active" : ""}" data-astatus="resolved" type="button">Resolved (${resolvedCount})</button>
              </div>

              <div class="segmented" role="group" aria-label="Filter alerts by severity">
                <button class="seg-btn ${f.severity === "all" ? "active" : ""}" data-asev="all" type="button">All Severities</button>
                <button class="seg-btn ${f.severity === "Critical" ? "active" : ""}" data-asev="Critical" type="button">Critical</button>
                <button class="seg-btn ${f.severity === "Medium" ? "active" : ""}" data-asev="Medium" type="button">Medium</button>
                <button class="seg-btn ${f.severity === "Low" ? "active" : ""}" data-asev="Low" type="button">Low</button>
              </div>
            </div>

            <div class="search-input-wrap">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <circle cx="9" cy="9" r="5.5"/>
                <path d="M13.5 13.5L17 17" stroke-linecap="round"/>
              </svg>
              <input
                type="search"
                class="input"
                id="alert-search"
                placeholder="Search department, equipment, or alert..."
                value="${esc(f.search)}"
              />
            </div>
          </div>

          <div class="alert-list">
            ${
              visibleAlerts.length
                ? visibleAlerts
                    .map((a) => {
                      const sevCls =
                        a.severity === "Critical"
                          ? "badge-critical"
                          : a.severity === "Medium"
                          ? "badge-orange"
                          : "badge-teal";
                      const cardSevCls = `severity-${a.severity.toLowerCase()}`;
                      return `
                        <article class="card alert-card ${cardSevCls} ${a.resolved ? "is-resolved" : ""}">
                          <div>
                            <div class="alert-meta">
                              <span class="badge ${sevCls}">${esc(a.severity)} Severity</span>
                              <span class="badge badge-neutral">${esc(a.category)}</span>
                              <span style="font-size:0.78rem;color:var(--text-muted);">${esc(a.timestamp)}</span>
                              ${a.resolved ? `<span class="badge badge-green">Resolved</span>` : ""}
                            </div>
                            <h3 class="alert-title">${esc(a.title)}</h3>
                            <div style="font-size:0.82rem;color:var(--accent-peach);font-weight:600;margin-bottom:8px;">
                              Source: ${esc(a.target)}
                            </div>
                            <p class="alert-desc">${esc(a.description)}</p>
                            <div class="suggested-action-box">
                              <strong>Suggested Action:</strong> ${esc(a.suggestedAction)}
                            </div>
                          </div>
                          <div style="display:flex;flex-direction:column;gap:8px;align-items:flex-end;">
                            <button
                              class="btn ${a.resolved ? "btn-secondary" : "btn-primary"} btn-sm"
                              data-toggle-alert="${esc(a.id)}"
                              type="button"
                            >
                              ${a.resolved ? "Reopen Alert" : "Mark as Resolved"}
                            </button>
                            <span class="tabular" style="font-size:0.74rem;color:var(--text-muted);">${esc(a.id)}</span>
                          </div>
                        </article>`;
                    })
                    .join("")
                : `<div class="empty-state">No alerts match your current severity or status filter.</div>`
            }
          </div>
        </section>
      </div>
    `;

    container.querySelectorAll("[data-astatus]").forEach((btn) => {
      btn.addEventListener("click", () => {
        app.state.alertFilter.status = btn.getAttribute("data-astatus");
        app.renderCurrentPage();
      });
    });

    container.querySelectorAll("[data-asev]").forEach((btn) => {
      btn.addEventListener("click", () => {
        app.state.alertFilter.severity = btn.getAttribute("data-asev");
        app.renderCurrentPage();
      });
    });

    const searchInput = document.getElementById("alert-search");
    searchInput.addEventListener("input", (e) => {
      const pos = e.target.selectionStart;
      app.state.alertFilter.search = e.target.value;
      app.renderCurrentPage();
      const refreshed = document.getElementById("alert-search");
      if (refreshed) {
        refreshed.focus();
        refreshed.setSelectionRange(pos, pos);
      }
    });

    container.querySelectorAll("[data-toggle-alert]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-alert");
        const target = app.state.alerts.find((x) => x.id === id);
        if (!target) return;
        target.resolved = !target.resolved;
        app.saveState();
        app.updateChromeCounts();
        app.showToast(
          target.resolved ? `${id} marked as resolved.` : `${id} reopened for investigation.`,
          target.resolved ? "ok" : "warn"
        );
        app.renderCurrentPage();
      });
    });

    const resolveAllBtn = document.getElementById("alerts-resolve-all");
    if (resolveAllBtn) {
      resolveAllBtn.addEventListener("click", () => {
        app.state.alerts.forEach((a) => {
          a.resolved = true;
        });
        app.saveState();
        app.updateChromeCounts();
        app.showToast("All active alerts marked as resolved.", "ok");
        app.renderCurrentPage();
      });
    }

    const restoreBtn = document.getElementById("alerts-restore-demo");
    if (restoreBtn) {
      restoreBtn.addEventListener("click", () => {
        app.state.alerts = JSON.parse(JSON.stringify(DATA.INITIAL_ALERTS));
        app.saveState();
        app.updateChromeCounts();
        app.showToast("Demo alerts restored (3 active).", "warn");
        app.renderCurrentPage();
      });
    }
  }

  /* ------------------------------------------------------------------------
     Page 6: Energy-Saving Recommendations
     ------------------------------------------------------------------------ */
  function renderRecommendations(container, app) {
    const f = app.state.recFilter;
    const search = (f.search || "").toLowerCase();

    const recs = app.state.recommendations;
    const totalKwh = recs.reduce((s, r) => s + r.savingsKwh, 0);
    const totalInr = recs.reduce((s, r) => s + r.savingsInr, 0);
    const implementedRecs = recs.filter((r) => r.implemented);
    const realizedKwh = implementedRecs.reduce((s, r) => s + r.savingsKwh, 0);
    const realizedInr = implementedRecs.reduce((s, r) => s + r.savingsInr, 0);

    const visibleRecs = recs.filter((r) => {
      if (f.status === "pending" && r.implemented) return false;
      if (f.status === "implemented" && !r.implemented) return false;
      if (f.priority !== "all" && r.priority !== f.priority) return false;
      if (
        search &&
        !(
          r.title.toLowerCase().includes(search) ||
          r.problem.toLowerCase().includes(search) ||
          r.improvement.toLowerCase().includes(search) ||
          r.category.toLowerCase().includes(search)
        )
      ) {
        return false;
      }
      return true;
    });

    container.innerHTML = `
      <div class="stack-lg">
        <div class="page-header">
          <div class="page-header-text">
            <h2>Energy-Saving Recommendations</h2>
            <p>Practical operational improvements quantified in monthly kWh reductions and ₹ electricity bill savings.</p>
          </div>
          <div class="page-actions">
            <button class="btn btn-secondary btn-sm" id="rec-view-cost" type="button">Inspect Impact on Bill</button>
          </div>
        </div>

        <section class="grid-3">
          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Total Identified Savings</span>
              <span class="badge badge-teal">Monthly Potential</span>
            </div>
            <div class="kpi-value tabular">${fmtInr(totalInr)}</div>
            <div class="kpi-foot"><span>${fmtKwh(totalKwh)} / month across ${recs.length} actions</span></div>
          </div>

          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Implemented Savings</span>
              <span class="badge badge-green">${implementedRecs.length} / ${recs.length} Active</span>
            </div>
            <div class="kpi-value tabular" style="color:var(--status-green);">${fmtInr(realizedInr)}</div>
            <div class="kpi-foot"><span>${fmtKwh(realizedKwh)} saved monthly</span></div>
          </div>

          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Remaining Opportunity</span>
              <span class="badge badge-coral">Pending Actions</span>
            </div>
            <div class="kpi-value tabular" style="color:var(--accent-peach);">${fmtInr(totalInr - realizedInr)}</div>
            <div class="kpi-foot"><span>${fmtKwh(totalKwh - realizedKwh)} still uncaptured</span></div>
          </div>
        </section>

        <section class="card">
          <div class="toolbar">
            <div style="display:flex;flex-wrap:wrap;gap:10px;align-items:center;">
              <div class="segmented" role="group" aria-label="Filter recommendations by status">
                <button class="seg-btn ${f.status === "all" ? "active" : ""}" data-rstatus="all" type="button">All (${recs.length})</button>
                <button class="seg-btn ${f.status === "pending" ? "active" : ""}" data-rstatus="pending" type="button">Pending (${recs.length - implementedRecs.length})</button>
                <button class="seg-btn ${f.status === "implemented" ? "active" : ""}" data-rstatus="implemented" type="button">Implemented (${implementedRecs.length})</button>
              </div>

              <div class="segmented" role="group" aria-label="Filter recommendations by priority">
                <button class="seg-btn ${f.priority === "all" ? "active" : ""}" data-rprio="all" type="button">All Priorities</button>
                <button class="seg-btn ${f.priority === "High" ? "active" : ""}" data-rprio="High" type="button">High</button>
                <button class="seg-btn ${f.priority === "Medium" ? "active" : ""}" data-rprio="Medium" type="button">Medium</button>
                <button class="seg-btn ${f.priority === "Low" ? "active" : ""}" data-rprio="Low" type="button">Low</button>
              </div>
            </div>

            <div class="search-input-wrap">
              <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
                <circle cx="9" cy="9" r="5.5"/>
                <path d="M13.5 13.5L17 17" stroke-linecap="round"/>
              </svg>
              <input
                type="search"
                class="input"
                id="rec-search"
                placeholder="Search HVAC, lighting, tariff, machinery..."
                value="${esc(f.search)}"
              />
            </div>
          </div>

          <div class="rec-list">
            ${
              visibleRecs.length
                ? visibleRecs
                    .map((r) => {
                      const prioBadge =
                        r.priority === "High"
                          ? "badge-coral"
                          : r.priority === "Medium"
                          ? "badge-orange"
                          : "badge-teal";
                      return `
                        <article class="card rec-card ${r.implemented ? "is-implemented" : ""}">
                          <div>
                            <div class="alert-meta">
                              <span class="badge ${prioBadge}">${esc(r.priority)} Priority</span>
                              <span class="badge badge-neutral">${esc(r.category)}</span>
                              ${r.implemented ? `<span class="badge badge-green">Implemented</span>` : ""}
                            </div>
                            <h3 class="alert-title">${esc(r.title)}</h3>
                            <p style="font-size:0.85rem;color:var(--text-muted);margin-bottom:8px;">
                              <strong style="color:var(--accent-peach);">Identified Problem:</strong> ${esc(r.problem)}
                            </p>
                            <div class="suggested-action-box">
                              <strong style="color:var(--status-green);">Suggested Improvement:</strong> ${esc(r.improvement)}
                            </div>
                          </div>

                          <div class="rec-savings-box">
                            <div class="rec-savings-row">
                              <span>Energy Savings</span>
                              <strong class="tabular">${fmtKwh(r.savingsKwh)}</strong>
                            </div>
                            <div class="rec-savings-row">
                              <span>Cost Savings / mo</span>
                              <strong class="tabular">${fmtInr(r.savingsInr)}</strong>
                            </div>
                            <button
                              class="btn ${r.implemented ? "btn-success" : "btn-primary"} btn-sm"
                              data-toggle-rec="${esc(r.id)}"
                              type="button"
                              style="width:100%;margin-top:4px;"
                            >
                              ${r.implemented ? "Implemented ✓ (Undo)" : "Mark as Implemented"}
                            </button>
                          </div>
                        </article>`;
                    })
                    .join("")
                : `<div class="empty-state">No recommendations match your current filter.</div>`
            }
          </div>
        </section>
      </div>
    `;

    container.querySelectorAll("[data-rstatus]").forEach((btn) => {
      btn.addEventListener("click", () => {
        app.state.recFilter.status = btn.getAttribute("data-rstatus");
        app.renderCurrentPage();
      });
    });

    container.querySelectorAll("[data-rprio]").forEach((btn) => {
      btn.addEventListener("click", () => {
        app.state.recFilter.priority = btn.getAttribute("data-rprio");
        app.renderCurrentPage();
      });
    });

    const searchInput = document.getElementById("rec-search");
    searchInput.addEventListener("input", (e) => {
      const pos = e.target.selectionStart;
      app.state.recFilter.search = e.target.value;
      app.renderCurrentPage();
      const refreshed = document.getElementById("rec-search");
      if (refreshed) {
        refreshed.focus();
        refreshed.setSelectionRange(pos, pos);
      }
    });

    container.querySelectorAll("[data-toggle-rec]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-toggle-rec");
        const rec = app.state.recommendations.find((x) => x.id === id);
        if (!rec) return;
        rec.implemented = !rec.implemented;
        app.saveState();
        app.showToast(
          rec.implemented
            ? `Implemented "${rec.title}" (+${fmtInr(rec.savingsInr)}/mo saved).`
            : `Reverted "${rec.title}" back to pending.`,
          rec.implemented ? "ok" : "warn"
        );
        app.renderCurrentPage();
      });
    });

    document.getElementById("rec-view-cost").addEventListener("click", () => app.navigate("cost"));
  }

  /* ------------------------------------------------------------------------
     Page 7: Electricity Cost Analysis
     ------------------------------------------------------------------------ */
  function renderCostAnalysis(container, app) {
    const mode = app.state.costTrendMode || "monthly";
    const tariffScale = app.state.settings.tariffRate / DATA.DEFAULT_SETTINGS.tariffRate;
    const estMonthlyBill = Math.round(537560 * tariffScale);
    const prevMonthBill = Math.round(561400 * tariffScale);
    const peakHourCost = Math.round(estMonthlyBill * 0.34);
    const normalCost = Math.round(estMonthlyBill * 0.48);
    const offPeakCost = estMonthlyBill - peakHourCost - normalCost;

    const totalPotentialSavings = app.state.recommendations.reduce((s, r) => s + r.savingsInr, 0);
    const realizedSavings = app.state.recommendations
      .filter((r) => r.implemented)
      .reduce((s, r) => s + r.savingsInr, 0);
    const pendingSavings = totalPotentialSavings - realizedSavings;
    const optimizedBill = Math.max(0, estMonthlyBill - pendingSavings);

    const deptCosts = DATA.DEPARTMENTS.map((d) => {
      const monthlyKwh = Math.round(d.dailyKwh * 29.06);
      const costInr = Math.round((d.sharePct / 100) * estMonthlyBill);
      return { name: d.name, short: d.name.split(" ")[0], monthlyKwh, costInr, sharePct: d.sharePct, color: d.color };
    });

    container.innerHTML = `
      <div class="stack-lg">
        <div class="page-header">
          <div class="page-header-text">
            <h2>Electricity Cost Analysis</h2>
            <p>Tariff-aware monthly billing breakdown, departmental expense allocation, and projected savings impact.</p>
          </div>
          <div class="page-actions">
            <div class="segmented" role="group" aria-label="Cost trend timeframe">
              <button class="seg-btn ${mode === "daily" ? "active" : ""}" data-cmode="daily" type="button">Daily Expense</button>
              <button class="seg-btn ${mode === "monthly" ? "active" : ""}" data-cmode="monthly" type="button">Monthly Expense</button>
            </div>
            <button class="btn btn-primary btn-sm" id="cost-export-csv" type="button">
              Export CSV Summary
            </button>
          </div>
        </div>

        <!-- Cost KPI Summary Cards -->
        <section class="grid-4">
          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Estimated Monthly Bill</span>
              <span class="badge badge-coral">Current Cycle</span>
            </div>
            <div class="kpi-value tabular">${fmtInr(estMonthlyBill)}</div>
            <div class="kpi-foot">
              <span class="badge badge-green">-4.2% vs Nov</span>
              <span>Prev: ${fmtInr(prevMonthBill)}</span>
            </div>
          </div>

          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Peak-Hour Expenses</span>
              <span class="badge badge-orange">14:00–18:00 TOD</span>
            </div>
            <div class="kpi-value tabular" style="color:var(--accent-peach);">${fmtInr(peakHourCost)}</div>
            <div class="kpi-foot">
              <span>34% of total bill</span>
              <span>${app.state.settings.peakMultiplier.toFixed(2)}x surcharge</span>
            </div>
          </div>

          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Savings from Recommendations</span>
              <span class="badge badge-green">Actionable</span>
            </div>
            <div class="kpi-value tabular" style="color:var(--status-green);">${fmtInr(totalPotentialSavings)}</div>
            <div class="kpi-foot">
              <span>Implemented: ${fmtInr(realizedSavings)}</span>
              <span>Pending: ${fmtInr(pendingSavings)}</span>
            </div>
          </div>

          <div class="card kpi-card">
            <div class="kpi-top">
              <span class="kpi-label">Projected Optimized Bill</span>
              <span class="badge badge-teal">If All Applied</span>
            </div>
            <div class="kpi-value tabular">${fmtInr(optimizedBill)}</div>
            <div class="kpi-foot">
              <span>Additional ${fmtInr(pendingSavings)} reduction</span>
            </div>
          </div>
        </section>

        <!-- Expense Trend & Peak-Hour Slab Donut -->
        <section class="grid-2-1">
          <div class="card">
            <div class="card-head">
              <div>
                <h3 class="card-title">${mode === "daily" ? "Daily Expense Trend" : "Monthly Expense Trend & YoY Comparison"}</h3>
                <p class="card-subtitle">${mode === "daily" ? "December daily electricity expenditure (₹)" : "Current 6-month cycle vs previous year baseline (₹)"}</p>
              </div>
            </div>
            <div class="chart-wrap" id="cost-trend-chart"></div>
            <div class="chart-legend">
              <span class="legend-item"><span class="legend-swatch" style="background:#f29f7d;"></span>Current Cycle (₹)</span>
              ${
                mode === "monthly"
                  ? `<span class="legend-item"><span class="legend-swatch" style="background:#5eead4;"></span>Previous Year Baseline (₹)</span>`
                  : ""
              }
            </div>
          </div>

          <div class="card">
            <div class="card-head">
              <div>
                <h3 class="card-title">Tariff Slab Breakdown</h3>
                <p class="card-subtitle">Peak vs normal vs off-peak bill share</p>
              </div>
            </div>
            <div class="donut-layout">
              <div class="chart-wrap" id="cost-slab-donut" style="min-height:190px;"></div>
              <div class="donut-list">
                <div class="donut-row">
                  <span class="donut-row-left"><span class="legend-swatch" style="background:#f29f7d;"></span><span class="donut-row-name">Peak Hours (14–18h)</span></span>
                  <span class="donut-row-val">${fmtInr(peakHourCost)}</span>
                </div>
                <div class="donut-row">
                  <span class="donut-row-left"><span class="legend-swatch" style="background:#5eead4;"></span><span class="donut-row-name">Standard Hours</span></span>
                  <span class="donut-row-val">${fmtInr(normalCost)}</span>
                </div>
                <div class="donut-row">
                  <span class="donut-row-left"><span class="legend-swatch" style="background:#4ade80;"></span><span class="donut-row-name">Off-Peak Night</span></span>
                  <span class="donut-row-val">${fmtInr(offPeakCost)}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <!-- Cost per Department & Previous vs Current Month Comparison -->
        <section class="grid-2">
          <div class="card">
            <div class="card-head">
              <div>
                <h3 class="card-title">Electricity Cost per Department</h3>
                <p class="card-subtitle">Monthly departmental bill allocation (₹)</p>
              </div>
            </div>
            <div class="chart-wrap" id="cost-dept-bar"></div>
          </div>

          <div class="card">
            <div class="card-head">
              <div>
                <h3 class="card-title">Previous Month vs Current Month</h3>
                <p class="card-subtitle">Department-level cost comparison (Nov vs Dec Est.)</p>
              </div>
            </div>
            <div class="chart-wrap" id="cost-mom-bar"></div>
            <div class="chart-legend">
              <span class="legend-item"><span class="legend-swatch" style="background:#5eead4;"></span>Previous Month (Nov)</span>
              <span class="legend-item"><span class="legend-swatch" style="background:#f29f7d;"></span>Current Month (Dec Est.)</span>
            </div>
          </div>
        </section>

        <!-- Departmental Cost Table -->
        <section class="card">
          <div class="card-head">
            <div>
              <h3 class="card-title">Department Expense Ledger</h3>
              <p class="card-subtitle">Detailed monthly kWh, share percentage, and estimated billing</p>
            </div>
          </div>
          <div class="table-scroll">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Department</th>
                  <th>Monthly Energy</th>
                  <th>Bill Share</th>
                  <th>Previous Month</th>
                  <th>Current Month (Est.)</th>
                  <th>Variance</th>
                </tr>
              </thead>
              <tbody>
                ${deptCosts
                  .map((d) => {
                    const prev = Math.round(d.costInr * 1.044);
                    const diff = d.costInr - prev;
                    return `
                      <tr>
                        <td style="font-weight:600;color:var(--text-cream);">
                          <span class="legend-swatch" style="display:inline-block;margin-right:8px;background:${d.color};"></span>
                          ${esc(d.name)}
                        </td>
                        <td class="tabular">${fmtKwh(d.monthlyKwh)}</td>
                        <td class="tabular">${d.sharePct}%</td>
                        <td class="tabular">${fmtInr(prev)}</td>
                        <td class="tabular" style="font-weight:600;color:var(--accent-peach);">${fmtInr(d.costInr)}</td>
                        <td><span class="badge badge-green">${fmtInr(diff)}</span></td>
                      </tr>`;
                  })
                  .join("")}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    `;

    if (mode === "daily") {
      CHARTS.renderLineChart(document.getElementById("cost-trend-chart"), {
        labels: DATA.COST_HISTORY.dailyLabels,
        unit: "₹",
        series: [
          {
            name: "Daily Spend",
            data: DATA.COST_HISTORY.dailyInr.map((v) => Math.round(v * tariffScale)),
            color: "#f29f7d",
            fill: true
          }
        ]
      });
    } else {
      CHARTS.renderLineChart(document.getElementById("cost-trend-chart"), {
        labels: DATA.COST_HISTORY.monthlyLabels,
        unit: "₹",
        series: [
          {
            name: "Current Cycle",
            data: DATA.COST_HISTORY.currentYearInr.map((v) => Math.round(v * tariffScale)),
            color: "#f29f7d",
            fill: true
          },
          {
            name: "Previous Year",
            data: DATA.COST_HISTORY.previousYearInr.map((v) => Math.round(v * tariffScale)),
            color: "#5eead4",
            dashed: true
          }
        ]
      });
    }

    CHARTS.renderDonutChart(document.getElementById("cost-slab-donut"), {
      items: [
        { label: "Peak Hours", value: peakHourCost, color: "#f29f7d" },
        { label: "Standard Hours", value: normalCost, color: "#5eead4" },
        { label: "Off-Peak Night", value: offPeakCost, color: "#4ade80" }
      ],
      centerValue: fmtInr(estMonthlyBill),
      centerSub: "Est. Monthly Bill",
      unit: "₹"
    });

    CHARTS.renderBarChart(document.getElementById("cost-dept-bar"), {
      labels: deptCosts.map((d) => d.short),
      colorsPerBar: deptCosts.map((d) => d.color),
      series: [{ name: "Monthly Cost", data: deptCosts.map((d) => d.costInr), color: "#f29f7d" }],
      unit: "₹"
    });

    CHARTS.renderBarChart(document.getElementById("cost-mom-bar"), {
      labels: deptCosts.map((d) => d.short),
      series: [
        { name: "Previous Month", data: deptCosts.map((d) => Math.round(d.costInr * 1.044)), color: "#5eead4" },
        { name: "Current Month", data: deptCosts.map((d) => d.costInr), color: "#f29f7d" }
      ],
      unit: "₹"
    });

    container.querySelectorAll("[data-cmode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        app.state.costTrendMode = btn.getAttribute("data-cmode");
        app.renderCurrentPage();
      });
    });

    document.getElementById("cost-export-csv").addEventListener("click", () => {
      const lines = ["Department,Monthly_kWh,Share_Pct,Prev_Month_INR,Current_Est_INR"];
      deptCosts.forEach((d) => {
        const prev = Math.round(d.costInr * 1.044);
        lines.push(`"${d.name}",${d.monthlyKwh},${d.sharePct},${prev},${d.costInr}`);
      });
      const blob = new Blob([lines.join("\n")], { type: "text/csv;charset=utf-8;" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "enerlytix-cost-analysis.csv";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      app.showToast("Exported enerlytix-cost-analysis.csv", "ok");
    });
  }

  /* ------------------------------------------------------------------------
     Page 8: Settings
     ------------------------------------------------------------------------ */
  function renderSettings(container, app) {
    const s = app.state.settings;

    container.innerHTML = `
      <div class="stack-lg">
        <div class="page-header">
          <div class="page-header-text">
            <h2>System Settings</h2>
            <p>Configure facility metadata, commercial tariff parameters, simulation cadence, and alert preferences.</p>
          </div>
          <div class="page-actions">
            <button class="btn btn-secondary btn-sm" id="set-reset-btn" type="button">Reset Defaults</button>
            <button class="btn btn-primary btn-sm" id="set-save-btn" type="button">Save Preferences</button>
          </div>
        </div>

        <form id="settings-form" class="grid-2">
          <div class="card stack-lg">
            <div>
              <h3 class="card-title">Facility &amp; Tariff Configuration</h3>
              <p class="card-subtitle">Changes immediately update Cost Analysis and AI Forecast projections</p>
            </div>

            <div class="field">
              <label for="cfg-facility">Facility / Building Name</label>
              <input class="input" id="cfg-facility" type="text" value="${esc(s.facilityName)}" required />
            </div>

            <div class="form-grid">
              <div class="field">
                <label for="cfg-tariff">Base Electricity Tariff (₹ / kWh)</label>
                <input class="input" id="cfg-tariff" type="number" step="0.05" min="2" max="25" value="${s.tariffRate}" required />
                <span class="field-hint">Default commercial rate: ₹7.55 / kWh</span>
              </div>

              <div class="field">
                <label for="cfg-peak-mult">Peak TOD Tariff Multiplier</label>
                <input class="input" id="cfg-peak-mult" type="number" step="0.02" min="1" max="2.5" value="${s.peakMultiplier}" required />
                <span class="field-hint">Applied during 14:00 – 18:00 peak window</span>
              </div>
            </div>

            <div class="form-grid">
              <div class="field">
                <label for="cfg-budget">Daily Energy Threshold (kWh)</label>
                <input class="input" id="cfg-budget" type="number" step="50" min="500" max="20000" value="${s.dailyBudgetKwh}" required />
              </div>

              <div class="field">
                <label for="cfg-tf">Default Dashboard Timeframe</label>
                <select class="select" id="cfg-tf">
                  <option value="daily" ${s.defaultTimeframe === "daily" ? "selected" : ""}>Daily</option>
                  <option value="weekly" ${s.defaultTimeframe === "weekly" ? "selected" : ""}>Weekly</option>
                  <option value="monthly" ${s.defaultTimeframe === "monthly" ? "selected" : ""}>Monthly</option>
                </select>
              </div>
            </div>
          </div>

          <div class="card stack-lg">
            <div>
              <h3 class="card-title">Telemetry &amp; Alert Preferences</h3>
              <p class="card-subtitle">Control simulated live updates and anomaly notification channels</p>
            </div>

            <div class="toggle-row">
              <div>
                <div style="font-weight:600;color:var(--text-cream);font-size:0.88rem;">Simulated Live Telemetry Stream</div>
                <div style="font-size:0.78rem;color:var(--text-muted);">Periodically refresh Real-Time Monitoring metrics</div>
              </div>
              <label class="switch">
                <input type="checkbox" id="cfg-live" ${s.liveSimulation ? "checked" : ""} />
                <span class="slider"></span>
              </label>
            </div>

            <div class="field">
              <label for="cfg-interval">Simulation Refresh Interval</label>
              <select class="select" id="cfg-interval">
                <option value="1500" ${s.simIntervalMs === 1500 ? "selected" : ""}>Fast (1.5 seconds)</option>
                <option value="2500" ${s.simIntervalMs === 2500 ? "selected" : ""}>Standard (2.5 seconds)</option>
                <option value="5000" ${s.simIntervalMs === 5000 ? "selected" : ""}>Relaxed (5.0 seconds)</option>
              </select>
            </div>

            <div class="toggle-row">
              <div>
                <div style="font-weight:600;color:var(--text-cream);font-size:0.88rem;">High Peak-Load Notifications</div>
                <div style="font-size:0.78rem;color:var(--text-muted);">Flag sudden demand ramps during TOD tariff hours</div>
              </div>
              <label class="switch">
                <input type="checkbox" id="cfg-n-high" ${s.notifyHighLoad ? "checked" : ""} />
                <span class="slider"></span>
              </label>
            </div>

            <div class="toggle-row">
              <div>
                <div style="font-weight:600;color:var(--text-cream);font-size:0.88rem;">Off-Hours Base-Load Drift Alerts</div>
                <div style="font-size:0.78rem;color:var(--text-muted);">Detect unexpected usage between 22:00 and 06:00</div>
              </div>
              <label class="switch">
                <input type="checkbox" id="cfg-n-off" ${s.notifyOffHours ? "checked" : ""} />
                <span class="slider"></span>
              </label>
            </div>

            <div class="toggle-row">
              <div>
                <div style="font-weight:600;color:var(--text-cream);font-size:0.88rem;">Equipment Efficiency Warnings</div>
                <div style="font-size:0.78rem;color:var(--text-muted);">Warn when chillers or machinery exceed rated kW curve</div>
              </div>
              <label class="switch">
                <input type="checkbox" id="cfg-n-eq" ${s.notifyEquipment ? "checked" : ""} />
                <span class="slider"></span>
              </label>
            </div>
          </div>
        </form>
      </div>
    `;

    const saveHandler = () => {
      app.state.settings.facilityName = document.getElementById("cfg-facility").value.trim() || DATA.DEFAULT_SETTINGS.facilityName;
      app.state.settings.tariffRate = Math.max(2, Number(document.getElementById("cfg-tariff").value) || 7.55);
      app.state.settings.peakMultiplier = Math.max(1, Number(document.getElementById("cfg-peak-mult").value) || 1.32);
      app.state.settings.dailyBudgetKwh = Math.max(500, Number(document.getElementById("cfg-budget").value) || 2600);
      app.state.settings.defaultTimeframe = document.getElementById("cfg-tf").value;
      app.state.dashboardTimeframe = app.state.settings.defaultTimeframe;
      app.state.settings.liveSimulation = document.getElementById("cfg-live").checked;
      app.state.settings.simIntervalMs = Number(document.getElementById("cfg-interval").value) || 2500;
      app.state.settings.notifyHighLoad = document.getElementById("cfg-n-high").checked;
      app.state.settings.notifyOffHours = document.getElementById("cfg-n-off").checked;
      app.state.settings.notifyEquipment = document.getElementById("cfg-n-eq").checked;

      app.saveState();
      app.syncSimulationTimer();
      app.updateChromeCounts();
      app.showToast("Preferences saved and applied across ENERLYTIX.", "ok");
    };

    document.getElementById("set-save-btn").addEventListener("click", saveHandler);
    document.getElementById("settings-form").addEventListener("submit", (e) => {
      e.preventDefault();
      saveHandler();
    });

    document.getElementById("set-reset-btn").addEventListener("click", () => {
      app.resetAllState();
      app.showToast("All settings and demo data restored to defaults.", "warn");
      app.renderCurrentPage();
    });
  }

  global.ENERLYTIX_PAGES = {
    overview: renderOverview,
    dashboard: renderDashboard,
    realtime: renderRealtime,
    predictions: renderPredictions,
    alerts: renderAlerts,
    recommendations: renderRecommendations,
    cost: renderCostAnalysis,
    settings: renderSettings
  };
})(window);
