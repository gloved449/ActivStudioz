import SectionEyebrow from "./SectionEyebrow.jsx";
import ProjectVisual from "./ProjectVisual.jsx";
import { projects } from "./Projects.jsx";
import { services } from "./Services.jsx";

const projectDetails = {
  omnimind: {
    summary: "A conversational workspace for exploring ideas with AI, designed to bring text and voice into one approachable interface.",
    howItWorks: ["Choose a supported AI assistant for a conversation.", "Ask questions by typing or using browser-based voice input.", "Review the reply and use spoken playback when it suits the moment."],
    benefits: ["Keeps common AI interactions together in one workspace.", "Offers voice as an alternative to typing.", "Makes it easy to compare a concept across supported assistants."],
    example: "Use it to brainstorm a project outline, ask follow-up questions out loud, then review the response in the conversation.",
    status: "Interactive prototype",
    relatedService: "ai-automation"
  },
  "ai-email-reminder": {
    summary: "An email automation prototype that turns authorized Gmail messages into clearer meeting and task reminders.",
    howItWorks: ["Connect to Gmail with the appropriate authorization.", "Analyse messages for meeting details and actionable tasks.", "Prepare reminder data and a readable HTML summary for review."],
    benefits: ["Reduces the effort of finding follow-ups in an inbox.", "Brings dates, tasks and meetings into a concise summary.", "Keeps the workflow focused on messages the user has authorized."],
    example: "A message containing a meeting time and a request to send a proposal can be surfaced as two separate reminder items.",
    status: "Workflow prototype",
    relatedService: "ai-automation"
  },
  "accenta-security": {
    summary: "A security monitoring concept that brings device connectivity and system status into a live dashboard.",
    howItWorks: ["A device bridge reports status to an Express API.", "The dashboard receives live updates through Socket.IO.", "An operator can review connection and panel status at a glance."],
    benefits: ["Makes changing system status easier to understand.", "Explores a clear path between connected hardware and a web dashboard.", "Provides a foundation for testing connected-device experiences."],
    example: "A team can use the dashboard concept to spot when a device link goes offline and distinguish it from a panel status change.",
    status: "Monitoring prototype",
    relatedService: "security-systems"
  },
  nexashield: {
    summary: "A website security checker that reviews public-facing HTTPS behavior, TLS configuration and security headers, then explains potential improvements.",
    howItWorks: ["Submit a public website for a check.", "Review HTTPS/TLS behavior and the response security headers.", "Use the report's remediation guidance to understand possible next steps."],
    benefits: ["Makes common website security signals easier to review.", "Turns technical checks into a more approachable report.", "Helps site owners identify topics to discuss with their developer or hosting provider."],
    example: "A site owner can review whether key response headers are present and use the report as a starting point for a configuration review.",
    status: "Website security MVP",
    relatedService: "security-systems"
  },
  "activstudioz-connect": {
    summary: "A responsive team workspace concept for bringing conversations, shared files and notifications into a single collaborative experience.",
    howItWorks: ["Organize a team around workspaces and channels.", "Share updates and files in the context of a conversation.", "Use notifications to stay aware of activity and replies."],
    benefits: ["Keeps team conversations organized by topic.", "Makes collaboration patterns easier to explore on desktop and mobile.", "Combines communication and shared work in one product concept."],
    example: "A project team could use a channel for weekly updates and keep shared material alongside the relevant discussion.",
    status: "Product concept",
    relatedService: "digital-products"
  },
  "java-assistant": {
    summary: "Jekari is a local assistant MVP that pairs text interaction with optional speech input and spoken replies. Its configurable voice commands let the experience adapt to different tasks.",
    howItWorks: ["Use text mode or enable speech input when it is available.", "Give Jekari a typed or spoken command.", "Read the response or use optional spoken playback."],
    benefits: ["Keeps text interaction available alongside voice features.", "Lets users configure commands around their preferred workflow.", "Supports hands-free use when speech input is enabled."],
    example: "Use a spoken command when hands-free interaction is useful, then switch to text in a quiet or shared space.",
    status: "Local MVP",
    relatedService: "digital-products"
  }
};

const serviceDetails = {
  "ai-automation": {
    summary: "Thoughtful AI and automation can reduce repetitive work while keeping people in control of important decisions.",
    howItWorks: ["Start with a clear task, such as answering questions or finding follow-ups.", "Connect only the data and tools needed for that task.", "Present results in a form people can review, correct and act on."],
    benefits: ["Makes repetitive workflows faster to review.", "Creates more consistent ways to organize information.", "Keeps a human review step where accuracy and context matter."],
    example: "An email assistant can identify a possible meeting or task, then prepare a reminder for the user to check rather than silently taking action.",
    relatedProjects: ["omnimind", "ai-email-reminder"]
  },
  "digital-products": {
    summary: "Digital products turn useful ideas into responsive applications that people can understand and use across devices.",
    howItWorks: ["Understand the people, task and context the product should support.", "Shape a focused interface around the most important workflow.", "Test the experience on desktop and mobile, then refine it from feedback."],
    benefits: ["Makes complex workflows easier to navigate.", "Creates a consistent experience across screen sizes.", "Allows concepts to be tested and improved before they grow."],
    example: "A team workspace can organize conversations around channels so shared decisions and files are easier to find later.",
    relatedProjects: ["activstudioz-connect", "java-assistant"]
  },
  "security-systems": {
    summary: "Security and connected-system experiences help people understand what is happening and where a closer review may be needed.",
    howItWorks: ["Collect relevant status or public website signals.", "Present results clearly, including what was checked.", "Offer practical context so people can decide what to investigate next."],
    benefits: ["Makes system status easier to scan.", "Helps surface website configuration topics for review.", "Connects technical signals with clearer explanations."],
    example: "A website owner can use a security report to find a missing header and discuss an appropriate fix with their site administrator.",
    relatedProjects: ["accenta-security", "nexashield"]
  }
};

