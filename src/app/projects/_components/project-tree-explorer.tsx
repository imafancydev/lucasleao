"use client";

import { useCallback } from "react";
import { ArrowTopRightIcon } from "@radix-ui/react-icons";
import { BiLogoGithub } from "react-icons/bi";
import {
  ProjectFolderNode,
  ProjectLeafNode,
  ProjectTreeNode,
} from "@/types/portfolio";
import {
  DirectoryExplorer,
  SelectedDirectoryItem,
} from "@/components/shared/directory-explorer";

interface ProjectTreeExplorerProps {
  tree: ProjectTreeNode[];
}

function FolderPreview({
  folder,
  path,
  onSelectProject,
}: {
  folder: ProjectFolderNode;
  path: string;
  onSelectProject: (id: string) => void;
}) {
  const projects = folder.children.filter(
    (child): child is ProjectLeafNode => child.type === "project",
  );

  return (
    <div className="flex h-full flex-col justify-between gap-8">
      <div className="space-y-5">
        <p className="font-mono text-xs text-ink-muted/70">{path}</p>

        <div className="space-y-3">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {folder.name}
          </h2>
          <p className="max-w-xl text-[15px] leading-7 text-ink-muted">
            {folder.description}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
          {projects.map((project) => (
            <button
              key={project.id}
              type="button"
              onClick={() => onSelectProject(project.id)}
              data-cursor="block"
              className="group flex items-center justify-between gap-3 rounded-xl border border-line/70 bg-canvas/60 px-4 py-3 text-left transition-all hover:border-ink/30 hover:bg-canvas"
            >
              <span className="truncate text-sm font-medium text-ink">
                {project.name}
              </span>
              <span className="shrink-0 font-mono text-[11px] text-ink-muted/70">
                {project.language}
              </span>
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-ink-muted/70">
        Selecione um projeto para ver os detalhes.
      </p>
    </div>
  );
}

function ProjectPreview({
  project,
  path,
}: {
  project: ProjectLeafNode;
  path: string;
}) {
  return (
    <div className="flex h-full flex-col justify-between gap-8">
      <div className="space-y-5">
        <p className="font-mono text-xs text-ink-muted/70">{path}</p>

        <div className="space-y-2">
          <h2 className="text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
            {project.name}
          </h2>
          <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-ink-muted">
            <span>{project.language}</span>
            {project.rank && (
              <>
                <span aria-hidden="true">·</span>
                <span>42 School</span>
                <span aria-hidden="true">·</span>
                <span>{project.rank}</span>
              </>
            )}
          </div>
        </div>

        <p className="max-w-xl text-[15px] leading-7 text-ink-muted">
          {project.summary}
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {project.topics.map((topic) => (
            <span
              key={topic}
              className="rounded-full border border-line/80 bg-canvas/70 px-3 py-1 text-xs text-ink-muted dark:bg-surface-muted/40"
            >
              {topic}
            </span>
          ))}
        </div>
      </div>

      <div className="pt-2">
        <a
          href={project.repositoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="block"
          className="group inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-4 py-2 text-xs font-medium text-ink transition-all hover:border-ink/40 hover:bg-surface-muted/70"
        >
          <BiLogoGithub size={16} />
          <span>Ver repositório</span>
          <ArrowTopRightIcon className="h-3.5 w-3.5 text-ink-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
        </a>
      </div>
    </div>
  );
}

export function ProjectTreeExplorer({ tree }: ProjectTreeExplorerProps) {
  const isFolder = useCallback(
    (node: ProjectTreeNode) => node.type === "folder",
    [],
  );
  const getChildren = useCallback(
    (node: ProjectTreeNode) => (node.type === "folder" ? node.children : []),
    [],
  );
  const getExternalUrl = useCallback(
    (node: ProjectTreeNode) =>
      node.type === "project" ? node.repositoryUrl : undefined,
    [],
  );
  const renderRowBadge = useCallback((node: ProjectTreeNode) => {
    if (node.type !== "project") return null;
    return (
      <span className="font-mono text-[11px] text-ink-muted/65">
        {node.language}
      </span>
    );
  }, []);
  const renderPreview = useCallback(
    (
      item: SelectedDirectoryItem<ProjectTreeNode>,
      onSelectById: (id: string) => void,
    ) => {
      if (item.node.type === "folder") {
        return (
          <FolderPreview
            folder={item.node}
            path={item.path}
            onSelectProject={onSelectById}
          />
        );
      }
      return <ProjectPreview project={item.node} path={item.path} />;
    },
    [],
  );

  return (
    <DirectoryExplorer
      ariaLabel="Árvore de projetos"
      tree={tree}
      isFolder={isFolder}
      getChildren={getChildren}
      getExternalUrl={getExternalUrl}
      renderRowBadge={renderRowBadge}
      renderPreview={renderPreview}
    />
  );
}
