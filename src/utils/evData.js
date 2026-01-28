import { parseCsv, rowsToObjects } from "./csv";

function toInt(v) {
  const n = Number.parseInt(String(v ?? "").trim(), 10);
  return Number.isFinite(n) ? n : 0;
}

export async function loadEvData() {
  const res = await fetch("/data/Electric_Vehicle_Population_Data.csv");
  if (!res.ok) {
    throw new Error(`Failed to load CSV (${res.status})`);
  }
  const text = await res.text();
  const rows = parseCsv(text);
  const objs = rowsToObjects(rows);

  // Normalize types we use frequently
  return objs
    .map((r) => ({
      ...r,
      "Model Year": toInt(r["Model Year"]),
      "Electric Range": toInt(r["Electric Range"]),
      "Base MSRP": toInt(r["Base MSRP"]),
    }))
    .filter((r) => r["Model Year"] > 0);
}

export function computeEvMetrics(data) {
  const total = data.length;
  const bev = data.filter((d) =>
    String(d["Electric Vehicle Type"] || "").includes(
      "Battery Electric Vehicle",
    ),
  ).length;
  const phev = data.filter((d) =>
    String(d["Electric Vehicle Type"] || "").includes("Plug-in Hybrid"),
  ).length;

  const withRange = data.filter((d) => d["Electric Range"] > 0);
  const avgRange =
    withRange.length > 0
      ? Math.round(
          withRange.reduce((s, d) => s + d["Electric Range"], 0) /
            withRange.length,
        )
      : 0;
  const maxRange =
    withRange.length > 0
      ? Math.max(...withRange.map((d) => d["Electric Range"]))
      : 0;

  const cafvEligible = data.filter((d) =>
    String(
      d["Clean Alternative Fuel Vehicle (CAFV) Eligibility"] || "",
    ).includes("Eligible"),
  ).length;

  const yearMin = total ? Math.min(...data.map((d) => d["Model Year"])) : 0;
  const yearMax = total ? Math.max(...data.map((d) => d["Model Year"])) : 0;

  const uniqueMakes = new Set(data.map((d) => d.Make).filter(Boolean)).size;
  const uniqueModels = new Set(data.map((d) => d.Model).filter(Boolean)).size;

  return {
    total,
    bev,
    phev,
    avgRange,
    maxRange,
    cafvEligible,
    cafvRate: total ? Math.round((cafvEligible / total) * 100) : 0,
    uniqueMakes,
    uniqueModels,
    yearMin,
    yearMax,
  };
}

export function groupCount(data, key) {
  const m = new Map();
  for (const d of data) {
    const k = (d[key] ?? "").toString().trim();
    if (!k) continue;
    m.set(k, (m.get(k) || 0) + 1);
  }
  return Array.from(m.entries())
    .map(([k, v]) => ({ key: k, value: v }))
    .sort((a, b) => b.value - a.value);
}

export function yearSeries(data) {
  const m = new Map();
  for (const d of data) {
    const y = d["Model Year"];
    if (!y) continue;
    m.set(y, (m.get(y) || 0) + 1);
  }
  const years = Array.from(m.keys()).sort((a, b) => a - b);
  const counts = years.map((y) => m.get(y));
  return { years, counts };
}

export function typeBreakdown(data) {
  let bev = 0;
  let phev = 0;
  for (const d of data) {
    const t = String(d["Electric Vehicle Type"] || "");
    if (t.includes("Battery Electric Vehicle")) bev += 1;
    else if (t.includes("Plug-in Hybrid")) phev += 1;
  }
  return { labels: ["BEV", "PHEV"], series: [bev, phev] };
}

function cafvCategory(raw) {
  const s = String(raw || "");
  if (!s) return "Unknown";
  if (s.includes("Eligible")) return "Eligible";
  if (s.includes("Not eligible")) return "Not eligible";
  return "Unknown";
}

export function cafvBreakdown(data) {
  const counts = new Map();
  for (const d of data) {
    const c = cafvCategory(
      d["Clean Alternative Fuel Vehicle (CAFV) Eligibility"],
    );
    counts.set(c, (counts.get(c) || 0) + 1);
  }
  const order = ["Eligible", "Not eligible", "Unknown"];
  const labels = order.filter((k) => counts.has(k));
  const series = labels.map((k) => counts.get(k));
  return { labels, series };
}

export function rangeHistogram(data, binSize = 50, maxBin = 400) {
  // Only vehicles with a known electric range
  const values = data
    .map((d) => d["Electric Range"])
    .filter((n) => Number.isFinite(n) && n > 0);
  const bins = new Map();

  for (const n of values) {
    const capped = Math.min(n, maxBin);
    const start = Math.floor((capped - 1) / binSize) * binSize + 1;
    const end = Math.min(start + binSize - 1, maxBin);
    const key = end === maxBin ? `${start}-${end}+` : `${start}-${end}`;
    bins.set(key, (bins.get(key) || 0) + 1);
  }

  // Build ordered labels
  const labels = [];
  for (let start = 1; start <= maxBin; start += binSize) {
    const end = Math.min(start + binSize - 1, maxBin);
    labels.push(end === maxBin ? `${start}-${end}+` : `${start}-${end}`);
  }
  const series = labels.map((l) => bins.get(l) || 0);
  return { labels, series };
}

export function topN(data, key, n = 10) {
  return groupCount(data, key).slice(0, n);
}

export function avgRangeByMake(data, minCount = 25, n = 10) {
  const sums = new Map();
  const counts = new Map();
  for (const d of data) {
    const make = String(d.Make || "").trim();
    const r = d["Electric Range"];
    if (!make || !Number.isFinite(r) || r <= 0) continue;
    sums.set(make, (sums.get(make) || 0) + r);
    counts.set(make, (counts.get(make) || 0) + 1);
  }
  const rows = Array.from(sums.keys())
    .map((make) => ({
      make,
      avg: Math.round(sums.get(make) / counts.get(make)),
      count: counts.get(make),
    }))
    .filter((x) => x.count >= minCount)
    .sort((a, b) => b.avg - a.avg)
    .slice(0, n);

  return {
    labels: rows.map((r) => r.make),
    series: rows.map((r) => r.avg),
    counts: rows.map((r) => r.count),
  };
}
