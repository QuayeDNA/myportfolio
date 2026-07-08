import { NavBar } from "@/components/NavBar/NavBar";

interface MainLayoutProps {
  children: React.ReactNode;
}

export const MainLayout: React.FC<MainLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-dvh flex flex-col phosphor-glow text-text">
      <main className="flex-1 min-h-0 overflow-hidden">{children}</main>
      <NavBar />
      <div className="grain" aria-hidden="true" />
    </div>
  );
};
