import type { Metadata } from "next";
import MainSection from "@/components/mainSection";

export const metadata: Metadata = {
  title: "Posts",
};

const Posts = () => {
  return (
    <MainSection className="text-2xl">
      <div className="mb-7 flex flex-col items-center justify-center gap-5 font-bold italic">
        <h1>Posts</h1>
        <p className="text-base font-normal text-zinc-500 dark:text-zinc-400">
          Em breve novos artigos por aqui.
        </p>
      </div>
    </MainSection>
  );
};

export default Posts;
