import { LotusIcon } from "./Icons.jsx";

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  light = false,
  align = "center",
}) {
  return (
    <header
      className={`sh ${light ? "sh--light" : ""} ${align === "left" ? "sh--left" : ""}`}
    >
      {eyebrow && <span className="sh__eyebrow">{eyebrow}</span>}
      <h2 className="sh__title">{title}</h2>
      <div className="lotus-divider">
        <LotusIcon />
      </div>
      {lead && <p className="sh__lead">{lead}</p>}
    </header>
  );
}
