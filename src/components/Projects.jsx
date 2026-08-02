import { projects } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";
import { useState, useRef } from "react";

function ProjectCard({ project, isActive }) {
  function handleMouseMove(e) {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  }

  return (
    <div className={`project reveal ${isActive ? 'active' : ''}`} onMouseMove={handleMouseMove}>
      <div className="project-name">{project.name}</div>
      <div className="project-desc">{project.description}</div>
      <div className="project-tags">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const ref = useReveal();
  const [activeIndex, setActiveIndex] = useState(0);
  const gridRef = useRef(null);

  const handleScroll = () => {
    if (!gridRef.current || gridRef.current.children.length === 0) return;
    const container = gridRef.current;
    
    const containerCenter = container.scrollLeft + container.clientWidth / 2;
    let closestIndex = 0;
    let minDistance = Infinity;
    
    Array.from(container.children).forEach((child, index) => {
      const childCenter = child.offsetLeft + child.offsetWidth / 2;
      const distance = Math.abs(childCenter - containerCenter);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = index;
      }
    });
    
    setActiveIndex(closestIndex);
  };

  const scrollTo = (index) => {
    if (!gridRef.current || !gridRef.current.children[index]) return;
    gridRef.current.children[index].scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center"
    });
  };

  return (
    <section className="section" id="projects" ref={ref}>
      <div className="wrap">
        <div className="eyebrow reveal">Selected work</div>
        <h2 className="section-title reveal">Projects</h2>
        
        <div className="project-carousel-container">
          <div 
            className="project-grid reveal-group" 
            ref={gridRef}
            onScroll={handleScroll}
          >
            {projects.map((project, index) => (
              <ProjectCard 
                project={project} 
                key={project.name} 
                isActive={index === activeIndex} 
              />
            ))}
          </div>
          
          <div className="project-dots">
            {projects.map((_, index) => (
              <button 
                key={index}
                className={`project-dot ${index === activeIndex ? 'active' : ''}`}
                onClick={() => scrollTo(index)}
                aria-label={`Go to project ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
