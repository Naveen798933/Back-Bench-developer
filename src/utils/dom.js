/**
 * Safe DOM and scrolling utilities.
 */
export function scrollToSection(id, block = 'start') {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block });
}

export function prefersReducedMotion() {
    return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}
