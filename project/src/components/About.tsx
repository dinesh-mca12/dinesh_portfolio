import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { GraduationCap, Code, Award, Users } from 'lucide-react';

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const highlights = [
    {
      icon: GraduationCap,
      title: 'Academic Excellence',
      description: 'MCA Student with strong foundations in Computer Science and 8.0 CGPA',
      color: 'from-cyan-500 to-blue-500',
    },
    {
      icon: Code,
      title: 'Full Stack Developer',
      description: 'Proficient in MERN stack with hands-on experience in scalable web applications',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: Award,
      title: 'Research & Innovation',
      description: 'Published researcher in AI-powered Cybersecurity with Best Paper Award',
      color: 'from-pink-500 to-red-500',
    },
    {
      icon: Users,
      title: 'Tech Mentor',
      description: 'Part-time trainer helping students master programming languages and frameworks',
      color: 'from-green-500 to-cyan-500',
    },
  ];

  return (
    <section id="about" className="relative py-20 px-6 bg-gray-900/50" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white mb-6">My Journey</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              I'm a highly motivated MCA student at Kumaraguru College of Technology with a passion for building
              impactful technology solutions. My journey in software development started with a strong foundation in
              computer science fundamentals, which I've complemented with hands-on experience in full-stack web
              development.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              Beyond coding, I'm deeply interested in AI-powered cybersecurity research. My work on context-aware
              cybersecurity systems using federated learning has been recognized with a Best Paper Award at the
              International Conference on Computational Intelligence and Communication Technologies.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              As a part-time programming language trainer at TCDS Computer Education, I enjoy sharing knowledge and
              helping students master technologies ranging from C and Java to modern web frameworks. This role has
              strengthened my communication skills and deepened my understanding of complex technical concepts.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-3xl font-bold text-white mb-6">What Drives Me</h3>
            <div className="space-y-4">
              <div className="p-4 bg-white/5 backdrop-blur-lg border border-cyan-500/20 rounded-lg">
                <h4 className="text-xl font-semibold text-cyan-400 mb-2">Problem Solver</h4>
                <p className="text-gray-300">
                  I thrive on breaking down complex problems into elegant solutions using data structures, algorithms,
                  and modern development practices.
                </p>
              </div>
              <div className="p-4 bg-white/5 backdrop-blur-lg border border-purple-500/20 rounded-lg">
                <h4 className="text-xl font-semibold text-purple-400 mb-2">Continuous Learner</h4>
                <p className="text-gray-300">
                  Technology evolves rapidly, and I'm committed to staying current through certifications, hands-on
                  projects, and research initiatives.
                </p>
              </div>
              <div className="p-4 bg-white/5 backdrop-blur-lg border border-pink-500/20 rounded-lg">
                <h4 className="text-xl font-semibold text-pink-400 mb-2">Team Collaborator</h4>
                <p className="text-gray-300">
                  Whether it's mentoring students or working with development teams, I value collaboration and
                  knowledge sharing.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {highlights.map((highlight, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 + index * 0.1 }}
              className="group relative p-6 bg-white/5 backdrop-blur-lg border border-white/10 rounded-xl hover:border-cyan-500/50 transition-all duration-300 hover:scale-105"
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${highlight.color} opacity-0 group-hover:opacity-10 rounded-xl transition-opacity duration-300`}
              />
              <highlight.icon className="w-12 h-12 text-cyan-400 mb-4" />
              <h4 className="text-xl font-semibold text-white mb-2">{highlight.title}</h4>
              <p className="text-gray-400">{highlight.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
