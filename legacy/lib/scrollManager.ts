import type Lenis from "lenis";

let lenisInstance: Lenis | null = null;

export function setScrollInstance(lenis: Lenis | null) {
  lenisInstance = lenis;
}

export function scrollToTop() {
  lenisInstance?.scrollTo(0, { immediate: true });
  window.scrollTo(0, 0);
}
