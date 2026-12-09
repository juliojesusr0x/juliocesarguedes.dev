export type BuildingProject = {
  title: string;
  description: string;
  tech: readonly string[];
  url: string;
  comingSoon?: boolean;
};

export type LiveProject = {
  title: string;
  description: string;
  tech: readonly string[];
  url: string;
};

export const site = {
  name: "Julio Cesar Guedes",
  url: "https://juliocesarguedes.dev",
  role: "Senior Full Stack Engineer",
  titleLine:
    "Senior Full Stack Engineer | Frontend Architecture | System Design | AI",
  subtitleLine: "Frontend architecture · Backend systems · System design · AI",
  location: "Florianópolis, Brazil",
  tagline:
    "17+ years building fast, scalable web apps, from frontend architecture to system design and AI.",
  about:
    "Senior Full Stack Engineer with 17+ years of experience building scalable, high-performance web applications at enterprise scale. I specialize in frontend architecture (React, TypeScript, Next.js) and backend systems (Node.js, PostgreSQL), with a focus on system design, performance optimization, and AI-powered products. I have led migrations of 500+ client websites to modern stacks, improving load times, SEO, and user experience on complex platforms. Strong in reusable design systems, SSR and SEO best practices, and collaborating across frontend and backend.",
  skillsHighlight: [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Vue.js",
    "Node.js",
    "AWS",
    "PostgreSQL",
    "Docker",
    "CI/CD",
  ],
  headline: "Commercial web applications that are fast, reliable and built to scale.",
  stats: [
    { value: "17+", label: "years building for the web" },
    { value: "500+", label: "client websites migrated to modern stacks" },
  ],
  services: [
    {
      title: "Frontend architecture",
      description:
        "React, Next.js and TypeScript applications with reusable design systems, SSR and SEO done right.",
    },
    {
      title: "Backend systems",
      description:
        "APIs and data models in Node.js and PostgreSQL, with event-driven pieces on AWS when the load calls for it.",
    },
    {
      title: "Performance and SEO",
      description:
        "Migrations and rewrites that cut load times and lift search visibility on complex, high-traffic platforms.",
    },
    {
      title: "AI-powered products",
      description:
        "Practical AI features inside real products, such as generated audio and automated form filling.",
    },
  ],
  email: "juliocg22@gmail.com",
  social: {
    linkedin: "https://www.linkedin.com/in/julioguedes",
    github: "https://github.com/juliojesusr0x",
    calendly: "https://calendly.com/juliocg22",
  },
  liveProjects: [
    {
      title: "Blueticket",
      description:
        "High-traffic ticketing platform where performance, SEO, and reliability directly impact sales. Led development of a server-side rendered application and integrated AWS Lambda for scalable, event-driven backend operations.",
      tech: ["Vue.js", "Nuxt.js", "Laravel", "PostgreSQL", "AWS Lambda"],
      url: "https://www.blueticket.com.br",
    },
    {
      title: "Potássio do Brasil",
      description:
        "Corporate website built from the ground up, focused on a clear presentation of the brand and reliable delivery.",
      tech: ["PHP", "CodeIgniter", "MySQL", "JavaScript", "CSS"],
      url: "https://www.potassiodobrasil.com.br",
    },
    {
      title: "Terço App",
      description:
        "Catholic prayer app in Brazilian Portuguese, with English coming soon: find a prayer, hear it read by a calm synthetic voice with each paragraph highlighted as it plays, and build your own daily prayer sequence. Includes a passkey-protected admin where operators write prayers and generate their audio.",
      tech: [
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "ElevenLabs",
        "React",
        "Tailwind CSS",
        "Drizzle ORM",
        "Neon",
        "Better Auth (passkeys)",
        "next-intl",
        "Zustand",
        "Cloudflare R2",
        "Cloudflare Turnstile",
        "Vitest",
        "Playwright",
        "Vercel",
      ],
      url: "https://terco-app.com",
    },
  ] satisfies readonly LiveProject[],
  buildingProjects: [
    {
      title: "Resumin.site",
      description:
        "Transforms your resume into API-ready variables, with a browser extension that auto-fills recruiter forms on job sites.",
      tech: ["Next.js"],
      url: "https://resumin.site",
      comingSoon: true,
    },
  ] satisfies readonly BuildingProject[],
} as const;
