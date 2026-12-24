"use client";

import { useId } from "react";
import { Form } from "react-bootstrap";
import { Globe } from "lucide-react";
import { localeCodes, locales } from "@/locales";
import type { Locale } from "@/types/locales";
import type { RegionSelectProps } from "@/types/components";
import { Field } from "./Field";
import styles from "./Toolbar.module.css";

export function RegionSelect({ label, value, onChange }: RegionSelectProps) {
  const id = useId();

  return (
    <Field label={label} icon={<Globe size={14} />} htmlFor={id}>
      <Form.Select
        id={id}
        className={styles.region}
        value={value}
        onChange={(event) => onChange(event.target.value as Locale)}
      >
        {localeCodes.map((code) => (
          <option key={code} value={code}>
            {locales[code].regionName}
          </option>
        ))}
      </Form.Select>
    </Field>
  );
}
