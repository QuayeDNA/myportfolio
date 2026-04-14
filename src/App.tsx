import { BrowserRouter as Router } from "react-router-dom";
import { Suspense } from "react";
import { MainLayout } from "./layouts/MainLayout";
import { AppRouter } from "./router";

const PageFallback = () => (
  <div className="flex items-center justify-center min-h-screen bg-paper">
    <div
      className="w-6 h-6 border-2 border-ink border-t-accent animate-spin"
      style={{ borderRadius: 0 }}
    />
  </div>
);

function App() {
  return (
    <Router>
      <MainLayout>
        <Suspense fallback={<PageFallback />}>
          <AppRouter />
        </Suspense>
      </MainLayout>
    </Router>
  );
}

export default App;
