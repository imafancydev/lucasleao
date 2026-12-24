import Link from "next/link";
import { ArrowTopRightIcon } from "@radix-ui/react-icons";
import { BiLogoGithub } from "react-icons/bi";
import { NavItem, SITE_CONFIG } from "@/config/site";

function FooterLink({ item }: { item: NavItem }) {
  const baseClassName =
    "inline-flex w-fit items-center gap-1 rounded px-1 py-0.5 text-sm text-ink-muted transition-colors duration-200 hover:text-violet-600 dark:hover:text-violet-400";

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="block"
        className={baseClassName}
      >
        <span>{item.label}</span>
        <ArrowTopRightIcon className="h-3.5 w-3.5 opacity-70" />
      </a>
    );
  }

  return (
    <Link href={item.href} data-cursor="block" className={baseClassName}>
      {item.label}
    </Link>
  );
}

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-line pt-10 pb-8">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
        <div className="flex flex-col gap-4 md:col-span-5">
          <Link
            href="/"
            data-cursor="block"
            className="inline-flex w-fit items-center gap-2 rounded-lg border border-line bg-surface px-3 py-1.5 font-mono text-sm font-bold tracking-tight text-ink transition-colors hover:border-violet-500/50"
          >
            <span className="h-2 w-2 rounded-full bg-gradient-to-r from-fuchsia-600 to-violet-600" />
            <span>{SITE_CONFIG.name.toLowerCase()}</span>
          </Link>

          <p className="max-w-xs text-sm leading-relaxed text-ink-muted">
            {SITE_CONFIG.description}. {SITE_CONFIG.tagline}
          </p>

          <p className="font-mono text-xs text-ink-muted/80">
            {SITE_CONFIG.location}
          </p>

          <div className="flex items-center gap-2 pt-1">
            <a
              href={SITE_CONFIG.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              data-cursor="block"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink-muted transition-all duration-200 hover:border-violet-500/50 hover:text-violet-600 dark:hover:text-violet-400"
            >
              <BiLogoGithub size={18} />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
          {SITE_CONFIG.footerSections.map((section) => (
            <div key={section.title} className="flex flex-col gap-3">
              <h2 className="text-sm font-bold tracking-tight text-ink">
                {section.title}
              </h2>
              <ul className="flex flex-col gap-2">
                {section.links.map((item) => (
                  <li key={item.label}>
                    <FooterLink item={item} />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-line/70 pt-6 text-xs text-ink-muted sm:flex-row sm:items-center">
        <p>
          &copy; {SITE_CONFIG.startYear}–{currentYear} {SITE_CONFIG.name}.
        </p>
        <p className="font-mono">Next.js · TypeScript · AI-Native</p>
      </div>
    </footer>
  );
}
