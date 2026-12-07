import { IconMail, IconMapPin, IconPhone } from "@tabler/icons-react";

import { company } from "@/data/site";

export function Topbar() {
  return (
    <div className="topbar">
      <div className="wrap topbar-inner">
        <span>
          <IconMapPin size={14} /> {company.location}
        </span>
        <div>
          <a href={company.phones[0].href}>
            <IconPhone size={14} /> {company.phones[0].label}
          </a>
          <a href={`mailto:${company.email}`}>
            <IconMail size={14} /> {company.email}
          </a>
        </div>
      </div>
    </div>
  );
}
