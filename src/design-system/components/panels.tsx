import React from 'react';
import { cn } from '../utils/classNames';

type Padding = 'none' | 'sm' | 'md' | 'lg' | 'xl';
interface PanelProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'glass' | 'solid' | 'gradient';
  padding?: Padding;
  children: React.ReactNode;
}

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  size?: 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full';
  centered?: boolean;
  children: React.ReactNode;
}

interface GridProps extends React.HTMLAttributes<HTMLDivElement> {
  cols?: 1 | 2 | 3 | 4 | 6 | 12;
  gap?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  responsive?: boolean;
  children: React.ReactNode;
}

interface FlexProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: 'row' | 'col';
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'end' | 'between' | 'around' | 'evenly';
  wrap?: boolean;
  gap?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  children: React.ReactNode;
}

export const Panel: React.FC<PanelProps> = ({
  variant = 'default',
  padding = 'md',
  className,
  children,
  ...props
}) => {
  const variants = {
    default: 'bg-white/95 backdrop-blur-sm border border-neutral-200/50',
    glass: 'bg-white/10 backdrop-blur-md border border-white/20',
    solid: 'bg-white border border-neutral-200',
    gradient: 'bg-gradient-to-br from-white/95 to-neutral-50/95 backdrop-blur-sm border border-neutral-200/50',
  };

  const paddings = {
    none: '',
    sm: 'p-3',
    md: 'p-4',
    lg: 'p-6',
    xl: 'p-8',
  };

  const baseClasses = 'rounded-lg shadow-sm';

  return (
    <div
      className={cn(
        baseClasses,
        variants[variant],
        paddings[padding],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const Container: React.FC<ContainerProps> = ({
  size = 'lg',
  centered = true,
  className,
  children,
  ...props
}) => {
  const sizes = {
    sm: 'max-w-sm',
    md: 'max-w-md',
    lg: 'max-w-4xl',
    xl: 'max-w-6xl',
    '2xl': 'max-w-7xl',
    full: 'max-w-full',
  };

  const baseClasses = 'w-full px-4 sm:px-6 lg:px-8';

  return (
    <div
      className={cn(
        baseClasses,
        sizes[size],
        centered && 'mx-auto',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const Grid: React.FC<GridProps> = ({
  cols = 3,
  gap = 'md',
  responsive = true,
  className,
  children,
  ...props
}) => {
  const columns = {
    1: 'grid-cols-1',
    2: responsive ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-2',
    3: responsive ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-3',
    4: responsive ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : 'grid-cols-4',
    6: responsive ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-6' : 'grid-cols-6',
    12: responsive ? 'grid-cols-4 sm:grid-cols-6 lg:grid-cols-12' : 'grid-cols-12',
  };

  const gaps = {
    none: 'gap-0',
    sm: 'gap-2',
    md: 'gap-4',
    lg: 'gap-6',
    xl: 'gap-8',
  };

  const baseClasses = 'grid';

  return (
    <div
      className={cn(
        baseClasses,
        columns[cols],
        gaps[gap],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};

export const Flex: React.FC<FlexProps> = ({
  direction = 'row',
  align = 'start',
  justify = 'start',
  wrap = false,
  gap = 'none',
  className,
  children,
  ...props
}) => {
  const directions = {
    row: 'flex-row',
    col: 'flex-col',
  };

  const alignments = {
    start: 'items-start',
    center: 'items-center',
    end: 'items-end',
    stretch: 'items-stretch',
  };

  const justifications = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
    between: 'justify-between',
    around: 'justify-around',
    evenly: 'justify-evenly',
  };

  const gaps = {
    none: '',
    sm: 'gap-2',
    md: 'gap-4',
    lg: 'gap-6',
    xl: 'gap-8',
  };

  const baseClasses = 'flex';

  return (
    <div
      className={cn(
        baseClasses,
        directions[direction],
        alignments[align],
        justifications[justify],
        wrap && 'flex-wrap',
        gaps[gap],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
};
