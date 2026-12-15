'use client';

import { useState } from 'react';
import PendingButton from '@/components/PendingButton';
import { deleteInterviewAction } from '@/app/interview/actions';

// "Delete" with a quick confirm step, so one stray click does not remove a report.
export default function DeleteInterviewButton({ id, label }) {
  const [asking, setAsking] = useState(false);

  if (!asking) {
    return (
      <button type="button" onClick={() => setAsking(true)} aria-label={`Delete interview: ${label}`} className="rounded-lg px-3 py-2 text-xs font-medium text-muted transition-colors hover:bg-hard/10 hover:text-hard">
        Delete
      </button>
    );
  }
  return (
    <form action={deleteInterviewAction} className="flex items-center gap-1.5">
      <input type="hidden" name="id" value={id} />
      <span className="hidden text-xs text-muted sm:inline">Delete for good?</span>
      <PendingButton pendingLabel="Deleting…" className="rounded-lg bg-hard px-3 py-2 text-xs font-semibold text-white hover:opacity-90">
        Yes, delete
      </PendingButton>
      <button type="button" onClick={() => setAsking(false)} className="rounded-lg px-2 py-2 text-xs text-muted hover:text-ink">
        Cancel
      </button>
    </form>
  );
}