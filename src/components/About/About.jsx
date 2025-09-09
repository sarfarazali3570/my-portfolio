import React from 'react';
import { Download, Github, Linkedin } from 'lucide-react';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

const About = () => {
  const isVisible = useIntersectionObserver();

  // Social Media URLs - Replace with your actual URLs
  const GITHUB_URL = 'https://github.com/sarfarazali3570'; // Replace with your GitHub profile URL
  const LINKEDIN_URL = 'https://www.linkedin.com/in/sarfaraz-ali-62094a257/'; // Replace with your LinkedIn profile URL
  
  // CV File Path - Replace with your actual CV file path
  const CV_FILE_PATH = '/assets/cv/Sarfaraz_Ali_CV.pdf'; // Replace with your actual CV file path

  const handleDownloadCV = () => {
    // Method 1: Direct download link (recommended)
    const link = document.createElement('a');
    link.href = CV_FILE_PATH;
    link.download = 'Sarfaraz_Ali_CV.pdf'; // The name for the downloaded file
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="about" data-section className="py-20 bg-black/20">
      <div className="container mx-auto px-6">
        <div className={`transition-all duration-1000 delay-200 ${isVisible.about ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="w-80 h-80 mx-auto rounded-full overflow-hidden border-4 border-cyan-400/30 shadow-2xl shadow-cyan-500/20">
                <img 
                  src="https://plus.unsplash.com/premium_photo-1739786995646-480d5cfd83dc?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" 
                  alt="Profile" 
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-cyan-400">Hello! I'm Sarfaraz Ali</h3>
              <p className="text-gray-300 text-lg leading-relaxed">
                I'm a passionate full-stack web developer with over 4 years of experience 
                creating digital solutions that make a difference. I specialize in modern 
                web technologies and love turning complex problems into simple, beautiful designs.
              </p>
              <p className="text-gray-300 text-lg leading-relaxed">
                When I'm not coding, you can find me exploring new technologies, 
                contributing to open source projects, or sharing knowledge with the developer community.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-6">
                <button 
                  onClick={handleDownloadCV}
                  className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 transform hover:scale-105"
                >
                  <Download size={20} />
                  Download CV
                </button>
                <div className="flex gap-4">
                  <a 
                    href={GITHUB_URL} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 bg-white/10 rounded-full hover:bg-cyan-500/20 transition-all duration-300 hover:scale-110"
                  >
                    <Github size={20} />
                  </a>
                  <a 
                    href={LINKEDIN_URL} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 bg-white/10 rounded-full hover:bg-cyan-500/20 transition-all duration-300 hover:scale-110"
                  >
                    <Linkedin size={20} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;