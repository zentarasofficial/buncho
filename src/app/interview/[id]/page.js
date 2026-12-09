import { notFound, redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getOrCreateUser } from '@/lib/user';
import { publicTurn } from '@/lib/interview/engine';
import { LEVELS } from '@/lib/interview/config';
import InterviewRoom from '@/components/interview/InterviewRoom';
import ReportView from '@/components/interview/ReportView';

export const dynamic = 'force-dynamic';

export default async function InterviewPage({ params }) {
  const { id } = await params;
  const user = await getOrCreateUser();
  if (!user) redirect(`/login?redirect_url=${encodeURIComponent(`/interview/${id}`)}`);

  const iv = await prisma.mockInterview.findFirst({ where: { id, userId: user.id } });
  if (!iv) notFound();

  if (iv.status === 'COMPLETED' && iv.report) {
    const turns = Array.isArray(iv.turns) ? iv.turns.map(publicTurn) : [];
    return <ReportView interview={{ id: iv.id, role: iv.role, level: LEVELS[iv.level] ?? iv.level, source: iv.source, createdAt: iv.createdAt }} report={iv.report} turns={turns} />;
  }

  const turns = (Array.isArray(iv.turns) ? iv.turns : []).map(publicTurn);
    return <InterviewRoom id={iv.id} role={iv.role} level={LEVELS[iv.level] ?? iv.level} total={Array.isArray(iv.plan) ? iv.plan.length : 0} initialTurns={turns} userName={user.name ?? 'You'} />;
}