import { byId } from './ui.js';

export function setupRecommendation() {
  const dialog = byId('recommendation');
  const decision = byId('decision');

  const open = () => {
    if (typeof dialog.showModal === 'function') {
      dialog.showModal();
    } else {
      decision.scrollIntoView();
    }
  };

  const close = () => dialog.close();

  for (const button of document.querySelectorAll('[data-action="show-recommendation"]')) {
    button.addEventListener('click', open);
  }

  for (const button of dialog.querySelectorAll('[data-action="close"]')) {
    button.addEventListener('click', close);
  }

  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) close();
  });

  byId('go-to-decision').addEventListener('click', () => {
    close();
    decision.scrollIntoView();
  });
}
