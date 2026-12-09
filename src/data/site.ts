import type { ComponentType } from "react";
import {
  IconBrandFacebook,
  IconBrandInstagram,
  IconBrandWhatsapp,
  IconBuilding,
  IconBuildingEstate,
  IconBuildingFactory,
  IconBulb,
  IconClock,
  IconCylinder,
  IconFlame,
  IconMail,
  IconShield,
  IconShieldCheck,
  IconSparkles,
  IconTool,
  IconTree,
  IconWind,
} from "@tabler/icons-react";

export type IconComponent = ComponentType<{
  size?: number;
  stroke?: number;
  className?: string;
}>;

export interface Phone {
  href: string;
  label: string;
}

export interface Service {
  number: number;
  title: string;
  description: string;
  icon: IconComponent;
}

export interface SocialLink {
  icon: IconComponent;
  label: string;
  variant: string;
  href: string | null;
}

export interface Company {
  name: string;
  brand: string;
  brandLine: string;
  description: string;
  location: string;
  address: string;
  email: string;
  phones: Phone[];
}

export interface SectionContent {
  services: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    side: string;
    link: string;
    counter: string;
    cta: string;
  };
  projects: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    side: string;
    link: string;
    photoTag: string;
    photoTitle: string;
    photoTitleAccent: string;
    heading: string;
    count: string;
  };
  about: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    captionTitle: string;
    captionText: string;
    index: string;
    paragraphs: string[];
    link: string;
  };
  capabilities: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    text: string;
    factoryLabel: string;
    factoryTags: string[];
    cta: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    text: string;
    formTag: string;
    formTitle: string;
    submit: string;
    demoNote: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    primaryCta: string;
    secondaryCta: string;
    scroll: string;
    footerNote: string;
    counter: string;
  };
  intro: {
    labelA: string;
    labelB: string;
    text: string;
    link: string;
  };
  philosophy: {
    eyebrow: string;
    title: string;
    titleAccent: string;
  };
  chat: {
    title: string;
    subtitle: string;
    greeting: string;
    placeholder: string;
    reply: string;
  };
}

export interface Media {
  logo: string;
  video: string;
  aerial: string;
  worker: string;
  factory: string;
}

export interface AboutValue {
  icon: IconComponent;
  title: string;
  description: string;
}

