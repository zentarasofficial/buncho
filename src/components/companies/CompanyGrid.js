'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { card } from '@/components/ui';

const hue = (s) => {
  let h = 0;
  for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
};

/** Round-cornered letter badge in a colour taken from the company name. */
export function CompanyAvatar({ name, size = 44 }) {
  const h = hue(name);
  return (
    <span
      aria-hidden="true"
      className="grid shrink-0 place-items-center rounded-xl font-semibold text-white"
      style={{
        width: size,
        height: size,
        fontSize: size * 0.42,
        background: `linear-gradient(135deg, hsl(${h} 62% 46%), hsl(${(h + 40) % 360} 62% 36%))`,
      }}
    >
      {String(name).trim()[0]?.toUpperCase()}
    </span>
  );
}

export default function CompanyGrid({ companies }) {
  const [q, setQ] = useState('');
  const [sort, setSort] = useState('count');

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    const rows = companies.filter((c) => !term || c.name.toLowerCase().includes(term));
    return sort === 'name' ? [...rows].sort((a, b) => a.name.localeCompare(b.name)) : rows;
  }, [companies, q, sort]);

  return (
    <div className="mt-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search companies"
          aria-label="Search companies"
          className="w-full rounded-xl border border-line bg-surface-2 px-4 py-2.5 text-sm outline-none focus:border-accent sm:max-w-sm"
        />
        <div className="flex gap-2" role="group" aria-label="Sort companies">
          {[
            ['count', 'Most questions'],
            ['name', 'A to Z'],
          ].map(([k, l]) => (
            <button
              key={k}
              type="button"
              aria-pressed={sort === k}
              onClick={() => setSort(k)}
              className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${sort === k ? 'border-accent bg-accent-soft text-accent' : 'border-line text-muted hover:text-ink'}`}
            >
              {l}
            </button>
          ))}
        </div>
        <p className="text-xs text-muted sm:ml-auto">{list.length} companies</p>
      </div>

      {list.length === 0 ? (
        <p className={`${card} mt-4 p-8 text-center text-sm text-muted`}>No company matches &ldquo;{q}&rdquo;.</p>
      ) : (
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((c) => (
            <li key={c.slug}>
              <Link href={`/companies/${c.slug}`} className={`${card} group flex items-center gap-4 p-4 transition hover:-translate-y-0.5 hover:border-accent`}>
                <CompanyAvatar name={c.name} />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold group-hover:text-accent">{c.name}</span>
                  <span className="block text-xs text-muted">
                    {c.count} question{c.count === 1 ? '' : 's'} · {c.topics} topic{c.topics === 1 ? '' : 's'}
                  </span>
                </span>
                <span aria-hidden="true" className="text-muted transition group-hover:translate-x-0.5 group-hover:text-accent">→</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}