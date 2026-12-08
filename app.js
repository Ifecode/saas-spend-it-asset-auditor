import {
  CURRENCIES,
  INITIAL_SUBSCRIPTIONS,
  INITIAL_ASSETS
} from "./data.js?v=2";

const STORAGE_KEY = "saas_audit_studio_v1";

function cloneDefaults() {
  return {
    activeTab: "audit",
    currency: "USD",
    reclaimedMonthlyUsd: 0,
    subscriptions: structuredClone(INITIAL_SUBSCRIPTIONS),
    assets: structuredClone(INITIAL_ASSETS)
  };
}

function loadState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefaults();
    const parsed = JSON.parse(raw);
    return {
      activeTab: ["audit", "assets", "brief", "guide"].includes(parsed.activeTab) ? parsed.activeTab : "audit",
      currency: CURRENCIES[parsed.currency] ? parsed.currency : "USD",
      reclaimedMonthlyUsd: Number(parsed.reclaimedMonthlyUsd) || 0,
      subscriptions: Array.isArray(parsed.subscriptions) ? parsed.subscriptions : structuredClone(INITIAL_SUBSCRIPTIONS),
      assets: Array.isArray(parsed.assets) ? parsed.assets : structuredClone(INITIAL_ASSETS)
    };
  } catch {
    return cloneDefaults();
  }
}

let state = loadState();

function persistState() {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota restrictions in private browsing
  }
}

const els = {
  tabs: {
    audit: document.getElementById("tab-audit"),
    assets: document.getElementById("tab-assets"),
    brief: document.getElementById("tab-brief"),
    guide: document.getElementById("tab-guide")
  },
  panels: {
    audit: document.getElementById("panel-audit"),
    assets: document.getElementById("panel-assets"),
    brief: document.getElementById("panel-brief"),
    guide: document.getElementById("panel-guide")
  },
  currencySelect: document.getElementById("currency-select"),
  btnOpenGuide: document.getElementById("btn-open-guide"),
  statusToast: document.getElementById("status-toast"),

  // Audit KPIs & Efficiency Bar
  kpiMonthlySpend: document.getElementById("kpi-monthly-spend"),
  kpiMonthlyWaste: document.getElementById("kpi-monthly-waste"),
  kpiAnnualSavings: document.getElementById("kpi-annual-savings"),
  kpiUtilization: document.getElementById("kpi-utilization"),
  efficiencyBar: document.getElementById("efficiency-bar"),
  segActive: document.getElementById("seg-active"),
  segUnderused: document.getElementById("seg-underused"),
  segWaste: document.getElementById("seg-waste"),
  legendActive: document.getElementById("legend-active"),
  legendUnderused: document.getElementById("legend-underused"),
  legendWaste: document.getElementById("legend-waste"),
  reclaimedBanner: document.getElementById("reclaimed-banner"),

  // Audit filters & form
  auditSearch: document.getElementById("audit-search"),
  auditDeptFilter: document.getElementById("audit-dept-filter"),
  auditStatusFilter: document.getElementById("audit-status-filter"),
  btnToggleAddSub: document.getElementById("btn-toggle-add-sub"),
  btnImportCsv: document.getElementById("btn-import-csv"),
  csvFileInput: document.getElementById("csv-file-input"),
  btnExportAuditCsv: document.getElementById("btn-export-audit-csv"),
  btnResetData: document.getElementById("btn-reset-data"),
  subFormPanel: document.getElementById("sub-form-panel"),
  subForm: document.getElementById("sub-form"),
  subEditId: document.getElementById("sub-edit-id"),
  subFormTitle: document.getElementById("sub-form-title"),
  subName: document.getElementById("sub-name"),
  subCategory: document.getElementById("sub-category"),
  subDept: document.getElementById("sub-dept"),
  subLicensed: document.getElementById("sub-licensed"),
  subActive: document.getElementById("sub-active"),
  subUnitCost: document.getElementById("sub-unit-cost"),
  subCurrencyHint: document.getElementById("sub-currency-hint"),
  subRenewal: document.getElementById("sub-renewal"),
  subNotes: document.getElementById("sub-notes"),
  btnCancelSub: document.getElementById("btn-cancel-sub"),
  auditTableBody: document.getElementById("audit-table-body"),
  auditEmptyState: document.getElementById("audit-empty-state"),
  deptSpendChart: document.getElementById("dept-spend-chart"),

  // Assets
  kpiTotalAssets: document.getElementById("kpi-total-assets"),
  kpiOffboardingReclaims: document.getElementById("kpi-offboarding-reclaims"),
  kpiWarrantyRisk: document.getElementById("kpi-warranty-risk"),
  kpiHardwareValue: document.getElementById("kpi-hardware-value"),
  assetSearch: document.getElementById("asset-search"),
  assetStatusFilter: document.getElementById("asset-status-filter"),
  btnToggleAddAsset: document.getElementById("btn-toggle-add-asset"),
  btnExportAssetsCsv: document.getElementById("btn-export-assets-csv"),
  assetFormPanel: document.getElementById("asset-form-panel"),
  assetForm: document.getElementById("asset-form"),
  assetTag: document.getElementById("asset-tag"),
  assetName: document.getElementById("asset-name"),
  assetCategory: document.getElementById("asset-category"),
  assetAssignee: document.getElementById("asset-assignee"),
  assetDept: document.getElementById("asset-dept"),
  assetStatus: document.getElementById("asset-status"),
  assetWarranty: document.getElementById("asset-warranty"),
  assetValue: document.getElementById("asset-value"),
  assetCurrencyHint: document.getElementById("asset-currency-hint"),
  btnCancelAsset: document.getElementById("btn-cancel-asset"),
  assetTableBody: document.getElementById("asset-table-body"),
  assetEmptyState: document.getElementById("asset-empty-state"),

  // Brief & Guide
  renewalRadarList: document.getElementById("renewal-radar-list"),
  financeBriefPreview: document.getElementById("finance-brief-preview"),
  btnCopyBrief: document.getElementById("btn-copy-brief"),
  btnDownloadBrief: document.getElementById("btn-download-brief"),
  btnPrintBrief: document.getElementById("btn-print-brief"),
  guideGoAudit: document.getElementById("guide-go-audit"),
  guideGoAssets: document.getElementById("guide-go-assets"),
  guideGoBrief: document.getElementById("guide-go-brief")
};

