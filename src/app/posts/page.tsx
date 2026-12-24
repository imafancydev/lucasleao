import type { Metadata } from "next";
import { MainSection } from "@/components/layout/main-section";
import { PageHeader } from "@/components/layout/page-header";

export const metadata: Metadata = {
  title: "Posts",
};

export default function PostsPage() {
  return (
    <MainSection className="text-2xl">
      <PageHeader
        title="Posts"
        subtitle="Em breve novos artigos por aqui."
      />
    </MainSection>
  );
}
