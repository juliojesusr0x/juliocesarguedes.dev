import { site } from "@/lib/site";

const linkClass =
  "text-foreground underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent";

/** Plain text links: the destination is visible, nothing depends on an icon. */
export function ContactLinks() {
  return (
    <ul className="flex flex-col gap-3 text-lg">
      <li>
        <a href={`mailto:${site.email}`} className={linkClass}>
          {site.email}
        </a>
      </li>
      <li>
        <a
          href={site.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          LinkedIn
        </a>
      </li>
      <li>
        <a
          href={site.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          GitHub
        </a>
      </li>
    </ul>
  );
}
