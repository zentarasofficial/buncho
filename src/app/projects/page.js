import { buildMetadata } from '@/lib/seo';
import ProjectsBrowser from './ProjectsBrowser';

export const metadata = buildMetadata({ title: 'AI Projects', description: 'AI projects for beginner, intermediate and advanced learners.', path: '/projects' });

export default function ProjectsPage() {
  return <ProjectsBrowser />;
}