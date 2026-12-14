/* ==========================================================================
   ENERLYTIX — Application Controller, Router & Simulated Telemetry Engine
   ========================================================================== */

(function (global) {
  "use strict";

  const STORAGE_KEY = "enerlytix_state_v1";
  const DATA = global.ENERLYTIX_DATA;
  const PAGES = global.ENERLYTIX_PAGES;

  const ROUTE_META = {
    overview: { eyebrow: "ENERLYTIX Suite", title: "Overview", cta: "Explore Dashboard", ctaRoute: "dashboard" },
    dashboard: { eyebrow: "Executive Analytics", title: "Energy Dashboard", cta: "Live Monitoring", ctaRoute: "realtime" },
    realtime: { eyebrow: "Simulated Telemetry", title: "Real-Time Monitoring", cta: "View Alerts", ctaRoute: "alerts" },
    predictions: { eyebrow: "Forecast Prototype", title: "AI Predictions", cta: "Cost Analysis", ctaRoute: "cost" },
    alerts: { eyebrow: "Anomaly Management", title: "Smart Alerts", cta: "Recommendations", ctaRoute: "recommendations" },
    recommendations: { eyebrow: "Optimization Engine", title: "Energy Recommendations", cta: "Cost Analysis", ctaRoute: "cost" },
    cost: { eyebrow: "Financial Telemetry", title: "Cost Analysis", cta: "AI Predictions", ctaRoute: "predictions" },
    settings: { eyebrow: "Configuration", title: "Settings", cta: "Explore Dashboard", ctaRoute: "dashboard" }
  };

  function createInitialSimulation() {
    return {
      todayKwh: 2450,
      powerFactor: 0.95,
      lastUpdated: formatNow(),
      hourlyBuffer: DATA.DASHBOARD_SERIES.daily.current.slice(),
      departments: DATA.DEPARTMENTS.map((d) => ({
        id: d.id,
        name: d.name,
        color: d.color,
        baseKw: d.baseKw,
        liveKw: d.baseKw
      })),
      floors: DATA.FLOORS.map((f) => ({
        id: f.id,
        name: f.name,
        capacityKw: f.capacityKw,
        baseKw: f.currentKw,
        liveKw: f.currentKw
      })),
      equipment: DATA.EQUIPMENT.map((e) => Object.assign({ baseKw: e.liveKw }, e)),
      meters: DATA.SMART_METERS.map((m) => Object.assign({ baseLoadPct: m.loadPct }, m))
    };
  }

  function formatNow() {
    const d = new Date();
    return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  }

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  class EnerlytixApp {
    constructor() {
      this.state = this.loadState();
      this.currentRoute = this.resolveInitialRoute();
      this.simTimer = null;
      this.init();
    }

    loadState() {
      const defaults = {
        settings: clone(DATA.DEFAULT_SETTINGS),
        alerts: clone(DATA.INITIAL_ALERTS),
        recommendations: clone(DATA.INITIAL_RECOMMENDATIONS),
        dashboardTimeframe: "daily",
        realtimeTimeframe: "daily",
        realtimeSearch: "",
        costTrendMode: "monthly",
        forecastScenario: { occupancyPct: 100, coolingDeltaC: 0 },
        alertFilter: { status: "all", severity: "all", search: "" },
        recFilter: { status: "all", priority: "all", search: "" },
        sidebarCollapsed: false,
        sim: createInitialSimulation()
      };

      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (!raw) return defaults;
        const parsed = JSON.parse(raw);
        return {
          ...defaults,
          settings: { ...defaults.settings, ...(parsed.settings || {}) },
          alerts: Array.isArray(parsed.alerts) ? parsed.alerts : defaults.alerts,
          recommendations: Array.isArray(parsed.recommendations)
            ? parsed.recommendations
            : defaults.recommendations,
          sidebarCollapsed: Boolean(parsed.sidebarCollapsed),
          dashboardTimeframe: (parsed.settings && parsed.settings.defaultTimeframe) || defaults.dashboardTimeframe
        };
      } catch (_) {
        return defaults;
      }
    }

    saveState() {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            settings: this.state.settings,
            alerts: this.state.alerts,
            recommendations: this.state.recommendations,
            sidebarCollapsed: this.state.sidebarCollapsed
          })
        );
      } catch (_) {
        // Ignore storage errors in restricted environments
      }
    }

    resetAllState() {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch (_) {}
      this.state = this.loadState();
      this.syncSimulationTimer();
      this.updateChromeCounts();
    }

    resolveInitialRoute() {
      const hash = (window.location.hash || "").replace(/^#/, "").trim();
      return ROUTE_META[hash] ? hash : "overview";
    }

    init() {
      this.bindShellEvents();
      if (this.state.sidebarCollapsed) {
        document.getElementById("app-shell").classList.add("sidebar-collapsed");
      }
      this.updateChromeCounts();
      this.navigate(this.currentRoute, false);
      this.syncSimulationTimer();
    }

    bindShellEvents() {
      const shell = document.getElementById("app-shell");

      // Sidebar navigation items
      document.querySelectorAll("#sidebar-nav .nav-item, .brand[data-route]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          const route = btn.getAttribute("data-route");
          if (route) {
            this.navigate(route);
            shell.classList.remove("mobile-nav-open");
          }
        });
      });

      // Desktop sidebar collapse
      document.getElementById("sidebar-collapse-btn").addEventListener("click", () => {
        this.state.sidebarCollapsed = !this.state.sidebarCollapsed;
        shell.classList.toggle("sidebar-collapsed", this.state.sidebarCollapsed);
        this.saveState();
      });

      // Mobile drawer open/close
      document.getElementById("mobile-menu-btn").addEventListener("click", () => {
        shell.classList.add("mobile-nav-open");
      });
      document.getElementById("sidebar-backdrop").addEventListener("click", () => {
        shell.classList.remove("mobile-nav-open");
      });

      // Topbar alert shortcut & CTA
      document.getElementById("topbar-alert-btn").addEventListener("click", () => {
        this.navigate("alerts");
      });
      document.getElementById("topbar-cta-btn").addEventListener("click", () => {
        const meta = ROUTE_META[this.currentRoute] || ROUTE_META.overview;
        this.navigate(meta.ctaRoute);
      });

      // Browser back/forward hash support
      window.addEventListener("hashchange", () => {
        const route = this.resolveInitialRoute();
        if (route !== this.currentRoute) {
          this.navigate(route, false);
        }
      });
    }

    navigate(route, updateHash = true) {
      if (!ROUTE_META[route]) route = "overview";
      this.currentRoute = route;

      if (updateHash && window.location.hash !== `#${route}`) {
        history.replaceState(null, "", `#${route}`);
      }

      // Active sidebar item
      document.querySelectorAll("#sidebar-nav .nav-item").forEach((item) => {
        item.classList.toggle("active", item.getAttribute("data-route") === route);
      });

      // Topbar metadata
      const meta = ROUTE_META[route];
      document.getElementById("topbar-eyebrow").textContent = meta.eyebrow;
      document.getElementById("topbar-title").textContent = meta.title;
      document.getElementById("topbar-cta-btn").textContent = meta.cta;

      this.renderCurrentPage();
      const pageEl = document.getElementById("page-content");
      if (pageEl) pageEl.scrollTop = 0;
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    renderCurrentPage() {
      const container = document.getElementById("page-content");
      const renderer = PAGES[this.currentRoute];
      if (container && renderer) {
        renderer(container, this);
      }
    }

    getActiveAlertCount() {
      return this.state.alerts.filter((a) => !a.resolved).length;
    }

    updateChromeCounts() {
      const activeAlerts = this.getActiveAlertCount();

      const sidebarBadge = document.getElementById("sidebar-alert-badge");
      if (sidebarBadge) {
        sidebarBadge.textContent = String(activeAlerts);
        sidebarBadge.classList.toggle("zero", activeAlerts === 0);
      }

      const topAlertCount = document.getElementById("topbar-alert-count");
      const topAlertBtn = document.getElementById("topbar-alert-btn");
      if (topAlertCount && topAlertBtn) {
        topAlertCount.textContent = activeAlerts === 1 ? "1 Alert" : `${activeAlerts} Alerts`;
        topAlertBtn.classList.toggle("clear", activeAlerts === 0);
      }

      const facName = document.getElementById("sidebar-facility-name");
      const facMeta = document.getElementById("sidebar-facility-meta");
      const simStatus = document.getElementById("sidebar-sim-status");
      const simDot = document.getElementById("sidebar-sim-dot");

      if (facName) facName.textContent = this.state.settings.facilityName;
      if (facMeta) {
        facMeta.textContent = `Tariff: ₹${this.state.settings.tariffRate.toFixed(2)}/kWh · 4 Meters Online`;
      }
      if (simStatus) {
        simStatus.textContent = this.state.settings.liveSimulation
          ? "Simulated Telemetry"
          : "Simulation Paused";
      }
      if (simDot) {
        simDot.classList.toggle("paused", !this.state.settings.liveSimulation);
      }

      this.updateLiveLoadBadge();
    }

    updateLiveLoadBadge() {
      const totalKw = this.state.sim.departments.reduce((s, d) => s + d.liveKw, 0);
      const badge = document.getElementById("topbar-live-load");
      if (badge) {
        const suffix = this.state.settings.liveSimulation ? "Live (Simulated)" : "Paused (Simulated)";
        badge.textContent = `${totalKw.toFixed(1)} kW · ${suffix}`;
      }
    }

    syncSimulationTimer() {
      if (this.simTimer) {
        clearInterval(this.simTimer);
        this.simTimer = null;
      }
      if (this.state.settings.liveSimulation) {
        this.simTimer = setInterval(() => {
          this.tickSimulation(false);
        }, this.state.settings.simIntervalMs);
      }
      this.updateChromeCounts();
    }

    tickSimulation(manual) {
      const sim = this.state.sim;
      const jitter = (base, pct) => {
        const delta = (Math.random() * 2 - 1) * base * pct;
        return Math.max(0.5, Number((base + delta).toFixed(1)));
      };

      sim.departments.forEach((d) => {
        d.liveKw = jitter(d.baseKw, 0.065);
      });

      sim.floors.forEach((f) => {
        f.liveKw = jitter(f.baseKw, 0.06);
      });

      sim.equipment.forEach((eq) => {
        eq.liveKw = jitter(eq.baseKw, 0.075);
      });

      sim.meters.forEach((m) => {
        m.loadPct = Math.min(96, Math.max(30, Math.round(m.baseLoadPct + (Math.random() * 6 - 3))));
      });

      const totalKw = sim.departments.reduce((s, d) => s + d.liveKw, 0);
      sim.todayKwh = Math.max(2450, sim.todayKwh + (Math.random() > 0.4 ? 1 : 0));
      sim.powerFactor = Number((0.94 + Math.random() * 0.03).toFixed(2));
      sim.lastUpdated = formatNow();

      // Nudge latest point of hourly buffer slightly to reflect live stream
      const lastIdx = sim.hourlyBuffer.length - 1;
      sim.hourlyBuffer[lastIdx] = Math.round(totalKw * 0.56);

      this.updateLiveLoadBadge();

      // Re-render Realtime page smoothly unless user is actively typing in search input
      if (this.currentRoute === "realtime") {
        const activeEl = document.activeElement;
        const isTyping = activeEl && activeEl.id === "rt-eq-search";
        if (!isTyping) {
          this.renderCurrentPage();
        }
      }

      if (manual) {
        this.showToast(`Simulated sample tick captured (${totalKw.toFixed(1)} kW).`, "ok");
      }
    }

    showToast(message, tone = "ok") {
      const stack = document.getElementById("toast-container");
      if (!stack) return;
      const toast = document.createElement("div");
      toast.className = `toast ${tone === "warn" ? "warn" : ""}`;
      toast.innerHTML = `<span class="toast-dot"></span><span>${message
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")}</span>`;
      stack.appendChild(toast);
      setTimeout(() => {
        toast.remove();
      }, 3200);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    global.enerlytixApp = new EnerlytixApp();
  });
})(window);
