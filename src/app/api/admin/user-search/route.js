import { prisma } from '@/lib/prisma';
import { getOrCreateUser } from '@/lib/user';
import { isAdmin } from '@/lib/admin';

export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'private, no-store' };

// Finds registered users by name or email for the "Send email" page. Admins only.
export async function GET(req) {
  const me = await getOrCreateUser();
  if (!isAdmin(me)) return Response.json({ error: 'Not found' }, { status: 404, headers: NO_STORE });

  const q = (new URL(req.url).searchParams.get('q') ?? '').trim().slice(0, 80);
  if (q.length < 2) return Response.json({ users: [] }, { headers: NO_STORE });

  try {
    const users = await prisma.user.findMany({
      where: {
        email: { not: null },
        OR: [
          { email: { contains: q, mode: 'insensitive' } },
          { name: { contains: q, mode: 'insensitive' } },
          { username: { contains: q, mode: 'insensitive' } },
        ],
      },
      select: { id: true, name: true, email: true },
      orderBy: { createdAt: 'desc' },
      take: 8,
    });
    return Response.json({ users }, { headers: NO_STORE });
  } catch (err) {
    console.error('[api/admin/user-search]', err);
    return Response.json({ users: [] }, { status: 500, headers: NO_STORE });
  }
}