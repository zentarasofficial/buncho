import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getOrCreateUser } from '@/lib/user';
import { isAdmin } from '@/lib/admin';
import { emailConfigured } from '@/lib/email';
import EmailForm from './EmailForm';

export const metadata = {
  title: 'Send email',
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
};
export const dynamic = 'force-dynamic';

export default async function AdminEmailPage() {
  const me = await getOrCreateUser();
  if (!isAdmin(me)) notFound(); // don't reveal that the page exists

  const ready = emailConfigured();

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 lg:py-14">
      <Link href="/admin" className="text-sm text-muted hover:text-ink">
        &larr; Admin
      </Link>
      <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Send email</h1>
      <p className="mt-1 text-sm text-muted">Write an email and send it to any user, with Cc and Bcc if you need them.</p>

      {!ready && (
        <p className="mt-6 rounded-2xl border border-hard/30 bg-hard/10 px-4 py-3 text-sm text-hard">
          Email is not set up yet. Add <code className="font-mono">RESEND_API_KEY</code> and <code className="font-mono">EMAIL_FROM</code> to your
          environment variables, then redeploy.
        </p>
      )}

      <EmailForm ready={ready} />
    </div>
  );
}