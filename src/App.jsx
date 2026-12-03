import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router";

import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ChatbotWidget from "@/components/layout/ChatbotWidget";
import ErrorBoundary from "@/components/layout/ErrorBoundary";
import RouteErrorFallback from "@/components/layout/RouteErrorFallback";

const SiteBackground = lazy(() => import("@/components/layout/SiteBackground"));

const Home = lazy(() => import("@/pages/Home"));
const Projects = lazy(() => import("@/pages/Projects"));
const ProjectDetails = lazy(() => import("@/pages/ProjectDetails"));
const Contact = lazy(() => import("@/pages/Contact"));
const NotFound = lazy(() => import("@/pages/NotFound"));
const Education = lazy(() => import("@/pages/Education"));

export default function App() {
  const { pathname } = useLocation();

  return (
    <div className="relative isolate min-h-screen bg-background text-foreground">
      <ErrorBoundary>
        <Suspense fallback={null}>
          <SiteBackground speed={32} opacity={0.2} />
        </Suspense>
      </ErrorBoundary>

      <div className="relative z-10 flex min-h-screen flex-col">
        <Header />

        <div className="flex-1">
          <ErrorBoundary resetKey={pathname} fallback={<RouteErrorFallback />}>
            <Suspense
              fallback={
                <main className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
                  <p role="status" className="text-muted-foreground">
                    Carregando página...
                  </p>
                </main>
              }
            >
              <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/projetos" element={<Projects />} />

                <Route path="/projetos/:slug" element={<ProjectDetails />} />

                <Route path="/contato" element={<Contact />} />

                <Route path="/formacao" element={<Education />} />

                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </ErrorBoundary>
        </div>

        <Footer />
      </div>

      <ChatbotWidget />
    </div>
  );
}
