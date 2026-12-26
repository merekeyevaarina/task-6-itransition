"use client";

import { createContext, useContext } from "react";
import type { LocalesProviderProps } from "@/types/components";
import type { Locale, UiLocales, UiStrings } from "@/types/locales";

const LocalesContext = createContext<UiLocales>({});

export function LocalesProvider({ locales, children }: LocalesProviderProps) {
  return <LocalesContext value={locales}>{children}</LocalesContext>;
}

export function useLocales(): UiLocales {
  return useContext(LocalesContext);
}

export function useUiStrings(locale: Locale): UiStrings {
  return useLocales()[locale];
}