export interface PhilosophyItem {
  label: string;
  title: string;
  description: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export const company: Company = {
  name: "CORPORATIVO ARK EVOLUCIONA",
  brand: "ARK",
  brandLine: "Evoluciona",
  description:
    "Especialistas en mantenimiento industrial, construcción y conservación de edificios.",
  location: "C. Miguel Hidalgo S/N, San Nicolás Tolentino, Toluca, Estado de México",
  address: "C. Miguel Hidalgo S/N, San Nicolás Tolentino, Toluca, Estado de México",
  email: "corporativoarkevoluciona@gmail.com",
  phones: [
    { href: "tel:7291246871", label: "729 124 6871" },
    { href: "tel:5631384190", label: "56 3138 4190" },
  ],
};

export const services: Service[] = [
  {
    number: 1,
    title: "Mantenimiento industrial",
    description: "Revisión, lubricación y ajuste de maquinaria de planta.",
    icon: IconBuildingFactory,
  },
  {
    number: 2,
    title: "Construcción y obra civil",
    description: "Obra nueva, ampliaciones y rehabilitación de infraestructura.",
    icon: IconBuilding,
  },
  {
    number: 3,
    title: "Mantenimiento y conservación de edificios",
    description: "Cuidado integral de inmuebles y áreas comunes.",
    icon: IconBuildingEstate,
  },
  {
    number: 4,
    title: "Corte y soldadura",
    description: "Fabricación y reparación de estructuras metálicas.",
    icon: IconFlame,
  },
  {
    number: 5,
    title: "Reparación de cilindros hidráulicos",
    description: "Diagnóstico, sellado y puesta a punto de sistemas hidráulicos.",
    icon: IconCylinder,
  },
  {
    number: 6,
    title: "Instalaciones eléctricas y luminarias",
    description: "Montaje y mantenimiento de redes eléctricas e iluminación.",
    icon: IconBulb,
  },
  {
    number: 7,
    title: "Aire acondicionado y ventilación",
    description: "Instalación y servicio de equipos de climatización.",
    icon: IconWind,
  },
  {
    number: 8,
    title: "Limpieza y conservación",
    description: "Limpieza profunda y mantenimiento de espacios industriales.",
    icon: IconSparkles,
  },
  {
    number: 9,
    title: "Jardinería y mantenimiento de áreas verdes",
    description: "Diseño, plantación y cuidado de jardines y exteriores.",
    icon: IconTree,
  },
  {
    number: 10,
    title: "Reparaciones y adecuaciones",
    description: "Arreglos generales y adecuaciones a medida del cliente.",
    icon: IconTool,
  },
];

export const serviceOptions: string[] = services.map((s) => s.title);
export const serviceAreas: string[] = services.map((s) => s.title);
export const capabilities: string[] = [
  "Mantenimiento preventivo y correctivo",
  "Construcción de obra nueva y civil",
  "Conservación de edificios e inmuebles",
  "Corte, soldadura y estructuras metálicas",
  "Reparación de sistemas hidráulicos y neumáticos",
  "Instalaciones eléctricas y de iluminación",
  "Climatización y ventilación",
  "Limpieza industrial y de exteriores",
  "Jardinería y áreas verdes",
  "Reparaciones generales y adecuaciones",
];

export const socialLinks: SocialLink[] = [
  {
    icon: IconBrandWhatsapp,
    label: "WhatsApp",
    variant: "whatsapp",
    href: "https://wa.me/527291246871",
  },
  {
    icon: IconBrandFacebook,
    label: "Facebook",
    variant: "facebook",
    href: "https://facebook.com/corporativoarkevoluciona",
  },
  {
    icon: IconBrandInstagram,
    label: "Instagram",
    variant: "instagram",
    href: "https://instagram.com/corporativoarkevoluciona",
  },
  {
    icon: IconMail,
    label: "Mensenger",
    variant: "messenger",
    href: null,
  },
  {
    icon: IconMail,
    label: "Correo electrónico",
    variant: "email",
    href: "mailto:corporativoarkevoluciona@gmail.com",
  },
];

export const navLinks: NavLink[] = [
  { label: "Inicio", href: "#inicio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Capacidades", href: "#capacidades" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Misión", href: "#mision" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Contacto", href: "#contacto" },
];

export const sectionIds: string[] = [
  "inicio",
  "servicios",
  "capacidades",
  "nosotros",
  "mision",
  "proyectos",
  "contacto",
];

export const content: SectionContent = {
  services: {
    eyebrow: "Nuestros servicios",
    title: "Soluciones integrales de mantenimiento",
    titleAccent: "y construcción",
    side: "Atendemos a la industria, el comercio y el sector público con equipos especializados.",
    link: "Conoce todos nuestros servicios",
    counter: "+10",
    cta: "Solicita cotización",
  },
  projects: {
    eyebrow: "Galería de proyectos",
    title: "Trabajos realizados",
    titleAccent: "por ARK Evoluciona",
    side: "Portafolio de intervención en plantas, inmuebles y obra civil.",
    link: "Ver galería completa",
    photoTag: "Instalaciones industriales",
    photoTitle: "Cobertura nacional",
    photoTitleAccent: "con equipo propio",
    heading: "Áreas de servicio",
    count: "10",
  },
  about: {
    eyebrow: "Quienes somos",
    title: "Experiencia y compromiso",
    titleAccent: "desde la fundación",
    captionTitle: "Personal certificado",
    captionText: "Técnicos capacitados en cada especialidad.",
    index: "01",
    paragraphs: [
      "Somos una empresa mexicana dedicada al mantenimiento industrial, la construcción y la conservación de edificios.",
      "Contamos con equipo propio y personal certificado para atender proyectos de cualquier escala.",
    ],
    link: "Conoce nuestra filosofía",
  },
  capabilities: {
    eyebrow: "Capacidades técnicas",
    title: "Recursos y equipo",
    titleAccent: "al servicio del cliente",
    text: "Disponemos de herramientas, vehículos y personal para ejecutar cada proyecto con calidad y puntualidad.",
    factoryLabel: "Planta de fabricación",
    factoryTags: ["Taller equipado", "Maquinaria propia", "Logística propia"],
    cta: "Solicita una cotización",
  },
  contact: {
    eyebrow: "Contáctanos",
    title: "Solicita información",
    titleAccent: "sin compromiso",
    text: "Cuéntanos sobre tu proyecto y te contactaremos a la brevedad.",
    formTag: "Formulario",
    formTitle: "Envíanos tus datos",
    submit: "Enviar solicitud",
    demoNote: "Esta es una demostración: tu mensaje se guarda localmente en este dispositivo.",
  },
  hero: {
    eyebrow: "Corporativo ARK Evoluciona",
    title: "Mantenimiento y construcción",
    titleAccent: "con compromiso",
    primaryCta: "Ver servicios",
    secondaryCta: "Contactar",
    scroll: "Desplázate para conocer más",
    footerNote: "Más de",
    counter: "10 años de experiencia",
  },
  intro: {
    labelA: "ARK",
    labelB: "Evoluciona",
    text: "Construimos soluciones, mantenemos resultados.",
    link: "Conoce a nuestro equipo",
  },
  philosophy: {
    eyebrow: "Filosofía",
    title: "Misión y visión",
    titleAccent: "de ARK Evoluciona",
  },
  chat: {
    title: "Asistente virtual",
    subtitle: "Atención en línea",
    greeting: "Hola. ¿En qué puedo ayudarte hoy?",
    placeholder: "Escribe un mensaje",
    reply: "Gracias por escribir. En este demo el asistente responderá con información general de ARK Evoluciona.",
  },
};

export const media: Media = {
  logo: "/assets/logo.webp",
  video: "/assets/hero.mp4",
  aerial: "/assets/aerial.jpg",
  worker: "/assets/worker.jpg",
  factory: "/assets/factory.webp",
};

export const aboutValues: AboutValue[] = [
  {
    icon: IconShieldCheck,
    title: "Calidad",
    description: "Estándares altos en cada trabajo entregado.",
  },
  {
    icon: IconClock,
    title: "Puntualidad",
    description: "Cumplimos los tiempos acordados con el cliente.",
  },
  {
    icon: IconShield,
    title: "Seguridad",
    description: "Protocolos de prevención en cada obra.",
  },
];

export const philosophy: PhilosophyItem[] = [
  {
    label: "Misión",
    title: "Ofrecer servicios de mantenimiento y construcción de calidad.",
    description: "Respaldados por personal certificado y equipo propio.",
  },
  {
    label: "Visión",
    title: "Ser referencia en mantenimiento industrial en la región.",
    description: "Con cobertura nacional y atención personalizada.",
  },
];
