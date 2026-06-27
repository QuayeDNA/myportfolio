interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  variant?: "default" | "accent";
}

export function Textarea({ variant = "default", className = "", ...props }: TextareaProps) {
  return (
    <textarea
      data-variant={variant}
      className={`
        w-full px-4 py-2.5 resize-y min-h-[100px]
        font-mono text-sm leading-relaxed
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
