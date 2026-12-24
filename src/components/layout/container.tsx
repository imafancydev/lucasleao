import { ReactNode } from "react";
import { fetchGitHubProfile } from "@/services/github";
import { Footer } from "./footer";
import { Header } from "./header";

interface ContainerProps {
  children: ReactNode;
}

export async function Container({ children }: ContainerProps) {
  const profile = await fetchGitHubProfile();

  return (
    <div className="mx-auto mt-10 flex w-full max-w-5xl flex-col gap-4 px-5 sm:px-8 md:px-12">
      <Header profile={profile} />
      {children}
      <Footer />
    </div>
  );
}
