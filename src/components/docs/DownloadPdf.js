'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useViewer } from '@/components/ViewerProvider';
import { Download, Lock } from '@/components/icons';

const pill = 'inline-flex items-center gap-1 rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-medium';

/**
 * "PDF" button on a topic card. Pro members download the topic (questions only, no answers); everyone else sees a lock that
 * leads to the pricing page. The server checks the plan again, so this is only about what the button shows.
 */
export default function DownloadPdf({ topicSlug, topicName }) {
  const { isPro, admin } = useViewer();
  const [state, setState] = useState('idle'); // idle | busy | error
  const [message, setMessage] = useState('');

  if (!isPro && !admin) {
    return (
      <Link href="/pricing" prefetch={false} title="Download this topic as a PDF (Pro)" className={`${pill} text-muted hover:border-muted hover:text-ink`}>
        <Download width={13} height={13} /> PDF <Lock width={11} height={11} />
      </Link>
    );
  }

  async function download() {
    if (state === 'busy') return;
    setState('busy');
    setMessage('');
    try {
      const res = await fetch(`/api/topics/${encodeURIComponent(topicSlug)}/pdf`, { cache: 'no-store' });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Could not create the PDF.');
      }
      const url = URL.createObjectURL(await res.blob());
      const a = document.createElement('a');
      a.href = url;
      a.download = `buncho-${topicSlug}.pdf`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10000);
      setState('idle');
    } catch (err) {
      setMessage(err.message || 'Could not create the PDF.');
      setState('error');
    }
  }

  return (
    <span className="inline-flex items-center gap-2">
      {state === 'error' && <span role="alert" className="text-xs text-red-500">{message}</span>}
      <button
        type="button"
        onClick={download}
        disabled={state === 'busy'}
        title={`Download “${topicName}” as a PDF (questions only)`}
        className={`${pill} hover:border-muted disabled:opacity-60`}
      >
        <Download width={13} height={13} /> {state === 'busy' ? 'Preparing…' : 'PDF'}
      </button>
    </span>
  );
}