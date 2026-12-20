/**
 * Точка входа: состояние страницы и связка блоков между собой.
 */

import { MONTHS } from './data.js';
import { renderPeriod } from './period.js';
import { renderFunnel } from './funnel.js';
import { renderStaffing } from './staffing.js';
import { setupRecommendation } from './recommendation.js';
import { byId, setupSegmented } from './ui.js';

const state = {
  monthId: 'august',
  funnelType: 'hot',
  managers: 7,
};

const currentMonth = () => MONTHS.find((month) => month.id === state.monthId);

// Переключатель периода: меняет KPI, график потока и расчёт в симуляторе
const selectMonth = setupSegmented(byId('period-switch'), (monthId) => {
  state.monthId = monthId;
  renderPeriod(currentMonth());
  renderStaffing(currentMonth(), state.managers);
});

// Переключатель воронки
const selectFunnel = setupSegmented(byId('funnel-switch'), (type) => {
  state.funnelType = type;
  renderFunnel(type);
});

// Слайдер и кнопки «−» / «+» для менеджеров в смене
const slider = byId('managers-slider');

const setManagers = (value) => {
  state.managers = Number(value);
  slider.value = String(state.managers);
  renderStaffing(currentMonth(), state.managers);
};

slider.addEventListener('input', () => setManagers(slider.value));

byId('managers-minus').addEventListener('click', () => {
  slider.stepDown();
  setManagers(slider.value);
});

byId('managers-plus').addEventListener('click', () => {
  slider.stepUp();
  setManagers(slider.value);
});

setupRecommendation();
selectMonth(state.monthId);
selectFunnel(state.funnelType);
renderPeriod(currentMonth());
renderFunnel(state.funnelType);
setManagers(state.managers);
