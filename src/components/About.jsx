import SectionEyebrow from "./SectionEyebrow.jsx";

export default function About() {
  return (
    <section className="about section-wrap" id="about">
      <div className="about-art" role="img" aria-label="Abstract composition representing ActivStudios's independent businesses">
        <div className="about-shape shape-left" />
        <div className="about-shape shape-center" />
        <div className="about-shape shape-right" />
        <div className="about-ring" />
        <span className="about-art-label">Technology<br />Gaming<br />Rouge Achieve</span>
      </div>
      <div className="about-copy">
        <SectionEyebrow>About ActivStudios</SectionEyebrow>
        <h2>Independent ideas.<br /><span>Connected by design.</span></h2>
        <p>
          ActivStudios is a parent company with businesses across technology, gaming and the
          brand Rouge Achieve. This portfolio highlights selected technology projects alongside
          that wider group.
        </p>
        <p>Project concepts and prototypes are shown for context. Individual project availability, maturity and capabilities vary.</p>
        <a className="text-link" href="#enquire">Start a conversation <span aria-hidden="true">↗</span></a>
      </div>
    </section>
  );
}
