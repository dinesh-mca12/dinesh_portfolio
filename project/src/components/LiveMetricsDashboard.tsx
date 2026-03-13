import { Activity, BarChart3, BookOpen, MailCheck, LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteConfig } from '../config/site';
import { useLiveMetrics } from '../hooks/usePortfolioExtras';

function MetricCard({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
}) {
  return (
    <div className="rounded-xl border border-white/15 bg-white/5 p-5 backdrop-blur-md">
      <div className="mb-3 inline-flex rounded-lg border border-white/15 bg-black/20 p-2">
        <Icon className="text-cyan-300" size={18} />
      </div>
      <p className="text-2xl font-bold text-white">{value}</p>
      <p className="text-sm text-gray-400">{label}</p>
    </div>
  );
}

export function LiveMetricsDashboard() {
  const { metrics, loading } = useLiveMetrics(siteConfig.githubUsername);

  return (
    <section id="metrics" className="relative px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center"
        >
          <h2 className="mb-3 text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Live Metrics Dashboard
          </h2>
          <p className="mx-auto max-w-2xl text-gray-400">
            Live signals from GitHub and Supabase. If a metric is protected by RLS, it is shown as private.
          </p>
        </motion.div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          <MetricCard
            icon={Activity}
            label="GitHub Commits This Month"
            value={loading ? '...' : String(metrics.githubCommitsThisMonth ?? 'N/A')}
          />
          <MetricCard
            icon={BarChart3}
            label="Project Views"
            value={loading ? '...' : String(metrics.projectViews ?? 'N/A')}
          />
          <MetricCard
            icon={MailCheck}
            label="Contact Submissions"
            value={loading ? '...' : String(metrics.contactSubmissions ?? 'Private')}
          />
          <MetricCard
            icon={BookOpen}
            label="Publication Citations"
            value={loading ? '...' : String(metrics.publicationCitations ?? 'N/A')}
          />
        </div>
      </div>
    </section>
  );
}
