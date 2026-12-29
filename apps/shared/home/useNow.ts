import { useEffect, useState } from "react";

const two = (value: number) => String(value).padStart(2, "0");

/** Date et heure locales. L’écran suit l’horloge et les changements faits dans la page ou dans un autre portail. */
export function useNow() {
  const [, refresh] = useState(0);
  useEffect(() => {
    const update = () => refresh((count) => count + 1);
    const timer = window.setInterval(update, 30_000);
    window.addEventListener("storage", update);
    window.addEventListener("inedit:change", update);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("storage", update);
      window.removeEventListener("inedit:change", update);
    };
  }, []);
  const now = new Date();
  return {
    now, refresh: () => refresh((count) => count + 1),
    day: [now.getFullYear(), two(now.getMonth() + 1), two(now.getDate())].join("-"),
    clock: two(now.getHours()) + ":" + two(now.getMinutes()),
  };
}

const longDay = new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long", timeZone: "UTC" });
export const dayLabel = (day: string) => longDay.format(new Date(day + "T00:00:00Z"));
export const capitalized = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
