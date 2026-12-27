import type { AbstractIntlMessages } from "next-intl";

export type LocaleOption = {
  code: string;
  name: string;
  messages: AbstractIntlMessages;
};
