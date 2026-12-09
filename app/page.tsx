import { ContactLinks } from "@/app/components/ContactLinks";
import { MessageButton } from "@/app/components/MessageButton";
import { site } from "@/lib/site";

const projects = [
  ...site.liveProjects.map((p) => ({ ...p, status: "Live" })),
  ...site.buildingProjects.map((p) => ({
    ...p,
    status: p.comingSoon ? "Coming soon" : "In development",
  })),
];

const stats = [
  ...site.stats,
  { value: String(site.liveProjects.length), label: "projects live in production" },
];

const nav = [
  { href: "#services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";
const primaryButton = `inline-flex items-center rounded-sm bg-accent px-6 py-3 font-semibold text-on-accent transition-colors hover:bg-white ${focus}`;
const secondaryButton = `inline-flex items-center rounded-sm border border-line px-6 py-3 font-semibold text-foreground transition-colors hover:border-accent ${focus}`;
const eyebrow = "font-display text-xs font-semibold uppercase tracking-[0.1em] text-accent";
const sectionHeading = "font-display text-3xl font-bold tracking-tight sm:text-4xl";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
          <a href="#top" className={`font-display text-lg font-bold ${focus}`}>
            {site.name}
          </a>
          <nav aria-label="Main" className="hidden sm:block">
            <ul className="flex items-center gap-8 text-sm font-medium text-muted">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={`transition-colors hover:text-foreground ${focus}`}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={site.social.calendly}
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-sm border border-line px-4 py-2 text-sm font-semibold transition-colors hover:border-accent ${focus}`}
          >
            Book a call
          </a>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden border-b border-line">
          <div aria-hidden className="grid-bg absolute inset-0" />
          <div className="relative mx-auto max-w-6xl px-6 py-20 sm:py-28">
            <p className={eyebrow}>
              {site.role} · {site.location}
            </p>
            <h1 className="mt-5 max-w-4xl font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-6xl">
              {site.headline}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted">
              {site.tagline}
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href={site.social.calendly}
                target="_blank"
                rel="noopener noreferrer"
                className={primaryButton}
              >
                Book a call
              </a>
              <MessageButton className={secondaryButton}>Send a message</MessageButton>
            </div>

            <dl className="mt-16 grid gap-px border border-line bg-line sm:grid-cols-3">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col bg-background p-6">
                  <dt className="order-2 mt-1 text-sm text-muted">{stat.label}</dt>
                  <dd className="font-display text-4xl font-bold">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section id="services" aria-labelledby="services-heading" className="border-b border-line">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <p className={eyebrow}>What I do</p>
            <h2 id="services-heading" className={`mt-3 ${sectionHeading}`}>
              From first screen to production
            </h2>
            <ul className="mt-12 grid gap-6 sm:grid-cols-2">
              {site.services.map((service) => (
                <li key={service.title} className="border border-line bg-surface p-6">
                  <h3 className="font-display text-xl font-semibold">{service.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{service.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="work" aria-labelledby="work-heading" className="border-b border-line bg-surface/40">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <p className={eyebrow}>Selected work</p>
            <h2 id="work-heading" className={`mt-3 ${sectionHeading}`}>
              Live projects and what is next
            </h2>
            <ul className="mt-12 grid gap-6 lg:grid-cols-3">
              {projects.map((project) => (
                <li
                  key={project.title}
                  className="relative flex flex-col gap-4 border border-line bg-surface p-6 transition-colors focus-within:border-accent hover:border-accent"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold">
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`after:absolute after:inset-0 ${focus}`}
                      >
                        {project.title}
                        <span className="sr-only"> (opens in a new tab)</span>
                        <span aria-hidden className="ml-1 text-accent">
                          ↗
                        </span>
                      </a>
                    </h3>
                    <span className="inline-flex shrink-0 items-center gap-2 border border-line px-2 py-0.5 text-xs font-semibold uppercase tracking-wide">
                      <span
                        aria-hidden
                        className={`size-2 rounded-full ${
                          project.status === "Live" ? "live-dot bg-accent" : "bg-muted"
                        }`}
                      />
                      {project.status}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-muted">{project.description}</p>
                  <ul
                    aria-label={`${project.title} stack`}
                    className="mt-auto flex flex-wrap gap-2 pt-2"
                  >
                    {project.tech.slice(0, 5).map((tech) => (
                      <li
                        key={tech}
                        className="border border-line px-2 py-1 font-display text-[11px] font-semibold uppercase tracking-wider text-muted"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="about" aria-labelledby="about-heading" className="border-b border-line">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-[3fr_2fr]">
            <div>
              <p className={eyebrow}>About</p>
              <h2 id="about-heading" className={`mt-3 ${sectionHeading}`}>
                {site.titleLine.split(" | ")[0]}
              </h2>
              <p className="mt-6 leading-relaxed text-muted">{site.about}</p>
            </div>
            <div>
              <h3 className={eyebrow}>Core stack</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {site.skillsHighlight.map((skill) => (
                  <li
                    key={skill}
                    className="border border-line bg-surface px-3 py-1.5 font-display text-xs font-semibold uppercase tracking-wider"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-heading">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-2">
            <div>
              <p className={eyebrow}>Contact</p>
              <h2 id="contact-heading" className={`mt-3 ${sectionHeading}`}>
                Have an application to build?
              </h2>
              <p className="mt-6 max-w-md leading-relaxed text-muted">
                Tell me what you need and I will get back to you.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={site.social.calendly}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={primaryButton}
                >
                  Book a call
                </a>
                <MessageButton className={secondaryButton}>Send a message</MessageButton>
              </div>
            </div>
            <ContactLinks />
          </div>
        </section>
      </main>

      <footer className="border-t border-line">
        <p className="mx-auto max-w-6xl px-6 py-8 text-sm text-muted">
          © {new Date().getFullYear()} {site.name} · {site.location}
        </p>
      </footer>
    </>
  );
}
