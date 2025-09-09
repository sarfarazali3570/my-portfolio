import React from 'react';
import { Zap, CheckCircle } from 'lucide-react';
import { experiences } from '../../data/experience';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

const Experience = () => {
  const isVisible = useIntersectionObserver();

  return (
    <section id="experience" data-section className="py-20">
      <div className="container mx-auto px-6">
        <div className={`transition-all duration-1000 delay-500 ${isVisible.experience ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Experience & Education
          </h2>
          
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-500 to-purple-500"></div>
            
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div 
                  key={exp.id}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-cyan-400/50 transition-all duration-300">
                      <div className="flex items-center gap-2 mb-2">
                        {exp.type === 'work' ? <Zap className="text-cyan-400" size={20} /> : <CheckCircle className="text-purple-400" size={20} />}
                        <span className="text-sm text-gray-400">{exp.period}</span>
                      </div>
                      <h3 className="text-xl font-semibold mb-2 text-cyan-400">{exp.title}</h3>
                      <h4 className="text-lg text-purple-400 mb-3">{exp.company}</h4>
                      <p className="text-gray-300">{exp.description}</p>
                    </div>
                  </div>
                  
                  {/* Timeline dot */}
                  <div className="w-4 h-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full border-4 border-gray-900 z-10"></div>
                  
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;