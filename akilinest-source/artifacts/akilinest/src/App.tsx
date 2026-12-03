import { lazy, Suspense, useEffect } from "react";
import { Switch, Route, Router, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import WhatsAppFab from "@/components/WhatsAppFab";
import { CursorTrail } from "@/components/CursorTrail";

import Home from "@/pages/Home";
import NotFound from "@/pages/not-found";

/**
 * Every page but the homepage loads on demand, so a parent opening one blog
 * post does not download every other page's copy, the full blog and all the
 * insights with it. The prerendered shell covers crawlers; this is for people
 * on mobile data.
 */
const Teams = lazy(() => import("@/pages/Teams"));
const Hero2026 = lazy(() => import("@/pages/Hero2026"));
const InsightPost = lazy(() => import("@/pages/InsightPost"));
const ParentSeries = lazy(() => import("@/pages/ParentSeries"));
const About = lazy(() => import("@/pages/About"));
const Faq = lazy(() => import("@/pages/Faq"));
const AiClasses = lazy(() => import("@/pages/AiClasses"));
const Contact = lazy(() => import("@/pages/Contact"));
const Blog = lazy(() => import("@/pages/Blog"));
const BlogPost = lazy(() => import("@/pages/BlogPost"));
const ParentsGuide = lazy(() => import("@/pages/ParentsGuide"));
const FutureSkillsReport = lazy(() => import("@/pages/FutureSkillsReport"));
const Privacy = lazy(() => import("@/pages/Privacy"));
const Terms = lazy(() => import("@/pages/Terms"));
const SearchLanding = lazy(() => import("@/pages/SearchLanding"));

const queryClient = new QueryClient();

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [location]);

  return null;
}

function AppRouter() {
  return (
    <div className="flex flex-col min-h-screen">
      <CursorTrail />
      <ScrollToTop />
      <Nav />
      <main className="flex-1">
        <Suspense fallback={<div className="min-h-screen bg-[#F9F5EE]" />}>
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/ai-classes" component={AiClasses} />
          <Route path="/teams" component={Teams} />
          <Route path="/ai-classes-for-kids-10-12-nairobi" component={SearchLanding} />
          <Route path="/private-ai-tutor-nairobi" component={SearchLanding} />
          <Route path="/ai-for-teens-nairobi" component={SearchLanding} />
          <Route path="/ai-for-schools-kenya" component={SearchLanding} />
          <Route path="/hero-2026" component={Hero2026} />
          <Route path="/insights/:slug" component={InsightPost} />
          <Route path="/pis" component={ParentSeries} />
          <Route path="/about" component={About} />
          <Route path="/faq" component={Faq} />
          <Route path="/contact" component={Contact} />
          <Route path="/blog" component={Blog} />
          <Route path="/blog/:slug" component={BlogPost} />
          <Route path="/parents-guide" component={ParentsGuide} />
          <Route path="/future-skills-report" component={FutureSkillsReport} />
          <Route path="/privacy" component={Privacy} />
          <Route path="/terms" component={Terms} />
          <Route component={NotFound} />
        </Switch>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppFab />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Router base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AppRouter />
        </Router>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
