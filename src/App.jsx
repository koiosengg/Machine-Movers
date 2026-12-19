import React, { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Home from "./components/Home";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import ScrollToHash from "./components/ScrollToHash";

// Lazy-loaded routes for code-splitting
const About = lazy(() => import("./components/About"));
const Projects = lazy(() => import("./components/Projects"));
const Contact = lazy(() => import("./components/Contact"));
const HeavyMachineLiftingAndShifting = lazy(
  () => import("./components/Services/HeavyMachineLiftingAndShifting"),
);
const MachineryLoadingAndUnloading = lazy(
  () => import("./components/Services/MachineryLoadingAndUnloading"),
);
const MachineryInstallation = lazy(
  () => import("./components/Services/MachineryInstallation"),
);
const MachineryDismantling = lazy(
  () => import("./components/Services/MachineryDismantling"),
);
const NotFound = lazy(() => import("./components/NotFound"));
const PrivacyPolicy = lazy(() => import("./components/PrivacyPolicy"));
const ThankYou = lazy(() => import("./components/ThankYou"));
const Blogs = lazy(() => import("./components/Blogs"));
const Blog1 = lazy(() => import("./components/Blog/Blog1"));
const Blog2 = lazy(() => import("./components/Blog/Blog2"));
const Blog3 = lazy(() => import("./components/Blog/Blog3"));
const Blog4 = lazy(() => import("./components/Blog/Blog4"));
const Blog5 = lazy(() => import("./components/Blog/Blog5"));
const Blog6 = lazy(() => import("./components/Blog/Blog6"));
const Blog7 = lazy(() => import("./components/Blog/Blog7"));
const Blog8 = lazy(() => import("./components/Blog/Blog8"));
const Blog9 = lazy(() => import("./components/Blog/Blog9"));

function AppContent() {
  const location = useLocation();
  const normalizedPath = location.pathname.replace(/\/$/, "");
  const hideHeaderFooter =
    normalizedPath === "/thank-you" || normalizedPath === "/thanku";

  return (
    <>
      <ScrollToTop />
      <ScrollToHash />
      {!hideHeaderFooter && <Navbar />}
      <Suspense
        fallback={
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              height: "50vh",
              fontSize: "1.2rem",
              fontWeight: "600",
              color: "#030f27",
              fontFamily: "Plus Jakarta Sans, sans-serif",
            }}
          >
            Loading...
          </div>
        }
      >
        <Routes>
          <Route path="/">
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="projects" element={<Projects />} />
            <Route
              path="services/heavy-machine-lifting-and-shifting"
              element={<HeavyMachineLiftingAndShifting />}
            />
            <Route
              path="services/machinery-loading-and-unloading"
              element={<MachineryLoadingAndUnloading />}
            />
            <Route
              path="services/machinery-installation"
              element={<MachineryInstallation />}
            />
            <Route
              path="services/machinery-dismantling"
              element={<MachineryDismantling />}
            />
            <Route path="contact" element={<Contact />} />
            <Route path="thank-you" element={<ThankYou />} />
            <Route path="thanku" element={<ThankYou />} />
            <Route path="privacy-policy" element={<PrivacyPolicy />} />
            <Route path="blog" element={<Blogs />} />
            <Route path="blogs" element={<Blogs />} />
            <Route
              path="blog/how-to-choose-heavy-equipment-moving-company"
              element={<Blog1 />}
            />
            <Route
              path="blog/how-to-choose-a-heavy-equipment-moving-company"
              element={<Blog1 />}
            />
            <Route path="blog/1" element={<Blog1 />} />
            <Route
              path="blog/industrial-machinery-shifting-in-bangalore"
              element={<Blog2 />}
            />
            <Route path="blog/2" element={<Blog2 />} />
            <Route
              path="blog/best-heavy-machinery-movers-bangalore"
              element={<Blog3 />}
            />
            <Route
              path="blog/industrial-machinery-shifting-bangalore-guide"
              element={<Blog4 />}
            />
            <Route
              path="industrial-machinery-shifting-bangalore-guide"
              element={<Blog4 />}
            />
            <Route path="blog/4" element={<Blog4 />} />
            <Route
              path="blog/reliable-heavy-equipment-moving-services-bangalore"
              element={<Blog5 />}
            />
            <Route
              path="reliable-heavy-equipment-moving-services-bangalore"
              element={<Blog5 />}
            />
            <Route path="blog/5" element={<Blog5 />} />
            <Route
              path="blog/industrial-machinery-shifting-cost-bangalore"
              element={<Blog6 />}
            />
            <Route
              path="industrial-machinery-shifting-cost-bangalore"
              element={<Blog6 />}
            />
            <Route path="blog/6" element={<Blog6 />} />
            <Route
              path="blog/machinery-shifting-services-bangalore"
              element={<Blog7 />}
            />
            <Route
              path="machinery-shifting-services-bangalore"
              element={<Blog7 />}
            />
            <Route path="blog/7" element={<Blog7 />} />
            <Route
              path="blog/industrial-machinery-dismantling-bangalore"
              element={<Blog8 />}
            />
            <Route
              path="industrial-machinery-dismantling-bangalore"
              element={<Blog8 />}
            />
            <Route path="blog/8" element={<Blog8 />} />
            <Route
              path="factory-machinery-shifting-services-bangalore"
              element={<Blog9 />}
            />
            <Route
              path="blog/factory-machinery-shifting-services-bangalore"
              element={<Blog9 />}
            />
            <Route path="blog/9" element={<Blog9 />} />
            <Route path="blog/3" element={<Blog3 />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
      {!hideHeaderFooter && <Footer />}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
