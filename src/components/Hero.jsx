import SectionEyebrow from "./SectionEyebrow.jsx";
import HeroOrbit from "./HeroOrbit.jsx";

export default function Hero() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <SectionEyebrow>Technology with a wider vision</SectionEyebrow>
        <h1>Ideas into<br /><span>useful technology.</span></h1>
        <p className="hero-intro">
          ActivStudios brings together digital products, practical services and independent
          businesses across technology, gaming and Rouge Achieve.
        </p>
        <a className="button button-primary" href="#projects">
          Explore selected work <span aria-hidden="true">{"\u2193"}</span>
        </a>
        <p className="hero-note"><span className="status-dot" />{"AI \u00b7 software \u00b7 security"}</p>
      </div>

      <HeroOrbit />

      <div className="hero-bottomline">
        <span>Selected work &amp; areas of focus</span>
        <span>Scroll to discover <span aria-hidden="true">{"\u2193"}</span></span>
      </div>
    </section>
  );
}
