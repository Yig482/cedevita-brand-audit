(() => {
  const CHAINS = window.CHAINS;
  const GROUPS = window.GROUPS;
  const P = window.PRODUCTS;
  const SHELF = window.SHELF;

  // ---------- Derived numbers (same formulas as the workbook's Price and Scorecard sheets) ----------
  P.forEach((p) => {
    // A flagged "promotion" at the regular price is not a discount
    if (p.promo != null && p.promo >= p.reg - 0.005) { p.promo = null; p.promoWeeks = 0; }
    p.perKg = p.reg / p.grams * 1000;
    p.promoPerKg = p.promo == null ? null : p.promo / p.grams * 1000;
  });
  const mean = (a) => (a.length ? a.reduce((s, v) => s + v, 0) / a.length : null);
  GROUPS.forEach((g) => {
    const rows = P.filter((p) => p.group === g.id);
    g.rows = rows;
    g.avgKg = mean(rows.map((p) => p.perKg));
    const promos = rows.map((p) => p.promoPerKg).filter((v) => v != null);
    g.minPromoKg = promos.length ? Math.min(...promos) : null;
    g.chains = new Set(rows.map((p) => p.chain)).size;
    g.promoShare = rows.reduce((s, p) => s + p.promoWeeks, 0) / (rows.length * 8);
  });
  const cheapest = Math.min(...GROUPS.map((g) => g.avgKg));
  GROUPS.forEach((g) => (g.premium = g.avgKg / cheapest - 1));

  // ---------- Formatting ----------
  const fmt = {
    eur: (v) => (v == null ? "–" : "€" + v.toFixed(2)),
    kg: (v) => (v == null ? "–" : "€" + v.toFixed(2)),
    pct: (v) => (v == null ? "–" : Math.round(v * 100) + "%"),
    n: (v) => (v == null ? "–" : String(v)),
  };

  // ---------- Theme ----------
  const root = document.documentElement;
  const css = (name) => getComputedStyle(root).getPropertyValue(name).trim();
  const isDark = () =>
    root.dataset.theme === "dark" || (!root.dataset.theme && matchMedia("(prefers-color-scheme: dark)").matches);
  try {
    const saved = localStorage.getItem("theme");
    if (saved) root.dataset.theme = saved;
  } catch (e) {}
  document.getElementById("themeToggle").addEventListener("click", () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    renderAll();
  });
  matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => renderAll());
  const colorOf = (g) => css(`--s${g.slot}`);
  const gById = (id) => GROUPS.find((g) => g.id === id);

  function applyDefaults() {
    Chart.defaults.font.family = "Inter, system-ui, sans-serif";
    Chart.defaults.font.size = 12;
    Chart.defaults.color = css("--text-2");
    Chart.defaults.borderColor = css("--grid");
    Chart.defaults.animation.duration = matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 400;
  }
  const tooltipStyle = () => ({
    backgroundColor: css("--surface"), titleColor: css("--text"), bodyColor: css("--text"),
    borderColor: css("--border"), borderWidth: 1, padding: 10, cornerRadius: 8,
    boxWidth: 10, boxHeight: 10, boxPadding: 4, usePointStyle: true, titleFont: { weight: "600" },
  });

  const barValues = {
    id: "barValues",
    afterDatasetsDraw(chart, _a, opts) {
      if (!opts || !opts.format) return;
      const ctx = chart.ctx;
      const horizontal = chart.options.indexAxis === "y";
      ctx.save();
      ctx.font = "600 12px Inter, system-ui, sans-serif";
      ctx.fillStyle = css("--text");
      chart.data.datasets.forEach((ds, di) => {
        if (opts.datasets && !opts.datasets.includes(di)) return;
        chart.getDatasetMeta(di).data.forEach((bar, i) => {
          const v = ds.data[i];
          if (v == null) return;
          const t = opts.format(v);
          if (horizontal) { ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(t, bar.x + 8, bar.y); }
          else { ctx.textAlign = "center"; ctx.textBaseline = "bottom"; ctx.fillText(t, bar.x, bar.y - 5); }
        });
      });
      ctx.restore();
    },
  };
  const endLabels = {
    id: "endLabels",
    afterDatasetsDraw(chart, _a, opts) {
      const ctx = chart.ctx;
      const items = [];
      chart.data.datasets.forEach((ds, di) => {
        const meta = chart.getDatasetMeta(di);
        if (meta.hidden || !ds.strong) return;
        let idx = ds.data.length - 1;
        while (idx >= 0 && ds.data[idx] == null) idx--;
        if (idx < 0) return;
        const pt = meta.data[idx];
        items.push({ y: pt.y, x: pt.x, text: `${ds.label} ${opts.format(ds.data[idx])}`, strong: ds.strong });
      });
      items.sort((a, b) => a.y - b.y);
      const gap = 15;
      for (let i = 1; i < items.length; i++) if (items[i].y - items[i - 1].y < gap) items[i].y = items[i - 1].y + gap;
      ctx.save();
      ctx.font = "500 12px Inter, system-ui, sans-serif";
      ctx.textBaseline = "middle";
      items.forEach((it) => { ctx.fillStyle = it.strong ? css("--text") : css("--text-3"); ctx.fillText(it.text, it.x + 10, it.y); });
      ctx.restore();
    },
  };

  const charts = {};
  function makeChart(id, config) {
    if (charts[id]) charts[id].destroy();
    charts[id] = new Chart(document.getElementById(id), config);
  }
  const baseScales = (yFmt, extraY = {}) => ({
    x: { grid: { display: false }, border: { color: css("--border") } },
    y: { beginAtZero: true, border: { display: false }, grid: { color: css("--grid") }, ticks: { maxTicksLimit: 6, padding: 6, callback: yFmt }, ...extraY },
  });

  // ---------- Group cards ----------
  function renderCards() {
    document.getElementById("groupCards").innerHTML = GROUPS.map((g) => {
      const kpi = (label, val) => `<div><div class="kpi-label">${label}</div><div class="kpi-val">${val}</div></div>`;
      const prem = g.premium < 0.005 ? "cheapest" : "+" + Math.round(g.premium * 100) + "% vs cheapest";
      return `
        <article class="card" style="--c: var(--s${g.slot})">
          <div class="card-head"><span class="card-name">${g.name}</span></div>
          <p class="card-profile">${g.owner}</p>
          <div class="hero-num">${fmt.kg(g.avgKg)}</div>
          <div class="hero-label">average per kg<br><span class="muted-small">${prem}</span></div>
          <div class="kpis">
            ${kpi("Lowest promo / kg", fmt.kg(g.minPromoKg))}
            ${kpi("Chains listing it", g.chains + " of 6")}
            ${kpi("Weeks on promotion", fmt.pct(g.promoShare))}
            ${kpi("Products tracked", g.rows.length)}
          </div>
        </article>`;
    }).join("");
  }

  // ---------- Explorer ----------
  const METRICS = [
    { key: "kg", label: "Price per kg", desc: "Regular price per kg in the week of 28 Nov, by chain. Where a group has two products in a chain, the lower is shown.", fmt: fmt.kg,
      get: (g, ch) => { const r = g.rows.filter((p) => p.chain === ch); return r.length ? Math.min(...r.map((p) => p.perKg)) : null; } },
    { key: "promo", label: "Lowest promo per kg", desc: "Lowest promotional price per kg seen in the 8 weeks. Empty = never on promotion.", fmt: fmt.kg,
      get: (g, ch) => { const r = g.rows.filter((p) => p.chain === ch && p.promoPerKg != null); return r.length ? Math.min(...r.map((p) => p.promoPerKg)) : null; } },
    { key: "weeks", label: "Weeks on promotion", desc: "Number of the 8 weeks a group had a product on promotion, by chain (all its products added up).", fmt: fmt.n,
      get: (g, ch) => { const r = g.rows.filter((p) => p.chain === ch); return r.length ? r.reduce((s, p) => s + p.promoWeeks, 0) : null; } },
    { key: "c455", label: "Cedevita 455 g", desc: "Regular shelf price of Cedevita orange 455 g, week of 28 Nov.", fmt: fmt.eur, single: true,
      get: (ch) => { const r = P.find((p) => p.chain === ch && p.product.includes("455")); return r ? r.reg : null; } },
    { key: "c900", label: "Cedevita 900 g", desc: "Regular shelf price of Cedevita orange 900 g, week of 28 Nov.", fmt: fmt.eur, single: true,
      get: (ch) => { const r = P.find((p) => p.chain === ch && p.product.includes("900") && p.group === "ced"); return r ? r.reg : null; } },
  ];
  let current = METRICS[0];
  let view = "chart";
  const picker = document.getElementById("metricPicker");
  picker.innerHTML = METRICS.map((m, i) =>
    `<button type="button" class="pill" role="tab" aria-selected="${i === 0}" data-key="${m.key}">${m.label}</button>`).join("");
  picker.addEventListener("click", (e) => {
    const b = e.target.closest(".pill");
    if (!b) return;
    current = METRICS.find((m) => m.key === b.dataset.key);
    picker.querySelectorAll(".pill").forEach((p) => p.setAttribute("aria-selected", p === b));
    renderExplorer();
  });
  document.querySelectorAll(".seg").forEach((b) => b.addEventListener("click", () => {
    view = b.dataset.view;
    document.querySelectorAll(".seg").forEach((s) => { s.classList.toggle("active", s === b); s.setAttribute("aria-pressed", s === b); });
    renderExplorer();
  }));

  function renderExplorer() {
    const m = current;
    document.getElementById("metricDesc").textContent = m.desc;
    const sets = m.single
      ? [{ g: GROUPS[0], data: CHAINS.map((ch) => m.get(ch)) }]
      : GROUPS.map((g) => ({ g, data: CHAINS.map((ch) => m.get(g, ch)) }));
    document.getElementById("legend").innerHTML = sets.map((s) =>
      `<span><i style="background:${colorOf(s.g)}"></i>${m.single ? "Cedevita" : s.g.name}</span>`).join("");
    const chartBox = document.getElementById("explorerChartBox");
    const table = document.getElementById("explorerTable");
    chartBox.hidden = view !== "chart";
    table.hidden = view !== "table";
    const missing = sets.some((s) => s.data.some((v) => v == null));
    document.getElementById("metricNote").textContent = missing ? "Empty bars and dashes mean the group has no product in that chain, or no promotion." : "";
    if (view === "table") {
      table.innerHTML = `<table><thead><tr><th>Group</th>${CHAINS.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${sets.map((s) =>
        `<tr><td><span class="th-co"><span class="swatch s${s.g.slot}"></span>${m.single ? "Cedevita" : s.g.name}</span></td>${s.data.map((v) => `<td>${m.fmt(v)}</td>`).join("")}</tr>`).join("")}</tbody></table>`;
      return;
    }
    makeChart("explorerChart", {
      type: "bar",
      data: {
        labels: CHAINS,
        datasets: sets.map((s) => ({
          label: m.single ? "Cedevita" : s.g.name, data: s.data, backgroundColor: colorOf(s.g),
          borderRadius: 4, borderSkipped: "start", maxBarThickness: 34,
        })),
      },
      plugins: m.single ? [barValues] : [],
      options: {
        responsive: true, maintainAspectRatio: false, layout: { padding: { top: 20 } },
        scales: baseScales((v) => (m.key === "weeks" ? v : "€" + v), m.single ? { suggestedMax: (m.key === "c455" ? 5.2 : 7.6) } : {}),
        plugins: {
          legend: { display: false },
          barValues: { format: m.fmt },
          tooltip: { ...tooltipStyle(), callbacks: { label: (ctx) => ` ${ctx.dataset.label}: ${m.fmt(ctx.raw)}` } },
        },
      },
    });
  }

  // ---------- Findings ----------
  function renderFindings() {
    // F1: average price per kg by group, horizontal
    const sorted = GROUPS.slice().sort((a, b) => b.avgKg - a.avgKg);
    makeChart("f1Chart", {
      type: "bar",
      data: { labels: sorted.map((g) => g.name), datasets: [{ data: sorted.map((g) => g.avgKg), backgroundColor: sorted.map(colorOf), borderRadius: 4, maxBarThickness: 26 }] },
      plugins: [barValues],
      options: {
        indexAxis: "y", responsive: true, maintainAspectRatio: false, layout: { padding: { right: 56 } },
        scales: {
          x: { beginAtZero: true, grid: { color: css("--grid") }, border: { display: false }, ticks: { callback: (v) => "€" + v, maxTicksLimit: 5 } },
          y: { grid: { display: false }, border: { color: css("--border") } },
        },
        plugins: { legend: { display: false }, barValues: { format: fmt.kg }, tooltip: { ...tooltipStyle(), callbacks: { label: (ctx) => ` ${fmt.kg(ctx.raw)} per kg` } } },
      },
    });

    // F2: weekly Cedevita 455 g by chain
    const ced = gById("ced");
    const shades = { Konzum: colorOf(ced), Spar: css("--s4"), Lidl: css("--s3") };
    makeChart("f2Chart", {
      type: "line",
      data: {
        labels: window.WEEKS,
        datasets: CHAINS.map((ch) => {
          const strong = ch in shades;
          const col = strong ? shades[ch] : css("--text-3");
          return {
            label: ch, data: window.CED455[ch], borderColor: col, backgroundColor: col, pointBackgroundColor: col,
            pointBorderColor: css("--surface"), borderWidth: strong ? 2.5 : 1.5, pointRadius: strong ? 3.5 : 2, strong,
            borderDash: strong ? [] : [4, 3],
          };
        }),
      },
      plugins: [endLabels],
      options: {
        responsive: true, maintainAspectRatio: false, layout: { padding: { right: 104, top: 8 } },
        interaction: { mode: "index", intersect: false },
        scales: {
          x: { grid: { display: false }, border: { color: css("--border") }, ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 8 } },
          y: { min: 4.2, max: 4.8, border: { display: false }, grid: { color: css("--grid") }, ticks: { stepSize: 0.1, callback: (v) => "€" + v.toFixed(2) } },
        },
        plugins: {
          legend: { display: false },
          endLabels: { format: fmt.eur },
          tooltip: { ...tooltipStyle(), callbacks: { label: (ctx) => ` ${ctx.dataset.label}: ${ctx.raw == null ? "not listed" : fmt.eur(ctx.raw)}` } },
        },
        elements: { line: { tension: 0 } },
      },
    });

    // F3: listings per chain, stacked
    const comp = gById("toco");
    makeChart("f3Chart", {
      type: "bar",
      data: {
        labels: SHELF.map((s) => s.chain),
        datasets: [
          { label: "Cedevita", data: SHELF.map((s) => s.cedevita), backgroundColor: colorOf(ced), borderRadius: 3, maxBarThickness: 40 },
          { label: "All competitors", data: SHELF.map((s) => s.competitors), backgroundColor: css("--text-3"), borderRadius: 3, maxBarThickness: 40 },
        ],
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        scales: {
          x: { stacked: true, grid: { display: false }, border: { color: css("--border") } },
          y: { stacked: true, beginAtZero: true, border: { display: false }, grid: { color: css("--grid") }, ticks: { maxTicksLimit: 5 } },
        },
        plugins: {
          legend: { display: true, position: "bottom", labels: { boxWidth: 10, boxHeight: 10, usePointStyle: true, pointStyle: "rectRounded" } },
          tooltip: {
            ...tooltipStyle(),
            callbacks: {
              afterBody: (items) => {
                const s = SHELF[items[0].dataIndex];
                return [`Cedevita share: ${Math.round(s.cedevita / (s.cedevita + s.competitors) * 100)}%`, `Rivals: ${s.brands}`];
              },
            },
          },
        },
      },
    });
  }

  // ---------- Product table ----------
  function renderProducts() {
    const best = {};
    CHAINS.forEach((ch) => {
      const r = P.filter((p) => p.chain === ch);
      if (r.length) best[ch] = Math.min(...r.map((p) => p.perKg));
    });
    const rows = P.slice().sort((a, b) => CHAINS.indexOf(a.chain) - CHAINS.indexOf(b.chain) || a.perKg - b.perKg);
    const g = (id) => gById(id);
    document.getElementById("productTable").innerHTML = `<table>
      <thead><tr><th>Product</th><th>Chain</th><th>Regular</th><th>Per kg</th><th>Lowest promo</th><th>Weeks on promo</th><th>Change since 10 Oct</th></tr></thead>
      <tbody>${rows.map((p) => {
        const ch = p.regWk1 == null ? "not listed 10 Oct" : Math.abs(p.reg - p.regWk1) < 0.005 ? "–" : (p.reg > p.regWk1 ? "▲ " : "▼ ") + "€" + Math.abs(p.reg - p.regWk1).toFixed(2);
        const isBest = Math.abs(p.perKg - best[p.chain]) < 1e-9;
        return `<tr><td><span class="th-co"><span class="swatch s${g(p.group).slot}"></span>${p.product}</span></td><td>${p.chain}</td>
          <td>${fmt.eur(p.reg)}</td>${isBest ? `<td class="best">★ ${fmt.kg(p.perKg)}</td>` : `<td>${fmt.kg(p.perKg)}</td>`}
          <td>${fmt.eur(p.promo)}</td><td>${p.promoWeeks} of 8</td><td>${ch}</td></tr>`;
      }).join("")}</tbody></table>`;
  }

  function renderSources() {
    document.getElementById("sources").innerHTML = window.SOURCES.map(
      ([k, what, url]) => `<li><span class="src-co">${k}:</span> <a href="${url}" target="_blank" rel="noopener">${what}</a></li>`).join("");
  }

  function renderAll() {
    applyDefaults();
    renderCards();
    renderExplorer();
    renderFindings();
  }
  renderProducts();
  renderSources();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(renderAll);
  else renderAll();
  let rt;
  addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(renderExplorer, 200); });
})();
