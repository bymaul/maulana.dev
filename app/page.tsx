import EntriesGrid from '@/components/grid/entries-grid';
import HomeGrid from '@/components/grid/home-grid';
import Navbar from '@/components/navbar';
import { siteConfig } from '@/config/site';
import { getAllPosts, getAllProjects } from '@/lib/mdx';
import { parseView } from '@/lib/utils';

type Props = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function Main({ searchParams }: Props) {
  const resolvedParams = await searchParams;
  const view = parseView(resolvedParams.view);

  return (
    <>
      <Navbar />
      <header>
        <h1 className="sr-only">{siteConfig.title}</h1>
      </header>
      <main className="py-8 pb-20">
        {view === 'home' ? (
          <HomeGrid />
        ) : (
          <EntriesGrid view={view} entries={view === 'posts' ? getAllPosts() : getAllProjects()} />
        )}
      </main>
    </>
  );
}
