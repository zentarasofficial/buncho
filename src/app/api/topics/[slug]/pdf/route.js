import { getOrCreateUser } from '@/lib/user';
import { getIsPro } from '@/lib/subscription';
import { isAdmin } from '@/lib/admin';
import { CATEGORIES } from '@/lib/categories';
import { findTopicBySlug, topicToDoc } from '@/lib/questions/data';
import { buildTopicPdf } from '@/lib/docs/pdf';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const json = (body, status) => Response.json(body, { status, headers: { 'Cache-Control': 'private, no-store' } });

// Pro only: one PDF per topic with every question and its answer (Pro-only questions included).
// The check is made here on the server, so the PDF cannot be fetched by pasting the address without a Pro plan.
export async function GET(req, { params }) {
  const { slug } = await params;
  try {
    const user = await getOrCreateUser();
    if (!user) return json({ error: 'Log in to download PDFs.', code: 'LOGIN' }, 401);
    if (!isAdmin(user) && !(await getIsPro(user.id))) {
      return json({ error: 'PDF downloads are part of Buncho Pro.', code: 'UPGRADE' }, 403);
    }

    const found = findTopicBySlug(String(slug ?? '').slice(0, 80));
    if (!found || found.questions.length === 0) return json({ error: 'Topic not found.' }, 404);
    const topic = { slug: found.slug, name: found.name, content: topicToDoc(found) };

    const bytes = await buildTopicPdf({
      topic,
      categoryLabel: CATEGORIES[found.category]?.label ?? 'Interview questions',
      licensee: user.email ?? user.name ?? '',
      origin: new URL(req.url).origin,
    });

    const file = `buncho-${topic.slug}.pdf`.replace(/[^a-z0-9._-]/gi, '-');
    return new Response(bytes, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="${file}"`,
        'Content-Length': String(bytes.length),
        'Cache-Control': 'private, no-store',
      },
    });
  } catch (err) {
    console.error('[api/topics/pdf]', err);
    return json({ error: 'Could not create the PDF. Please try again.' }, 500);
  }
}