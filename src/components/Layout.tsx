import { ReactNode } from 'react';

interface LayoutProps {
  children: ReactNode;
}

const Layout = ({ children }: LayoutProps): JSX.Element => {
  return (
    <div className="p-2 md:p-4">
      {children}
    </div>
  );
};

export default Layout; 