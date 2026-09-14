import { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import SiteHeader from "./components/SiteHeader";
import ConsentBanner from "./components/ConsentBanner";
import Home from "./pages/Home";
import Templates from "./pages/Templates";
import TemplateLanding from "./pages/TemplateLanding";
import Builder from "./pages/Builder";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";
import About from "./pages/About";

// React Router doesn't scroll to #hash targets on its own (only Home has
// section ids like #features/#examples), so nav links to them would
// otherwise just land at the top of the page.
const ScrollToHash = () => {
  const { hash, pathname } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const id = hash.slice(1);
    // Give the page a moment to render before measuring its position.
    const timer = setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 80);
    return () => clearTimeout(timer);
  }, [hash, pathname]);

  return null;
};

// GA4's automatic page_view only fires once, on the initial full page load
// (send_page_view is disabled in src/lib/analytics.js) — since this is a
// client-routed SPA, every route change needs its own page_view sent manually.
const AnalyticsTracker = () => {
  const location = useLocation();

  useEffect(() => {
    if (typeof window.gtag !== "function") return;
    window.gtag("event", "page_view", {
      page_path: location.pathname + location.search + location.hash,
      page_location: window.location.href,
      page_title: document.title,
    });
  }, [location.pathname, location.search, location.hash]);

  return null;
};

const App = () => {
  return (
    <>
      <ScrollToHash />
      <AnalyticsTracker />
      <SiteHeader />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/templates" element={<Templates />} />
        <Route path="/templates/:id" element={<TemplateLanding />} />
        <Route path="/builder" element={<Builder />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<BlogPost />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/about" element={<About />} />
      </Routes>
      <ConsentBanner />
    </>
  );
};

export default App;
