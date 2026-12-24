export type BookKind = "technical" | "non-technical";

export interface Book {
  id: number;
  title: string;
  fullTitle: string;
  author: string;
  kind: BookKind;
  rating: number;
  note: string;
  coverUrl: string;
  amazonUrl: string;
}

export type CourseStatus = "Em andamento" | "Concluído";

export interface CourseLeafNode {
  id: string;
  name: string;
  type: "course";
  provider: string;
  description: string;
  url: string;
  logoUrl: string;
  status: CourseStatus;
  topics: string[];
}

export interface CourseFolderNode {
  id: string;
  name: string;
  type: "folder";
  description: string;
  defaultOpen?: boolean;
  children: CourseTreeNode[];
}

export type CourseTreeNode = CourseFolderNode | CourseLeafNode;

export interface ProjectLeafNode {
  id: string;
  name: string;
  type: "project";
  summary: string;
  language: string;
  rank?: string;
  topics: string[];
  repositoryUrl: string;
}

export interface ProjectFolderNode {
  id: string;
  name: string;
  type: "folder";
  description: string;
  defaultOpen?: boolean;
  children: ProjectTreeNode[];
}

export type ProjectTreeNode = ProjectFolderNode | ProjectLeafNode;
