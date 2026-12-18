import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { getOrCreateUser } from '@/lib/user';
import { MAX_ID_BYTES, sniffImage, submissionBlock } from '@/lib/student';

export const dynamic = 'force-dynamic';

const fail = (error, status = 400) => Response.json({ ok: false, error }, { status });

export async function POST(req) {
  try {
    const user = await getOrCreateUser();
    if (!user) return fail('Please log in first.', 401);

    let form;
    try {
      form = await req.formData();
    } catch {
      return fail('Could not read the form. Please try again.');
    }

    const collegeName = String(form.get('collegeName') ?? '').trim().slice(0, 120);
    if (collegeName.length < 2) return fail('Enter your college name.');

    const existing = await prisma.studentVerification.findUnique({
      where: { userId: user.id },
      select: { status: true, verifiedUntil: true },
    });
    const block = submissionBlock(existing);
    if (block) return fail(block, 409);

    const file = form.get('idImage');
    if (!file || typeof file === 'string' || typeof file.arrayBuffer !== 'function') return fail('Choose a photo of your college ID card.');
    if (file.size > MAX_ID_BYTES) return fail('That photo is too large. Please try a smaller one.');
    const buf = Buffer.from(await file.arrayBuffer());
    const type = sniffImage(buf);
    if (!type) return fail('Upload a JPG, PNG or WebP photo.');

    const data = {
      method: 'ID_CARD',
      collegeName,
      collegeEmail: null,
      idImage: buf,
      idImageType: type,
      status: 'PENDING',
      adminNote: null,
      grantedCode: null,
      reviewedAt: null,
      verifiedAt: null,
      verifiedUntil: null,
    };
    await prisma.studentVerification.upsert({
      where: { userId: user.id },
      create: { userId: user.id, ...data },
      update: data,
    });

    revalidatePath('/pricing');
    revalidatePath('/admin');
    revalidatePath('/admin/students');
    return Response.json({ ok: true });
  } catch (err) {
    console.error('[student-verification]', err);
    return fail('Could not submit right now. Please try again.', 500);
  }
}