import type { Metadata } from "next";
import { PROJECT_TREE } from "@/data/projects";
import { MainSection } from "@/components/layout/main-section";
import { PageHeader } from "@/components/layout/page-header";
import { ProjectTreeExplorer } from "./_components/project-tree-explorer";

export const metadata: Metadata = {
  title: "Projetos",
};

export default function ProjectsPage() {
  return (
    <MainSection className="text-2xl">
      <PageHeader
        title="Projetos"
        subtitle="sistemas, algoritmos e produtos construídos ao longo da jornada"
      />
      <ProjectTreeExplorer tree={PROJECT_TREE} />
    </MainSection>
  );
}
