import Link from 'next/link';
import { notFound } from 'next/navigation';
import TopList from '@/components/top/TopList';
import { TRACKS, rankedQuestions, sizesFor } from '@/lib/top-questions';
import { buildMetadata } from '@/lib/seo';

export const revalidate = 3600;
export const generateStaticParams = () => Object.keys(TRACKS).flatMap((track) => sizesFor(track).map((n) => ({ track, count: String(n) })));

const isValid = (track, count) => Object.hasOwn(TRACKS, track) && sizesFor(track).map(String).includes(count);
const heading = (track, count) => `${count} important ${TRACKS[track].name} interview questions`;

export async function generateMetadata({ params }) {
  const { track, count } = await params;
  if (!isValid(track, count)) return {};
  return buildMetadata({
    title: heading(track, count),
    description: `A practice list of ${count} ${TRACKS[track].name} interview questions with answers.`,
    path: `/top-questions/${track}/${count}`,
  });
}

export default async function TopQuestionsPage({ params }) {
  const { track, count } = await params;
  if (!isValid(track, count)) notFound();

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-28 pt-8 sm:px-6">
      <Link href="/" className="text-sm text-muted hover:text-ink">← Home</Link>
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-accent">Practice list</p>
      <h1 className="font-display mt-2 text-balance text-3xl font-semibold tracking-tight sm:text-5xl">{heading(track, count)}</h1>

      <TopList key={`${track}-${count}`} questions={rankedQuestions(track).slice(0, Number(count))} />
    </div>
  );
}