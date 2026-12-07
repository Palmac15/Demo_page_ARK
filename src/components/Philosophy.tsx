import { content, philosophy } from "@/data/site";

export function Philosophy() {
  return (
    <section className="philosophy" id="mision">
      <div className="wrap philosophy-grid">
        <div>
          <div className="eyebrow light">
            <span /> {content.philosophy.eyebrow}
          </div>
          <h2>
            {content.philosophy.title}
            <br />
            <em>{content.philosophy.titleAccent}</em>
          </h2>
        </div>
        {philosophy.map((item) => (
          <article key={item.label}>
            <span>{item.label}</span>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
