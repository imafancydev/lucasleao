import Link from "next/link";
import { BiLogoGithub } from "react-icons/bi";
import { SITE_CONFIG } from "@/config/site";
import { fetchWakaTimeMetrics } from "@/services/wakatime";
import { MainSection } from "@/components/layout/main-section";
import { CodingTag } from "@/components/shared/coding-tag";

export default async function HomePage() {
  const { codingHours, aiCodingHours } = await fetchWakaTimeMetrics();

  return (
    <MainSection className="text-2xl">
      <div className="flex flex-col items-center justify-center gap-1 font-bold italic">
        <div className="flex flex-col items-center justify-center sm:flex-row">
          <p>i like to build things</p>
        </div>
        <div className="flex flex-col items-center justify-center sm:flex-row">
          <span className="mr-1">{codingHours} of</span>
          <CodingTag className="ml-1 leading-relaxed">
            &#60;coding&nbsp;/&#62;
          </CodingTag>
        </div>
        <div className="flex flex-col items-center justify-center sm:flex-row">
          <span className="mr-1">{aiCodingHours} of</span>
          <CodingTag className="ml-1 leading-relaxed">
            &#60;AI&nbsp;coding&nbsp;/&#62;
          </CodingTag>
        </div>
        <h1 className="px-1 flex-center leading-relaxed">
          {SITE_CONFIG.description}
        </h1>
      </div>

      <div className="my-6 flex flex-col gap-4 text-lg font-medium leading-relaxed text-ink-muted">
        <p>Resolvendo problemas reais para pessoas comuns como propósito.</p>
      </div>

      <div className="my-2 flex flex-row gap-3 text-xs font-bold italic">
        <Link
          href={SITE_CONFIG.githubUrl}
          data-cursor="block"
          className="flex items-center gap-1 rounded-md border-b border-transparent px-[5px] py-[2px] text-ink-muted transition-all duration-300 hover:border-violet-500 hover:text-ink"
          target="_blank"
          rel="noopener noreferrer"
        >
          <BiLogoGithub size="20" />
          <span className="ml-1">github</span>
        </Link>
      </div>
    </MainSection>
  );
}
