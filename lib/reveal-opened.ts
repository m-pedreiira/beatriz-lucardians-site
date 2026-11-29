/**
 * If something just opened runs past the bottom of the screen, scrolls down just enough
 * to show it, never pushing its top under the header. The page never scrolls back up.
 */
export function revealOpened(element: HTMLElement, bottomGap = 16) {
  const { top, bottom } = element.getBoundingClientRect();
  const header = document.querySelector("header > div")?.clientHeight ?? 0;
  const distance = Math.min(bottom - window.innerHeight + bottomGap, top - header - 8);
  if (distance <= 0) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollBy({ top: distance, behavior: reduced ? "instant" : "smooth" });
}
