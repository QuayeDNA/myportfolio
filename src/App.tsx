import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { MainLayout } from "@/layouts/MainLayout";
import { ProfilePage } from "@/pages/ProfilePage";
import { WorksPage } from "@/pages/WorksPage";
import { WorkDetailPage } from "@/pages/WorkDetailPage";
import { AboutPage } from "@/pages/AboutPage";
import { GameDevPage } from "@/pages/GameDevPage";
import { GraphicDesignPage } from "@/pages/GraphicDesignPage";
import { SoftwareDevPage } from "@/pages/SoftwareDevPage";
import { ContactPage } from "@/pages/ContactPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { DesignSystemPage } from "@/pages/DesignSystemPage";
import { ModeProvider } from "@/contexts/ModeProvider";
import { ThemeProvider } from "@/contexts/ThemeProvider";
import { SmoothScroll } from "@/lib/SmoothScroll";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

function App() {
  return (
    <ThemeProvider>
    <ModeProvider>
      <Router>
        <SmoothScroll>
        <ScrollToTop />
        <MainLayout>
          <Routes>
            <Route path="/" element={<ProfilePage />} />
            <Route path="/works" element={<WorksPage />} />
            <Route path="/works/:slug" element={<WorkDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/game-dev" element={<GameDevPage />} />
            <Route path="/graphic-design" element={<GraphicDesignPage />} />
            <Route path="/software-dev" element={<SoftwareDevPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/design-system" element={<DesignSystemPage />} />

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
