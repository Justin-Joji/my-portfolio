import { useEffect, useRef, useState } from "react";

export default function Background() {
  const spotlightRef = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let currentX = window.innerWidth / 2;
    let currentY = window.innerHeight / 2;
    let rafId;

    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) setIsVisible(true);
    };

    const onMouseLeave = () => {
      setIsVisible(false);
    };

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const animate = () => {
      currentX += (mouseX - currentX) * 0.1;
      currentY += (mouseY - currentY) * 0.1;

      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate(${currentX}px, ${currentY}px) translate(-50%, -50%)`;
      }
      
      rafId = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseleave", onMouseLeave);
    
    rafId = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [isVisible]);

  return (
    <div className="bg-wrapper">
      <div className="bg-grid-perspective"></div>
      
      <div className="parallax-layer layer-slow">
        <div className="bg-blob blob-1"></div>
        <div className="bg-blob blob-4"></div>
      </div>
      
      <div className="parallax-layer layer-medium">
        <div className="bg-blob blob-2"></div>
      </div>
      
      <div className="parallax-layer layer-fast">
        <div className="bg-blob blob-3"></div>
      </div>
      
      <div className="bg-scroll-layer">
        <div className="section-glow glow-hero"></div>
        <div className="section-glow glow-about"></div>
        <div className="section-glow glow-projects"></div>
        <div className="section-glow glow-contact"></div>
      </div>
      
      <div 
        ref={spotlightRef} 
        className={`bg-spotlight-interactive ${isVisible ? 'visible' : ''}`}
      ></div>
    </div>
  );
}
