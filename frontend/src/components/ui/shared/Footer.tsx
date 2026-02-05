import { Github, Linkedin, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="space-y-4">
            <h3 className="text-xl font-bold">Portfolio</h3>
            <p className="text-gray-400 leading-relaxed">
              Crafting digital experiences with passion and precision.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-400 hover:text-green-400 transition-colors">Home</a></li>
              <li><Link to="/projects" className="text-gray-400 hover:text-green-400 transition-colors">Projects</Link></li>
              <li><a href="/contact" className="text-gray-400 hover:text-green-400 transition-colors">Contact</a></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold">Skills</h3>
            <ul className="space-y-2">
              <li><span className="text-gray-400">DevOps</span></li>
              <li><span className="text-gray-400">Cloud Engineering</span></li>
              <li><span className="text-gray-400">Web Development</span></li>
            </ul>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold">Connect</h3>
            <div className="flex space-x-4">
              <a href="https://github.com/TDMwangi" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-green-400 transition-colors"><Github size={24} /></a>
              <a href="https://www.linkedin.com/in/tdmwangi/" target="_blank" rel="noreferrer" className="text-gray-400 hover:text-green-400 transition-colors"><Linkedin size={24} /></a>
              <Link to="/contact" className="text-gray-400 hover:text-green-400 transition-colors"><Mail size={24} /></Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400">© {currentYear} Portfolio. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="#" className="text-gray-400 hover:text-green-400 text-sm">Privacy Policy</a>
              <a href="#" className="text-gray-400 hover:text-green-400 text-sm">Terms of Service</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
