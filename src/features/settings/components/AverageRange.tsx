import { Form } from "react-bootstrap";

type AverageRangeProps = {
  id: string;
  label: string;
  value: number;
  onChange: (value: number) => void;
};

export function AverageRange({
  id,
  label,
  value,
  onChange,
}: AverageRangeProps) {
  return (
    <Form.Group controlId={id} style={{ minWidth: "9rem" }}>
      <Form.Label className="mb-1 small">
        {label}: {value.toFixed(1)}
      </Form.Label>
      <Form.Range
        min={0}
        max={10}
        step={0.1}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
      />
    </Form.Group>
  );
}
