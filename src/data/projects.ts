import { SITE_CONFIG } from "@/config/site";
import { ProjectTreeNode } from "@/types/portfolio";

export const PROJECT_TREE: ProjectTreeNode[] = [
  {
    id: "42-school",
    name: "42-school",
    type: "folder",
    description:
      "Projetos desenvolvidos no currículo da 42 — programação de sistemas em C puro, sem bibliotecas externas prontas, focando em memória, ponteiros, algoritmos e gráficos.",
    defaultOpen: true,
    children: [
      {
        id: "42-libft",
        name: "42-Libft",
        type: "project",
        rank: "Rank 00",
        language: "C",
        summary:
          "Minha própria biblioteca padrão em C (libft.a): reimplementação de funções da libc para manipulação de strings, memória, alocação dinâmica e listas encadeadas.",
        topics: ["C", "Memory", "Pointers", "Linked Lists", "Makefile"],
        repositoryUrl: `${SITE_CONFIG.githubUrl}/42-Libft`,
      },
      {
        id: "42-ft-printf",
        name: "42-ft_printf",
        type: "project",
        rank: "Rank 01",
        language: "C",
        summary:
          "Reimplementação da função printf da biblioteca padrão do C usando funções variádicas (stdarg) com suporte a especificadores de formato e conversão de bases.",
        topics: ["C", "Variadic Functions", "Formatting", "Hexadecimal"],
        repositoryUrl: `${SITE_CONFIG.githubUrl}/42-ft_printf`,
      },
      {
        id: "42-get-next-line",
        name: "42-ft_get_next_line",
        type: "project",
        rank: "Rank 01",
        language: "C",
        summary:
          "Leitor de arquivos linha a linha em C usando variáveis estáticas, leitura bufferizada com read() e gerenciamento seguro de memória.",
        topics: ["C", "File Descriptors", "Static Buffers", "I/O"],
        repositoryUrl: `${SITE_CONFIG.githubUrl}/42-ft_get_next_line`,
      },
      {
        id: "42-so-long",
        name: "42-so_long",
        type: "project",
        rank: "Rank 02",
        language: "C",
        summary:
          "Jogo 2D top-down em C construído com MiniLibX: renderização de sprites, controle de eventos de teclado, validação de mapas .ber e verificação de caminho via flood-fill.",
        topics: ["C", "MiniLibX", "2D Graphics", "Flood Fill", "Parsing"],
        repositoryUrl: `${SITE_CONFIG.githubUrl}/42-so_long`,
      },
      {
        id: "42-push-swap",
        name: "42-push_swap",
        type: "project",
        rank: "Rank 02",
        language: "C",
        summary:
          "Algoritmo de ordenação de dados entre duas pilhas (stack A e B) usando um conjunto mínimo de instruções, otimizado para reduzir o total de operações.",
        topics: ["C", "Sorting Algorithms", "Stacks", "Big-O", "Optimization"],
        repositoryUrl: `${SITE_CONFIG.githubUrl}/42-push_swap`,
      },
    ],
  },
  {
    id: "personal",
    name: "personal",
    type: "folder",
    description:
      "Projetos autorais voltados para web, experiência do usuário e ferramentas do dia a dia.",
    defaultOpen: true,
    children: [
      {
        id: "lucasleao-portfolio",
        name: "lucasleao",
        type: "project",
        language: "TypeScript",
        summary:
          "Meu portfólio pessoal construído com Next.js App Router, Tailwind CSS, integração com WakaTime (coding + AI coding) e cursor interativo estilo iPadOS.",
        topics: ["TypeScript", "Next.js", "Tailwind CSS", "WakaTime API"],
        repositoryUrl: SITE_CONFIG.repositoryUrl,
      },
    ],
  },
];
