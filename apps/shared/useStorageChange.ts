import { useEffect, useRef } from "react";

/** Prévient quand un autre onglet ou un autre portail modifie les données de démonstration. */
export function useStorageChange(listener: () => void) {
  const latest = useRef(listener);
  useEffect(() => { latest.current = listener; });
  useEffect(() => {
    const notify = () => latest.current();
    window.addEventListener("storage", notify);
    return () => window.removeEventListener("storage", notify);
  }, []);
}
