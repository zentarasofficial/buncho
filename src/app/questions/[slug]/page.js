import { notFound } from 'next/navigation';
import { answerOf, findQuestionById } from '@/lib/questions/data';
import { CATEGORIES, problemHref } from '@/lib/categories';
import AnswerView, { Block } from '@/components/docs/AnswerView';
import QuestionWorkspace from '@/components/questions/QuestionWorkspace';
import { absoluteUrl, breadcrumbJsonLd, buildMetadata, graph, truncate } from '@/lib/seo';

export const revalidate = 86400;
export const generateStaticParams = async () => [];

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const found = findQuestionById(slug);
  if (!found) return {};
  const answer = answerOf(slug);
  const { title } = found.question;
  return buildMetadata({
    title,
    description: truncate((!answer?.pro && answer?.summary) || `${title} A ${found.topic.name} interview question on Buncho.`, 155),
    path: `/questions/${slug}`,
    type: 'article',
    noindex: !answer || Boolean(answer.pro), // nothing to read without Pro, so keep it out of search
  });
}

export default async function QuestionPage({ params }) {
  const { slug } = await params;
  const found = findQuestionById(slug);
  if (!found) notFound();
  const answer = answerOf(slug);
  const { topic, question, category } = found;
  const questions = topic.questions.map((q) => ({ id: q.id, title: q.title, difficulty: q.difficulty ?? null, pro: Boolean(q.pro) }));

  const jsonLd = graph(
    breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: topic.name, path: `${CATEGORIES[category].path}?topic=${topic.slug}` },
      { name: question.title, path: `/questions/${slug}` },
    ]),
    { '@type': 'LearningResource', url: absoluteUrl(`/questions/${slug}`), name: question.title, about: topic.name, isAccessibleForFree: !answer?.pro },
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <QuestionWorkspace
        category={category}
        topicName={topic.name}
        backHref={problemHref(slug, topic.slug)}
        questions={questions}
        current={slug}
        title={question.title}
        difficulty={question.difficulty}
      >
        {!answer ? (
          <p className="text-sm text-muted">The answer for this question is coming soon.</p>
        ) : answer.pro ? (
          <AnswerView key={slug} id={slug} hasAnswer />
        ) : (
          <div className="space-y-7">
            {answer.summary && <p className="text-base leading-relaxed">{answer.summary}</p>}
            {answer.blocks.map((b, i) => (
              <Block key={i} block={b} />
            ))}
          </div>
        )}
      </QuestionWorkspace>
    </>
  );
}