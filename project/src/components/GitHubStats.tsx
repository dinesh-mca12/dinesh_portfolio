import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Github, GitFork, Star, Code } from 'lucide-react';
import { siteConfig } from '../config/site';

export function GitHubStats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const githubUsername = siteConfig.githubUsername;

  const stats = [
    {
      icon: Code,
      label: 'Public Repositories',
      value: '10+',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Star,
      label: 'Total Stars',
      value: '25+',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: GitFork,
      label: 'Forks',
      value: '15+',
      color: 'from-pink-500 to-red-500',
    },
    {
      icon: Github,
      label: 'Contributions',
      value: '200+',
      color: 'from-green-500 to-cyan-500',
    },
  ];

  return (
    <section id="github" className="relative py-20 px-6 bg-gray-900/50" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            GitHub Activity
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto mb-6" />
          <a
            href={`https://github.com/${githubUsername}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-gray-400 hover:text-cyan-400 transition-colors duration-300"
          >
            <Github size={20} />
            <span>@{githubUsername}</span>
          </a>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative p-6 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl hover:border-cyan-500/50 transition-all duration-300 hover:scale-105"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${stat.color} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`}
              />
              <stat.icon className="w-10 h-10 text-cyan-400 mb-4" />
              <p className="text-3xl font-bold text-white mb-2">{stat.value}</p>
              <p className="text-gray-400">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="grid md:grid-cols-2 gap-6"
        >
          <div className="p-6 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl">
            <h3 className="text-xl font-bold text-white mb-4">GitHub Stats</h3>
            <img
              src={`https://github-readme-stats.vercel.app/api?username=${githubUsername}&show_icons=true&theme=radical&hide_border=true&bg_color=0D1117&title_color=00F5FF&icon_color=8B5CF6&text_color=E5E7EB`}
              alt="GitHub Stats"
              className="w-full rounded-lg"
              loading="lazy"
            />
          </div>

          <div className="p-6 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl">
            <h3 className="text-xl font-bold text-white mb-4">Top Languages</h3>
            <img
              src={`https://github-readme-stats.vercel.app/api/top-langs/?username=${githubUsername}&layout=compact&theme=radical&hide_border=true&bg_color=0D1117&title_color=00F5FF&text_color=E5E7EB`}
              alt="Top Languages"
              className="w-full rounded-lg"
              loading="lazy"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-6 p-6 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl"
        >
          <h3 className="text-xl font-bold text-white mb-4">Contribution Graph</h3>
          <img
            src={`https://github-readme-activity-graph.vercel.app/graph?username=${githubUsername}&theme=react-dark&hide_border=true&bg_color=0D1117&color=00F5FF&line=8B5CF6&point=00F5FF`}
            alt="Contribution Graph"
            className="w-full rounded-lg"
            loading="lazy"
          />
        </motion.div>
      </div>
    </section>
  );
}
