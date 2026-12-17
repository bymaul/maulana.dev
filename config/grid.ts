import ContactCard from '@/components/grid/widgets/contact-card';
import DescriptionCard from '@/components/grid/widgets/description-card';
import DynamicLocationCard from '@/components/grid/widgets/dynamic-location-card';
import LinkedInCard from '@/components/grid/widgets/linkedin-card';
import NowPlayingCard from '@/components/grid/widgets/now-playing-card';
import PostCard from '@/components/grid/widgets/post-card';
import ProjectCard from '@/components/grid/widgets/project-card';
import ThemeToggle from '@/components/grid/widgets/theme-toggle';
import type { LayoutItem } from 'react-grid-layout';

export type LayoutBreakpoint = 'lg' | 'md' | 'sm';
type Layouts = Record<LayoutBreakpoint, LayoutItem[]>;

const description = { i: 'description', component: DescriptionCard };
const location = { i: 'location', component: DynamicLocationCard };
const theme = { i: 'theme', component: ThemeToggle };
const contact = { i: 'contact', component: ContactCard };

export const entryWidgets = [description, location, theme, contact];

export const homeItems = [
  description,
  location,
  { i: 'project', component: ProjectCard },
  { i: 'now-playing', component: NowPlayingCard },
  { i: 'post', component: PostCard },
  theme,
  { i: 'linkedin', component: LinkedInCard },
  contact,
];

export const homeLayouts: Layouts = {
  lg: [
    { i: 'description', x: 0, y: 0, w: 2, h: 1 },
    { i: 'location', x: 2, y: 0, w: 1, h: 1 },
    { i: 'project', x: 3, y: 0, w: 1, h: 2 },
    { i: 'now-playing', x: 0, y: 1, w: 1, h: 1 },
    { i: 'post', x: 1, y: 1, w: 2, h: 1 },
    { i: 'theme', x: 0, y: 2, w: 1, h: 1 },
    { i: 'linkedin', x: 1, y: 2, w: 1, h: 1 },
    { i: 'contact', x: 2, y: 2, w: 2, h: 1 },
  ],
  md: [
    { i: 'description', x: 0, y: 0, w: 2, h: 2 },
    { i: 'location', x: 2, y: 0, w: 2, h: 1 },
    { i: 'linkedin', x: 2, y: 1, w: 1, h: 1 },
    { i: 'project', x: 3, y: 1, w: 1, h: 2 },
    { i: 'now-playing', x: 0, y: 2, w: 2, h: 1 },
    { i: 'theme', x: 2, y: 2, w: 1, h: 1 },
    { i: 'post', x: 0, y: 3, w: 2, h: 2 },
    { i: 'contact', x: 2, y: 3, w: 2, h: 2 },
  ],
  sm: [
    { i: 'description', x: 0, y: 0, w: 2, h: 2 },
    { i: 'location', x: 0, y: 2, w: 2, h: 1 },
    { i: 'linkedin', x: 0, y: 3, w: 1, h: 1 },
    { i: 'project', x: 1, y: 3, w: 1, h: 2 },
    { i: 'theme', x: 0, y: 4, w: 1, h: 1 },
    { i: 'now-playing', x: 0, y: 5, w: 2, h: 1 },
    { i: 'post', x: 0, y: 6, w: 2, h: 2 },
    { i: 'contact', x: 0, y: 8, w: 2, h: 2 },
  ],
};

export function getEntriesLayouts(slugs: string[]): Layouts {
  const ids = [...slugs, 'contact'];

  function placeEntries(columnY: number[], h: number): LayoutItem[] {
    return ids.map((i) => {
      const y = Math.min(...columnY);
      const column = columnY.indexOf(y);
      columnY[column] += h;
      return { i, x: column * 2, y, w: 2, h };
    });
  }

  return {
    lg: [
      { i: 'description', x: 0, y: 0, w: 2, h: 1 },
      { i: 'location', x: 2, y: 0, w: 1, h: 1 },
      { i: 'theme', x: 3, y: 0, w: 1, h: 1 },
      ...placeEntries([1, 1], 1),
    ],
    md: [
      { i: 'description', x: 0, y: 0, w: 2, h: 2 },
      { i: 'location', x: 2, y: 0, w: 2, h: 1 },
      { i: 'theme', x: 0, y: 2, w: 2, h: 1 },
      ...placeEntries([3, 1], 2),
    ],
    sm: [
      { i: 'description', x: 0, y: 0, w: 2, h: 2 },
      { i: 'location', x: 0, y: 2, w: 2, h: 1 },
      { i: 'theme', x: 0, y: 5, w: 2, h: 1 },
      ...placeEntries([7], 2),
    ],
  };
}

const projectGalleryLayout = (): LayoutItem[] => [
  { i: 'image-0', x: 0, y: 0, w: 2, h: 1 },
  { i: 'image-1', x: 2, y: 0, w: 1, h: 1 },
  { i: 'image-2', x: 3, y: 0, w: 1, h: 2 },
  { i: 'image-3', x: 0, y: 1, w: 1, h: 1 },
  { i: 'image-4', x: 1, y: 1, w: 2, h: 1 },
];

export const projectLayouts: Layouts = {
  lg: projectGalleryLayout(),
  md: projectGalleryLayout(),
  sm: [
    { i: 'image-0', x: 0, y: 0, w: 2, h: 1 },
    { i: 'image-1', x: 0, y: 1, w: 1, h: 1 },
    { i: 'image-2', x: 1, y: 1, w: 1, h: 2 },
    { i: 'image-3', x: 0, y: 2, w: 1, h: 1 },
    { i: 'image-4', x: 0, y: 3, w: 2, h: 1 },
  ],
};
