export default function SourcesList({ news, competitors }) {
  const sources = [];

  if (news) {
    news.forEach((n) => {
      if (n.url) {
        sources.push({ title: n.title, url: n.url, type: 'News' });
      }
    });
  }

  if (competitors) {
    competitors.forEach((c) => {
      if (c.url) {
        sources.push({ title: c.title, url: c.url, type: 'Research' });
      }
    });
  }

  // Dedupe by URL
  const seen = new Set();
  const unique = sources.filter((s) => {
    if (seen.has(s.url)) return false;
    seen.add(s.url);
    return true;
  });

  if (unique.length === 0) return null;

  return (
    <div>
      <p className="section-title">Sources</p>
      <div className="glass-card divide-y divide-white/5">
        {unique.slice(0, 10).map((source, i) => (
          <a
            key={i}
            href={source.url}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-3 px-4 py-3 hover:bg-white/[0.03] transition-colors group"
          >
            <span className="text-[10px] uppercase tracking-wider text-gray-600 font-medium w-16 shrink-0">
              {source.type}
            </span>
            <span className="text-sm text-gray-300 group-hover:text-primary-300 truncate transition-colors">
              {source.title}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
