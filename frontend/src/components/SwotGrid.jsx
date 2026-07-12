const QUADRANTS = [
  {
    key: 'strengths',
    title: 'Strengths',
    accent: 'border-emerald-500/30 bg-emerald-500/5',
    badge: 'text-emerald-400 bg-emerald-500/15',
  },
  {
    key: 'weaknesses',
    title: 'Weaknesses',
    accent: 'border-rose-500/30 bg-rose-500/5',
    badge: 'text-rose-400 bg-rose-500/15',
  },
  {
    key: 'opportunities',
    title: 'Opportunities',
    accent: 'border-sky-500/30 bg-sky-500/5',
    badge: 'text-sky-400 bg-sky-500/15',
  },
  {
    key: 'threats',
    title: 'Threats',
    accent: 'border-amber-500/30 bg-amber-500/5',
    badge: 'text-amber-400 bg-amber-500/15',
  },
];

export default function SwotGrid({ swot }) {
  if (!swot) return null;

  return (
    <div>
      <p className="section-title">SWOT Analysis</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {QUADRANTS.map((q) => (
          <div
            key={q.key}
            className={`rounded-2xl border p-5 ${q.accent}`}
          >
            <span
              className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full mb-3 ${q.badge}`}
            >
              {q.title}
            </span>
            <ul className="space-y-2">
              {(swot[q.key] || []).map((item, i) => (
                <li key={i} className="text-sm text-gray-300 flex gap-2">
                  <span className="text-gray-600 shrink-0">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
