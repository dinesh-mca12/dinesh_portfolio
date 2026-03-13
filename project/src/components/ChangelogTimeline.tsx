import { useChangelog } from '../hooks/usePortfolioExtras';

const typeColor = {
  feature: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
  improvement: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
  fix: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
};

export function ChangelogTimeline() {
  const { data } = useChangelog();
  return (
    <section id="changelog" className="px-6 py-20">
      <div className="mx-auto max-w-5xl">
        <h2 className="mb-10 text-center text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Changelog Timeline
        </h2>
        <div className="relative border-l border-white/15 pl-6">
          {data.map((entry) => (
            <article key={entry.id} className="relative mb-8 rounded-xl border border-white/10 bg-white/5 p-5">
              <div className="absolute -left-[31px] top-6 h-3 w-3 rounded-full bg-cyan-400" />
              <p className="mb-2 text-xs uppercase tracking-wider text-gray-400">{entry.date}</p>
              <h3 className="mb-2 text-lg font-semibold text-white">{entry.title}</h3>
              <p className="mb-3 text-gray-400">{entry.details}</p>
              <span className={`inline-block rounded-full border px-3 py-1 text-xs ${typeColor[entry.type]}`}>
                {entry.type}
              </span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