function escapeHtml(text) {
  return String(text ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function showToast(message) {
  els.statusToast.textContent = message;
  window.clearTimeout(showToast._timer);
  if (message) {
    showToast._timer = window.setTimeout(() => {
      els.statusToast.textContent = "";
    }, 3600);
  }
}

function getCurrency() {
  return CURRENCIES[state.currency] || CURRENCIES.USD;
}

function formatMoney(usdAmount) {
  const cur = getCurrency();
  const converted = (Number(usdAmount) || 0) * cur.rateFromUsd;
  const formatted = new Intl.NumberFormat(cur.locale, {
    maximumFractionDigits: cur.decimals,
    minimumFractionDigits: cur.decimals
  }).format(Math.round(converted));
  return `${cur.symbol}${formatted}`;
}

function formatDate(isoDate) {
  if (!isoDate) return "Unscheduled";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric"
  }).format(parsed);
}

function daysUntil(isoDate) {
  if (!isoDate) return 999;
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(target.getTime())) return 999;
  return Math.round((target - now) / (1000 * 60 * 60 * 24));
}

function computeSubMetrics(sub) {
  const licensed = Math.max(1, Number(sub.licensedSeats) || 1);
  const active = Math.min(licensed, Math.max(0, Number(sub.activeSeats) || 0));
  const idleSeats = Math.max(0, licensed - active);
  const utilization = Math.round((active / licensed) * 100);
  const monthlySpendUsd = licensed * (Number(sub.unitCostUsd) || 0);
  const monthlyWasteUsd = idleSeats * (Number(sub.unitCostUsd) || 0);
  const activeSpendUsd = monthlySpendUsd - monthlyWasteUsd;
  return { licensed, active, idleSeats, utilization, monthlySpendUsd, monthlyWasteUsd, activeSpendUsd };
}

function computePortfolioTotals() {
  let totalMonthlyUsd = 0;
  let totalWasteUsd = 0;
  let underusedWatchUsd = 0;
  let healthyActiveUsd = 0;
  let totalLicensed = 0;
  let totalActive = 0;

  for (const sub of state.subscriptions) {
    const m = computeSubMetrics(sub);
    totalMonthlyUsd += m.monthlySpendUsd;
    totalWasteUsd += m.monthlyWasteUsd;
    totalLicensed += m.licensed;
    totalActive += m.active;
    if (m.utilization < 75) {
      underusedWatchUsd += m.activeSpendUsd;
    } else {
      healthyActiveUsd += m.activeSpendUsd;
    }
  }

  const utilizationPct = totalLicensed > 0 ? Math.round((totalActive / totalLicensed) * 100) : 100;
  return {
    totalMonthlyUsd,
    totalWasteUsd,
    annualWasteUsd: totalWasteUsd * 12,
    underusedWatchUsd,
    healthyActiveUsd,
    utilizationPct,
    totalLicensed,
    totalActive
  };
}

