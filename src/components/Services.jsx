import SectionEyebrow from "./SectionEyebrow.jsx";

export const services = [
  {
    slug: "ai-automation",
    icon: "✳",
    iconSrc: "/ai-automation-icon.png",
    index: "01 / Intelligent tools",
    title: "AI & automation",
    description: "Conversational AI, model-powered workflows and practical automation for everyday tasks.",
    proof: "OmniMind · AI Email Reminder"
  },
  {
    slug: "digital-products",
    icon: "⌘",
    iconSrc: "/apps-platforms-icon.png",
    index: "02 / Digital products",
    title: "Apps & platforms",
    description: "Responsive web applications, collaboration experiences and voice-enabled product ideas.",
    proof: "ActivStudios Connect · Jekari Assistant"
  },
  {
    slug: "security-systems",
    icon: "◉",
    iconSrc: "/security-systems-icon.png",
    index: "03 / Trust & visibility",
    title: "Security & systems",
    description: "Security monitoring concepts, website checks and connected-device status experiences.",
    proof: "ActivStudios Security · NexaShield"
  }
];

function ServiceCard({ service }) {
  return (
    <a className="service-card" href={`#/service/${service.slug}`} aria-label={`Explore ${service.title}`}>
      <span className="service-icon" aria-hidden="true">
        {service.iconSrc
          ? <img src={service.iconSrc} alt="" />
          : service.icon}
      </span>
      <p className="service-index">{service.index}</p>
      <h3>{service.title}</h3>
      <p>{service.description}</p>
      <span className="service-proof">{service.proof}</span>
    </a>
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
