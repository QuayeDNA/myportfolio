import { NavBar } from "../components/NavBar/NavBar";

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen phosphor-glow text-text">
      <main>{children}</main>
      <NavBar />
      <div className="grain" aria-hidden="true" />
    </div>
  );
};
