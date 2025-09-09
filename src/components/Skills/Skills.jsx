import React from 'react';
import { skills } from '../../data/skills';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';

const Skills = () => {
  const isVisible = useIntersectionObserver();

  return (
    <section id="skills" data-section className="py-20">
      <div className="container mx-auto px-6">
        <div className={`transition-all duration-1000 delay-300 ${isVisible.skills ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Skills & Technologies
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {skills.map((skill, index) => (
              <div 
                key={skill.name}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-cyan-400/50 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-cyan-500/10"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="text-3xl mb-4">{skill.icon}</div>
                <h3 className="text-xl font-semibold mb-3 text-cyan-400">{skill.name}</h3>
                <div className="w-full bg-gray-700 rounded-full h-2 mb-2">
                  <div 
                    className="bg-gradient-to-r from-cyan-500 to-purple-500 h-2 rounded-full transition-all duration-1000"
                    style={{ width: isVisible.skills ? `${skill.level}%` : '0%' }}
                  ></div>
                </div>
                <div className="text-sm text-gray-400">{skill.level}%</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;