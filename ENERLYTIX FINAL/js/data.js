/* ==========================================================================
   ENERLYTIX — Structured Facility Energy & Cost Sample Datasets
   All telemetry values are realistic commercial sample data (simulated).
   ========================================================================== */

(function (global) {
  "use strict";

  const DEFAULT_SETTINGS = {
    facilityName: "Meridian Tech Park · Tower A",
    tariffRate: 7.55,          // ₹ per kWh base commercial tariff
    peakMultiplier: 1.32,      // Peak TOD tariff multiplier (14:00 - 18:00)
    dailyBudgetKwh: 2600,
    defaultTimeframe: "daily", // daily | weekly | monthly
    liveSimulation: true,
    simIntervalMs: 2500,
    notifyHighLoad: true,
    notifyOffHours: true,
    notifyEquipment: true
  };

  // Dashboard timeframe series (Daily defaults to 2,450 kWh & ₹18,500)
  const DASHBOARD_SERIES = {
    daily: {
      label: "Today (24-Hour Profile)",
      totalKwh: 2450,
      prevKwh: 2618,
      estimatedCost: 18500,
      efficiencyPct: 86.4,
      potentialSavingsPct: 12,
      peakDemandKw: 148.6,
      peakWindow: "14:00 – 17:30",
      labels: ["00:00", "02:00", "04:00", "06:00", "08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00"],
      current: [48, 44, 42, 66, 108, 128, 134, 149, 144, 118, 86, 62],
      previous: [54, 49, 46, 70, 115, 136, 142, 156, 152, 126, 92, 68]
    },
    weekly: {
      label: "This Week (Mon – Sun)",
      totalKwh: 16840,
      prevKwh: 17910,
      estimatedCost: 127142,
      efficiencyPct: 85.1,
      potentialSavingsPct: 12,
      peakDemandKw: 156.2,
      peakWindow: "Thu · 15:00",
      labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      current: [2520, 2610, 2490, 2680, 2450, 1190, 900],
      previous: [2680, 2740, 2650, 2810, 2620, 1340, 1070]
    },
    monthly: {
      label: "Current Billing Cycle (30 Days)",
      totalKwh: 71200,
      prevKwh: 75850,
      estimatedCost: 537560,
      efficiencyPct: 84.6,
      potentialSavingsPct: 12,
      peakDemandKw: 161.4,
      peakWindow: "Week 3 · Tue 14:30",
      labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4"],
      current: [17920, 17450, 18580, 17250],
      previous: [19100, 18820, 19450, 18480]
    }
  };

  // Department Breakdown (Sums to 2,450 kWh for daily baseline)
  const DEPARTMENTS = [
    { id: "hvac", name: "HVAC & Climate", dailyKwh: 931, baseKw: 43.2, sharePct: 38, floor: "Roof / Central", color: "#f29f7d" },
    { id: "prod", name: "Production & Labs", dailyKwh: 637, baseKw: 29.8, sharePct: 26, floor: "Floor 1", color: "#5eead4" },
    { id: "it", name: "Data & IT Core", dailyKwh: 392, baseKw: 17.5, sharePct: 16, floor: "Floor 3", color: "#4ade80" },
    { id: "light", name: "Lighting & Signage", dailyKwh: 294, baseKw: 13.1, sharePct: 12, floor: "All Floors", color: "#fb923c" },
    { id: "utility", name: "Elevators & Pantry", dailyKwh: 196, baseKw: 8.8, sharePct: 8, floor: "Ground & Core", color: "#ddd4c4" }
  ];

  // Building Floors
  const FLOORS = [
    { id: "b1", name: "Basement · Chillers & Pumps", dailyKwh: 410, currentKw: 19.2, capacityKw: 28 },
    { id: "g0", name: "Ground · Lobby & Security", dailyKwh: 285, currentKw: 12.6, capacityKw: 22 },
    { id: "f1", name: "Floor 1 · Operations & Assembly", dailyKwh: 680, currentKw: 31.4, capacityKw: 45 },
    { id: "f2", name: "Floor 2 · Corporate Offices", dailyKwh: 495, currentKw: 22.8, capacityKw: 34 },
    { id: "f3", name: "Floor 3 · Server Room & AHU", dailyKwh: 580, currentKw: 26.4, capacityKw: 36 }
  ];

  // Monitored Machines & Equipment
  const EQUIPMENT = [
    { id: "eq-1", name: "Centrifugal Chiller #1", dept: "HVAC & Climate", floor: "Basement", ratedKw: 40, liveKw: 31.8, dailyKwh: 512, status: "High Load", efficiency: 79 },
    { id: "eq-2", name: "CNC Fabrication Line B", dept: "Production & Labs", floor: "Floor 1", ratedKw: 32, liveKw: 23.4, dailyKwh: 384, status: "Optimal", efficiency: 91 },
    { id: "eq-3", name: "Server Rack Cluster A-D", dept: "Data & IT Core", floor: "Floor 3", ratedKw: 22, liveKw: 17.5, dailyKwh: 392, status: "Optimal", efficiency: 94 },
    { id: "eq-4", name: "Air Compressor Unit #2", dept: "Production & Labs", floor: "Floor 1", ratedKw: 18, liveKw: 14.9, dailyKwh: 210, status: "Idle Draw", efficiency: 68 },
    { id: "eq-5", name: "Floor 2 AHU & Dampers", dept: "HVAC & Climate", floor: "Floor 2", ratedKw: 16, liveKw: 11.4, dailyKwh: 245, status: "Optimal", efficiency: 88 },
    { id: "eq-6", name: "Facade & Atrium LED Grid", dept: "Lighting & Signage", floor: "Ground", ratedKw: 12, liveKw: 6.2, dailyKwh: 138, status: "Idle Draw", efficiency: 74 }
  ];

  // Smart Energy Meters (Simulated)
  const SMART_METERS = [
    { id: "MTR-MAIN-01", location: "Main Incomer LT Panel", protocol: "Modbus TCP (Sim)", loadPct: 68, powerFactor: 0.96, voltage: "415.2 V", status: "Online" },
    { id: "MTR-HVAC-02", location: "Chiller Plant Sub-Meter", protocol: "BACnet IP (Sim)", loadPct: 79, powerFactor: 0.93, voltage: "414.8 V", status: "Online" },
    { id: "MTR-PROD-03", location: "Floor 1 Machinery Feeder", protocol: "MQTT Telemetry (Sim)", loadPct: 64, powerFactor: 0.91, voltage: "413.6 V", status: "Online" },
    { id: "MTR-IT-04", location: "Data Core UPS Output", protocol: "SNMP v3 (Sim)", loadPct: 58, powerFactor: 0.99, voltage: "230.4 V", status: "Simulated" }
  ];

  // 21-Day Historical Consumption (kWh) ending Yesterday for AI Forecast Engine
  // Includes realistic weekday highs and weekend dips
  const HISTORICAL_21D = [
    { date: "Nov 23", day: "Mon", kwh: 2540, tempC: 27 },
    { date: "Nov 24", day: "Tue", kwh: 2620, tempC: 28 },
    { date: "Nov 25", day: "Wed", kwh: 2580, tempC: 28 },
    { date: "Nov 26", day: "Thu", kwh: 2690, tempC: 29 },
    { date: "Nov 27", day: "Fri", kwh: 2510, tempC: 27 },
    { date: "Nov 28", day: "Sat", kwh: 1310, tempC: 26 },
    { date: "Nov 29", day: "Sun", kwh: 1020, tempC: 25 },
    { date: "Nov 30", day: "Mon", kwh: 2490, tempC: 27 },
    { date: "Dec 01", day: "Tue", kwh: 2595, tempC: 28 },
    { date: "Dec 02", day: "Wed", kwh: 2530, tempC: 28 },
    { date: "Dec 03", day: "Thu", kwh: 2710, tempC: 30 },
    { date: "Dec 04", day: "Fri", kwh: 2480, tempC: 27 },
    { date: "Dec 05", day: "Sat", kwh: 1240, tempC: 26 },
    { date: "Dec 06", day: "Sun", kwh: 960, tempC: 25 },
    { date: "Dec 07", day: "Mon", kwh: 2520, tempC: 28 },
    { date: "Dec 08", day: "Tue", kwh: 2610, tempC: 29 },
    { date: "Dec 09", day: "Wed", kwh: 2490, tempC: 27 },
    { date: "Dec 10", day: "Thu", kwh: 2680, tempC: 30 },
    { date: "Dec 11", day: "Fri", kwh: 2450, tempC: 28 },
    { date: "Dec 12", day: "Sat", kwh: 1190, tempC: 26 },
    { date: "Dec 13", day: "Sun", kwh: 900, tempC: 25 }
  ];

  // Initial Smart Alerts (3 Active + 2 Resolved = covers all 5 alert types)
  const INITIAL_ALERTS = [
    {
      id: "ALT-104",
      category: "Equipment consuming excessive electricity",
      title: "Centrifugal Chiller #1 Drawing 24% Above Rated Curve",
      target: "HVAC & Climate · Centrifugal Chiller #1",
      timestamp: "Today, 11:18 AM",
      severity: "Critical",
      description: "Chiller #1 power draw climbed to 31.8 kW at partial building occupancy while chilled-water delta-T narrowed to 2.8°C, indicating condenser fouling or valve bypass.",
      suggestedAction: "Inspect condenser approach temperature and raise chilled-water supply setpoint from 6.5°C to 8.0°C during mid-day load.",
      resolved: false
    },
    {
      id: "ALT-103",
      category: "Unusual consumption during non-working hours",
      title: "Overnight Base-Load Drift Detected on Floor 1",
      target: "Production & Labs · Air Compressor Unit #2",
      timestamp: "Today, 02:45 AM",
      severity: "Medium",
      description: "Floor 1 maintained a 14.9 kW continuous load between 00:30 and 04:30 despite zero scheduled production shifts, caused by an unisolated compressed air header.",
      suggestedAction: "Enable automated solenoid shutoff timer at 21:00 and schedule a pneumatic leak inspection on Bay 3.",
      resolved: false
    },
    {
      id: "ALT-102",
      category: "Sudden increases in power usage",
      title: "Rapid 38 kW Demand Ramp During Peak Tariff Window",
      target: "Building Main Incomer · Floor 1 & HVAC",
      timestamp: "Yesterday, 03:10 PM",
      severity: "Critical",
      description: "Simultaneous startup of CNC Line B and AHU-3 boost fans pushed peak demand to 156.2 kW inside the 14:00–18:00 high-tariff window.",
      suggestedAction: "Stagger high-draw equipment startup by 20 minutes using the demand controller interlock.",
      resolved: false
    },
    {
      id: "ALT-101",
      category: "Potential energy wastage",
      title: "Atrium & Perimeter Lighting Left at 100% Post-Occupancy",
      target: "Lighting & Signage · Ground & Floor 2",
      timestamp: "Dec 12, 09:40 PM",
      severity: "Low",
      description: "Daylight-harvesting dimmers were overridden manually, leaving 6.8 kW of decorative and corridor fixtures active after 20:30.",
      suggestedAction: "Restore occupancy sensor schedule and lock manual override after 20:00.",
      resolved: true
    },
    {
      id: "ALT-100",
      category: "Unusually high electricity consumption",
      title: "Weekend Cooling Plant Runtime Exceeded Threshold",
      target: "HVAC & Climate · Floor 3 AHU",
      timestamp: "Dec 11, 04:15 PM",
      severity: "Medium",
      description: "Weekend thermal load reached 410 kWh above 4-week Saturday baseline due to open damper scheduling.",
      suggestedAction: "Apply weekend setback profile (26°C) for non-server zones.",
      resolved: true
    }
  ];

  // Energy-Saving Recommendations (Covers all 5 requested + 1 extra)
  const INITIAL_RECOMMENDATIONS = [
    {
      id: "REC-01",
      title: "Optimize Air-Conditioning & Chiller Schedules",
      category: "HVAC Optimization",
      problem: "Central chillers and Floor 2 AHUs pre-cool unoccupied zones starting at 06:00 AM and hold fixed 21.5°C setpoints through late evening.",
      improvement: "Shift pre-cooling start to 07:30 AM, raise occupied setpoint to 23.5°C with deadband control, and enforce 19:30 eco setback.",
      savingsKwh: 3850,
      savingsInr: 29068,
      priority: "High",
      implemented: false
    },
    {
      id: "REC-02",
      title: "Shift Selected Operations Away from Peak Tariff Hours",
      category: "Tariff Load Shifting",
      problem: "Batch CNC machining and water-pumping cycles run between 14:00 and 18:00 when Time-of-Day tariff is 32% higher.",
      improvement: "Reschedule non-urgent batch fabrication and overhead tank pumping to the 06:00–11:00 or post-21:00 window.",
      savingsKwh: 1420,
      savingsInr: 18450,
      priority: "High",
      implemented: false
    },
    {
      id: "REC-03",
      title: "Switch Off Idle Equipment & Air Compressors Overnight",
      category: "Idle Load Elimination",
      problem: "Air Compressor #2 and workshop standby stations draw 14.9 kW continuously during non-working hours due to minor air leaks and idle power.",
      improvement: "Install smart relay auto-shutoff linked to shift schedules (21:00–06:30) and repair pneumatic coupler leaks.",
      savingsKwh: 2640,
      savingsInr: 19932,
      priority: "High",
      implemented: false
    },
    {
      id: "REC-04",
      title: "Reduce Unnecessary Lighting via Daylight & Occupancy Zoning",
      category: "Lighting Control",
      problem: "Perimeter workstations and Ground Atrium fixtures operate at full output even when natural daylight exceeds 450 lux.",
      improvement: "Enable automated lux-sensor dimming along south-facing glazing and 15-minute motion timeouts in conference corridors.",
      savingsKwh: 1580,
      savingsInr: 11929,
      priority: "Medium",
      implemented: false
    },
    {
      id: "REC-05",
      title: "Monitor High-Consumption Machinery with VFD & Threshold Alerts",
      category: "Equipment Telemetry",
      problem: "Chiller pumps and CNC drives run at constant RPM without real-time power-factor or current-spike clamping.",
      improvement: "Activate variable frequency drive (VFD) modulation on secondary chilled-water pumps and enforce automated 85% load alerts.",
      savingsKwh: 2150,
      savingsInr: 16232,
      priority: "Medium",
      implemented: false
    },
    {
      id: "REC-06",
      title: "Server Room Hot-Aisle Containment & UPS Eco-Mode",
      category: "IT Infrastructure",
      problem: "Floor 3 server racks mix exhaust air with intake air, forcing CRAC units to over-cool at 18.5°C.",
      improvement: "Install blanking panels and cold-aisle strip curtains to safely raise CRAC return setpoint to 22°C.",
      savingsKwh: 1260,
      savingsInr: 9513,
      priority: "Low",
      implemented: true
    }
  ];

  // Cost Analysis Monthly History (6 Months)
  const COST_HISTORY = {
    monthlyLabels: ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec (Est.)"],
    currentYearInr: [568400, 584200, 559100, 572800, 561400, 537560],
    previousYearInr: [592000, 608500, 582000, 589200, 579600, 572100],
    dailyLabels: ["Dec 01", "Dec 03", "Dec 05", "Dec 07", "Dec 09", "Dec 11", "Dec 13", "Today"],
    dailyInr: [19592, 20460, 9362, 19026, 18800, 18500, 6795, 18500]
  };

  global.ENERLYTIX_DATA = {
    DEFAULT_SETTINGS,
    DASHBOARD_SERIES,
    DEPARTMENTS,
    FLOORS,
    EQUIPMENT,
    SMART_METERS,
    HISTORICAL_21D,
    INITIAL_ALERTS,
    INITIAL_RECOMMENDATIONS,
    COST_HISTORY
  };
})(window);
