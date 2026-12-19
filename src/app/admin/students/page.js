import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getOrCreateUser } from '@/lib/user';
import { isAdmin } from '@/lib/admin';
import { describeDeal } from '@/lib/pricing';
import PendingButton from '@/components/PendingButton';
import { approveStudent, rejectStudent } from './actions';

export const metadata = { title: 'Student verification' };
export const dynamic = 'force-dynamic';

const TABS = [
  { id: 'pending', label: 'Waiting', status: 'PENDING' },
  { id: 'approved', label: 'Approved', status: 'APPROVED' },
  { id: 'rejected', label: 'Rejected', status: 'REJECTED' },
];

const dateTime = (d) => d.toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });
const dateOnly = (d) => d.toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric' });
const input =
  'w-full rounded-lg border border-line bg-surface-2/40 px-3 py-2 text-sm outline-none transition focus:border-accent focus:ring-4 focus:ring-accent/15';
const primary = 'rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-ink hover:opacity-90';
const neutral = 'rounded-lg border border-line bg-surface px-4 py-2 text-sm font-semibold hover:bg-surface-2';

export default async function AdminStudentsPage({ searchParams }) {
  const me = await getOrCreateUser();
  if (!isAdmin(me)) notFound();

  const sp = await searchParams;
  const tab = TABS.find((t) => t.id === sp.tab) ?? TABS[0];
  const now = new Date();

  const [rows, codes, counts] = await Promise.all([
    prisma.studentVerification.findMany({
      where: { status: tab.status },
      orderBy: tab.status === 'APPROVED' ? { verifiedUntil: 'asc' } : { createdAt: 'desc' },
      take: 50,
      select: {
        id: true, method: true, collegeName: true, collegeEmail: true, idImageType: true, adminNote: true, grantedCode: true,
        createdAt: true, reviewedAt: true, verifiedAt: true, verifiedUntil: true,
        user: { select: { name: true, email: true, username: true } },
      },
    }),
    prisma.discountCode.findMany({ where: { studentOnly: true, active: true }, orderBy: { createdAt: 'desc' } }),
    prisma.studentVerification.groupBy({ by: ['status'], _count: { _all: true } }),
  ]);
  const countOf = (s) => counts.find((c) => c.status === s)?._count._all ?? 0;

  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-10 sm:px-6 lg:py-14">
      <Link href="/admin" className="text-sm font-medium text-muted hover:text-ink">← Admin</Link>
      <h1 className="mt-2 text-2xl font-semibold tracking-tight">Student verification</h1>
      <p className="mt-1 text-sm text-muted">
        A student who confirms their college email with the code is verified instantly and gets the code by email. Only ID cards wait here for you.
        Every verification lasts 30 days. Create students-only codes in{' '}
        <Link href="/admin/billing#promo-codes" className="font-semibold text-accent hover:underline">Pricing and offers</Link>.
        The newest active students-only code is the one sent automatically. If you find a fake or temporary email or ID, open the Approved tab and use
        &ldquo;Revoke&rdquo; with &ldquo;Also end their Pro plan&rdquo; ticked.
      </p>

      {sp.ok && <p role="status" className="mt-5 rounded-lg bg-accent-soft px-4 py-3 text-sm font-medium text-accent">{sp.ok}</p>}
      {sp.error && <p role="alert" className="mt-5 rounded-lg bg-hard/10 px-4 py-3 text-sm font-medium text-hard">{sp.error}</p>}

      <div className="mt-6 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <Link
            key={t.id}
            href={`/admin/students?tab=${t.id}`}
            className={`rounded-full border px-4 py-1.5 text-sm font-semibold ${t.id === tab.id ? 'border-accent bg-accent-soft text-accent' : 'border-line hover:bg-surface-2'}`}
          >
            {t.label} ({countOf(t.status)})
          </Link>
        ))}
      </div>

      {rows.length === 0 ? (
        <p className="mt-6 rounded-lg bg-surface-2/60 px-4 py-5 text-sm text-muted">Nothing here.</p>
      ) : (
        <ul className="mt-6 space-y-4">
          {rows.map((r) => {
            const expired = tab.status === 'APPROVED' && (!r.verifiedUntil || r.verifiedUntil <= now);
            return (
              <li key={r.id} className="rounded-2xl border border-line bg-surface p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-semibold">{r.user?.name || r.user?.username || 'User'}</p>
                    <p className="text-sm text-muted">{r.user?.email || 'No account email'}</p>
                  </div>
                  <div className="text-right">
                    <span className="block text-xs text-muted">Submitted {dateTime(r.createdAt)}</span>
                    {tab.status === 'APPROVED' && (
                      <span
                        className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${expired ? 'bg-surface-2 text-muted' : 'bg-accent-soft text-accent'}`}
                      >
                        {r.verifiedUntil ? (expired ? `Expired ${dateOnly(r.verifiedUntil)}` : `Valid until ${dateOnly(r.verifiedUntil)}`) : 'Expired'}
                      </span>
                    )}
                  </div>
                </div>

                <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                  <div><dt className="text-xs text-muted">College</dt><dd className="font-medium">{r.collegeName}</dd></div>
                  <div>
                    <dt className="text-xs text-muted">Method</dt>
                    <dd className="font-medium">{r.method === 'COLLEGE_EMAIL' ? 'College email (verified by code)' : 'ID card photo'}</dd>
                  </div>
                  {r.collegeEmail && (
                    <div className="sm:col-span-2"><dt className="text-xs text-muted">College email</dt><dd className="font-medium break-all">{r.collegeEmail}</dd></div>
                  )}
                  {r.grantedCode && <div><dt className="text-xs text-muted">Code sent</dt><dd className="font-semibold tracking-wide">{r.grantedCode}</dd></div>}
                  {r.verifiedAt && <div><dt className="text-xs text-muted">Verified on</dt><dd className="font-medium">{dateOnly(r.verifiedAt)}</dd></div>}
                  {r.adminNote && <div className="sm:col-span-2"><dt className="text-xs text-muted">Note</dt><dd>{r.adminNote}</dd></div>}
                </dl>

                {r.idImageType && (
                  <a href={`/api/admin/student-id/${r.id}`} target="_blank" rel="noreferrer" className="mt-4 block w-fit">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={`/api/admin/student-id/${r.id}`} alt="Student ID card" className="max-h-72 rounded-lg border border-line" />
                    <span className="mt-1 block text-xs font-semibold text-accent">Open full size</span>
                  </a>
                )}

                {tab.status === 'PENDING' && (
                  <div className="mt-5 grid gap-4 border-t border-line pt-4 md:grid-cols-2">
                    <form action={approveStudent} className="space-y-2">
                      <input type="hidden" name="id" value={r.id} />
                      <label className="text-xs font-medium text-muted" htmlFor={`code-${r.id}`}>Send this student code (valid 30 days)</label>
                      <select id={`code-${r.id}`} name="code" defaultValue={codes[0]?.code ?? ''} className={input}>
                        {codes.map((c) => (
                          <option key={c.id} value={c.code}>{c.code} ({describeDeal(c.type, c.value)})</option>
                        ))}
                        <option value="">Approve without sending a code</option>
                      </select>
                      {codes.length === 0 && <p className="text-xs text-muted">No students-only code yet. Create one in Pricing and offers first.</p>}
                      <input name="adminNote" maxLength={500} placeholder="Note (optional)" className={input} />
                      <PendingButton className={primary} pendingLabel="Approving…">Approve and email code</PendingButton>
                    </form>
                    <form action={rejectStudent} className="space-y-2">
                      <input type="hidden" name="id" value={r.id} />
                      <label className="text-xs font-medium text-muted" htmlFor={`why-${r.id}`}>Reason shown to the student</label>
                      <input id={`why-${r.id}`} name="adminNote" maxLength={500} placeholder="e.g. The ID photo is not readable" className={input} />
                      <PendingButton className={neutral} pendingLabel="Rejecting…">Reject</PendingButton>
                    </form>
                  </div>
                )}

                {tab.status === 'APPROVED' && !expired && (
                  <form action={rejectStudent} className="mt-5 space-y-3 border-t border-line pt-4">
                    <input type="hidden" name="id" value={r.id} />
                    <div className="flex flex-wrap items-center gap-2">
                      <input name="adminNote" maxLength={500} placeholder="Reason shown to the student (optional)" className={`${input} max-w-sm`} />
                      <PendingButton className={neutral} pendingLabel="Revoking…">Revoke verification</PendingButton>
                    </div>
                    <label className="flex items-start gap-2.5 text-xs text-muted">
                      <input type="checkbox" name="endPro" className="mt-0.5 h-4 w-4 accent-accent" />
                      <span>
                        <span className="font-semibold text-ink">Also end their Pro plan now</span> (use for fake or temporary emails and IDs). No refund is given.
                      </span>
                    </label>
                  </form>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}