import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { useProjects } from '../hooks/useSupabaseData';
import { useCaseStudy } from '../hooks/usePortfolioExtras';
import { supabase } from '../lib/supabase';

function buildFallbackContent(description: string) {
  return {
    problem: description,
    constraints: ['Limited timeline', 'Maintainable architecture', 'Responsive performance targets'],
    architecture: ['React frontend', 'Supabase backend', 'Typed hooks and modular UI sections'],
    tradeOffs: [
      'Prioritized delivery speed while keeping clean component boundaries',
      'Used managed backend services for faster iteration over custom infra',
    ],
    outcomes: ['Production-ready feature set', 'Improved user experience and discoverability', 'Higher project clarity for reviewers'],
  };
}

export function ProjectCaseStudyPage() {
  const { projectId } = useParams();
  const { projects, loading } = useProjects();
  const { data: caseStudy } = useCaseStudy(projectId);
  const trackedRef = useRef(false);

  const project = projects.find((item) => item.id === projectId);

  useEffect(() => {
    async function trackView() {
      if (!projectId || trackedRef.current) {
        return;
      }
      trackedRef.current = true;

      localStorage.setItem(
        'portfolio-local-views',
        String(Number(localStorage.getItem('portfolio-local-views') || '0') + 1)
      );

      await supabase.from('project_views').insert([{ project_id: projectId }]);
    }

    trackView();
  }, [projectId]);

  if (loading) {
    return <div className="px-6 py-32 text-center text-gray-400">Loading case study...</div>;
  }

  if (!project) {
    return (
      <div className="px-6 py-32 text-center text-gray-400">
        <p className="mb-4">Project not found.</p>
        <Link to="/" className="text-cyan-300">
          Go back to home
        </Link>
      </div>
    );
  }

  const content = caseStudy || buildFallbackContent(project.description);

  return (
    <main className="mx-auto max-w-5xl px-6 pb-20 pt-32">
      <Link to="/" className="mb-8 inline-flex items-center gap-2 text-cyan-300">
        <ArrowLeft size={16} /> Back to portfolio
      </Link>

      <h1 className="mb-3 text-5xl font-bold text-white">{project.title}</h1>
      <p className="mb-8 text-gray-300">{project.description}</p>

      <div className="mb-10 flex flex-wrap gap-3">
        {project.technologies.map((tech) => (
          <span key={tech} className="rounded-full border border-white/20 bg-white/5 px-3 py-1 text-sm text-cyan-300">
            {tech}
          </span>
        ))}
      </div>

      <div className="mb-10 flex flex-wrap gap-4">
        {project.github_url && (
          <a
            href={project.github_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-white"
          >
            <Github size={16} /> Source Code
          </a>
        )}
        {project.live_url && (
          <a
            href={project.live_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 px-4 py-2 text-white"
          >
            <ExternalLink size={16} /> Live Demo
          </a>
        )}
      </div>

      <div className="space-y-8">
        <section className="rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="mb-3 text-2xl font-semibold text-white">Problem</h2>
          <p className="text-gray-300">{content.problem}</p>
        </section>

        <section className="rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="mb-3 text-2xl font-semibold text-white">Constraints</h2>
          <ul className="space-y-2 text-gray-300">
            {content.constraints.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="mb-3 text-2xl font-semibold text-white">Architecture</h2>
          <ul className="space-y-2 text-gray-300">
            {content.architecture.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="mb-3 text-2xl font-semibold text-white">Trade-offs</h2>
          <ul className="space-y-2 text-gray-300">
            {content.tradeOffs.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl border border-white/10 bg-white/5 p-6">
          <h2 className="mb-3 text-2xl font-semibold text-white">Outcomes</h2>
          <ul className="space-y-2 text-gray-300">
            {content.outcomes.map((item) => (
              <li key={item}>- {item}</li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
