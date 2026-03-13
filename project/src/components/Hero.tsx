import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail, Phone, Download } from 'lucide-react';
import { useTypingEffect } from '../hooks/useTypingEffect';
import { siteConfig } from '../config/site';

export function Hero() {
  const typingText = useTypingEffect([
    'MERN Stack Developer',
    'Full Stack Problem Solver',
    'AI Research Enthusiast',
    'Tech Mentor & Educator',
  ]);

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-purple-900/20 to-gray-900" />

      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-72 h-72 bg-cyan-500/30 rounded-full filter blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/30 rounded-full filter blur-3xl animate-pulse delay-1000" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.h1
            className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Dinesh A
          </motion.h1>

          <div className="h-20 mb-8">
            <motion.p
              className="text-3xl md:text-4xl font-semibold text-cyan-300"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {typingText}
              <span className="animate-pulse">|</span>
            </motion.p>
          </div>

          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            MCA Student at Kumaraguru College of Technology | Building scalable web applications with MERN Stack |
            AI-powered Cybersecurity Researcher | Passionate about solving real-world problems through technology
          </motion.p>

          <motion.div
            className="flex flex-wrap gap-4 justify-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <button
              onClick={() => scrollToSection('projects')}
              className="group relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/50"
            >
              <span className="relative z-10">View Projects</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </button>

            <button
              onClick={() => window.open('/resume.pdf', '_blank')}
              className="group relative px-8 py-4 bg-white/10 backdrop-blur-lg border border-cyan-500/50 rounded-lg font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50 hover:border-purple-500/50"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Download size={20} />
                Download Resume
              </span>
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              className="group relative px-8 py-4 bg-white/10 backdrop-blur-lg border border-purple-500/50 rounded-lg font-semibold text-white overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-pink-500/50 hover:border-pink-500/50"
            >
              <span className="relative z-10">Contact Me</span>
            </button>
          </motion.div>

          <motion.div
            className="flex gap-6 justify-center"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <a
              href={`https://github.com/${siteConfig.githubUsername}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 backdrop-blur-lg rounded-full border border-cyan-500/50 hover:border-cyan-400 hover:bg-cyan-500/20 transition-all duration-300 hover:scale-110"
            >
              <Github size={24} className="text-cyan-400" />
            </a>
            <a
              href="https://linkedin.com/in/dinesh-a-503221313"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-white/10 backdrop-blur-lg rounded-full border border-purple-500/50 hover:border-purple-400 hover:bg-purple-500/20 transition-all duration-300 hover:scale-110"
            >
              <Linkedin size={24} className="text-purple-400" />
            </a>
            <a
              href="mailto:dineshk11239@gmail.com"
              className="p-3 bg-white/10 backdrop-blur-lg rounded-full border border-pink-500/50 hover:border-pink-400 hover:bg-pink-500/20 transition-all duration-300 hover:scale-110"
            >
              <Mail size={24} className="text-pink-400" />
            </a>
            <a
              href="tel:+917708969064"
              className="p-3 bg-white/10 backdrop-blur-lg rounded-full border border-cyan-500/50 hover:border-cyan-400 hover:bg-cyan-500/20 transition-all duration-300 hover:scale-110"
            >
              <Phone size={24} className="text-cyan-400" />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2, repeat: Infinity, repeatType: 'reverse' }}
        >
          <ArrowDown size={32} className="text-cyan-400 animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
