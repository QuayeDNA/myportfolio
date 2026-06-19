import { BrowserRouter as Router } from "react-router-dom";
import { Suspense } from "react";
import { MainLayout } from "./layouts/MainLayout";
import { AppRouter, RouterLoadingFallback } from "./router";
import { JsonLd } from "./components/JsonLd";

function App() {
  return (
    <Router>
      <JsonLd />
      <MainLayout>
        <Suspense fallback={<RouterLoadingFallback />}>
          <AppRouter />
        </Suspense>
      </MainLayout>
    </Router>
  );
}

export default App;
