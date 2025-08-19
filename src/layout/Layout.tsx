import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col bg-neutral-900 font-body p-4">
      <Header />
      <main className="max-w-7xl mx-auto flex-1 text-neutral-100">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;