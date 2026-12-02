import SectionEyebrow from "./SectionEyebrow.jsx";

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
          Explore selected work <span aria-hidden="true">↓</span>
        </a>
        <p className="hero-note"><span className="status-dot" />AI · software · security</p>
      </div>

      <div className="hero-art" role="img" aria-label="Abstract illustration of three connected creative worlds">
        <div className="orbit orbit-one" />
        <div className="orbit orbit-two" />
        <div className="orbit orbit-three" />
        <div className="hero-core"><span>A</span><small>STUDIOS</small></div>
        <div className="orbit-label label-tech"><span className="label-icon" aria-hidden="true">⌘</span><span>AI &amp; software</span></div>
        <div className="orbit-label label-play"><span className="label-icon" aria-hidden="true">✳</span><span>Security</span></div>
        <div className="orbit-label label-rouge"><span className="label-icon" aria-hidden="true">R</span><span>Connected systems</span></div>
        <span className="art-spark spark-one" aria-hidden="true">✳</span>
        <span className="art-spark spark-two" aria-hidden="true">+</span>
        <span className="art-spark spark-three" aria-hidden="true">✦</span>
        <span className="art-index" aria-hidden="true">01 — 03</span>
      </div>

      <div className="hero-bottomline">
        <span>Selected work &amp; areas of focus</span>
        <span>Scroll to discover <span aria-hidden="true">↓</span></span>
      </div>
    </section>
  );
}
