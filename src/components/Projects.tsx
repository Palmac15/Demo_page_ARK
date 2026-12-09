import { IconArrowUpRight } from "@tabler/icons-react";

import { content, media, serviceAreas } from "@/data/site";

interface ProjectsProps {
  onSelectService: (service: string) => void;
}

export function Projects({ onSelectService }: ProjectsProps) {
  return (
    <section className="section projects-section" id="proyectos">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <div className="eyebrow">
              <span /> {content.projects.eyebrow}
            </div>
            <h2>
              {content.projects.title}
              <br />
              <em>{content.projects.titleAccent}</em>
            </h2>
          </div>
          <div className="heading-side">
            <p>{content.projects.side}</p>
            <a className="text-link" href="#contacto">
              {content.projects.link} <IconArrowUpRight size={17} />
            </a>
          </div>
        </div>
        <div className="project-layout">
          <div className="project-photo">
            <img
              src={media.aerial}
              alt="Vista aérea de instalaciones industriales"
            />
            <div>
              <span>{content.projects.photoTag}</span>
              <strong>
                {content.projects.photoTitle}
                <br />
                {content.projects.photoTitleAccent}
              </strong>
            </div>
          </div>
          <div className="project-categories">
            <div className="category-heading">
              {content.projects.heading} <span>{content.projects.count}</span>
            </div>
            {serviceAreas.map((area: string, index: number) => (
              <a
                href="#contacto"
                key={area}
                onClick={() => onSelectService(area)}
              >
                <span>
                  <small>{String(index + 1).padStart(2, "0")}</small>
                  {area}
                </span>
                <IconArrowUpRight size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
