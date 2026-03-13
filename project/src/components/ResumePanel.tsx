import { ExternalLink, FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { siteConfig } from '../config/site';

function toPreviewLink(url: string) {
  if (url.includes('drive.google.com') && url.includes('/view')) {
    return url.replace('/view?usp=drive_link', '/preview').replace('/view', '/preview');
  }
  return url;
}

export function ResumePanel() {
  const lastUpdated = 'March 2026';
  const previewUrl = toPreviewLink(siteConfig.resumeUrl);

  return (
    <section id="resume" className="px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 text-center">
          <h2 className="text-5xl font-bold mb-3 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Resume Panel
          </h2>
          <p className="text-gray-400">Quick preview and one-click download of my latest resume.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="overflow-hidden rounded-xl border border-white/10 bg-white/5"
          >
            <iframe title="Resume Preview" src={previewUrl} className="h-[520px] w-full" loading="lazy" />
          </motion.div>

          <aside className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-md">
            <FileText className="mb-4 text-cyan-400" />
            <p className="mb-2 text-sm uppercase tracking-wider text-gray-400">Last Updated</p>
            <p className="mb-6 text-lg font-semibold text-white">{lastUpdated}</p>
            <a
              href={siteConfig.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-cyan-500 to-purple-500 px-4 py-3 font-semibold text-white"
            >
              Download Resume
              <ExternalLink size={16} />
            </a>
            <p className="text-xs text-gray-400">Supports PDF links, Drive links, and hosted files.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
