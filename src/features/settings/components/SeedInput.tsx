"use client";

import { useId } from "react";
import { Button, Form, InputGroup } from "react-bootstrap";
import { Dices, Hash } from "lucide-react";
import { createRandomSeed, sanitizeSeed } from "@/lib/random/seed";
import type { SeedInputProps } from "@/types/components";
import { Field } from "./Field";
import styles from "./Toolbar.module.css";

export function SeedInput({
  label,
  randomLabel,
  value,
  onChange,
}: SeedInputProps) {
  const id = useId();

  return (
    <Field label={label} icon={<Hash size={14} />} htmlFor={id}>
      <InputGroup className={styles.seed}>
        <Form.Control
          id={id}
          inputMode="numeric"
          value={value}
          onChange={(event) => onChange(sanitizeSeed(event.target.value))}
          onBlur={() => value === "" && onChange("0")}
        />
        <Button
          variant="primary"
          title={randomLabel}
          aria-label={randomLabel}
          onClick={() => onChange(createRandomSeed())}
        >
          <Dices size={18} />
        </Button>
      </InputGroup>
    </Field>
  );
}