function DetailServiceVisual({ service }) {
  return (
    <div className="detail-service-visual" aria-label={`${service.title} workflow preview`}>
      <span className="detail-service-icon" aria-hidden="true">
        {service.iconSrc
          ? <img src={service.iconSrc} alt="" />
          : service.icon}
      </span>
      <div className="detail-flow">
        {["Understand", "Build", "Improve"].map((step, index) => (
          <div className="detail-flow-step" key={step}>
            <span>0{index + 1}</span>
            <strong>{step}</strong>
          </div>
        ))}
      </div>
      <span className="detail-service-caption">A practical, people-first approach</span>
    </div>
  );
}

export default function DetailPage({ route }) {
  const isProject = route.type === "project";
  const item = (isProject ? projects : services).find(({ slug }) => slug === route.slug);
  const details = (isProject ? projectDetails : serviceDetails)[route.slug];
  const homeSection = isProject ? "projects" : "services";

  if (!item || !details) {
    return (
      <main className="detail-page section-wrap" id="main-content" tabIndex={-1}>
        <SectionEyebrow>Page not found</SectionEyebrow>
        <h1>This page isn&apos;t <span>available.</span></h1>
        <p>That link may be out of date. Head back to the portfolio to explore the current work.</p>
        <a className="button button-primary" href="#home">Back to home <span aria-hidden="true">↗</span></a>
      </main>
    );
  }

  const relatedService = isProject
    ? services.find(({ slug }) => slug === details.relatedService)
    : null;
  const relatedProjects = !isProject
    ? details.relatedProjects.map((slug) => projects.find((project) => project.slug === slug)).filter(Boolean)
    : [];
  const category = isProject ? item.category : item.index.replace(/^\d+\s*\/\s*/, "");

  return (
    <main className="detail-page section-wrap" id="main-content" tabIndex={-1}>
      <nav className="detail-breadcrumbs" aria-label="Breadcrumb">
        <a href="#home">Home</a>
        <span aria-hidden="true">/</span>
        <a href={`#${homeSection}`}>{isProject ? "Projects" : "Services"}</a>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{item.title}</span>
      </nav>

      <div className="detail-hero">
        <div className="detail-intro">
          <SectionEyebrow>{category}</SectionEyebrow>
          <h1>{item.title}<br /><span>{isProject ? details.status : "How we work"}</span></h1>
          <p>{details.summary}</p>
          {isProject && <div className="detail-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>}
        </div>
        <div className="detail-hero-art">
          {isProject ? (
            <ProjectVisual project={item} />
          ) : (
            <DetailServiceVisual service={item} />
          )}
        </div>
      </div>

      <section className="detail-content-grid" aria-label="Details">
        <article className="detail-panel">
          <SectionEyebrow>What it is</SectionEyebrow>
          <h2>{isProject ? "A closer look." : "Built around real needs."}</h2>
          <p>{isProject ? item.description : details.summary}</p>
          <p>{isProject
            ? "This project is part of an evolving portfolio. The overview describes its intended experience; capabilities and availability depend on the current prototype."
            : "Each engagement starts by understanding the people and context behind the request, then shaping a useful and maintainable solution."}</p>
        </article>
        <article className="detail-panel">
          <SectionEyebrow>How it works</SectionEyebrow>
          <h2>A considered process.</h2>
          <ol className="detail-steps">
            {details.howItWorks.map((step) => <li key={step}>{step}</li>)}
          </ol>
        </article>
      </section>

      <section className="detail-benefits" aria-labelledby="detail-benefits-title">
        <div className="detail-section-heading">
          <SectionEyebrow>Why it matters</SectionEyebrow>
          <h2 id="detail-benefits-title">Useful by design.</h2>
        </div>
        <div className="detail-benefit-grid">
          {details.benefits.map((benefit, index) => (
            <article className="detail-benefit" key={benefit}>
              <span>0{index + 1}</span>
              <p>{benefit}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="detail-example">
        <span className="detail-example-mark" aria-hidden="true">“</span>
        <div>
          <SectionEyebrow>Example</SectionEyebrow>
          <h2>In practice</h2>
          <p>{details.example}</p>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="detail-related" aria-labelledby="related-title">
          <div className="detail-section-heading">
            <SectionEyebrow>Related work</SectionEyebrow>
            <h2 id="related-title">Explore projects.</h2>
          </div>
          <div className="related-project-list">
            {relatedProjects.map((project) => (
              <a href={`#/project/${project.slug}`} key={project.slug}>
                <span>{project.category}</span>
                <strong>{project.title}</strong>
                <span aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </section>
      )}

      <section className="detail-cta">
        <div>
          <SectionEyebrow>Keep exploring</SectionEyebrow>
          <h2>{isProject ? "Have a question about this project?" : "Have an idea to work through?"}</h2>
          <p>{relatedService
            ? <>This project connects to <a href={`#/service/${relatedService.slug}`}>{relatedService.title}</a>.</>
            : "Get in touch to discuss an enquiry, a service or a project."}</p>
        </div>
        <a className="button button-primary" href="#enquire">Start a conversation <span aria-hidden="true">↗</span></a>
      </section>

      <a className="detail-back-link" href={`#${homeSection}`}>← Back to {isProject ? "projects" : "services"}</a>
    </main>
  );
}
