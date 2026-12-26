import type { z } from "zod";
import type { uiSchema } from "@/lib/locales/schemas/uiSchema";

export type UiStrings = z.infer<typeof uiSchema>;

export type Locale = string;

export type UiLocales = Record<Locale, UiStrings>;
