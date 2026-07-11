import { NavBar } from "@/components/NavBar/NavBar";

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-dvh bg-ground text-text">
      <NavBar />
      <div className="page">
        <main>{children}</main>
      </div>
    </div>
  );
};
