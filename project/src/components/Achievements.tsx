import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Trophy, Award, Medal, Star } from 'lucide-react';
import { useAchievements } from '../hooks/useSupabaseData';

const iconMap: Record<string, typeof Trophy> = {
  Trophy,
  Award,
  Medal,
  Star,
};

export function Achievements() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { achievements, loading } = useAchievements();

  return (
    <section id="achievements" className="relative py-20 px-6 bg-gray-900/50" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Achievements
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto" />
        </motion.div>

        {loading ? (
          <div className="text-center text-gray-400">
            <div className="inline-block w-12 h-12 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8">
            {achievements.map((achievement, index) => {
              const Icon = iconMap[achievement.icon] || Trophy;
              return (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative p-6 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl hover:border-cyan-500/50 transition-all duration-300 hover:scale-105"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 rounded-xl transition-opacity duration-300" />

                  <div className="relative flex items-start gap-4">
                    <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-lg">
                      <Icon className="text-cyan-400" size={32} />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors duration-300">
                        {achievement.title}
                      </h3>
                      {achievement.organization && (
                        <p className="text-purple-400 font-semibold mb-2">{achievement.organization}</p>
                      )}
                      <p className="text-gray-300 mb-3">{achievement.description}</p>
                      {achievement.date && (
                        <p className="text-sm text-gray-500">
                          {new Date(achievement.date).toLocaleDateString('en-US', {
                            month: 'long',
                            year: 'numeric',
                          })}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
