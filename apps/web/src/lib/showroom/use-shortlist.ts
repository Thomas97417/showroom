import { useEffect, useState } from "react";
import { toast } from "@/components/ui/toast";
import type { Car } from "./catalog";
import { m } from "@/paraglide/messages.js";

export function useShortlist(key: string, cars: Car[], limit = cars.length) {
  const [ids, setIds] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) ?? "[]");
      if (Array.isArray(saved)) {
        setIds([...new Set<string>(saved.filter((id) => typeof id === "string"))]);
      }
    } catch {
      // Ignore corrupt data or disabled browser storage.
    }
  }, [key]);

  const selected = ids.flatMap((id) => cars.filter((car) => car.id === id)).slice(0, limit);
  const has = (car: Car) => selected.includes(car);

  function toggle(car: Car) {
    if (!has(car) && selected.length >= limit) return;
    const updated = has(car) ? selected.filter((item) => item !== car) : [...selected, car];
    const next = updated.map((item) => item.id);
    setIds(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      toast.add({ type: "info", title: m.storage_error() });
    }
  }
  return { selected, toggle, has, full: selected.length >= limit };
}

export type Shortlist = ReturnType<typeof useShortlist>;
