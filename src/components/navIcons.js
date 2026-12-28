// Icons shared by the phone bottom bar and the hamburger menu.
// `solid` gives the active look: heavier line and a soft tint inside the shape.

const ICONS = {
  code: { tint: false, body: '<polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/>' },
  building: {
    tint: true,
    body: '<rect x="4" y="3" width="12" height="18" rx="2"/><path d="M16 9h2a2 2 0 0 1 2 2v10h-4"/><path d="M8 7h4M8 11h4M8 15h4"/>',
  },
  video: { tint: true, body: '<rect x="2" y="5" width="14" height="14" rx="3"/><path d="M16 10l5-3v10l-5-3z"/>' },
  grid: {
    tint: true,
    body: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/>',
  },
  bell: { tint: true, body: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>' },
  tag: { tint: true, body: '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.2"/>' },
  shield: { tint: true, body: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>' },
  user: { tint: false, body: '<circle cx="12" cy="8" r="4"/><path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1"/>' },
  search: { tint: false, body: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>' },
  chevron: { tint: false, body: '<path d="M9 6l6 6-6 6"/>' },
  rocket: { tint: true, body: '<path d="M12 15l-3-3c1-5 5-9 11-9 0 6-4 10-9 11z"/><path d="M9 12H5l3-4h4M12 15v4l4-3v-4"/><path d="M6 16c-1.5.5-2 4-2 4s3.5-.5 4-2"/>' },
   gift: { tint: true, body: '<rect x="3" y="8" width="18" height="13" rx="2"/><path d="M3 12h18M12 8v13M12 8C9 8 7 7 7 5.5S8.5 3 9.5 3C11 3 12 5 12 8zM12 8c3 0 5-1 5-2.5S15.500 3 14.500 3C13 3 12 5 12 8z"/>' },
};

export function NavIcon({ name, solid = false, size = 24, className = '' }) {
  const icon = ICONS[name] ?? ICONS.code;
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="currentColor"
      fillOpacity={solid && icon.tint ? 0.2 : 0}
      stroke="currentColor"
      strokeWidth={solid ? 2.2 : 1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
      dangerouslySetInnerHTML={{ __html: icon.body }}
    />
  );
}