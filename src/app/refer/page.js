import { redirect } from 'next/navigation';
import { getOrCreateUser } from '@/lib/user';
import ReferralPanel from '@/components/dashboard/ReferralPanel';

export const metadata = { title: 'Refer and earn', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

export default async function ReferPage() {
  const user = await getOrCreateUser();
  if (!user) redirect('/login?redirect_url=%2Frefer');

  return (
    <div className="mx-auto w-full max-w-2xl px-4 pb-28 pt-6 sm:px-6">
      <h1 className="mb-4 text-2xl font-semibold tracking-tight">Refer and earn</h1>
      <ReferralPanel user={user} />
    </div>
  );
}