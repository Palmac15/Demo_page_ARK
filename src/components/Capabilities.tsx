import { IconArrowRight, IconCheck } from "@tabler/icons-react";

import { capabilities, content, media } from "@/data/site";

const tagClasses = ["tag-one", "tag-two", "tag-three"];

export function Capabilities() {
  return (
    <section className="capabilities" id="capacidades">
      <div className="wrap capability-layout">
        <div className="capability-copy">
          <div className="eyebrow light">
            <span /> {content.capabilities.eyebrow}
          </div>
          <h2>
            {content.capabilities.title}
            <br />
            <em>{content.capabilities.titleAccent}</em>
          </h2>
          <p>{content.capabilities.text}</p>
          <div className="capability-list">
            {capabilities.map((capability) => (
              <span key={capability}>
                <IconCheck size={15} /> {capability}
              </span>
            ))}
          </div>
          <a className="button button-white" href="#contacto">
            {content.capabilities.cta} <IconArrowRight size={17} />
          </a>
        </div>
        <div className="factory-visual">
          <div className="factory-label">
            <span>01</span> {content.capabilities.factoryLabel}
          </div>
          <img
            src={media.factory}
            alt="Ilustración de una instalación industrial"
          />
          {content.capabilities.factoryTags.map((tag, index) => (
            <div className={`factory-tag ${tagClasses[index]}`} key={tag}>
              <span /> {tag}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
