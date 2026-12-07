import { IconArrowUpRight } from "@tabler/icons-react";

import { content, services } from "@/data/site";

interface ServicesProps {
  onSelectService: (service: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section className="section services-section" id="servicios">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span /> {content.services.eyebrow}
            </div>
            <h2>
              {content.services.title}
              <br />
              <em>{content.services.titleAccent}</em>
            </h2>
          </div>
          <div className="heading-side">
            <p>{content.services.side}</p>
            <a className="text-link" href="#contacto">
              {content.services.link} <IconArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <div className="services-grid">
          {services.map(({ icon: Icon, number, title, description }) => (
            <article className="service-card" key={number}>
              <div className="service-top">
                <span className="service-icon">
                  <Icon size={25} stroke={1.5} />
                </span>
                <span className="service-number">
                  {number} {content.services.counter}
                </span>
              </div>
              <h3>{title}</h3>
              <p>{description}</p>
              <a href="#contacto" onClick={() => onSelectService(title)}>
                {content.services.cta} <IconArrowUpRight size={16} />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
