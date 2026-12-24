"use client";

import { ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { ChevronRightIcon } from "@radix-ui/react-icons";

export interface DirectoryTreeBaseNode {
  id: string;
  name: string;
  type: string;
  defaultOpen?: boolean;
  children?: DirectoryTreeBaseNode[];
}

export interface SelectedDirectoryItem<T extends DirectoryTreeBaseNode> {
  node: T;
  path: string;
}

interface VimExplorerProps<T extends DirectoryTreeBaseNode> {
  ariaLabel: string;
  tree: T[];
  isFolder: (node: T) => boolean;
  getChildren: (node: T) => T[];
  getExternalUrl?: (node: T) => string | undefined;
  renderRowBadge?: (node: T) => ReactNode;
  renderPreview: (
    item: SelectedDirectoryItem<T>,
    onSelectById: (id: string) => void,
  ) => ReactNode;
}

function getInitialExpandedIds<T extends DirectoryTreeBaseNode>(
  nodes: T[],
  isFolder: (node: T) => boolean,
  getChildren: (node: T) => T[],
): Set<string> {
  const expanded = new Set<string>();

  const walk = (list: T[]) => {
    for (const node of list) {
      if (isFolder(node)) {
        if (node.defaultOpen) expanded.add(node.id);
        walk(getChildren(node));
      }
    }
  };

  walk(nodes);
  return expanded;
}

function getFirstLeafId<T extends DirectoryTreeBaseNode>(
  nodes: T[],
  isFolder: (node: T) => boolean,
  getChildren: (node: T) => T[],
): string {
  for (const node of nodes) {
    if (!isFolder(node)) return node.id;
    const childMatch = getFirstLeafId(getChildren(node), isFolder, getChildren);
    if (childMatch) return childMatch;
  }
  return nodes[0]?.id ?? "";
}

function flattenVisibleItems<T extends DirectoryTreeBaseNode>(
  nodes: T[],
  expandedIds: Set<string>,
  isFolder: (node: T) => boolean,
  getChildren: (node: T) => T[],
  parentPath = "",
): SelectedDirectoryItem<T>[] {
  const result: SelectedDirectoryItem<T>[] = [];

  for (const node of nodes) {
    const path = parentPath ? `${parentPath} / ${node.name}` : node.name;
    result.push({ node, path });

    if (isFolder(node) && expandedIds.has(node.id)) {
      result.push(
        ...flattenVisibleItems(
          getChildren(node),
          expandedIds,
          isFolder,
          getChildren,
          path,
        ),
      );
    }
  }

  return result;
}

export function VimExplorer<T extends DirectoryTreeBaseNode>({
  ariaLabel,
  tree,
  isFolder,
  getChildren,
  getExternalUrl,
  renderRowBadge,
  renderPreview,
}: VimExplorerProps<T>) {
  const [expandedIds, setExpandedIds] = useState<Set<string>>(() =>
    getInitialExpandedIds(tree, isFolder, getChildren),
  );
  const [selectedId, setSelectedId] = useState<string>(() =>
    getFirstLeafId(tree, isFolder, getChildren),
  );

  const visibleItems = useMemo(
    () => flattenVisibleItems(tree, expandedIds, isFolder, getChildren),
    [tree, expandedIds, isFolder, getChildren],
  );

  const selectedIndex = useMemo(
    () => visibleItems.findIndex((item) => item.node.id === selectedId),
    [visibleItems, selectedId],
  );

  const selectedItem = visibleItems[selectedIndex] ?? visibleItems[0];

  const toggleFolder = useCallback((folderId: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(folderId)) {
        next.delete(folderId);
      } else {
        next.add(folderId);
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable
      ) {
        return;
      }

      if (visibleItems.length === 0) return;

      const currentIdx = selectedIndex === -1 ? 0 : selectedIndex;
      const current = visibleItems[currentIdx];

      if (event.key === "j" || event.key === "ArrowDown") {
        event.preventDefault();
        const nextIndex = (currentIdx + 1) % visibleItems.length;
        setSelectedId(visibleItems[nextIndex].node.id);
      } else if (event.key === "k" || event.key === "ArrowUp") {
        event.preventDefault();
        const prevIndex =
          (currentIdx - 1 + visibleItems.length) % visibleItems.length;
        setSelectedId(visibleItems[prevIndex].node.id);
      } else if (event.key === "Enter" || event.key === "l") {
        if (isFolder(current.node)) {
          event.preventDefault();
          toggleFolder(current.node.id);
        } else if (event.key === "Enter") {
          const url = getExternalUrl?.(current.node);
          if (url) {
            event.preventDefault();
            window.open(url, "_blank", "noopener,noreferrer");
          }
        }
      } else if (event.key === "h" && isFolder(current.node)) {
        if (expandedIds.has(current.node.id)) {
          event.preventDefault();
          toggleFolder(current.node.id);
        }
      } else if (event.key === "o" && !isFolder(current.node)) {
        const url = getExternalUrl?.(current.node);
        if (url) {
          event.preventDefault();
          window.open(url, "_blank", "noopener,noreferrer");
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    visibleItems,
    selectedIndex,
    expandedIds,
    isFolder,
    getExternalUrl,
    toggleFolder,
  ]);

  const renderNodes = (nodes: T[], depth = 0) =>
    nodes.map((node) => {
      const folder = isFolder(node);
      const isSelected = selectedItem?.node.id === node.id;
      const isExpanded = expandedIds.has(node.id);
      const children = folder ? getChildren(node) : [];

      if (folder) {
        return (
          <div key={node.id} className={depth === 0 ? "mb-3 last:mb-0" : ""}>
            <button
              type="button"
              onClick={() => {
                setSelectedId(node.id);
                toggleFolder(node.id);
              }}
              data-cursor="block"
              className={`group flex w-full items-center justify-between rounded-lg px-2.5 py-2 text-left transition-all duration-200 ease-out active:scale-[0.985] ${
                isSelected
                  ? "bg-canvas text-ink ring-1 ring-line/80 dark:bg-surface-muted/80"
                  : "text-ink-muted hover:bg-surface-muted/50 hover:text-ink"
              }`}
            >
              <span className="flex items-center gap-2 text-xs font-semibold tracking-wide">
                <ChevronRightIcon
                  className={`h-3.5 w-3.5 text-ink-muted/70 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isExpanded ? "rotate-90 text-ink" : ""
                  }`}
                />
                <span>{node.name}</span>
              </span>
              <span className="font-mono text-[11px] tabular-nums text-ink-muted/60">
                {children.length}
              </span>
            </button>

            {children.length > 0 && (
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isExpanded
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="ml-3.5 mt-1 space-y-0.5 border-l border-line/70 pl-3">
                    {renderNodes(children, depth + 1)}
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      }

      return (
        <button
          key={node.id}
          type="button"
          onClick={() => setSelectedId(node.id)}
          data-cursor="block"
          className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm transition-all duration-200 ease-out active:scale-[0.985] ${
            isSelected
              ? "bg-canvas font-medium text-ink shadow-[0_1px_2px_rgba(0,0,0,0.04)] ring-1 ring-line/80 dark:bg-surface-muted dark:shadow-none"
              : "text-ink-muted hover:bg-surface-muted/50 hover:text-ink"
          }`}
        >
          <span className="truncate">{node.name}</span>
          {renderRowBadge && (
            <span className="shrink-0">{renderRowBadge(node)}</span>
          )}
        </button>
      );
    });

  return (
    <section
      aria-label={ariaLabel}
      className="overflow-hidden rounded-2xl border border-line/80 bg-surface/80"
    >
      <div className="grid min-h-[400px] grid-cols-1 divide-y divide-line/80 md:grid-cols-12 md:divide-x md:divide-y-0">
        <aside className="flex flex-col justify-between bg-surface-muted/25 p-4 sm:p-5 md:col-span-4">
          <div role="tree" aria-label={ariaLabel}>
            {renderNodes(tree)}
          </div>

          <div className="mt-6 hidden items-center justify-between border-t border-line/60 pt-3 font-mono text-[11px] text-ink-muted/60 md:flex">
            <span>j / k</span>
            <span>enter · o</span>
          </div>
        </aside>

        <div className="flex flex-col p-6 sm:p-9 md:col-span-8">
          {selectedItem && (
            <div
              key={selectedItem.node.id}
              className="animate-smooth-enter flex h-full flex-col"
            >
              {renderPreview(selectedItem, setSelectedId)}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
