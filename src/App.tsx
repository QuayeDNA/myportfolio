import { BrowserRouter as Router, Routes, Route, Navigate, useParams } from "react-router-dom";
import { MainLayout } from "@/layouts/MainLayout";
import { ProfilePage } from "@/pages/ProfilePage";
import { WorkHubPage } from "@/pages/WorkHubPage";
import { DomainWorkPage } from "@/pages/DomainWorkPage";
import { WorkDetailPage } from "@/pages/WorkDetailPage";
import { AboutPage } from "@/pages/AboutPage";
import { ContactPage } from "@/pages/ContactPage";
import { NotFoundPage } from "@/pages/NotFoundPage";
import { DesignSystemPage } from "@/pages/DesignSystemPage";
import { ModeProvider } from "@/contexts/ModeProvider";
import { ThemeProvider } from "@/contexts/ThemeProvider";
import { SmoothScroll } from "@/lib/SmoothScroll";
import { ScrollToTop } from "@/components/ui/ScrollToTop";

function WorkDetailPageRedirect() {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={`/work/${slug}`} replace />;
}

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
            <Route path="/work" element={<WorkHubPage />} />
            <Route path="/work/software-dev" element={<DomainWorkPage mode="software-dev" />} />
            <Route path="/work/game-dev" element={<DomainWorkPage mode="game-dev" />} />
            <Route path="/work/graphic-design" element={<DomainWorkPage mode="graphic-design" />} />
            <Route path="/work/:slug" element={<WorkDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/design-system" element={<DesignSystemPage />} />
            {/* Legacy redirects */}
            <Route path="/works" element={<Navigate to="/work" replace />} />
            <Route path="/works/:slug" element={<WorkDetailPageRedirect />} />
            <Route path="/software-dev" element={<Navigate to="/work/software-dev" replace />} />
            <Route path="/game-dev" element={<Navigate to="/work/game-dev" replace />} />
            <Route path="/graphic-design" element={<Navigate to="/work/graphic-design" replace />} />
            <Route path="/projects" element={<Navigate to="/work" replace />} />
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
