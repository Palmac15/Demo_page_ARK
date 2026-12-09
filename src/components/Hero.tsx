import {
  IconArrowDown,
  IconArrowRight,
  IconArrowUpRight,
} from "@tabler/icons-react";

import { company, content, media } from "@/data/site";

export function Hero() {
  return (
    <section className="hero" id="inicio">
      <video autoPlay muted loop playsInline poster={media.aerial}>
        <source src={media.video} type="video/mp4" />
      </video>
      <div className="hero-overlay" />
      <div className="hero-grid" />
      <div className="wrap hero-content">
        <div className="eyebrow light">
          <span /> {content.hero.eyebrow}
        </div>
        <h1>
          {content.hero.title}
          <br />
          <em>{content.hero.titleAccent}</em>
        </h1>
        <p>{company.description}</p>
        <div className="hero-actions">
          <a className="button button-white" href="#servicios">
            {content.hero.primaryCta} <IconArrowRight size={18} />
          </a>
          <a className="button button-outline" href="#contacto">
            {content.hero.secondaryCta} <IconArrowUpRight size={18} />
          </a>
        </div>
        <div className="hero-bottom">
          <span>
            <span className="scroll-icon">
              <IconArrowDown size={15} />
            </span>{" "}
            {content.hero.scroll}
          </span>
          <span>
            {content.hero.footerNote} <b>{content.hero.counter}</b>
          </span>
        </div>
      </div>
    </section>
  );
}
