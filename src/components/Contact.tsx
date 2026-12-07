import { useState, type FormEvent } from "react";
import {
  IconArrowRight,
  IconArrowUpRight,
  IconCheck,
  IconMail,
  IconMapPin,
  IconPhone,
} from "@tabler/icons-react";

import { useToast } from "@/components/ToastProvider";
import { company, content, serviceOptions } from "@/data/site";
import { saveContactSubmission } from "@/lib/storage";

interface ContactProps {
  service: string;
  setService: (service: string) => void;
}

export function Contact({ service, setService }: ContactProps) {
  const notify = useToast();
  const [sent, setSent] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    saveContactSubmission({
      name: String(data.get("nombre") ?? "").trim(),
      company: String(data.get("empresa") ?? "").trim(),
      phone: String(data.get("telefono") ?? "").trim(),
      email: String(data.get("correo") ?? "").trim(),
      service: String(data.get("servicio") ?? "").trim(),
      message: String(data.get("mensaje") ?? "").trim(),
    });

    form.reset();
    setService("");
    setSent(true);
    notify("Solicitud guardada. Te contactaremos pronto (demo).");
    window.setTimeout(() => setSent(false), 6000);
  };

  return (
    <section className="contact-section" id="contacto">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <div className="eyebrow light">
            <span /> {content.contact.eyebrow}
          </div>
          <h2>
            {content.contact.title}
            <br />
            <em>{content.contact.titleAccent}</em>
          </h2>
          <p>{content.contact.text}</p>
          <div className="contact-details">
            <div>
              <IconMapPin size={20} />
              <span>
                <small>VISÍTANOS</small>
                {company.address}
              </span>
            </div>
            <div>
              <IconPhone size={20} />
              <span>
                <small>LLÁMANOS</small>
                <a href={company.phones[0].href}>{company.phones[0].label}</a>
                {" / "}
                <a href={company.phones[1].href}>{company.phones[1].label}</a>
              </span>
            </div>
            <div>
              <IconMail size={20} />
              <span>
                <small>ESCRÍBENOS</small>
                <a href={`mailto:${company.email}`}>{company.email}</a>
              </span>
            </div>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-title">
            <div>
              <span>{content.contact.formTag}</span>
              <h3>{content.contact.formTitle}</h3>
            </div>
            <IconArrowUpRight size={25} />
          </div>
          <div className="form-grid">
            <label>
              Nombre completo *
              <input name="nombre" placeholder="Tu nombre" required />
            </label>
            <label>
              Empresa
              <input name="empresa" placeholder="Nombre de tu empresa" />
            </label>
            <label>
              Teléfono *
              <input
                name="telefono"
                type="tel"
                placeholder="Tu número de teléfono"
                required
              />
            </label>
            <label>
              Correo electrónico *
              <input
                name="correo"
                type="email"
                placeholder="tu@correo.com"
                required
              />
            </label>
            <label className="full">
              Servicio de interés
              <select
                name="servicio"
                value={service}
                onChange={(event) => setService(event.target.value)}
              >
                <option value="">Selecciona un servicio</option>
                {serviceOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="full">
              Mensaje *
              <textarea
                name="mensaje"
                rows={3}
                placeholder="Cuéntanos sobre tu proyecto"
                required
              />
            </label>
          </div>
          <button className="button form-button" type="submit">
            {content.contact.submit} <IconArrowRight size={18} />
          </button>
          <small className={sent ? "form-note form-note-success" : "form-note"}>
            {sent ? (
              <>
                <IconCheck size={12} /> Solicitud registrada en este dispositivo
                (modo demo).
              </>
            ) : (
              content.contact.demoNote
            )}
          </small>
        </form>
      </div>
    </section>
  );
}
