import { BrowserRouter as Router } from "react-router-dom";
import { Suspense } from "react";
import { MainLayout } from "./layouts/MainLayout";
import { AppRouter, RouterLoadingFallback } from "./router";

function App() {
  return (
    <Router>
      <MainLayout>
        <Suspense fallback={<RouterLoadingFallback />}>
          <AppRouter />
        </Suspense>
      </MainLayout>
    </Router>
  );
}

export default App;
