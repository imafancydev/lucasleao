import { CourseTreeNode } from "@/types/portfolio";

export const COURSE_TREE: CourseTreeNode[] = [
  {
    id: "backend",
    name: "backend",
    type: "folder",
    description:
      "Formações e plataformas focadas em engenharia back-end, Go, Python, bancos de dados, APIs e fundamentos de ciência da computação.",
    defaultOpen: true,
    children: [
      {
        id: "boot-dev",
        name: "boot.dev",
        type: "course",
        provider: "Backend Development Career Path",
        description:
          "Formação prática e orientada a projetos focada em engenharia back-end: Go, Python, estruturas de dados, algoritmos, servidores HTTP, bancos de dados SQL, Docker e arquitetura de sistemas.",
        url: "https://www.boot.dev",
        logoUrl: "/courses/bootdev-logo.webp",
        status: "Em andamento",
        topics: [
          "Go",
          "Python",
          "HTTP & APIs",
          "SQL",
          "Docker",
          "Estruturas de Dados",
        ],
      },
    ],
  },
];
