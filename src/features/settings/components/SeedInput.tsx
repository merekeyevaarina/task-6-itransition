import { Dices } from "lucide-react";
import { useTranslations } from "next-intl";
import { Button, Form, InputGroup } from "react-bootstrap";

type SeedInputProps = {
  value: string;
  onChange: (seed: string) => void;
};

const SEED_MAX_LENGTH = 20;

function randomSeed(): string {
  const [high, low] = crypto.getRandomValues(new Uint32Array(2));
  return String((high & 0xffff) * 2 ** 32 + low);
}

export function SeedInput({ value, onChange }: SeedInputProps) {
  const t = useTranslations("ui");

  return (
    <Form.Group controlId="seed">
      <Form.Label className="mb-1 small">{t("seed")}</Form.Label>
      <InputGroup className="flex-nowrap">
        <Form.Control
          inputMode="numeric"
          maxLength={SEED_MAX_LENGTH}
          style={{ minWidth: "13rem" }}
          value={value}
          onChange={(event) => onChange(event.target.value.replace(/\D/g, ""))}
        />
        <Button
          variant="outline-secondary"
          title={t("randomSeed")}
          aria-label={t("randomSeed")}
          onClick={() => onChange(randomSeed())}
        >
          <Dices size={18} />
        </Button>
      </InputGroup>
    </Form.Group>
  );
}
