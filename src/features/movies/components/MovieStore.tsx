"use client";

import { useEffect } from "react";
import { Clapperboard } from "lucide-react";
import { Toolbar } from "@/features/settings/components/Toolbar";
import { LocalesProvider } from "@/features/settings/context/LocalesProvider";
import { useSettings } from "@/features/settings/hooks/useSettings";
import type { MovieStoreProps } from "@/types/components";
import { MovieCatalog } from "./MovieCatalog";
import styles from "./MovieStore.module.css";

export function MovieStore({ locales }: MovieStoreProps) {
  const { settings, updateSetting } = useSettings();
  const { appName } = locales[settings.locale];

  useEffect(() => {
    document.documentElement.lang = settings.locale;
    document.title = appName;
  }, [settings.locale, appName]);

  return (
    <LocalesProvider locales={locales}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <Clapperboard size={28} />
          <span className={styles.name}>{appName}</span>
        </div>
        <Toolbar settings={settings} onChange={updateSetting} />
      </header>
      <MovieCatalog settings={settings} />
    </LocalesProvider>
  );
}
