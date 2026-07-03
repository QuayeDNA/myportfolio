import { useId } from "react";
import { cn } from "../../lib/utils";

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  variant?: "default" | "accent";
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export function Select({ variant = "default", label, error, options, className, id: idProp, ...props }: SelectProps) {
  const autoId = useId();
  const id = idProp || autoId;
  const errorId = `${id}-error`;

  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label htmlFor={id} className="font-mono text-xs uppercase tracking-wider text-text-muted">
          {label}
        </label>
      )}
      <select
        id={id}
        data-variant={variant}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "w-full px-4 py-2.5",
          "font-mono text-sm uppercase tracking-wider",
          "bg-surface text-text",
          "border-2",
          "outline-none",
          "appearance-none",
          "cursor-pointer",
          "transition-colors duration-200",

          "data-[variant=default]:border-border",
          "data-[variant=default]:focus:border-text-muted",

          "data-[variant=accent]:border-accent",
          "data-[variant=accent]:focus:border-accent",

          error && "border-red-500 focus:border-red-500",

          "disabled:opacity-40 disabled:pointer-events-none",

          className,
        )}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <span id={errorId} role="alert" className="font-mono text-xs text-red-500">
          {error}
        </span>
      )}
    </div>
  );
}
