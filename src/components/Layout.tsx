import { ReactNode } from 'react';
import { cn } from '../design-system/utils/classNames';

interface LayoutProps {
  children: ReactNode;
  headerWidget?: ReactNode;
  className?: string;
}

const Layout = ({ children, _headerWidget, className }: LayoutProps): JSX.Element => {
  return (
    <div className={cn("min-h-screen font-sans bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900", className)}>
      <div className="relative h-screen overflow-hidden">
        {children}
      </div>
    </div>
  );
};

export default Layout; 