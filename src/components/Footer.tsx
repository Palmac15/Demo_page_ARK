import { company, navLinks, services } from "@/data/site";

export function Footer() {
  return (
    <footer>
      <div className="wrap footer-main">
        <div>
          <a href="#inicio" className="footer-brand">
            <strong>{company.brand}</strong>
            <span>
              CORPORATIVO
              <br />
              EVOLUCIONA
            </span>
          </a>
          <p>
            Construimos soluciones,
            <br />
            mantenemos resultados.
          </p>
        </div>
        <div>
          <h4>EXPLORA</h4>
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
        <div>
          <h4>SERVICIOS</h4>
          {services.slice(0, 3).map((service) => (
            <a key={service.number} href="#servicios">
              {service.title}
            </a>
          ))}
          <a href="#servicios">Servicios especializados</a>
        </div>
        <div>
          <h4>CONTACTO</h4>
          {company.phones.map((phone) => (
            <a key={phone.href} href={phone.href}>
              {phone.label}
            </a>
          ))}
          <a href={`mailto:${company.email}`}>{company.email}</a>
          <span>{company.location}</span>
        </div>
      </div>
      <div className="wrap footer-bottom">
        <span>
          © {new Date().getFullYear()} {company.name}. Todos los derechos
          reservados.
        </span>
        <span>CONSTRUIDO CON COMPROMISO.</span>
      </div>
    </footer>
  );
}
