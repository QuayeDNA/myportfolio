import React from 'react';
import { cn } from '../utils/classNames';

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
}

interface HeadingProps extends TypographyProps {
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
}

interface TextProps extends TypographyProps {
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  weight?: 'normal' | 'medium' | 'semibold' | 'bold';
  color?: 'primary' | 'secondary' | 'muted' | 'error' | 'warning' | 'success';
  as?: 'p' | 'span' | 'div';
}

interface CodeProps extends TypographyProps {
  inline?: boolean;
}

export const Heading: React.FC<HeadingProps> = ({
  level = 1,
  weight = 'bold',
  className,
  children,
  ...props
}) => {
  const weights = {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
  };

  const headingClasses = {
    1: 'text-4xl lg:text-5xl tracking-tight',
    2: 'text-3xl lg:text-4xl tracking-tight',
    3: 'text-2xl lg:text-3xl tracking-tight',
    4: 'text-xl lg:text-2xl',
    5: 'text-lg lg:text-xl',
    6: 'text-base lg:text-lg',
  };

  const baseClasses = 'font-heading text-neutral-900 leading-tight';
  const Component = `h${level}` as keyof JSX.IntrinsicElements;

  return React.createElement(
    Component,
    {
      className: cn(
        baseClasses,
        headingClasses[level],
        weights[weight],
        className
      ),
      ...props,
    },
    children
  );
};

export const Text: React.FC<TextProps> = ({
  size = 'md',
  weight = 'normal',
  color = 'primary',
  as = 'p',
  className,
  children,
  ...props
}) => {
  const sizes = {
    xs: 'text-xs',
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
    xl: 'text-xl',
  };

  const weights = {
    normal: 'font-normal',
    medium: 'font-medium',
    semibold: 'font-semibold',
    bold: 'font-bold',
  };

  const colors = {
    primary: 'text-neutral-900',
    secondary: 'text-neutral-700',
    muted: 'text-neutral-500',
    error: 'text-error-600',
    warning: 'text-warning-600',
    success: 'text-success-600',
  };

  const baseClasses = 'font-body leading-relaxed';

  return React.createElement(
    as,
    {
      className: cn(
        baseClasses,
        sizes[size],
        weights[weight],
        colors[color],
        className
      ),
      ...props,
    },
    children
  );
};

export const Code: React.FC<CodeProps> = ({
  inline = false,
  className,
  children,
  ...props
}) => {
  if (inline) {
    return (
      <code
        className={cn(
          'font-mono text-sm bg-neutral-100 text-neutral-800 px-1.5 py-0.5 rounded border',
          className
        )}
        {...props}
      >
        {children}
      </code>
    );
  }

  return (
    <pre
      className={cn(
        'font-mono text-sm bg-neutral-900 text-neutral-100 p-4 rounded-lg overflow-x-auto border',
        className
      )}
      {...props}
    >
      <code>{children}</code>
    </pre>
  );
};

export const Link: React.FC<TypographyProps & { href?: string; external?: boolean }> = ({
  href,
  external = false,
  className,
  children,
  ...props
}) => {
  const baseClasses = 'font-medium text-primary-600 hover:text-primary-700 underline transition-colors duration-200';
  
  if (external) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={cn(baseClasses, className)}
        {...props}
      >
        {children}
      </a>
    );
  }

  return (
    <a
      href={href}
      className={cn(baseClasses, className)}
      {...props}
    >
      {children}
    </a>
  );
};
