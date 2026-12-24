"use client";

import { useId, useState } from "react";
import { Form } from "react-bootstrap";
import { AVERAGE_LIMITS } from "@/config/settings";
import type { AverageInputProps } from "@/types/components";
import { Field } from "./Field";
import styles from "./Toolbar.module.css";

export function AverageInput({
  locale,
  label,
  icon,
  value,
  onChange,
}: AverageInputProps) {
  const id = useId();
  const { min, max, step } = AVERAGE_LIMITS;
  const [draft, setDraft] = useState<string | null>(null);

  function handleText(text: string) {
    if (!/^\d{0,2}([.,]\d?)?$/.test(text)) return;
    const parsed = Number(text.replace(",", "."));
    if (parsed > max) return;
    setDraft(text);
    if (text !== "" && parsed >= min) onChange(parsed);
  }

  return (
    <Field label={label} icon={icon} htmlFor={id}>
      <div className={styles.average}>
        <Form.Range
          className={styles.range}
          aria-label={label}
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(event) => {
            setDraft(null);
            onChange(Number(event.target.value));
          }}
        />
        <Form.Control
          id={id}
          className={styles.number}
          inputMode="decimal"
          value={draft ?? new Intl.NumberFormat(locale).format(value)}
          onChange={(event) => handleText(event.target.value)}
          onBlur={() => setDraft(null)}
        />
      </div>
    </Field>
  );
}
