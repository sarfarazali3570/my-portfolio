import React from 'react';
import { projects } from '../../data/projects';
import { useIntersectionObserver } from '../../hooks/useIntersectionObserver';
import ProjectCard from './ProjectCard';

const Projects = () => {
  const isVisible = useIntersectionObserver();

  return (
    <section id="projects" data-section className="py-20 bg-black/20">
      <div className="container mx-auto px-6">
        <div className={`transition-all duration-1000 delay-400 ${isVisible.projects ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl font-bold text-center mb-16 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            Featured Projects
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <ProjectCard 
                key={project.id} 
                project={project} 
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;