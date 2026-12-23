import { useSyncExternalStore } from "react";

const mobile = "(max-width: 767px)";

function subscribe(onChange: () => void) {
  const query = window.matchMedia(mobile);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

export function useIsMobile() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(mobile).matches, () => false);
}
