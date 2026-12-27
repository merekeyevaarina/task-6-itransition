import { useTranslations } from "next-intl";
import { Form } from "react-bootstrap";
import type { LocaleOption } from "@/types/locale";

type LocaleSelectProps = {
  locales: LocaleOption[];
  value: string;
  onChange: (locale: string) => void;
};

export function LocaleSelect({ locales, value, onChange }: LocaleSelectProps) {
  const t = useTranslations("ui");

  return (
    <Form.Group controlId="locale">
      <Form.Label className="mb-1 small">{t("language")}</Form.Label>
      <Form.Select
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {locales.map((locale) => (
          <option key={locale.code} value={locale.code}>
            {locale.name}
          </option>
        ))}
      </Form.Select>
    </Form.Group>
  );
}
