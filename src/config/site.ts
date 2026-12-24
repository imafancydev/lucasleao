export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterSection {
  title: string;
  links: NavItem[];
}

export const SITE_CONFIG = {
  name: "Lucas Leão",
  handle: "imafancydev",
  description: "AI-Native Software Engineer",
  tagline: "Resolvendo problemas reais para pessoas comuns como propósito.",
  location: "Brasil · remoto",
  url: "https://www.lucasleao.tech/",
  githubUsername: "imafancydev",
  githubUrl: "https://github.com/imafancydev",
  repositoryUrl: "https://github.com/imafancydev/lucasleao",
  fallbackAvatarUrl: "https://avatars.githubusercontent.com/u/107482465?v=4",
  startYear: 2022,
  navItems: [
    { label: "Home", href: "/" },
    { label: "Livros", href: "/books" },
    { label: "Cursos", href: "/courses" },
    { label: "Projetos", href: "/projects" },
    { label: "Posts", href: "/posts" },
  ] satisfies NavItem[],
  footerSections: [
    {
      title: "navegação",
      links: [
        { label: "home", href: "/" },
        { label: "projetos", href: "/projects" },
        { label: "posts", href: "/posts" },
      ],
    },
    {
      title: "aprendizado",
      links: [
        { label: "livros", href: "/books" },
        { label: "cursos", href: "/courses" },
        { label: "boot.dev", href: "https://www.boot.dev", external: true },
      ],
    },
    {
      title: "conexões",
      links: [
        {
          label: "GitHub",
          href: "https://github.com/imafancydev",
          external: true,
        },
        {
          label: "código-fonte",
          href: "https://github.com/imafancydev/lucasleao",
          external: true,
        },
      ],
    },
  ] satisfies FooterSection[],
} as const;
