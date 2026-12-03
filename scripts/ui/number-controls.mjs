/** Keep the existing field, listeners, and stored names inside Core's number component. */
export function activateJourneyNumberControl(root, name, label) {
  const input = root.querySelector(`input[name="${name}"]`);
  if (!input || input.closest('.ml-stepper')) return;
  const component = document.createRange().createContextualFragment(MorelordCore.ui.numberControl({
    name, label, value: input.value, min: input.min, max: input.max, step: input.step || 1
  })).querySelector('.ml-stepper');
  component.dataset.size = 'compact';
  const generated = component.querySelector('input');
  input.replaceWith(component);
  generated.replaceWith(input);
  input.setAttribute('aria-label', label);
  MorelordCore.ui.activateNumberControls(root, {inputSelector: `[name="${name}"]`});
}
