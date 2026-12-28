import { Monogram } from "./Monogram";

interface WordmarkProps {
  className?: string;
  label?: string;
}

export function Wordmark({ className, label = "DNA-Studios" }: WordmarkProps) {
  return (
    <span className={["wordmark", className].filter(Boolean).join(" ")}>
      <Monogram className="wordmark__mark" />
      <span className="wordmark__divider" aria-hidden="true" />
      <span className="wordmark__label">{label}</span>
    </span>
  );
}
