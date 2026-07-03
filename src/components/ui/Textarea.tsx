import { useId } from "react";
import { cn } from "../../lib/utils";

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  variant?: "default" | "accent";
  label?: string;
  error?: string;
}

export function Textarea({ variant = "default", className, label, error, id: idProp, ...props }: TextareaProps) {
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
      <textarea
        id={id}
        data-variant={variant}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "w-full px-4 py-2.5 resize-y min-h-[100px]",
          "font-mono text-sm leading-relaxed",
          "bg-surface text-text",
          "border-2",
          "outline-none",
          "transition-colors duration-200",
          "placeholder:text-text-muted",

          "data-[variant=default]:border-border",
          "data-[variant=default]:focus:border-text-muted",

          "data-[variant=accent]:border-accent",
          "data-[variant=accent]:focus:border-accent",

          error && "border-red-500 focus:border-red-500",

          "disabled:opacity-40 disabled:pointer-events-none",

          className,
        )}
        {...props}
      />
      {error && (
        <span id={errorId} role="alert" className="font-mono text-xs text-red-500">
          {error}
        </span>
      )}
    </div>
  );
}
