import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { MainLayout } from "@/layouts/MainLayout";
import { ProfilePage } from "@/pages/ProfilePage";
import { GameDevPage } from "@/pages/GameDevPage";
import { GraphicDesignPage } from "@/pages/GraphicDesignPage";
import { SoftwareDevPage } from "@/pages/SoftwareDevPage";
import { ContactPage } from "@/pages/ContactPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { DesignSystemPage } from "@/pages/DesignSystemPage";
import { LandingShowcase } from "@/components/landing/LandingShowcase";
import { ModeProvider } from "@/contexts/ModeContext";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { SmoothScroll } from "@/lib/SmoothScroll";

function App() {
  return (
    <ThemeProvider>
    <ModeProvider>
      <Router>
        <SmoothScroll>
        <MainLayout>
          <Routes>
            <Route path="/" element={<ProfilePage />} />
            <Route path="/game-dev" element={<GameDevPage />} />
            <Route path="/graphic-design" element={<GraphicDesignPage />} />
            <Route path="/software-dev" element={<SoftwareDevPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/design-system" element={<DesignSystemPage />} />

            <Route path="/landing-showcase" element={<LandingShowcase />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </MainLayout>
        </SmoothScroll>
      </Router>
    </ModeProvider>
    </ThemeProvider>
  );
}

export default App;
