import { notFound } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { getOrCreateUser } from '@/lib/user';
import { isAdmin } from '@/lib/admin';
import { formatMoney } from '@/lib/money';

export const dynamic = 'force-dynamic';

async function settle(formData) {
  'use server';
  if (!isAdmin(await getOrCreateUser())) return;
  const status = formData.get('status') === 'PAID' ? 'PAID' : 'REJECTED';
  await prisma.withdrawal.updateMany({ where: { id: String(formData.get('id')), status: 'PENDING' }, data: { status } });
  revalidatePath('/admin/referrals');
}

export default async function Payouts() {
  if (!isAdmin(await getOrCreateUser())) notFound();
  const rows = await prisma.withdrawal.findMany({ where: { status: 'PENDING' }, orderBy: { createdAt: 'asc' } });

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Pending withdrawals</h1>
      {rows.length === 0 && <p className="mt-4 text-sm text-muted">Nothing to pay.</p>}
      {rows.map((w) => (
        <form key={w.id} action={settle} className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line p-4 text-sm">
          <input type="hidden" name="id" value={w.id} />
          <span>{formatMoney(w.amountPaise, w.currency)} via {w.method} to {w.upiId}</span>
          <span className="flex gap-2">
            <button name="status" value="PAID" className="rounded-md bg-accent px-3 py-1.5 font-semibold text-accent-ink">Mark paid</button>
            <button name="status" value="REJECTED" className="rounded-md border border-line px-3 py-1.5">Reject</button>
          </span>
        </form>
      ))}
    </div>
  );
}