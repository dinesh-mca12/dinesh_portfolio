import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useWritingPosts } from '../hooks/usePortfolioExtras';

export function WritingPage() {
  const { data } = useWritingPosts();

  return (
    <main className="mx-auto max-w-5xl px-6 pb-20 pt-28">
      <Link to="/" className="mb-8 inline-flex items-center gap-2 text-cyan-300">
        <ArrowLeft size={16} /> Back to home
      </Link>

      <h1 className="mb-10 text-5xl font-bold text-white">Writing</h1>

      <div className="space-y-6">
        {data.map((post) => (
          <article key={post.id} className="rounded-xl border border-white/10 bg-white/5 p-6">
            <p className="mb-2 text-xs uppercase tracking-wider text-gray-400">{post.publishedAt}</p>
            <h2 className="mb-3 text-2xl font-semibold text-white">{post.title}</h2>
            <p className="mb-3 text-gray-300">{post.summary}</p>
            <p className="mb-4 text-gray-400">{post.content}</p>
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span key={tag} className="rounded-full bg-black/20 px-2 py-1 text-xs text-cyan-300">
                  {tag}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
