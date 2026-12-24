import type { Metadata } from "next";
import { COURSE_TREE } from "@/data/courses";
import { MainSection } from "@/components/layout/main-section";
import { PageHeader } from "@/components/layout/page-header";
import { CourseTreeExplorer } from "./_components/course-tree-explorer";

export const metadata: Metadata = {
  title: "Cursos",
};

export default function CoursesPage() {
  return (
    <MainSection className="text-2xl">
      <PageHeader
        title="Cursos"
        subtitle="formações e plataformas que fortalecem minha base técnica"
      />
      <CourseTreeExplorer tree={COURSE_TREE} />
    </MainSection>
  );
}
