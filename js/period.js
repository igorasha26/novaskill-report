/**
 * Блок «Период»: KPI первого экрана и график потока по месяцам.
 */

import { MONTHS, LAUNCH } from './data.js';
import { formatNumber, formatGrowth } from './format.js';
import { byId, createBar } from './ui.js';
const SCALE_MAX = LAUNCH.peakWarm;
function renderKpis(month) {
  const base = MONTHS[0];

  byId('kpi-warm').textContent = month.warm;
  byId('kpi-hot').textContent = month.hot;
  byId('kpi-ratio').textContent = formatNumber(month.warm / month.hot, 1);

  byId('kpi-warm-delta').textContent = formatGrowth(month.warm, base.warm);
  byId('kpi-hot-delta').textContent = formatGrowth(month.hot, base.hot);
  byId('kpi-ratio-delta').textContent =
    month === base ? 'исходный месяц' : `было ${formatNumber(base.warm / base.hot, 1)} в июне`;
}
function renderFlowChart(month) {
  const rows = [
    ...MONTHS.map((m) => ({
      label: m.name,
      warm: m.warm,
      hot: m.hot,
      dimmed: m !== month,
    })),
    { label: 'Запуск, в среднем', warm: LAUNCH.averageWarm },
    { label: 'Запуск, пик', warm: LAUNCH.peakWarm, hot: LAUNCH.peakHot },
  ];

  const bars = rows.map((row) =>
    createBar({
      label: row.label,
      percent: (row.warm / SCALE_MAX) * 100,
      hotPercent: row.hot !== undefined ? (row.hot / SCALE_MAX) * 100 : undefined,
      valueText: row.hot !== undefined ? `${row.warm} · ${row.hot} гор.` : String(row.warm),
      dimmed: row.dimmed,
    }),
  );

  byId('flow-chart').replaceChildren(...bars);
}
export function renderPeriod(month) {
  renderKpis(month);
  renderFlowChart(month);
}
