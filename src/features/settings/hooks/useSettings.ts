"use client";

import { useCallback, useState } from "react";
import { DEFAULT_SETTINGS } from "@/config/settings";
import type { Settings } from "@/types/settings";

export function useSettings() {
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);

  const updateSetting = useCallback(
    <K extends keyof Settings>(key: K, value: Settings[K]) => {
      setSettings((current) => ({ ...current, [key]: value }));
    },
    [],
  );

  return { settings, updateSetting };
}
