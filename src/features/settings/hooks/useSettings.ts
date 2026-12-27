import { useState } from "react";
import type { Settings } from "@/types/settings";

export function useSettings(defaultLocale: string) {
  const [settings, setSettings] = useState<Settings>({
    locale: defaultLocale,
    seed: "",
    likes: 3,
    reviews: 3,
  });
  const [page, setPage] = useState(1);

  function changeSettings(changes: Partial<Settings>) {
    setSettings((current) => ({ ...current, ...changes }));
    setPage(1);
    window.scrollTo({ top: 0 });
  }

  return { settings, changeSettings, page, setPage };
}
