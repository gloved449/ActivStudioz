function OmniMindPreview() {
  return (
    <div className="chat-window">
      <div className="chat-top"><i /><i /><i /><span>New conversation</span></div>
      <div className="chat-line chat-short" />
      <div className="chat-bubble">How can I help you think?</div>
      <div className="chat-line chat-mid" />
      <div className="chat-input">Message OmniMind <b>↑</b></div>
    </div>
  );
}

function ReminderPreview() {
  const reminders = [
    { title: "Team catch-up", detail: "Meeting · 10:30", icon: "↗" },
    { title: "Send the proposal", detail: "Task · Tomorrow", icon: "✓" },
    { title: "Project review", detail: "Meeting · Friday", icon: "↗" }
  ];

  return (
    <div className="mail-stack">
      {reminders.map((reminder) => (
        <div className="mail-item" key={reminder.title}>
          <b>{reminder.title}</b>
          <span>{reminder.detail}</span>
          <i>{reminder.icon}</i>
        </div>
      ))}
    </div>
  );
}

function AccentaPreview() {
  return (
    <div className="security-panel">
      <div className="security-head"><span>System overview</span><b>CONNECTED</b></div>
      <div className="security-state"><i /><span>Panel status</span><strong>Armed</strong></div>
      <div className="security-state"><i /><span>Device link</span><strong>Online</strong></div>
      <div className="security-wave" aria-hidden="true">
        {Array.from({ length: 13 }, (_, index) => <span key={index} />)}
      </div>
    </div>
  );
}

function BrumPreview() {
  return (
    <div className="audit-panel">
      <div className="audit-domain"><span>https://example.site</span><b>SCAN</b></div>
      <div className="audit-score"><strong>07</strong><span>CHECKS REVIEWED</span></div>
      <div className="audit-row"><i /><span>HTTPS &amp; TLS</span><b>OK</b></div>
      <div className="audit-row"><i /><span>Security headers</span><b>REVIEW</b></div>
    </div>
  );
}

function ConnectPreview() {
  return (
    <div className="connect-panel">
      <aside><b>G</b><i /><i /><i /></aside>
      <div className="connect-content">
        <div className="connect-title"># project-room</div>
        <div className="connect-message"><i>A</i><span><b>Alex</b><small>Shared the latest update</small></span></div>
        <div className="connect-message"><i>M</i><span><b>Morgan</b><small>Thanks, I&apos;ll take a look.</small></span></div>
        <div className="connect-compose">Message the team...</div>
      </div>
    </div>
  );
}

function JekariPreview() {
  return (
    <>
      <div className="assistant-core">
        <span>J</span>
        <div className="assistant-wave" aria-hidden="true">
          {Array.from({ length: 9 }, (_, index) => <i key={index} />)}
        </div>
        <small>READY WHEN YOU ARE</small>
      </div>
      <div className="assistant-command">“Hey Jekari, activate”</div>
    </>
  );
}

const previewContent = {
  omni: OmniMindPreview,
  email: ReminderPreview,
  accenta: AccentaPreview,
  brum: BrumPreview,
  connect: ConnectPreview,
  jekari: JekariPreview
};

export default function ProjectVisual({ project }) {
  const Preview = previewContent[project.visual];

  return (
    <div className={`project-visual ${project.visualClass}`} role="img" aria-label={project.visualLabel}>
      <span className="visual-kicker">{project.visualTitle}</span>
      <Preview />
      <span className="visual-chip">{project.visualChip}</span>
    </div>
  );
}
