import { notFound, redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getOrCreateUser } from '@/lib/user';
import { liveStats, publicTurn } from '@/lib/interview/engine';
import { getInterviewQuota } from '@/lib/interview/quota';
import { LEVELS, sourceLabel } from '@/lib/interview/config';
import InterviewRoom from '@/components/interview/InterviewRoom';
import ReportView from '@/components/interview/ReportView';

export const dynamic = 'force-dynamic';

export default async function InterviewPage({ params }) {
  const { id } = await params;
  const user = await getOrCreateUser();
  if (!user) redirect(`/login?redirect_url=${encodeURIComponent(`/interview/${id}`)}`);

  const iv = await prisma.mockInterview.findFirst({ where: { id, userId: user.id } });
  if (!iv || !Array.isArray(iv.plan) || iv.plan.length === 0) notFound(); // an empty plan = deleted or replaced by a newer interview

  const rawTurns = Array.isArray(iv.turns) ? iv.turns : [];
  const level = LEVELS[iv.level] ?? iv.level;

  if (iv.status === 'COMPLETED' && iv.report) {
    return (
      <ReportView
        interview={{ id: iv.id, role: iv.role, level, sourceLabel: sourceLabel(iv.source, iv.meta), createdAt: iv.createdAt }}
        report={iv.report}
        turns={rawTurns.map(publicTurn)}
      />
    );
  }

  const quota = await getInterviewQuota(user.id);
  return (
    <InterviewRoom
      id={iv.id}
      role={iv.role}
      level={level}
      total={Array.isArray(iv.plan) ? iv.plan.length : 0}
      initialTurns={rawTurns.map(publicTurn)}
      initialLive={liveStats(rawTurns)}
      credits={{ isPro: quota.isPro, left: quota.left }}
      userName={user.name ?? 'You'}
    />
  );
}