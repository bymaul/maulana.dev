import fs from 'fs';
import matter from 'gray-matter';
import path from 'path';
import { cache } from 'react';

export interface BaseMetadata {
  title: string;
  description: string;
  date?: string;
  featured?: boolean;
}

export interface PostMetadata extends BaseMetadata {
  date: string;
}

export interface ProjectMetadata extends BaseMetadata {
  links: { name: string; url: string }[];
  images?: string[];
  preview?: {
    images: string[];
  };
}

export type MDXData<T extends BaseMetadata> = {
  metadata: T;
  slug: string;
  content: string;
};

const POSTS_DIR = path.join(process.cwd(), 'content/posts');
const PROJECTS_DIR = path.join(process.cwd(), 'content/projects');

const hasText = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

type Frontmatter = Record<string, unknown>;

function invalid(field: string): never {
  throw new Error(`Invalid or missing "${field}" frontmatter.`);
}

function parseBase({ title, description, date, featured }: Frontmatter): BaseMetadata {
  if (!hasText(title)) invalid('title');
  if (!hasText(description)) invalid('description');
  if (featured !== undefined && typeof featured !== 'boolean') invalid('featured');

  const metadata: BaseMetadata = { title, description, featured };
  if (date !== undefined) {
    const parsed = date instanceof Date ? date : hasText(date) ? new Date(date) : invalid('date');
    if (Number.isNaN(parsed.getTime())) invalid('date');
    metadata.date = parsed.toISOString();
  }
  return metadata;
}

function parsePost(data: Frontmatter): PostMetadata {
  const metadata = parseBase(data);
  return { ...metadata, date: metadata.date ?? invalid('date') };
}

function parseImages(images: unknown, field: string): string[] {
  if (!Array.isArray(images) || !images.every(hasText)) invalid(field);
  return images;
}

function parseProject(data: Frontmatter): ProjectMetadata {
  const { links = [], images, preview } = data;
  if (!Array.isArray(links)) invalid('links');

  const metadata: ProjectMetadata = {
    ...parseBase(data),
    links: links.map((link, index) => {
      if (!hasText(link?.name)) invalid(`links[${index}].name`);
      if (!hasText(link.url) || !URL.canParse(link.url) || !/^https?:/i.test(link.url)) {
        invalid(`links[${index}].url`);
      }
      return { name: link.name, url: link.url };
    }),
  };
  if (images !== undefined) metadata.images = parseImages(images, 'images');
  if (preview !== undefined) {
    if (!preview || typeof preview !== 'object' || !('images' in preview))
      invalid('preview.images');
    metadata.preview = { images: parseImages(preview.images, 'preview.images') };
  }
  return metadata;
}

function readMDXDir<T extends BaseMetadata>(
  dir: string,
  parse: (data: Frontmatter) => T,
): MDXData<T>[] {
  if (!fs.existsSync(dir)) {
    return [];
  }

  return fs
    .readdirSync(dir, { withFileTypes: true })
    .filter((dirent) => dirent.isFile() && path.extname(dirent.name) === '.mdx')
    .flatMap((dirent): MDXData<T>[] => {
      const filePath = path.join(dir, dirent.name);
      const fileContent = fs.readFileSync(filePath, 'utf-8');

      try {
        const { data, content } = matter(fileContent);
        return [{ metadata: parse(data), slug: path.basename(dirent.name, '.mdx'), content }];
      } catch (error) {
        console.warn(`[mdx] Skipping ${path.relative(process.cwd(), filePath)}: ${error}`);
        return [];
      }
    })
    .sort(byDateDesc);
}

const byDateDesc = (a: MDXData<BaseMetadata>, b: MDXData<BaseMetadata>): number => {
  const aTime = a.metadata.date ? new Date(a.metadata.date).getTime() : 0;
  const bTime = b.metadata.date ? new Date(b.metadata.date).getTime() : 0;

  if (aTime !== bTime) return bTime - aTime;
  return a.metadata.title.localeCompare(b.metadata.title);
};

export const getAllPosts = cache(() => readMDXDir(POSTS_DIR, parsePost));
export const getAllProjects = cache(() => readMDXDir(PROJECTS_DIR, parseProject));

export const getPostBySlug = (slug: string) => getAllPosts().find((post) => post.slug === slug);
export const getProjectBySlug = (slug: string) =>
  getAllProjects().find((project) => project.slug === slug);

export const getFeaturedPost = () => getAllPosts().find((post) => post.metadata.featured) ?? null;
export const getFeaturedProject = () =>
  getAllProjects().find((project) => project.metadata.featured) ?? null;
