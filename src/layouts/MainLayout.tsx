import { NavBar } from "@/components/NavBar/NavBar";

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-dvh phosphor-glow text-text">
      <main className="pb-20">{children}</main>
      <NavBar />
      <div className="grain" aria-hidden="true" />
    </div>
  );
};
