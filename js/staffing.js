import { STAFFING } from './data.js';
import { formatNumber } from './format.js';
import { byId } from './ui.js';

export function calculateLoad(month, managers) {
  const neededHours = (STAFFING.usefulHoursPerDay * month.warm) / STAFFING.baseWarmPerDay;
  const hoursPerManager = neededHours / managers;
  const load = hoursPerManager / STAFFING.usefulHoursPerShift;

  let status;
  if (load > STAFFING.deficitAbove) status = 'deficit';
  else if (load >= STAFFING.balanceFrom) status = 'balance';
  else status = 'reserve';

  return {
    neededHours,
    hoursPerManager,
    load,
    status,
    missingManagers: Math.ceil(neededHours / STAFFING.usefulHoursPerShift) - managers,
    spareHours: managers * STAFFING.usefulHoursPerShift - neededHours,
    warmPerManager: month.warm / managers,
    hotPerManager: month.hot / managers,
  };
}

function statusText(result) {
  switch (result.status) {
    case 'deficit':
      return `Дефицит: не хватает ${result.missingManagers} чел.`;
    case 'balance':
      return 'Баланс';
    default:
      return `Резерв: ${formatNumber(result.spareHours)} ч свободно`;
  }
}

export function renderStaffing(month, managers) {
  const result = calculateLoad(month, managers);

  byId('sim-managers').textContent = managers;
  byId('sim-period').textContent = month.nameLower;
  byId('sim-needed').textContent = formatNumber(result.neededHours);

  byId('sim-hours').textContent = `${formatNumber(result.hoursPerManager, 1)} ч`;
  byId('sim-warm').textContent = formatNumber(result.warmPerManager);
  byId('sim-hot').textContent = formatNumber(result.hotPerManager, 1);

  byId('sim-load').textContent = `${formatNumber(result.load * 100)}%`;
  byId('sim-gauge-fill').style.width = `${Math.min(result.load, 1) * 100}%`;
  byId('sim-gauge').classList.toggle('gauge--over', result.status === 'deficit');

  const status = byId('sim-status');
  status.textContent = statusText(result);
  status.className = `status status--${result.status}`;
}
