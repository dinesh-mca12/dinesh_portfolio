import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FileText, ExternalLink, Users } from 'lucide-react';
import { usePublications } from '../hooks/useSupabaseData';

export function Publications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { publications, loading } = usePublications();

  return (
    <section id="publications" className="relative py-20 px-6 bg-gray-900" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Research & Publications
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto" />
        </motion.div>

        {loading ? (
          <div className="text-center text-gray-400">
            <div className="inline-block w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="space-y-6">
            {publications.map((pub, index) => (
              <motion.div
                key={pub.id}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group p-6 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl hover:border-cyan-500/50 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-lg">
                    <FileText className="text-cyan-400" size={32} />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                      {pub.title}
                    </h3>

                    {pub.authors && (
                      <div className="flex items-center gap-2 text-purple-400 mb-2">
                        <Users size={16} />
                        <p className="text-sm font-semibold">{pub.authors}</p>
                      </div>
                    )}

                    {pub.conference && (
                      <p className="text-gray-400 mb-2">
                        <span className="text-cyan-400 font-semibold">Published at:</span> {pub.conference}
                      </p>
                    )}

                    {pub.year && (
                      <p className="text-gray-500 text-sm mb-3">Year: {pub.year}</p>
                    )}

                    {pub.description && (
                      <p className="text-gray-300 mb-4">{pub.description}</p>
                    )}

                    <div className="flex flex-wrap gap-3">
                      {pub.pdf_url && (
                        <a
                          href={pub.pdf_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50"
                        >
                          <ExternalLink size={16} className="text-white" />
                          <span className="text-white text-sm">View Paper</span>
                        </a>
                      )}
                      {pub.doi && (
                        <a
                          href={`https://doi.org/${pub.doi}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 border border-purple-500/50 rounded-lg transition-all duration-300 hover:scale-105"
                        >
                          <span className="text-purple-400 text-sm">DOI: {pub.doi}</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
