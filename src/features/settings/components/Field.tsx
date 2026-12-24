import type { FieldProps } from "@/types/components";
import styles from "./Toolbar.module.css";

export function Field({
  label,
  icon,
  htmlFor,
  className,
  children,
}: FieldProps) {
  const Label = htmlFor ? "label" : "span";

  return (
    <div className={[styles.field, className].filter(Boolean).join(" ")}>
      <Label className={styles.label} htmlFor={htmlFor}>
        {icon}
        {label}
      </Label>
      {children}
    </div>
  );
}
