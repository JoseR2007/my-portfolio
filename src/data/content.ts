interface CardProject {
  name: string
  desc: string
  src_img: string
  alias?: string // El componente Astro Card maneja alias automatica si no existe
  link: string
  aria_img: string
  aria_btn: string
  tags: string[]
}

export const presenation_sect = {
  title: "Construyendo software con",
  title_enfasis: "atención al detalle",
  desc: "Desarrollador web Frontend con experiencia en Backend. Más de 3 años escribiendo codigo que no se rompe y que el equipo entiende."
} as const;

export const about_sect = {
  title: "Sobre mi",
  pagraph1: "Me enamoré de la programación y el mundo del desarrollo cuando tan solo tenia 15 años y desde entonces no he parado de aprender y mejorar. ",
  pagraph2: "Mi objetivo es claro: Crear código que no se solo funcione; debe ser escalable, manejable e intuitivo.",
  tags: [
    { title: "3+", desc: "Años programando" },
    { title: "Actualmente", desc: "Estudiante de Ingenieria en Ciencias de la Computación" }
  ]
} as const;

export const projects_sect = {
  title: "Proyectos seleccionados",
  desc: "¡Puedes ver su codigo y más informacion en Github!"
} as const;

export const contact_sect = {
  title: "¿Hablamos?",
  desc: "Disponible para proyectos Freelance y de medio tiempo.",
  links: [
    { text: " github.com/JoseR2007", url: "https://github.com/JoseR2007" },
    { text: " linkedin.com/in/jose-r", url: "https://www.linkedin.com/in/jos%C3%A9-r-tineo-garc%C3%ADa-1a4121392/" }
  ]
} as const;

export const stack_sect = {
  title: "Con qué trabajo a diario",
  skills: [
    { title: "lenguajes", elements: ["C", "Java", "JavaScript", "TypeScript", "HTML", "CSS"] },
    { title: "frontend", elements: ["React", "Astro"] },
    { title: "backend", elements: ["Node.js", "Express.js", "MySQL"] }
  ]
} as const;

export const projects: CardProject[] = [
  {
    name: "Node web scrapper",
    desc: "Un proyecto de terminal que permite extraer informacion basica de una pagina web.",
    src_img: "/images/scrapper_screenshot.webp",
    link: "https://github.com/JoseR2007/node-web-scraper",
    aria_img: "Una imagen del proyecto en ejecución",
    aria_btn: "Ver codigo y más informacion en Github",
    tags: [
      "Node.js",
      "JavaScript"
    ]
  }
] as const;