import SectionEyebrow from "./SectionEyebrow.jsx";

const services = [
  {
    icon: "✳",
    index: "01 / Intelligent tools",
    title: "AI & automation",
    description: "Conversational AI, model-powered workflows and practical automation for everyday tasks.",
    proof: "OmniMind · AI Email Reminder"
  },
  {
    icon: "⌘",
    index: "02 / Digital products",
    title: "Apps & platforms",
    description: "Responsive web applications, collaboration experiences and voice-enabled product ideas.",
    proof: "ActivStudios Connect · JAVA Assistant"
  },
  {
    icon: "◉",
    index: "03 / Trust & visibility",
    title: "Security & systems",
    description: "Security monitoring concepts, website checks and connected-device status experiences.",
    proof: "ActivStudios Security · Brum Security"
  }
];

function ServiceCard({ service }) {
  return (
    <article className="service-card">
      <span className="service-icon" aria-hidden="true">{service.icon}</span>
      <p className="service-index">{service.index}</p>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <span className="service-proof">{service.proof}</span>
    </article>
  );
}

export default function Services() {
  return (
    <section className="services section-wrap" id="services">
      <div className="section-heading">
        <div>
          <SectionEyebrow>What I work on</SectionEyebrow>
          <h2>Useful ideas,<br /><span>made tangible.</span></h2>
        </div>
        <p className="section-aside">
          These areas reflect the projects shown below: hands-on product building across AI,
          software and security.
        </p>
      </div>
      <div className="service-grid">
        {services.map((service) => <ServiceCard key={service.index} service={service} />)}
      </div>
    </section>
  );
}
