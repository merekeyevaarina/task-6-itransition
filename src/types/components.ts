import type { Locale, UiStrings } from "@/types/locales";
import type { Settings, ViewMode } from "@/types/settings";

export type ToolbarProps = {
  settings: Settings;
  onChange: <K extends keyof Settings>(key: K, value: Settings[K]) => void;
};

export type RegionSelectProps = {
  label: string;
  value: Locale;
  onChange: (value: Locale) => void;
};

export type SeedInputProps = {
  label: string;
  randomLabel: string;
  value: string;
  onChange: (value: string) => void;
};

export type AverageInputProps = {
  locale: Locale;
  label: string;
  icon: React.ReactNode;
  value: number;
  onChange: (value: number) => void;
};

export type ViewSwitchProps = {
  text: Pick<UiStrings, "view" | "tableView" | "galleryView">;
  value: ViewMode;
  onChange: (value: ViewMode) => void;
};

export type FieldProps = {
  label: string;
  icon?: React.ReactNode;
  htmlFor?: string;
  className?: string;
  children: React.ReactNode;
};
