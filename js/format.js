export function formatNumber(value, digits = 0) {
  return value.toLocaleString('ru-RU', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

export function formatGrowth(value, base) {
  if (value === base) return 'исходный месяц';
  const percent = (value / base - 1) * 100;
  return `+${formatNumber(percent)}% к июню`;
}
