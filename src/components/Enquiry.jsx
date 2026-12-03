import { useState } from "react";
import SectionEyebrow from "./SectionEyebrow.jsx";

const interests = [
  ["General enquiry", "A general enquiry"],
  ["Services", "Services"],
  ["AI Email Reminder", "AI Email Reminder"],
  ["OmniMind", "OmniMind"],
  ["Accenta Security", "Accenta Security"],
  ["NexaShield", "NexaShield"],
  ["ActivStudioz Connect", "ActivStudioz Connect"],
  ["Jekari Assistant", "Jekari Assistant"],
  ["Other project", "Another project"],
  ["Other", "Something else"]
];

export default function Enquiry() {
  const [status, setStatus] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const enquiry = [
      "ActivStudios enquiry",
      "====================",
      `Name: ${data.get("name")}`,
      `Email: ${data.get("email")}`,
      `Interested in: ${data.get("interest")}`,
      "",
      "Message:",
      data.get("message"),
      "",
      "This enquiry note was prepared locally by the ActivStudios website."
    ].join("\r\n");

    const file = new Blob([enquiry], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(file);
    const downloadLink = document.createElement("a");
    downloadLink.href = url;
    downloadLink.download = "activstudios-enquiry.txt";
    document.body.append(downloadLink);
    downloadLink.click();
    downloadLink.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    setStatus("Your enquiry note has been downloaded. It has not been sent to ActivStudios.");
  }

  return (
    <section className="enquiry section-wrap" id="enquire">
      <div className="enquiry-intro">
        <SectionEyebrow>Get in touch</SectionEyebrow>
        <h2>Something in mind?<br /><span>Let&apos;s start there.</span></h2>
        <p>For enquiries about ActivStudios, services or a project, leave a note below.</p>
        <div className="enquiry-note">
          <span aria-hidden="true">↳</span>
          Your note is downloaded to your device; this form does not send it to ActivStudios.
        </div>
      </div>

      <form className="enquiry-form" onSubmit={handleSubmit}>
        <div className="form-row">
          <label htmlFor="name">Your name</label>
          <input id="name" name="name" autoComplete="name" required />
        </div>
        <div className="form-row">
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="form-row">
          <label htmlFor="interest">I&apos;m interested in</label>
          <select id="interest" name="interest">
            {interests.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
          </select>
        </div>
        <div className="form-row">
          <label htmlFor="message">Your message</label>
          <textarea id="message" name="message" rows="4" required />
        </div>
        <button className="button button-primary submit-button" type="submit">
          Prepare enquiry note <span aria-hidden="true">↗</span>
        </button>
        <p className="form-status" role="status" aria-live="polite">{status}</p>
      </form>
    </section>
  );
}
