import { useEffect, useState } from "react";
import SiteHeader from "./components/SiteHeader.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import StudioRoute from "./components/StudioRoute.jsx";
import Projects from "./components/Projects.jsx";
import About from "./components/About.jsx";
import Enquiry from "./components/Enquiry.jsx";
import SiteFooter from "./components/SiteFooter.jsx";
import DetailPage from "./components/DetailPage.jsx";

function getDetailRoute() {
  const match = window.location.hash.match(/^#\/(project|service)\/([a-z0-9-]+)$/);
  return match ? { type: match[1], slug: match[2] } : null;
}

export default function App() {
  const [route, setRoute] = useState(getDetailRoute);

  useEffect(() => {
    const updateRoute = () => setRoute(getDetailRoute());
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);

  useEffect(() => {
    if (route) window.scrollTo({ top: 0, behavior: "smooth" });
    document.title = route
      ? "Explore ActivStudios | Project details"
      : "ActivStudios | Technology, services and projects";
  }, [route]);

  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      {route ? (
        <DetailPage route={route} />
      ) : (
        <main id="main-content" tabIndex={-1}>
          <Hero />
          <Services />
          <StudioRoute />
          <Projects />
          <About />
          <Enquiry />
        </main>
      )}
      <SiteFooter />
    </>
  );
}
