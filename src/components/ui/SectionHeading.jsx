import { LotusIcon } from "./Icons.jsx";

export default function SectionHeading({
  eyebrow,
  title,
  lead,
  light = false,
  align = "center",
}) {
  const words = String(title).split(" ");
  return (
    <header
      data-reveal="heading"
      className={`sh ${light ? "sh--light" : ""} ${align === "left" ? "sh--left" : ""}`}
    >
      {eyebrow && <span className="sh__eyebrow">{eyebrow}</span>}
      <h2 className="sh__title" aria-label={title}>
        {words.map((w, i) => (
          <span key={`${w}-${i}`} className="sh__mask" aria-hidden="true">
            <span className="sh__word" style={{ "--i": i }}>{w}</span>
          </span>
        ))}
      </h2>
      <div className="lotus-divider">
        <LotusIcon />
      </div>
      {lead && <p className="sh__lead">{lead}</p>}
    </header>
  );
}
