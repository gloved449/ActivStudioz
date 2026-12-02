import SectionEyebrow from "./SectionEyebrow.jsx";
import ProjectVisual from "./ProjectVisual.jsx";

const projects = [
  {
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
    title: "Brum Security MVP",
    category: "Website security",
    description: "A web security checker that reviews public-site headers, TLS and HTTPS behavior, with remediation guidance.",
    tags: ["Flask", "TLS", "Security"],
    visual: "brum",
    visualClass: "visual-brum",
    visualLabel: "Original illustration of a website security report",
    visualTitle: "BRUM / SITE CHECK",
    visualChip: "SECURITY REVIEW"
  },
  {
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
    title: "JAVA Assistant",
    category: "Voice & text assistant",
    description: "A local assistant MVP with optional speech input/output, text mode and configurable voice commands.",
    tags: ["Python", "Voice", "Desktop"],
    visual: "java",
    visualClass: "visual-java",
    visualLabel: "Original illustration of a local voice and text assistant",
    visualTitle: "JAVA / PERSONAL ASSISTANT",
    visualChip: "LOCAL MVP"
  }
];

function ProjectCard({ project, index }) {
  return (
    <article className="project-card">
      <ProjectVisual project={project} />
      <div className="project-info">
        <div className="project-meta"><span>{project.category}</span><span>{String(index + 1).padStart(2, "0")}</span></div>
        <h3>{project.title}</h3>
        <p>{project.description}</p>
        <div className="project-tags">
          {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
        </div>
      </div>
    </article>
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
