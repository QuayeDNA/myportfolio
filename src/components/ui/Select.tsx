interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  variant?: "default" | "accent";
  options: { value: string; label: string }[];
}

export function Select({ variant = "default", options, className = "", ...props }: SelectProps) {
  return (
    <select
      data-variant={variant}
      className={`
        w-full px-4 py-2.5
        font-mono text-sm uppercase tracking-wider
        bg-surface text-text
        border-2
        outline-none
        appearance-none
        cursor-pointer
        transition-colors duration-200

        data-[variant=default]:border-border
        data-[variant=default]:focus:border-text-muted

        data-[variant=accent]:border-accent
        data-[variant=accent]:focus:border-accent

        disabled:opacity-40 disabled:pointer-events-none

        ${className}
      `}
      {...props}
    >
      {options.map((opt) => (
        <option key={opt.value} value={opt.value}>
          {opt.label}
        </option>
      ))}
    </select>
  );
}
