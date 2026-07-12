export default function NewsList({ news }) {
  if (!news || news.length === 0) return null;

  return (
    <div>
      <p className="section-title">Latest News</p>
      <div className="space-y-2">
        {news.slice(0, 6).map((article, i) => (
          <a
            key={i}
            href={article.url}
            target="_blank"
            rel="noreferrer"
            className="glass-card p-4 block hover:border-primary-500/30 transition-colors group"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-sm font-medium text-gray-100 group-hover:text-primary-300 transition-colors line-clamp-2">
                  {article.title}
                </p>
                {article.content && (
                  <p className="text-xs text-gray-500 mt-1 line-clamp-2">
                    {article.content}
                  </p>
                )}
              </div>
              <svg
                className="w-4 h-4 text-gray-600 group-hover:text-primary-400 shrink-0 mt-0.5 transition-colors"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
                />
              </svg>
            </div>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-gray-600">{article.source}</span>
              {article.publishedDate && (
                <>
                  <span className="text-gray-700">·</span>
                  <span className="text-xs text-gray-600">
                    {new Date(article.publishedDate).toLocaleDateString()}
                  </span>
                </>
              )}
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
