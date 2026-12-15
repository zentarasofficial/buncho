'use server';

import { revalidatePath } from 'next/cache';
import { getOrCreateUser } from '@/lib/user';
import { deleteInterview } from '@/lib/interview/retention';

/** <form action={deleteInterviewAction}> with a hidden "id" field. Only deletes the signed-in user's own interview. */
export async function deleteInterviewAction(formData) {
  const user = await getOrCreateUser();
  const id = String(formData.get('id') ?? '');
  if (!user || !id) return;
  await deleteInterview(user.id, id);
  revalidatePath('/interview');
}