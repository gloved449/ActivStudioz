import SiteHeader from "./components/SiteHeader.jsx";
import Hero from "./components/Hero.jsx";
import Services from "./components/Services.jsx";
import Projects from "./components/Projects.jsx";
import About from "./components/About.jsx";
import Enquiry from "./components/Enquiry.jsx";
import SiteFooter from "./components/SiteFooter.jsx";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <Services />
        <Projects />
        <About />
        <Enquiry />
      </main>
      <SiteFooter />
    </>
  );
}
