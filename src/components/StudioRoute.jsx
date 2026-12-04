import { useState } from "react";
import SectionEyebrow from "./SectionEyebrow.jsx";
import { projects } from "./Projects.jsx";
import { services } from "./Services.jsx";

const ROUTES = {
  "ai-automation": {
    label: "Make a task easier",
    headline: "Give repeated work a smarter path.",
    description: "Start with a task that takes too much time. Explore where a focused AI or automation helper could make the work clearer and easier to review.",
    steps: ["Spot the repetition", "Shape a useful helper", "Keep people in control"],
  },
  "digital-products": {
    label: "Build a digital product",
    headline: "Turn an idea into something people can try.",
    description: "Shape the idea around a real need, build a focused product experience, then improve it through feedback and use.",
    steps: ["Find the real need", "Build the first path", "Refine with feedback"],
  },
  "security-systems": {
    label: "Connect or protect a system",
    headline: "Make complex systems easier to understand.",
    description: "Bring useful security and device signals into view, explain what they mean, and identify practical next steps.",
    steps: ["Surface the signals", "Make status clear", "Choose what to improve"],
  },
};

export default function StudioRoute() {
  const [selectedSlug, setSelectedSlug] = useState(services[0].slug);
  const service = services.find(({ slug }) => slug === selectedSlug) ?? services[0];
  const route = ROUTES[service.slug];
  const relatedProjects = projects.filter((project) => project.relatedService === service.slug);

  return (
    <section className="studio-route section-wrap" id="studio-route" aria-labelledby="studio-route-title">
      <div className="studio-route-heading">
        <div>
          <SectionEyebrow>A different way to explore</SectionEyebrow>
          <h2 id="studio-route-title">Start with a signal.<br /><span>Find your next step.</span></h2>
        </div>
        <p>
          Choose what you are working toward. The studio router connects that goal to a practical
          process, a service, and related project ideas.
        </p>
      </div>

      <div className="studio-route-board">
        <div className="route-selector" role="group" aria-label="Choose what you are working toward">
          <p className="route-selector-label">01 / PICK A DIRECTION</p>
          {services.map((option, index) => (
            <button
              className={`route-option${option.slug === selectedSlug ? " is-selected" : ""}`}
              type="button"
              key={option.slug}
              aria-pressed={option.slug === selectedSlug}
              onClick={() => setSelectedSlug(option.slug)}
            >
              <span className="route-option-index">0{index + 1}</span>
              <span className="route-option-copy">
                <strong>{ROUTES[option.slug].label}</strong>
                <small>{option.title}</small>
              </span>
              <span className="route-option-mark" aria-hidden="true">+</span>
            </button>
          ))}
          <p className="route-selector-foot">No brief needed. Start wherever the idea is.</p>
        </div>

        <div className="route-output" aria-live="polite" aria-atomic="false">
          <div className="route-output-topline">
            <span><i aria-hidden="true" /> ROUTE MAPPED</span>
            <span>ACTIVSTUDIOS / FIELD NOTES</span>
          </div>
          <div key={service.slug} className="route-output-content">
            <p className="route-output-kicker">A PATH FOR {service.title.toUpperCase()}</p>
            <h3>{route.headline}</h3>
            <p className="route-output-description">{route.description}</p>

            <ol className="route-sequence" aria-label="Suggested steps">
              {route.steps.map((step, index) => (
                <li className="route-step" key={step}>
                  <span className="route-step-index">0{index + 1}</span>
                  <strong>{step}</strong>
                </li>
              ))}
            </ol>

            <div className="route-output-footer">
              <a className="route-service-link" href={`#/service/${service.slug}`}>
                Explore {service.title}<span aria-hidden="true">+</span>
              </a>
              <div className="route-projects">
                <span className="route-projects-label">RELATED BUILDS</span>
                <div>
                  {relatedProjects.map((project) => (
                    <a href={`#/project/${project.slug}`} key={project.slug}>
                      {project.title}<span aria-hidden="true">+</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
