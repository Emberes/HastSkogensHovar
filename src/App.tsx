// src/App.tsx
import type { ReactNode } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import {Navbar} from "./components/layout/Navbar";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { PricePage } from "./pages/PricePage";
import { VisitPage } from "./pages/VisitTempPage";
import { NewsPage } from "./pages/NewsPage";
import { LoginPage } from "./pages/LoginPage";
import { AdminPage } from "./pages/AdminPage";
import { NotFoundPage } from "./pages/NotFoundPage";
import { Seo } from "./components/Seo";
import { Footer } from "./components/layout/Footer";
import { ROUTES, type RoutePath } from "./routes";
import { AdminBar } from "./content/AdminBar";
import { EditModeContext } from "./content/editMode";
import { useIsAdmin } from "./lib/auth";

// One page per path in ROUTES; TypeScript complains if one is missing.
const pages: Record<RoutePath, ReactNode> = {
  "/": <HomePage />,
  "/about": <AboutPage />,
  "/priser": <PricePage />,
  "/visit": <VisitPage />,
  "/nyheter": <NewsPage />,
  "/login": <LoginPage />,
  "/admin": <AdminPage />,
};

// /admin/<page>: the same page in edit mode, only when logged in.
function AdminRoute({ children }: { children: ReactNode }) {
  const isAdmin = useIsAdmin();
  if (!isAdmin) return <Navigate to="/login" replace />;
  return <EditModeContext.Provider value={true}>{children}</EditModeContext.Provider>;
}

function App() {
  return (
    <BrowserRouter>
    <div  className= "app">
      <Seo />
      <AdminBar />
      <Navbar />

    <main className="app__content">
      <Routes>
        {ROUTES.map((r) => (
          <Route key={r.path} path={r.path} element={pages[r.path]} />
        ))}
        {ROUTES.map((r) =>
          "adminPath" in r ? (
            <Route
              key={r.adminPath}
              path={r.adminPath}
              element={<AdminRoute>{pages[r.path]}</AdminRoute>}
            />
          ) : null
        )}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
