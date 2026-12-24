"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/config/site";
import { GitHubProfile } from "@/types/github";
import { ModeToggle } from "@/components/shared/mode-toggle";
import { TypedName } from "@/components/shared/typed-name";

interface HeaderProps {
  profile: GitHubProfile;
}

export function Header({ profile }: HeaderProps) {
  const pathname = usePathname();

  return (
    <header className="sticky top-4 z-40 mb-4 w-full">
      <div className="relative flex w-full items-center justify-between gap-4 overflow-hidden rounded-full border border-line/80 bg-surface/75 px-4 py-2.5 shadow-[0_8px_30px_rgba(36,33,30,0.06),inset_0_1px_0_rgba(255,255,255,0.75)] backdrop-blur-2xl backdrop-saturate-150 transition-colors sm:px-5 dark:border-white/10 dark:bg-surface/70 dark:shadow-[0_8px_32px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.12)]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent dark:via-white/25"
        />

        <div className="flex items-center gap-3">
          <Link
            href={profile.htmlUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="block"
            className="relative flex h-9 w-9 shrink-0 overflow-hidden rounded-full ring-1 ring-line dark:ring-white/15"
          >
            <Image
              src={profile.avatarUrl}
              alt={profile.name}
              width={36}
              height={36}
              className="aspect-square h-full w-full object-cover"
              priority
            />
          </Link>

          <div className="hidden flex-row items-center text-sm sm:flex md:text-base">
            <div className="ml-1.5 inline-block text-nowrap">
              <TypedName
                className="lucasleao text-sm font-bold text-ink md:text-base"
                name={SITE_CONFIG.name}
              />
            </div>
          </div>
        </div>

        <nav aria-label="Navegação principal">
          <ul className="flex flex-row items-center gap-1 sm:gap-1.5">
            {SITE_CONFIG.navItems.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    data-cursor="block"
                    className={`rounded-full px-2.5 py-1 text-xs font-medium transition-all sm:px-3 sm:text-sm ${isActive
                      ? "bg-surface-muted/90 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,0.5)] dark:bg-white/10 dark:text-ink dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                      : "text-ink-muted hover:bg-surface-muted/60 hover:text-ink dark:hover:bg-white/5"
                      }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
            <li className="ml-1">
              <ModeToggle />
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
