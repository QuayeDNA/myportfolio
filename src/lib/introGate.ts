const KEY = "dna.introSeen";

export function hasSeenIntro(): boolean {
  try {
    return window.sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

export function markIntroSeen(): void {
  try {
    window.sessionStorage.setItem(KEY, "1");
  } catch {
    // session storage may be unavailable; the intro simply plays again.
  }
}

export function resetIntro(): void {
  try {
    window.sessionStorage.removeItem(KEY);
  } catch {
    // ignore
  }
}
