import SectionEyebrow from "./SectionEyebrow.jsx";
import ProjectVisual from "./ProjectVisual.jsx";

export const projects = [
  {
    slug: "omnimind",
    relatedService: "ai-automation",
    title: "OmniMind",
    category: "AI workspace",
    description: "A conversational AI workspace with Gemini and ChatGPT options, plus browser-based voice input and spoken replies.",
    tags: ["AI", "Voice", "Web app"],
    visual: "omni",
    visualClass: "visual-omni",
    visualLabel: "Original illustration of the OmniMind conversational AI interface",
    visualTitle: "OMNIMIND / CHAT",
    visualChip: "GEMINI + OPENAI"
  },
  {
    slug: "ai-email-reminder",
    relatedService: "ai-automation",
    title: "AI Email Reminder",
    category: "Email automation",
    description: "Analyses authorized Gmail messages to identify meetings and tasks, then creates reminder data and HTML summaries.",
    tags: ["OpenAI", "Gmail API", "Automation"],
    visual: "email",
    visualClass: "visual-email",
    visualLabel: "Original illustration of an email-to-reminder workflow",
    visualTitle: "INBOX / REMINDERS",
    visualChip: "AI EXTRACTED"
  },
  {
    slug: "accenta-security",
    relatedService: "security-systems",
    title: "Accenta Security",
    category: "Monitoring dashboard",
    description: "A security monitoring prototype with live status updates, an Express API and an ESP32 device bridge.",
    tags: ["Dashboard", "Socket.IO", "ESP32"],
    visual: "accenta",
    visualClass: "visual-accenta",
    visualLabel: "Original illustration of a live security status dashboard",
    visualTitle: "ACCENTA / LIVE STATUS",
    visualChip: "REALTIME PROTOTYPE"
  },
  {
    slug: "nexashield",
    relatedService: "security-systems",
    title: "NexaShield",
    category: "Website security",
    description: "A web security checker that reviews public-site headers, TLS and HTTPS behavior, with remediation guidance.",
    tags: ["Flask", "TLS", "Security"],
    visual: "brum",
    visualClass: "visual-brum",
    visualLabel: "Original illustration of a website security report",
    visualTitle: "NEXASHIELD / SITE CHECK",
    visualChip: "SECURITY REVIEW"
  },
  {
    slug: "activstudioz-connect",
    relatedService: "digital-products",
    title: "ActivStudioz Connect",
    category: "Team workspace",
    description: "A responsive team communication app exploring workspaces, channels, messaging, shared files and notifications.",
    tags: ["Next.js", "Supabase", "Realtime"],
    visual: "connect",
    visualClass: "visual-connect",
    visualLabel: "Original illustration of a team collaboration workspace",
    visualTitle: "ACTIVSTUDIOZ CONNECT / WORKSPACE",
    visualChip: "TEAM COLLABORATION"
  },
  {
    slug: "java-assistant",
    relatedService: "digital-products",
    title: "Jekari Assistant",
    category: "Voice & text assistant",
    description: "A local assistant MVP with text interaction, optional speech input and output, and configurable voice commands.",
    tags: ["Python", "Voice", "Desktop"],
    visual: "jekari",
    visualClass: "visual-jekari",
    visualLabel: "Concept preview of Jekari, a local voice and text assistant",
    visualTitle: "JEKARI / VOICE & TEXT",
    visualChip: "LOCAL MVP"
  }
];

function ProjectCard({ project, index }) {
  return (
    <a className="project-card" href={`#/project/${project.slug}`} aria-label={`Explore ${project.title}`}>
      <ProjectVisual project={project} />
      <div className="project-info">
        <div className="project-meta"><span>{project.category}</span><span>{String(index + 1).padStart(2, "0")}</span></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      </div>
    </a>
  );
}

export default function Projects() {
  return (
    <section className="projects section-wrap" id="projects">
      <div className="section-heading">
        <div>
          <SectionEyebrow>Selected projects</SectionEyebrow>
          <h2>Built, tested<br /><span>and still evolving.</span></h2>
        </div>
        <p className="section-aside">
          A selection of experiments and working prototypes. These locally built illustrations
          are project previews, not product screenshots.
        </p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
