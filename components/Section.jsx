export default function Section({ id, eyebrow, title, intro, children }) {
  return (
    <section id={id} className="section">
      <div className="container">
        {(eyebrow || title || intro) && (
          <header className="section-header">
            {eyebrow && <p className="eyebrow">{eyebrow}</p>}
            {title && <h2>{title}</h2>}
            {intro && <p className="intro">{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
