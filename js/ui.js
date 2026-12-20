export function byId(id) {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Не найден элемент #${id}`);
  return element;
}

export function setupSegmented(group, onChange) {
  const select = (value) => {
    for (const button of group.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.dataset.value === value));
    }
  };

  group.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-value]');
    if (!button) return;
    select(button.dataset.value);
    onChange(button.dataset.value);
  });

  return select;
}

export function createBar({ label, percent, valueText, hotPercent, dimmed = false }) {
  const row = document.createElement('div');
  row.className = dimmed ? 'bar bar--dim' : 'bar';

  const labelEl = document.createElement('div');
  labelEl.className = 'bar__label';
  labelEl.textContent = label;

  const track = document.createElement('div');
  track.className = 'bar__track';

  const fill = document.createElement('div');
  fill.className = 'bar__fill';
  fill.style.width = `${percent}%`;
  track.append(fill);

  if (hotPercent !== undefined) {
    const hot = document.createElement('div');
    hot.className = 'bar__fill bar__fill--hot';
    hot.style.width = `${Math.max(hotPercent, 1.5)}%`;
    track.append(hot);
  }

  const value = document.createElement('div');
  value.className = 'bar__value';
  value.textContent = valueText;
  if (percent > 55) {
    value.classList.add('bar__value--inside');
    value.style.right = `calc(${100 - percent}% + 10px)`;
  } else {
    value.style.left = `calc(${percent}% + 8px)`;
  }
  track.append(value);

  row.append(labelEl, track);
  return row;
}
