import { SITE_CONFIG } from "@/config/site";
import { fetchGitHubContributions } from "@/services/github";
import { fetchWakaTimeMetrics } from "@/services/wakatime";
import { MainSection } from "@/components/layout/main-section";
import { CodingTag } from "@/components/shared/coding-tag";
import { GitHubContributionGraph } from "./_components/github-contribution-graph";

export default async function HomePage() {
  const [{ codingHours, aiCodingHours }, contributions] = await Promise.all([
    fetchWakaTimeMetrics(),
    fetchGitHubContributions(),
  ]);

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
        <h1 className="px-1 text-center leading-relaxed">
          {SITE_CONFIG.description}
        </h1>
      </div>

      <p className="mx-auto my-6 max-w-2xl text-center text-lg font-medium leading-relaxed text-ink-muted">
        Resolvendo problemas reais para pessoas comuns como propósito.
      </p>

      <GitHubContributionGraph data={contributions} />
    </MainSection>
  );
}
