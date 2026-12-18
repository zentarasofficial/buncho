import { prisma } from '@/lib/prisma';
import { getOrCreateUser } from '@/lib/user';
import { isAdmin } from '@/lib/admin';

export const dynamic = 'force-dynamic';

export async function GET(_req, { params }) {
  const me = await getOrCreateUser();
  if (!isAdmin(me)) return new Response('Not found', { status: 404 });

  const { id } = await params;
  const row = await prisma.studentVerification.findUnique({ where: { id }, select: { idImage: true, idImageType: true } });
  if (!row?.idImage) return new Response('Not found', { status: 404 });

  return new Response(new Uint8Array(row.idImage), {
    headers: { 'Content-Type': row.idImageType || 'image/jpeg', 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff' },
  });
}