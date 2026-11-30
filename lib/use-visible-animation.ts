import { useSyncExternalStore, type RefObject } from "react";
import { useInView } from "framer-motion";

function subscribe(onChange: () => void) {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
}

export function useVisibleAnimation(ref: RefObject<Element | null>) {
  const inView = useInView(ref);
  const pageVisible = useSyncExternalStore(
    subscribe,
    () => document.visibilityState === "visible",
    () => false,
  );

  return inView && pageVisible;
}
