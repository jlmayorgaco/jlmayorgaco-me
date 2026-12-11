export function scrollToSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  if (target instanceof HTMLLabelElement) target.click();
  if (id === 'contact') {
    document.querySelector<HTMLButtonElement>('.identity-bay [data-identity-target="intro"]')?.click();
    const details = target.closest('details');
    if (details) details.open = true;
  }
  target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'center' });
  return target;
}