function switchTab(tabName) {
  if (!els.tabs[tabName] || !els.panels[tabName]) return;
  state.activeTab = tabName;
  for (const key of Object.keys(els.tabs)) {
    const selected = key === tabName;
    els.tabs[key].setAttribute("aria-selected", String(selected));
    els.panels[key].hidden = !selected;
  }
  if (window.location.hash !== `#${tabName}`) {
    window.history.replaceState(null, "", `#${tabName}`);
  }
  if (tabName === "brief") {
    renderFinanceBrief();
  }
  persistState();
}

function syncDepartmentFilterOptions() {
  const current = els.auditDeptFilter.value || "all";
  const depts = Array.from(new Set(state.subscriptions.map((s) => s.department))).sort();
  els.auditDeptFilter.innerHTML = `<option value="all">All Departments</option>` +
    depts.map((d) => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`).join("");
  if (depts.includes(current)) {
    els.auditDeptFilter.value = current;
  }
}

function renderAuditSection() {
  const totals = computePortfolioTotals();
  els.kpiMonthlySpend.textContent = formatMoney(totals.totalMonthlyUsd);
  els.kpiMonthlyWaste.textContent = formatMoney(totals.totalWasteUsd);
  els.kpiAnnualSavings.textContent = formatMoney(totals.annualWasteUsd);
  els.kpiUtilization.textContent = `${totals.utilizationPct}%`;

  const denom = Math.max(totals.totalMonthlyUsd, 1);
  const activePct = Math.max(0, Math.round((totals.healthyActiveUsd / denom) * 1000) / 10);
  const underusedPct = Math.max(0, Math.round((totals.underusedWatchUsd / denom) * 1000) / 10);
  const wastePct = Math.max(0, Math.round((100 - activePct - underusedPct) * 10) / 10);

  els.segActive.style.width = `${activePct}%`;
  els.segUnderused.style.width = `${underusedPct}%`;
  els.segWaste.style.width = `${wastePct}%`;

  els.legendActive.textContent = formatMoney(totals.healthyActiveUsd);
  els.legendUnderused.textContent = formatMoney(totals.underusedWatchUsd);
  els.legendWaste.textContent = formatMoney(totals.totalWasteUsd);

  if (state.reclaimedMonthlyUsd > 0) {
    els.reclaimedBanner.classList.add("has-savings");
    els.reclaimedBanner.textContent = `Reclaimed ${formatMoney(state.reclaimedMonthlyUsd)}/mo (${formatMoney(state.reclaimedMonthlyUsd * 12)}/yr) in session`;
  } else {
    els.reclaimedBanner.classList.remove("has-savings");
    els.reclaimedBanner.textContent = "Ready to reclaim unused seats";
  }

  syncDepartmentFilterOptions();

  const searchQ = els.auditSearch.value.trim().toLowerCase();
  const deptFilter = els.auditDeptFilter.value;
  const statusFilter = els.auditStatusFilter.value;

  const filtered = state.subscriptions.filter((sub) => {
    const m = computeSubMetrics(sub);
    const matchesSearch = !searchQ ||
      sub.name.toLowerCase().includes(searchQ) ||
      sub.category.toLowerCase().includes(searchQ) ||
      sub.department.toLowerCase().includes(searchQ) ||
      (sub.notes || "").toLowerCase().includes(searchQ);
    const matchesDept = deptFilter === "all" || sub.department === deptFilter;
    let matchesStatus = true;
    if (statusFilter === "waste") matchesStatus = m.idleSeats > 0;
    else if (statusFilter === "underused") matchesStatus = m.utilization < 75;
    else if (statusFilter === "healthy") matchesStatus = m.utilization >= 90;
    return matchesSearch && matchesDept && matchesStatus;
  });

  if (filtered.length === 0) {
    els.auditTableBody.innerHTML = "";
    els.auditEmptyState.hidden = false;
  } else {
    els.auditEmptyState.hidden = true;
    els.auditTableBody.innerHTML = filtered.map((sub) => {
      const m = computeSubMetrics(sub);
      const meterClass = m.utilization < 65 ? "danger" : m.utilization < 85 ? "warn" : "";
      const wastePill = m.idleSeats > 0
        ? `<span class="pill-badge pill-danger">${m.idleSeats} idle</span>`
        : `<span class="pill-badge pill-good">Optimal</span>`;
      const reclaimBtn = m.idleSeats > 0
        ? `<button class="btn btn-sm btn-reclaim" type="button" data-action="reclaim-sub" data-id="${escapeHtml(sub.id)}">Reclaim unused</button>`
        : "";
      return `
        <tr>
          <td data-label="Software Tool">
            <span class="tool-title">${escapeHtml(sub.name)}</span>
            <span class="tool-note">${escapeHtml(sub.category)}${sub.notes ? " | " + escapeHtml(sub.notes) : ""}</span>
          </td>
          <td data-label="Department"><span class="pill-badge pill-neutral">${escapeHtml(sub.department)}</span></td>
          <td data-label="Seats">
            <div class="num-cell">${m.active} / ${m.licensed} (${m.utilization}%)</div>
            <div class="seat-meter" aria-hidden="true">
              <div class="seat-meter-fill ${meterClass}" style="width: ${m.utilization}%"></div>
            </div>
          </td>
          <td data-label="Monthly Spend" class="num-cell">${formatMoney(m.monthlySpendUsd)}</td>
          <td data-label="Recoverable Waste" class="num-cell">
            ${formatMoney(m.monthlyWasteUsd)} ${wastePill}
          </td>
          <td data-label="Renewal" class="num-cell">${escapeHtml(formatDate(sub.renewalDate))}</td>
          <td data-label="Actions">
            <div class="row-actions">
              ${reclaimBtn}
              <button class="btn btn-sm btn-secondary" type="button" data-action="edit-sub" data-id="${escapeHtml(sub.id)}">Edit</button>
              <button class="btn btn-sm btn-ghost btn-delete" type="button" data-action="delete-sub" data-id="${escapeHtml(sub.id)}" aria-label="Delete ${escapeHtml(sub.name)}">Remove</button>
            </div>
          </td>
        </tr>
      `;
    }).join("");
  }

  renderDepartmentChart();
}

function renderDepartmentChart() {
  const byDept = new Map();
  for (const sub of state.subscriptions) {
    const m = computeSubMetrics(sub);
    const prev = byDept.get(sub.department) || { spendUsd: 0, wasteUsd: 0, activeUsd: 0 };
    prev.spendUsd += m.monthlySpendUsd;
    prev.wasteUsd += m.monthlyWasteUsd;
    prev.activeUsd += m.activeSpendUsd;
    byDept.set(sub.department, prev);
  }

  const rows = Array.from(byDept.entries()).sort((a, b) => b[1].spendUsd - a[1].spendUsd);
  const maxSpend = Math.max(...rows.map(([, v]) => v.spendUsd), 1);

  els.deptSpendChart.innerHTML = rows.map(([dept, stats]) => {
    const activeW = Math.round((stats.activeUsd / maxSpend) * 100);
    const wasteW = Math.round((stats.wasteUsd / maxSpend) * 100);
    return `
      <div class="chart-row">
        <span class="chart-dept-name">${escapeHtml(dept)}</span>
        <div class="chart-track" role="img" aria-label="${escapeHtml(dept)}: ${formatMoney(stats.spendUsd)} total, ${formatMoney(stats.wasteUsd)} waste">
          <div class="chart-bar-active" style="width: ${activeW}%"></div>
          <div class="chart-bar-waste" style="width: ${wasteW}%"></div>
        </div>
        <div class="chart-figures">
          <strong>${formatMoney(stats.spendUsd)}</strong>
          ${stats.wasteUsd > 0 ? `<span class="text-danger"> (${formatMoney(stats.wasteUsd)} waste)</span>` : `<span class="text-good"> (0 waste)</span>`}
        </div>
      </div>
    `;
  }).join("");
}

function renderAssetSection() {
  const totalCount = state.assets.length;
  const offboardCount = state.assets.filter((a) => a.status === "Offboarding Reclaim").length;
  const warrantyCount = state.assets.filter((a) => a.status === "Warranty Expiring" || daysUntil(a.warrantyDate) <= 45).length;
  const totalBookUsd = state.assets.reduce((acc, a) => acc + (Number(a.valueUsd) || 0), 0);

  els.kpiTotalAssets.textContent = String(totalCount);
  els.kpiOffboardingReclaims.textContent = String(offboardCount);
  els.kpiWarrantyRisk.textContent = String(warrantyCount);
  els.kpiHardwareValue.textContent = formatMoney(totalBookUsd);

  const q = els.assetSearch.value.trim().toLowerCase();
  const statusFilter = els.assetStatusFilter.value;

  const filtered = state.assets.filter((a) => {
    const matchesQ = !q ||
      a.tag.toLowerCase().includes(q) ||
      a.name.toLowerCase().includes(q) ||
      a.assignee.toLowerCase().includes(q) ||
      a.department.toLowerCase().includes(q);
    const matchesStatus = statusFilter === "all" || a.status === statusFilter;
    return matchesQ && matchesStatus;
  });

  if (filtered.length === 0) {
    els.assetTableBody.innerHTML = "";
    els.assetEmptyState.hidden = false;
    return;
  }

  els.assetEmptyState.hidden = true;
  els.assetTableBody.innerHTML = filtered.map((asset) => {
    const pillClass = asset.status === "Offboarding Reclaim"
      ? "pill-danger"
      : asset.status === "Warranty Expiring" || asset.status === "In Repair"
        ? "pill-warn"
        : asset.status === "In Stock"
          ? "pill-good"
          : "pill-neutral";
    const reclaimBtn = asset.status === "Offboarding Reclaim"
      ? `<button class="btn btn-sm btn-reclaim" type="button" data-action="reclaim-asset" data-id="${escapeHtml(asset.id)}">Mark reclaimed</button>`
      : "";
    return `
      <tr>
        <td data-label="Asset Tag" class="num-cell" translate="no">${escapeHtml(asset.tag)}</td>
        <td data-label="Device">
          <span class="tool-title">${escapeHtml(asset.name)}</span>
          <span class="tool-note">${escapeHtml(asset.category)}</span>
        </td>
        <td data-label="Assignee">
          <span class="tool-title">${escapeHtml(asset.assignee)}</span>
          <span class="tool-note">${escapeHtml(asset.department)}</span>
        </td>
        <td data-label="Status"><span class="pill-badge ${pillClass}">${escapeHtml(asset.status)}</span></td>
        <td data-label="Warranty" class="num-cell">${escapeHtml(formatDate(asset.warrantyDate))}</td>
        <td data-label="Book Value" class="num-cell">${formatMoney(asset.valueUsd)}</td>
        <td data-label="Actions">
          <div class="row-actions">
            ${reclaimBtn}
            <button class="btn btn-sm btn-ghost btn-delete" type="button" data-action="delete-asset" data-id="${escapeHtml(asset.id)}" aria-label="Remove ${escapeHtml(asset.tag)}">Remove</button>
          </div>
        </td>
      </tr>
    `;
  }).join("");
}

function buildFinanceBriefMarkdown() {
  const cur = getCurrency();
  const totals = computePortfolioTotals();
  const topWaste = state.subscriptions
    .map((s) => ({ sub: s, m: computeSubMetrics(s) }))
    .filter((x) => x.m.idleSeats > 0)
    .sort((a, b) => b.m.monthlyWasteUsd - a.m.monthlyWasteUsd)
    .slice(0, 5);
  const offboardAssets = state.assets.filter((a) => a.status === "Offboarding Reclaim");
  const hardwareReclaimUsd = offboardAssets.reduce((acc, a) => acc + (Number(a.valueUsd) || 0), 0);
  const todayLabel = new Intl.DateTimeFormat("en-US", { year: "numeric", month: "short", day: "numeric" }).format(new Date());

  const lines = [
    `EXECUTIVE FINANCE & ITAM COST-RECOVERY BRIEF`,
    `Prepared: ${todayLabel} | Currency Basis: ${cur.code}`,
    ``,
    `1. PORTFOLIO SUMMARY`,
    `- Active Monthly Software Commitment: ${formatMoney(totals.totalMonthlyUsd)}`,
    `- Recoverable Monthly Seat Waste: ${formatMoney(totals.totalWasteUsd)}`,
    `- Annualized Cost-Recovery Opportunity: ${formatMoney(totals.annualWasteUsd)}`,
    `- Fleet Seat Utilization: ${totals.utilizationPct}% (${totals.totalActive} active / ${totals.totalLicensed} licensed)`,
    state.reclaimedMonthlyUsd > 0
      ? `- Already Reclaimed During Audit Session: ${formatMoney(state.reclaimedMonthlyUsd)}/mo (${formatMoney(state.reclaimedMonthlyUsd * 12)}/yr)`
      : `- Session Reclaimed Total: ${formatMoney(0)} (pending approval)`,
    ``,
    `2. TOP SOFTWARE SAVINGS ACTIONS`
  ];

  if (topWaste.length === 0) {
    lines.push(`- All tracked subscriptions are running at 100% seat utilization.`);
  } else {
    topWaste.forEach(({ sub, m }, idx) => {
      lines.push(
        `${idx + 1}. ${sub.name} (${sub.department}): Reclaim ${m.idleSeats} unused seat(s) to save ${formatMoney(m.monthlyWasteUsd)}/mo (${formatMoney(m.monthlyWasteUsd * 12)}/yr) before ${formatDate(sub.renewalDate)}.`
      );
    });
  }

  lines.push(
    ``,
    `3. HARDWARE & OFFBOARDING RECLAIM QUEUE`,
    `- Devices Pending Collection: ${offboardAssets.length} unit(s) valued at ${formatMoney(hardwareReclaimUsd)}`
  );

  for (const item of offboardAssets) {
    lines.push(`  * [${item.tag}] ${item.name} (${item.department}) | Holder: ${item.assignee}`);
  }

  lines.push(
    ``,
    `4. RECOMMENDED 30-DAY EXECUTION PLAN`,
    `- Freeze auto-renewal on tools below 75% seat utilization until license counts match active roster.`,
    `- Collect pending offboarding laptops and return wiped stock to onboarding pool prior to new hardware POs.`,
    `- Move infrequent PDF/viewer users onto free viewer seats across Adobe and DocuSign.`
  );

  return lines.join("\n");
}

function renderFinanceBrief() {
  const upcoming = [...state.subscriptions]
    .sort((a, b) => daysUntil(a.renewalDate) - daysUntil(b.renewalDate))
    .slice(0, 6);

  els.renewalRadarList.innerHTML = upcoming.map((sub) => {
    const m = computeSubMetrics(sub);
    const days = daysUntil(sub.renewalDate);
    const dueLabel = days < 0 ? `${Math.abs(days)}d overdue` : `In ${days} days`;
    const badgeClass = m.idleSeats > 0 && days <= 45
      ? "pill-danger"
      : m.utilization < 75
        ? "pill-warn"
        : "pill-good";
    const recommendation = m.idleSeats > 0
      ? `Trim ${m.idleSeats} idle seats (${formatMoney(m.monthlyWasteUsd)}/mo)`
      : "Utilization healthy";
    return `
      <div class="radar-item">
        <div>
          <div class="radar-title">${escapeHtml(sub.name)}</div>
          <div class="radar-meta">${escapeHtml(formatDate(sub.renewalDate))} (${escapeHtml(dueLabel)}) | Spend: ${formatMoney(m.monthlySpendUsd)}/mo</div>
        </div>
        <span class="pill-badge ${badgeClass}">${escapeHtml(recommendation)}</span>
      </div>
    `;
  }).join("");

  els.financeBriefPreview.textContent = buildFinanceBriefMarkdown();
}

function renderAll() {
  els.currencySelect.value = state.currency;
  els.subCurrencyHint.textContent = state.currency;
  els.assetCurrencyHint.textContent = state.currency;
  renderAuditSection();
  renderAssetSection();
  renderFinanceBrief();
}

function openSubForm(sub = null) {
  els.subFormPanel.hidden = false;
  if (sub) {
    const rate = getCurrency().rateFromUsd;
    els.subFormTitle.textContent = `Edit ${sub.name}`;
    els.subEditId.value = sub.id;
    els.subName.value = sub.name;
    els.subCategory.value = sub.category;
    els.subDept.value = sub.department;
    els.subLicensed.value = String(sub.licensedSeats);
    els.subActive.value = String(sub.activeSeats);
    els.subUnitCost.value = String(Math.round(sub.unitCostUsd * rate * 100) / 100);
    els.subRenewal.value = sub.renewalDate || "";
    els.subNotes.value = sub.notes || "";
  } else {
    els.subFormTitle.textContent = "Add Software Subscription";
    els.subEditId.value = "";
    els.subForm.reset();
    els.subRenewal.value = "2027-02-01";
  }
  els.subName.focus();
}

function parseCsvRows(csvText) {
  const lines = csvText.split(/\r?\n/).filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];
  const splitLine = (line) => {
    const out = [];
    let cur = "";
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === "," && !inQuotes) {
        out.push(cur.trim());
        cur = "";
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  };

  const headers = splitLine(lines[0]).map((h) => h.toLowerCase());
  const idx = (names, fallback) => {
    for (const n of names) {
      const i = headers.indexOf(n);
      if (i !== -1) return i;
    }
    return fallback;
  };

  const iName = idx(["name", "tool", "software", "subscription"], 0);
  const iCat = idx(["category", "type"], 1);
  const iDept = idx(["department", "dept", "team"], 2);
  const iLic = idx(["licensed_seats", "licensed", "paid_seats", "seats"], 3);
  const iAct = idx(["active_seats", "active", "used_seats"], 4);
  const iCost = idx(["unit_cost_usd", "unit_cost", "cost_per_seat", "price"], 5);
  const iRen = idx(["renewal_date", "renewal"], 6);
  const iNotes = idx(["notes", "note"], 7);

  const imported = [];
  for (let r = 1; r < lines.length; r++) {
    const cols = splitLine(lines[r]);
    const name = cols[iName];
    if (!name) continue;
    const licensedSeats = Math.max(1, parseInt(cols[iLic], 10) || 10);
    const activeSeats = Math.min(licensedSeats, Math.max(0, parseInt(cols[iAct], 10) || 0));
    const unitCostUsd = Math.max(0, parseFloat(cols[iCost]) || 10);
    imported.push({
      id: `sub-csv-${Date.now()}-${r}`,
      name,
      category: cols[iCat] || "SaaS Tool",
      department: cols[iDept] || "Operations",
      licensedSeats,
      activeSeats,
      unitCostUsd,
      renewalDate: cols[iRen] || "2027-02-15",
      notes: cols[iNotes] || "Imported from CSV"
    });
  }
  return imported;
}

function downloadFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function csvCell(val) {
  const s = String(val ?? "");
  return `"${s.replaceAll('"', '""')}"`;
}

function bindEvents() {
  for (const [key, tabBtn] of Object.entries(els.tabs)) {
    tabBtn.addEventListener("click", () => switchTab(key));
  }

  els.btnOpenGuide.addEventListener("click", () => switchTab("guide"));
  els.guideGoAudit.addEventListener("click", () => switchTab("audit"));
  els.guideGoAssets.addEventListener("click", () => switchTab("assets"));
  els.guideGoBrief.addEventListener("click", () => switchTab("brief"));

  els.currencySelect.addEventListener("change", () => {
    state.currency = els.currencySelect.value;
    persistState();
    renderAll();
    showToast(`Switched display currency to ${state.currency}`);
  });

  els.auditSearch.addEventListener("input", renderAuditSection);
  els.auditDeptFilter.addEventListener("change", renderAuditSection);
  els.auditStatusFilter.addEventListener("change", renderAuditSection);

  els.btnToggleAddSub.addEventListener("click", () => {
    if (els.subFormPanel.hidden) {
      openSubForm(null);
    } else {
      els.subFormPanel.hidden = true;
    }
  });

  els.btnCancelSub.addEventListener("click", () => {
    els.subFormPanel.hidden = true;
    els.subForm.reset();
    els.subEditId.value = "";
  });

  els.subForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = els.subName.value.trim();
    const category = els.subCategory.value.trim() || "SaaS Tool";
    const department = els.subDept.value.trim() || "Operations";
    const licensedSeats = Math.max(1, parseInt(els.subLicensed.value, 10) || 1);
    const activeSeats = Math.min(licensedSeats, Math.max(0, parseInt(els.subActive.value, 10) || 0));
    const enteredCost = Math.max(0, parseFloat(els.subUnitCost.value) || 0);
    const unitCostUsd = enteredCost / getCurrency().rateFromUsd;
    const renewalDate = els.subRenewal.value || "2027-02-01";
    const notes = els.subNotes.value.trim();

    if (!name) {
      showToast("Enter a tool name before saving.");
      els.subName.focus();
      return;
    }

    const editId = els.subEditId.value;
    if (editId) {
      const target = state.subscriptions.find((s) => s.id === editId);
      if (target) {
        Object.assign(target, { name, category, department, licensedSeats, activeSeats, unitCostUsd, renewalDate, notes });
      }
      showToast(`Updated ${name}`);
    } else {
      state.subscriptions.unshift({
        id: `sub-${Date.now()}`,
        name,
        category,
        department,
        licensedSeats,
        activeSeats,
        unitCostUsd,
        renewalDate,
        notes
      });
      showToast(`Added ${name} to audit register`);
    }

    els.subFormPanel.hidden = true;
    els.subForm.reset();
    els.subEditId.value = "";
    persistState();
    renderAll();
  });

  els.auditTableBody.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.action;
    const idx = state.subscriptions.findIndex((s) => s.id === id);
    if (idx === -1) return;
    const sub = state.subscriptions[idx];

    if (action === "reclaim-sub") {
      const m = computeSubMetrics(sub);
      if (m.idleSeats > 0) {
        sub.licensedSeats = Math.max(1, m.active);
        state.reclaimedMonthlyUsd += m.monthlyWasteUsd;
        persistState();
        renderAll();
        showToast(`Reclaimed ${m.idleSeats} idle seat(s) on ${sub.name} (${formatMoney(m.monthlyWasteUsd)}/mo saved)`);
      }
    } else if (action === "edit-sub") {
      openSubForm(sub);
    } else if (action === "delete-sub") {
      state.subscriptions.splice(idx, 1);
      persistState();
      renderAll();
      showToast(`Removed ${sub.name} from license audit`);
    }
  });

  els.btnImportCsv.addEventListener("click", () => {
    els.csvFileInput.click();
  });

  els.csvFileInput.addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const parsed = parseCsvRows(text);
    if (parsed.length === 0) {
      showToast("No valid rows found. Expected columns: name, category, department, licensed_seats, active_seats, unit_cost_usd.");
    } else {
      state.subscriptions = [...parsed, ...state.subscriptions];
      persistState();
      renderAll();
      showToast(`Imported ${parsed.length} subscription(s) from ${file.name}`);
    }
    e.target.value = "";
  });

  els.btnExportAuditCsv.addEventListener("click", () => {
    const cur = getCurrency();
    const header = ["Tool", "Category", "Department", "Licensed Seats", "Active Seats", "Utilization %", `Monthly Spend (${cur.code})`, `Monthly Waste (${cur.code})`, "Renewal Date", "Notes"];
    const rows = state.subscriptions.map((s) => {
      const m = computeSubMetrics(s);
      return [
        csvCell(s.name),
        csvCell(s.category),
        csvCell(s.department),
        m.licensed,
        m.active,
        `${m.utilization}%`,
        Math.round(m.monthlySpendUsd * cur.rateFromUsd),
        Math.round(m.monthlyWasteUsd * cur.rateFromUsd),
        csvCell(s.renewalDate),
        csvCell(s.notes)
      ].join(",");
    });
    downloadFile("saas-license-audit.csv", [header.join(","), ...rows].join("\n"), "text/csv;charset=utf-8");
    showToast("Exported saas-license-audit.csv");
  });

  els.btnResetData.addEventListener("click", () => {
    const activeTab = state.activeTab;
    const currency = state.currency;
    state = cloneDefaults();
    state.activeTab = activeTab;
    state.currency = currency;
    persistState();
    renderAll();
    showToast("Restored sample SME SaaS and IT asset data");
  });

  // Assets events
  els.assetSearch.addEventListener("input", renderAssetSection);
  els.assetStatusFilter.addEventListener("change", renderAssetSection);

  els.btnToggleAddAsset.addEventListener("click", () => {
    els.assetFormPanel.hidden = !els.assetFormPanel.hidden;
    if (!els.assetFormPanel.hidden) {
      els.assetWarranty.value = "2028-01-15";
      els.assetTag.focus();
    }
  });

  els.btnCancelAsset.addEventListener("click", () => {
    els.assetFormPanel.hidden = true;
    els.assetForm.reset();
  });

  els.assetForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const tag = els.assetTag.value.trim();
    const name = els.assetName.value.trim();
    if (!tag || !name) {
      showToast("Enter both an asset tag and device model.");
      return;
    }
    const enteredVal = Math.max(0, parseFloat(els.assetValue.value) || 0);
    const valueUsd = enteredVal / getCurrency().rateFromUsd;
    state.assets.unshift({
      id: `ast-${Date.now()}`,
      tag,
      name,
      category: els.assetCategory.value,
      assignee: els.assetAssignee.value.trim() || "IT Stockroom",
      department: els.assetDept.value.trim() || "IT Operations",
      status: els.assetStatus.value,
      warrantyDate: els.assetWarranty.value || "2028-01-15",
      valueUsd
    });
    els.assetFormPanel.hidden = true;
    els.assetForm.reset();
    persistState();
    renderAll();
    showToast(`Registered ${tag} (${name})`);
  });

  els.assetTableBody.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.action;
    const idx = state.assets.findIndex((a) => a.id === id);
    if (idx === -1) return;
    const asset = state.assets[idx];

    if (action === "reclaim-asset") {
      asset.status = "In Stock";
      asset.assignee = "IT Stockroom (Wiped & Ready)";
      asset.department = "IT Operations";
      persistState();
      renderAll();
      showToast(`Reclaimed ${asset.tag} back into available IT stock`);
    } else if (action === "delete-asset") {
      state.assets.splice(idx, 1);
      persistState();
      renderAll();
      showToast(`Removed ${asset.tag} from asset register`);
    }
  });

  els.btnExportAssetsCsv.addEventListener("click", () => {
    const cur = getCurrency();
    const header = ["Asset Tag", "Device Model", "Category", "Assignee", "Department", "Status", "Warranty Date", `Book Value (${cur.code})`];
    const rows = state.assets.map((a) => [
      csvCell(a.tag),
      csvCell(a.name),
      csvCell(a.category),
      csvCell(a.assignee),
      csvCell(a.department),
      csvCell(a.status),
      csvCell(a.warrantyDate),
      Math.round((Number(a.valueUsd) || 0) * cur.rateFromUsd)
    ].join(","));
    downloadFile("it-asset-register.csv", [header.join(","), ...rows].join("\n"), "text/csv;charset=utf-8");
    showToast("Exported it-asset-register.csv");
  });

  // Brief actions
  els.btnCopyBrief.addEventListener("click", async () => {
    const text = buildFinanceBriefMarkdown();
    try {
      await navigator.clipboard.writeText(text);
      showToast("Copied Finance brief to clipboard");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("Copied Finance brief to clipboard");
    }
  });

  els.btnDownloadBrief.addEventListener("click", () => {
    downloadFile("finance-cost-recovery-brief.md", buildFinanceBriefMarkdown(), "text/markdown;charset=utf-8");
    showToast("Downloaded finance-cost-recovery-brief.md");
  });

  els.btnPrintBrief.addEventListener("click", () => {
    window.print();
  });

  window.addEventListener("hashchange", () => {
    const hashTab = window.location.hash.replace(/^#/, "");
    if (hashTab && els.tabs[hashTab]) {
      switchTab(hashTab);
    }
  });
}

// Boot
bindEvents();
renderAll();

const initialHashTab = window.location.hash.replace(/^#/, "");
if (initialHashTab && els.tabs[initialHashTab]) {
  switchTab(initialHashTab);
} else {
  switchTab(state.activeTab || "audit");
}
