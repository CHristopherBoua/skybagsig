type PreviewBarProps = {
  mode: string;
  onModeChange: (mode: string) => void;
};

export default function PreviewBar({ mode, onModeChange }: PreviewBarProps) {
  const modes = [
    { id: "site", label: "⌘ Site web" },
    { id: "app", label: "▣ Application" },
    { id: "agent", label: "▤ Espace agent" },
  ];

  return (
    <div className="previewbar">
      <div className="previewlogo">
        SKY BAGGAGE SIGNATURE{" "}
        <span style={{ color: "#8da3b7", fontWeight: 500 }}>/ PREVIEW 02</span>
      </div>
      <div className="switch" role="tablist" aria-label="Mode de présentation">
        {modes.map((m) => (
          <button
            key={m.id}
            data-mode={m.id}
            id={`btnMode${m.id}`}
            className={mode === m.id ? "on" : ""}
            onClick={() => onModeChange(m.id)}
            role="tab"
            aria-selected={mode === m.id}
          >
            {m.label}
          </button>
        ))}
      </div>
      <div className="demo-label">
        Prototype interactif · données fictives
      </div>
    </div>
  );
}