interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: "default" | "accent";
}

export function Input({ variant = "default", className = "", ...props }: InputProps) {
  return (
    <input
      data-variant={variant}
      className={`
        w-full px-4 py-2.5
        font-mono text-sm
        bg-surface text-text
        border-2
        outline-none
        transition-colors duration-200
        placeholder:text-text-muted

        data-[variant=default]:border-border
        data-[variant=default]:focus:border-text-muted

        data-[variant=accent]:border-accent
        data-[variant=accent]:focus:border-accent

        disabled:opacity-40 disabled:pointer-events-none

        ${className}
      `}
      {...props}
    />
  );
}
