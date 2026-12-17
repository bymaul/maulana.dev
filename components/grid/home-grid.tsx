import GridItem from '@/components/grid/grid-item';
import GridLayout from '@/components/grid/layout';
import { homeItems, homeLayouts } from '@/config/grid';
import { getFeaturedPost, getFeaturedProject } from '@/lib/mdx';

export default function HomeGrid() {
  const anchors = new Map([
    ['post', getFeaturedPost()?.slug],
    ['project', getFeaturedProject()?.slug],
  ]);

  return (
    <GridLayout layouts={homeLayouts}>
      {homeItems.map(({ i, component: Widget }) => (
        <GridItem key={i} id={anchors.get(i) ?? i}>
          <Widget />
        </GridItem>
      ))}
    </GridLayout>
  );
}
