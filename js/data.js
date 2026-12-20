export const MONTHS = [
  { id: 'june', name: 'Июнь', nameLower: 'июнь', warm: 92, hot: 9 },
  { id: 'july', name: 'Июль', nameLower: 'июль', warm: 127, hot: 14 },
  { id: 'august', name: 'Август', nameLower: 'август', warm: 176, hot: 18 },
];

export const LAUNCH = {
  averageWarm: 420,
  peakWarm: 690,
  peakHot: 86,
};

export const FUNNELS = {
  warm: {
    caption: 'из 100 тёплых контактов полностью оплачивают за 14 дней',
    steps: [
      { label: 'Всего', value: 100 },
      { label: 'Начали диалог', value: 64 },
      { label: 'Заказ или предоплата', value: 18 },
      { label: 'Полная оплата за 14 дней', value: 7 },
    ],
  },
  hot: {
    caption: 'из 100 горячих заявок полностью оплачивают за 14 дней',
    steps: [
      { label: 'Всего', value: 100 },
      { label: 'Начали диалог', value: 82 },
      { label: 'Заказ или предоплата', value: 61 },
      { label: 'Полная оплата за 14 дней', value: 43 },
    ],
  },
};

export const STAFFING = {
  usefulHoursPerDay: 48,
  baseWarmPerDay: 176,
  usefulHoursPerShift: 7,
  deficitAbove: 1.05,
  balanceFrom: 0.9,
};
