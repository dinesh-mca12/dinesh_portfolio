import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Code, Database, Server, Wrench } from 'lucide-react';

export function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const skillCategories = [
    {
      title: 'Frontend',
      icon: Code,
      color: 'from-cyan-500 to-blue-500',
      skills: [
        { name: 'HTML5', level: 95 },
        { name: 'CSS3', level: 90 },
        { name: 'JavaScript', level: 88 },
        { name: 'React.js', level: 85 },
      ],
    },
    {
      title: 'Backend',
      icon: Server,
      color: 'from-purple-500 to-pink-500',
      skills: [
        { name: 'Node.js', level: 85 },
        { name: 'Express.js', level: 82 },
        { name: 'PHP', level: 80 },
        { name: 'Python', level: 78 },
      ],
    },
    {
      title: 'Database',
      icon: Database,
      color: 'from-pink-500 to-red-500',
      skills: [
        { name: 'MongoDB', level: 85 },
        { name: 'SQL', level: 82 },
        { name: 'PostgreSQL', level: 80 },
      ],
    },
    {
      title: 'Tools & Others',
      icon: Wrench,
      color: 'from-green-500 to-cyan-500',
      skills: [
        { name: 'Git & GitHub', level: 90 },
        { name: 'VS Code', level: 95 },
        { name: 'Postman', level: 85 },
        { name: 'Adobe Photoshop', level: 75 },
      ],
    },
  ];

  const languages = [
    { name: 'C', level: 85 },
    { name: 'C++', level: 82 },
    { name: 'Java', level: 88 },
    { name: 'Python', level: 80 },
  ];

  const dataStructures = [
    'Arrays',
    'Linked Lists',
    'Stacks',
    'Queues',
    'Trees',
    'Sorting Algorithms',
    'Searching Algorithms',
  ];

  return (
    <section id="skills" className="relative py-20 px-6 bg-gray-900" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Technical Skills
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={categoryIndex}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="group relative p-6 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl hover:border-cyan-500/50 transition-all duration-300"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${category.color} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`}
              />
              <category.icon className="w-12 h-12 text-cyan-400 mb-4" />
              <h3 className="text-2xl font-bold text-white mb-6">{category.title}</h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex}>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-300">{skill.name}</span>
                      <span className="text-cyan-400 font-semibold">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full bg-gradient-to-r ${category.color} rounded-full`}
                        initial={{ width: 0 }}
                        animate={isInView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.5 + categoryIndex * 0.1 + skillIndex * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="p-6 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl"
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Code className="text-purple-400" />
              Programming Languages
            </h3>
            <div className="space-y-4">
              {languages.map((lang, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300">{lang.name}</span>
                    <span className="text-purple-400 font-semibold">{lang.level}%</span>
                  </div>
                  <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full"
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${lang.level}%` } : {}}
                      transition={{ duration: 1, delay: 0.8 + index * 0.1 }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="p-6 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl"
          >
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Database className="text-cyan-400" />
              Data Structures & Algorithms
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {dataStructures.map((ds, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.6 + index * 0.05 }}
                  className="px-4 py-2 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/30 rounded-lg text-center text-gray-300 hover:border-cyan-500 hover:scale-105 transition-all duration-300"
                >
                  {ds}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
