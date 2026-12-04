import { useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { ExplorerPage } from "./pages/ExplorerPage";
import { HomePage } from "./pages/HomePage";
import { MethodologyPage } from "./pages/MethodologyPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { PlantDetailPage } from "./pages/PlantDetailPage";
import { SourcesPage } from "./pages/SourcesPage";

function ScrollToTop() {
  const { pathname } = useLocation();
  // Scroll reset is keyed to the route, not to a value used inside the effect.
  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname is the route trigger
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <div className="app-shell">
      <ScrollToTop />
      <SiteHeader />
      <main id="main" className="app-main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/pflanzen" element={<ExplorerPage />} />
          <Route path="/pflanzen/:slug" element={<PlantDetailPage />} />
          <Route path="/quellen" element={<SourcesPage />} />
          <Route path="/methodik" element={<MethodologyPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <SiteFooter />
    </div>
  );
}
