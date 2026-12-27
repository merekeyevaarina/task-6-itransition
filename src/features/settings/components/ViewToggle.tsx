import { LayoutGrid, Table2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button, ButtonGroup } from "react-bootstrap";
import type { ViewMode } from "@/types/view";

type ViewToggleProps = {
  view: ViewMode;
  onChange: (view: ViewMode) => void;
};

const VIEWS = [
  { mode: "table", Icon: Table2 },
  { mode: "gallery", Icon: LayoutGrid },
] as const;

export function ViewToggle({ view, onChange }: ViewToggleProps) {
  const t = useTranslations("ui");

  return (
    <ButtonGroup className="ms-auto" aria-label={t("view")}>
      {VIEWS.map(({ mode, Icon }) => (
        <Button
          key={mode}
          variant={view === mode ? "primary" : "outline-primary"}
          title={t(mode)}
          aria-label={t(mode)}
          aria-pressed={view === mode}
          onClick={() => onChange(mode)}
        >
          <Icon size={18} />
        </Button>
      ))}
    </ButtonGroup>
  );
}
