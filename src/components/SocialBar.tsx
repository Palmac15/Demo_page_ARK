import { useState } from "react";
import { IconArrowLeft, IconChevronRight } from "@tabler/icons-react";

import { useToast } from "@/components/ToastProvider";
import { socialLinks } from "@/data/site";

export function SocialBar() {
  const [open, setOpen] = useState(true);
  const notify = useToast();

  return (
    <aside className="social-bar" aria-label="Canales de contacto">
      <button
        className="social-toggle"
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={open ? "Ocultar canales" : "Mostrar canales"}
        aria-expanded={open}
      >
        {open ? <IconArrowLeft size={19} /> : <IconChevronRight size={19} />}
      </button>
      <div className={open ? "social-links" : "social-links collapsed"}>
        {socialLinks.map(({ icon: Icon, label, variant, href }) =>
          href ? (
            <a
              key={variant}
              className={variant}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
            >
              <Icon size={variant === "whatsapp" ? 22 : 21} />
            </a>
          ) : (
            <button
              key={variant}
              className={variant}
              type="button"
              title={label}
              aria-label={label}
              onClick={() =>
                notify("Messenger no está disponible en esta demo.", "info")
              }
            >
              <Icon size={21} />
            </button>
          ),
        )}
      </div>
    </aside>
  );
}
