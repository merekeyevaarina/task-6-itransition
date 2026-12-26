"use client";

import { useId } from "react";
import { Form } from "react-bootstrap";
import { Globe } from "lucide-react";
import { useLocales } from "../context/LocalesProvider";
import type { RegionSelectProps } from "@/types/components";
import { Field } from "./Field";
import styles from "./Toolbar.module.css";

export function RegionSelect({ label, value, onChange }: RegionSelectProps) {
  const id = useId();
  const locales = useLocales();

  return (
    <Field label={label} icon={<Globe size={14} />} htmlFor={id}>
      <Form.Select
        id={id}
        className={styles.region}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      >
        {Object.entries(locales).map(([code, { regionName }]) => (
          <option key={code} value={code}>
            {regionName}
          </option>
        ))}
      </Form.Select>
    </Field>
  );
}
