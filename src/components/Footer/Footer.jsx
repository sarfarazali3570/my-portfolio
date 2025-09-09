import React from 'react';
import { Github, Instagram, Linkedin, Mail } from 'lucide-react';

const Footer = () => {

  const GITHUB_URL = 'https://github.com/sarfarazali3570'; // Replace with your GitHub profile URL
  const LINKEDIN_URL = 'https://www.linkedin.com/in/sarfaraz-ali-62094a257/'; // Replace with your LinkedIn profile URL\
  const INSTAGRAM_URL = 'https://www.instagram.com/black_bear_style/';

  return (
    <footer className="py-12 bg-black/40 border-t border-white/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-center md:text-left mb-6 md:mb-0">
            <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
              BlackBearStyle
            </div>
            <p className="text-gray-400">© 2025 All rights reserved.</p>
          </div>
          
          <div className="flex gap-6">
            <a href={GITHUB_URL} target="_blank"  rel="noopener noreferrer" className="p-3 bg-white/10 rounded-full hover:bg-cyan-500/20 transition-all duration-300 hover:scale-110">
              <Github size={20} />
            </a>
            <a href={LINKEDIN_URL} target="_blank"  rel="noopener noreferrer" className="p-3 bg-white/10 rounded-full hover:bg-cyan-500/20 transition-all duration-300 hover:scale-110">
              <Linkedin size={20} />
            </a>
            <a href={INSTAGRAM_URL} target="_blank"  rel="noopener noreferrer" className="p-3 bg-white/10 rounded-full hover:bg-cyan-500/20 transition-all duration-300 hover:scale-110">
              <Instagram size={20} />
            </a>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-gray-400">
            Design & Develope with modern web technologies
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;