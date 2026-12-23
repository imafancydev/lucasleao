import { TProjectsData } from "@/types/ProjectsItemData";

interface ProjectsItemProps {
  projects: TProjectsData;
}

export const ProjectsItem = ({ projects }: ProjectsItemProps) => {
  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      href={projects.gitHubLink}
      className="group block rounded-lg transition-colors"
    >
      <div className="flex flex-row items-center justify-between gap-4">
        <h2 className="font-bold tracking-tight text-zinc-900 transition-colors group-hover:text-zinc-600 dark:text-zinc-100 dark:group-hover:text-zinc-300">
          {projects.title}
        </h2>
        <p className="text-base text-zinc-500 dark:text-zinc-400">
          {projects.techs}
        </p>
      </div>

      <div className="text-sm leading-7 text-zinc-600 dark:text-zinc-400 [&:not(:first-child)]:mt-6">
        {projects.subTitle}
      </div>
    </a>
  );
};

export default ProjectsItem;
