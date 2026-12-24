"use client";

import Image from "next/image";
import { useCallback } from "react";
import { ArrowTopRightIcon } from "@radix-ui/react-icons";
import {
  CourseFolderNode,
  CourseLeafNode,
  CourseStatus,
  CourseTreeNode,
} from "@/types/portfolio";
import {
  DirectoryExplorer,
  SelectedDirectoryItem,
} from "@/components/shared/directory-explorer";

interface CourseTreeExplorerProps {
  tree: CourseTreeNode[];
}

const STATUS_DOT_STYLES: Record<CourseStatus, string> = {
  "Em andamento": "animate-pulse bg-emerald-500",
  Concluído: "bg-violet-500",
};

function FolderPreview({
  folder,
  path,
  onSelectCourse,
}: {
  folder: CourseFolderNode;
  path: string;
  onSelectCourse: (id: string) => void;
}) {
  const courses = folder.children.filter(
    (child): child is CourseLeafNode => child.type === "course",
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
          {courses.map((course) => (
            <button
              key={course.id}
              type="button"
              onClick={() => onSelectCourse(course.id)}
              data-cursor="block"
              className="flex items-center justify-between gap-3 rounded-xl border border-line/70 bg-canvas/60 px-4 py-3 text-left transition-all hover:border-ink/30 hover:bg-canvas"
            >
              <span className="truncate text-sm font-medium text-ink">
                {course.name}
              </span>
              <span
                className={`h-2 w-2 shrink-0 rounded-full ${STATUS_DOT_STYLES[course.status]}`}
              />
            </button>
          ))}
        </div>
      </div>

      <p className="text-xs text-ink-muted/70">
        Selecione um curso para ver os detalhes.
      </p>
    </div>
  );
}

function CoursePreview({
  course,
  path,
}: {
  course: CourseLeafNode;
  path: string;
}) {
  return (
    <div className="flex h-full flex-col justify-between gap-8">
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="font-mono text-xs text-ink-muted/70">{path}</p>
          <span className="inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
            <span
              className={`h-2 w-2 rounded-full ${STATUS_DOT_STYLES[course.status]}`}
            />
            {course.status}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="inline-flex items-center rounded-xl bg-[#18181c] px-4 py-2.5 ring-1 ring-black/10 dark:ring-white/10">
            <Image
              src={course.logoUrl}
              alt={`Logo ${course.name}`}
              width={160}
              height={40}
              className="h-8 w-auto object-contain"
            />
          </div>
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-ink">
              {course.name}
            </h2>
            <p className="text-sm text-ink-muted">{course.provider}</p>
          </div>
        </div>

        <p className="max-w-xl text-[15px] leading-7 text-ink-muted">
          {course.description}
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {course.topics.map((topic) => (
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
          href={course.url}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="block"
          className="group inline-flex items-center gap-2 rounded-full border border-line bg-canvas px-4 py-2 text-xs font-medium text-ink transition-all hover:border-ink/40 hover:bg-surface-muted/70"
        >
          <span>Acessar plataforma</span>
          <ArrowTopRightIcon className="h-3.5 w-3.5 text-ink-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
        </a>
      </div>
    </div>
  );
}

export function CourseTreeExplorer({ tree }: CourseTreeExplorerProps) {
  const isFolder = useCallback(
    (node: CourseTreeNode) => node.type === "folder",
    [],
  );
  const getChildren = useCallback(
    (node: CourseTreeNode) => (node.type === "folder" ? node.children : []),
    [],
  );
  const getExternalUrl = useCallback(
    (node: CourseTreeNode) => (node.type === "course" ? node.url : undefined),
    [],
  );
  const renderRowBadge = useCallback((node: CourseTreeNode) => {
    if (node.type !== "course") return null;
    return (
      <span
        className={`inline-block h-1.5 w-1.5 rounded-full ${STATUS_DOT_STYLES[node.status]}`}
        title={node.status}
      />
    );
  }, []);
  const renderPreview = useCallback(
    (
      item: SelectedDirectoryItem<CourseTreeNode>,
      onSelectById: (id: string) => void,
    ) => {
      if (item.node.type === "folder") {
        return (
          <FolderPreview
            folder={item.node}
            path={item.path}
            onSelectCourse={onSelectById}
          />
        );
      }
      return <CoursePreview course={item.node} path={item.path} />;
    },
    [],
  );

  return (
    <DirectoryExplorer
      ariaLabel="Árvore de cursos"
      tree={tree}
      isFolder={isFolder}
      getChildren={getChildren}
      getExternalUrl={getExternalUrl}
      renderRowBadge={renderRowBadge}
      renderPreview={renderPreview}
    />
  );
}
