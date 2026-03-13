import { useProjects } from '../hooks/useSupabaseData';

export function ProjectPlaygrounds() {
  const { projects } = useProjects();
  const embeddable = projects.filter((p) => Boolean(p.live_url)).slice(0, 2);

  return (
    <section id="playgrounds" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-10 text-center text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
          Project Playgrounds
        </h2>
        {embeddable.length > 0 ? (
          <div className="grid gap-6 lg:grid-cols-2">
            {embeddable.map((project) => (
              <article key={project.id} className="overflow-hidden rounded-xl border border-white/10 bg-white/5">
                <div className="border-b border-white/10 p-4">
                  <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                  <p className="text-sm text-gray-400">Embedded live sandbox preview</p>
                </div>
                <iframe src={project.live_url} title={project.title} className="h-[360px] w-full bg-black" loading="lazy" />
              </article>
            ))}
          </div>
        ) : (
          <p className="rounded-xl border border-dashed border-white/30 bg-white/5 p-8 text-center text-gray-400">
            Add `live_url` links to projects in Supabase to show interactive demo sandboxes.
          </p>
        )}
      </div>
    </section>
  );
}
