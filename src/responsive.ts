import { useSyncExternalStore } from "react"

export const compactViewport = "(width < 1024px)"

function subscribe(onChange: () => void) {
  const media = window.matchMedia(compactViewport)
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

export function useCompactViewport() {
  return useSyncExternalStore(subscribe, () => window.matchMedia(compactViewport).matches)
}
