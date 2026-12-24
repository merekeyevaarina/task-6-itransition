"use client";

import { Button, ButtonGroup } from "react-bootstrap";
import { LayoutGrid, Table2 } from "lucide-react";
import type { ViewMode } from "@/types/settings";
import type { ViewSwitchProps } from "@/types/components";
import { Field } from "./Field";
import styles from "./Toolbar.module.css";

const VIEWS = [
  { mode: "table", Icon: Table2, labelKey: "tableView" },
  { mode: "gallery", Icon: LayoutGrid, labelKey: "galleryView" },
] as const satisfies readonly { mode: ViewMode; [key: string]: unknown }[];

export function ViewSwitch({ text, value, onChange }: ViewSwitchProps) {
  return (
    <Field label={text.view} className={styles.views}>
      <ButtonGroup aria-label={text.view}>
        {VIEWS.map(({ mode, Icon, labelKey }) => (
          <Button
            key={mode}
            variant={value === mode ? "primary" : "secondary"}
            aria-pressed={value === mode}
            aria-label={text[labelKey]}
            title={text[labelKey]}
            onClick={() => onChange(mode)}
          >
            <Icon size={18} />
          </Button>
        ))}
      </ButtonGroup>
    </Field>
  );
}
