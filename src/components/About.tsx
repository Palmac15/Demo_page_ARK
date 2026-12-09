import { IconArrowUpRight, IconShieldCheck } from "@tabler/icons-react";

import { aboutValues, content, media } from "@/data/site";

export function About() {
  return (
    <section className="section about-section" id="nosotros">
      <div className="wrap about-grid">
        <div className="about-image">
          <img
            src={media.worker}
            alt="Profesional inspeccionando maquinaria industrial"
          />
          <div className="image-caption">
            <IconShieldCheck size={27} />
            <div>
              <strong>{content.about.captionTitle}</strong>
              <span>{content.about.captionText}</span>
            </div>
          </div>
          <div className="image-index">{content.about.index}</div>
        </div>
        <div className="about-copy">
          <div className="eyebrow">
            <span /> {content.about.eyebrow}
          </div>
          <h2>
            {content.about.title}
            <br />
            <em>{content.about.titleAccent}</em>
          </h2>
          {content.about.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <div className="about-values">
            {aboutValues.map(({ icon: Icon, title, description }) => (
              <div key={title}>
                <Icon size={22} />
                <strong>{title}</strong>
                <span>{description}</span>
              </div>
            ))}
          </div>
          <a className="text-link" href="#mision">
            {content.about.link} <IconArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
