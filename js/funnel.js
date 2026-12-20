/**
 * Блок «Воронка»: переключение между тёплыми контактами и горячими заявками.
 */

import { FUNNELS } from './data.js';
import { byId, createBar } from './ui.js';

export function renderFunnel(type) {
  const funnel = FUNNELS[type];

  const bars = funnel.steps.map((step) =>
    createBar({
      label: step.label,
      percent: step.value,
      valueText: String(step.value),
    }),
  );
  byId('funnel-chart').replaceChildren(...bars);

  const paid = funnel.steps[funnel.steps.length - 1].value;
  byId('funnel-result').textContent = paid;
  byId('funnel-caption').textContent = funnel.caption;
}
