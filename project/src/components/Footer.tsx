import { Github, Linkedin, Mail, Heart } from 'lucide-react';
import { siteConfig } from '../config/site';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gray-900 border-t border-white/10 py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-4">
              Dinesh A
            </h3>
            <p className="text-gray-400">
              MCA Student | MERN Stack Developer | AI Researcher
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="#about" className="block text-gray-400 hover:text-cyan-400 transition-colors duration-300">
                About
              </a>
              <a href="#projects" className="block text-gray-400 hover:text-cyan-400 transition-colors duration-300">
                Projects
              </a>
              <a href="#contact" className="block text-gray-400 hover:text-cyan-400 transition-colors duration-300">
                Contact
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Connect</h4>
            <div className="flex gap-4">
              <a
                href={`https://github.com/${siteConfig.githubUsername}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 rounded-lg hover:bg-cyan-500/20 hover:scale-110 transition-all duration-300"
              >
                <Github className="text-cyan-400" size={20} />
              </a>
              <a
                href="https://linkedin.com/in/dinesh-a-503221313"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 rounded-lg hover:bg-purple-500/20 hover:scale-110 transition-all duration-300"
              >
                <Linkedin className="text-purple-400" size={20} />
              </a>
              <a
                href="mailto:dineshk11239@gmail.com"
                className="p-3 bg-white/10 rounded-lg hover:bg-pink-500/20 hover:scale-110 transition-all duration-300"
              >
                <Mail className="text-pink-400" size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center gap-2">
            Made with <Heart className="text-red-500 fill-current" size={16} /> by Dinesh A
          </p>
          <p className="text-gray-500 text-sm mt-2">&copy; {currentYear} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
