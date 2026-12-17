import EntryCard from '@/components/grid/entry-card';
import GridItem from '@/components/grid/grid-item';
import GridLayout from '@/components/grid/layout';
import { entryWidgets, getEntriesLayouts } from '@/config/grid';
import type { BaseMetadata } from '@/lib/mdx';
import type { ViewId } from '@/lib/utils';
import { formatDate } from '@/lib/utils';

interface Entry {
  slug: string;
  metadata: Pick<BaseMetadata, 'title' | 'description' | 'date'>;
}

interface EntriesGridProps {
  view: Exclude<ViewId, 'home'>;
  entries: Entry[];
}

export default function EntriesGrid({ view, entries }: EntriesGridProps) {
  const layouts = getEntriesLayouts(entries.map(({ slug }) => slug));

  const baseItems = entryWidgets.map(({ i, component: Widget }) => (
    <GridItem key={i} id={i}>
      <Widget />
    </GridItem>
  ));

  const cards = entries.map(({ slug, metadata }) => (
    <GridItem key={slug} className="h-full">
      <EntryCard
        href={`/${view}/${slug}`}
        badge={view === 'projects' ? 'Project' : metadata.date ? formatDate(metadata.date) : 'Post'}
        title={metadata.title}
        description={metadata.description}
      />
    </GridItem>
  ));

  return <GridLayout layouts={layouts}>{[...baseItems, ...cards]}</GridLayout>;
}
