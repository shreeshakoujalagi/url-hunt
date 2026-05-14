import React from 'react';
import { Shield, Globe, Mail, MessageSquare } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-cyber-neonBlue/20 bg-cyber-darker py-8 mt-auto relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center gap-2 mb-4 md:mb-0">
            <Shield className="text-cyber-neonBlue" size={24} />
            <span className="text-xl font-bold font-mono tracking-wider text-white">
              URL <span className="text-cyber-neonBlue">HUNT</span>
            </span>
          </div>
          
          <div className="text-gray-400 text-sm text-center md:text-left mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} URL HUNT. All rights reserved. <br />
            <span className="text-xs text-cyber-neonBlue/70">AI-Powered Cybersecurity Showcase Project</span>
          </div>
          
          <div className="flex space-x-4">
            <a href="#" className="text-gray-400 hover:text-cyber-neonBlue transition-colors duration-300">
              <Globe size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-cyber-neonBlue transition-colors duration-300">
              <MessageSquare size={20} />
            </a>
            <a href="#" className="text-gray-400 hover:text-cyber-neonBlue transition-colors duration-300">
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
