import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";

const HomeRoute = lazy(() =>
  import("@/pages/HomeRoute").then((module) => ({ default: module.HomeRoute })),
);
const MotionLabPage = lazy(() =>
  import("@/pages/MotionLabPage").then((module) => ({
    default: module.MotionLabPage,
  })),
);

function RootRoute() {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  if (params.has("motion")) return <MotionLabPage />;
  return <HomeRoute />;
}

function App() {
  return (
    <BrowserRouter>
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<RootRoute />} />
          <Route path="/motion" element={<MotionLabPage />} />
          <Route path="*" element={<HomeRoute />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
