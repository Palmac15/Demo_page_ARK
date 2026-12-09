import { IconArrowUpRight } from "@tabler/icons-react";

import { content } from "@/data/site";

export function IntroBand() {
  return (
    <section className="intro-band">
      <div className="wrap intro-band-inner">
        <div className="intro-label">
          <span className="mini-mark">A</span>
          <span>
            {content.intro.labelA}
            <br />
            <b>{content.intro.labelB}</b>
          </span>
        </div>
        <p>{content.intro.text}</p>
        <a href="#nosotros">
          {content.intro.link} <IconArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}
