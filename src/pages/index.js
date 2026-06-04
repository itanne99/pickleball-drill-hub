import Layout from '../components/layout';
import ToolCard from '../components/tool-card';
import { Icon } from '@/components/ui';
import { Timer, Trophy, BookOpen } from 'lucide-react';

const tools = [
  {
    title: 'Direction Timer',
    description: 'Random L/R display for reaction drills. Configure duration and switch interval.',
    href: '/timer',
    icon: <Icon icon={Timer} size="lg" color="accent" />,
  },
  {
    title: 'Score Keeper',
    description: 'Track points during practice games. Support for sets and games.',
    href: '/score',
    icon: <Icon icon={Trophy} size="lg" color="accent" />,
  },
  {
    title: 'Drill Library',
    description: 'Browse pre-built drills and generate structured workout sequences.',
    href: '/drills',
    icon: <Icon icon={BookOpen} size="lg" color="accent" />,
  },
];

export default function Home() {
  return (
    <Layout title="DrillCourt" showBack={false}>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tools.map((tool) => (
          <ToolCard key={tool.href} {...tool} />
        ))}
      </div>
    </Layout>
  );
}
