const modules = [
  ["ISMS", "ISO 27001 controls, evidence and compliance"],
  ["Privacy", "ISO 27701 privacy information management"],
  ["Risks", "Risk register and treatment tracking"],
  ["Documents", "Controlled documents and evidence"],
  ["Audits", "Internal audit planning and findings"],
  ["Actions", "Corrective actions and improvement tracking"]
];

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="eyebrow">ISO MANAGER</div>
        <h1>Management system workspace</h1>
        <p>Self-hosted foundation for ISO 27001 and ISO 27701 governance.</p>
        <span className="status">Environment ready</span>
      </section>
      <section className="grid">
        {modules.map(([title, text]) => (
          <article className="card" key={title}>
            <h2>{title}</h2>
            <p>{text}</p>
            <small>Module foundation</small>
          </article>
        ))}
      </section>
    </main>
  );
}
