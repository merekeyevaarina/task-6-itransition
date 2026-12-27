"use client";

import { useTranslations } from "next-intl";
import type { LocaleOption } from "@/types/locale";
import type { Settings } from "@/types/settings";
import type { ViewMode } from "@/types/view";
import { AverageRange } from "./AverageRange";
import { LocaleSelect } from "./LocaleSelect";
import { SeedInput } from "./SeedInput";
import { ViewToggle } from "./ViewToggle";

type ToolbarProps = {
  locales: LocaleOption[];
  settings: Settings;
  view: ViewMode;
  onChange: (changes: Partial<Settings>) => void;
  onViewChange: (view: ViewMode) => void;
};

export function Toolbar({
  locales,
  settings,
  view,
  onChange,
  onViewChange,
}: ToolbarProps) {
  const t = useTranslations("ui");

  return (
    <div className="sticky-top bg-body border-bottom">
      <div className="container-fluid d-flex flex-nowrap align-items-end gap-3 py-2 overflow-auto">
        <LocaleSelect
          locales={locales}
          value={settings.locale}
          onChange={(locale) => onChange({ locale })}
        />
        <SeedInput
          value={settings.seed}
          onChange={(seed) => onChange({ seed })}
        />
        <AverageRange
          id="likes"
          label={t("likes")}
          value={settings.likes}
          onChange={(likes) => onChange({ likes })}
        />
        <AverageRange
          id="reviews"
          label={t("reviews")}
          value={settings.reviews}
          onChange={(reviews) => onChange({ reviews })}
        />
        <ViewToggle view={view} onChange={onViewChange} />
      </div>
    </div>
  );
}
