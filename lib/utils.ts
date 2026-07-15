/**
 * Smoothly scrolls to a target selector with an offset for the sticky header
 */
export function jumpToHash(hash: string) {
  const target = document.querySelector(hash);
  if (!target) return;
  
  const header = document.querySelector('header');
  const offset = header ? header.offsetHeight + 24 : 96;
  const top = target.getBoundingClientRect().top + window.scrollY - offset;
  
  window.scrollTo({
    top,
    behavior: "smooth"
  });
}

/**
 * Validates email pattern
 */
export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}
