import { Link } from 'react-router-dom';
import { useWritingPosts } from '../hooks/usePortfolioExtras';

export function WritingSection() {
  const { data } = useWritingPosts();

  return (
    <section id="writing" className="bg-gray-900/40 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-5xl font-bold mb-3 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Writing
            </h2>
            <p className="text-gray-400">Technical notes, architecture breakdowns, and lessons from shipped projects.</p>
          </div>
          <Link to="/writing" className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm text-white">
            View all posts
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {data.slice(0, 3).map((post) => (
            <article key={post.id} className="rounded-xl border border-white/10 bg-white/5 p-6">
              <p className="mb-2 text-xs uppercase tracking-wider text-gray-400">{post.publishedAt}</p>
              <h3 className="mb-3 text-xl font-semibold text-white">{post.title}</h3>
              <p className="mb-4 text-gray-400">{post.summary}</p>
              <div className="mb-5 flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-black/20 px-2 py-1 text-xs text-cyan-300">
                    {tag}
                  </span>
                ))}
              </div>
              <Link to="/writing" className="text-sm font-semibold text-cyan-300">
                Read post {'->'}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
