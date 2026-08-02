import { useRef } from "react";
import { profile } from "../data/portfolioData";
import { FaGithub, FaLinkedin, FaDownload } from "react-icons/fa";

export default function Hero() {
  const [before, accent, after] = splitHeadline(profile.headline, profile.headlineAccent);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    
    let clientX = e.clientX;
    let clientY = e.clientY;
    
    if (clientX === undefined && e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    }
    
    if (clientX === undefined || clientY === undefined) return;

    const x = clientX - rect.left;
    const y = clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10;
    const rotateY = ((x - centerX) / centerX) * 10;
    
    if (isNaN(rotateX) || isNaN(rotateY) || !isFinite(rotateX) || !isFinite(rotateY)) return;

    const mouseX = (x / rect.width) * 100;
    const mouseY = (y / rect.height) * 100;

    cardRef.current.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    cardRef.current.style.setProperty("--mouse-x", mouseX);
    cardRef.current.style.setProperty("--mouse-y", mouseY);
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)";
    cardRef.current.style.setProperty("--mouse-x", 50);
    cardRef.current.style.setProperty("--mouse-y", 50);
  };

  return (
    <header className="hero wrap">
      <div>
        <div className="status fade-in-up">
          <div className="dot"></div>
          Available for opportunities
        </div>
        <h1 className="fade-in-up delay-1">
          {before}
          <span className="accent">{accent}</span>
          {after}
        </h1>
        <p className="role fade-in-up delay-2">{profile.summary}</p>
        
        <div className="hero-stats fade-in-up delay-3">
          {profile.stats?.map((stat, index) => (
            <div key={index} className="stat-item">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="hero-actions fade-in-up delay-3">
          <a className="btn primary" href="#projects">View projects</a>
          <a className="btn ghost" href="/JustinJoji_resume.pdf" download>
            <FaDownload /> Resume
          </a>
        </div>
      </div>

      <div className="fade-in-up delay-1">
        <div 
          className="profile-card glass" 
          ref={cardRef} 
          onMouseMove={handleMouseMove} 
          onMouseLeave={handleMouseLeave}
          onTouchMove={handleMouseMove}
          onTouchEnd={handleMouseLeave}
        >
        <div className="profile-avatar">
          {profile.avatarSrc ? (
            <img src={profile.avatarSrc} alt={profile.name} />
          ) : (
            "Photo"
          )}
        </div>
        <div className="profile-name">{profile.name}</div>
        <div className="profile-title">{profile.title}</div>
        <div className="social-links">
          <a href={profile.github} target="_blank" rel="noreferrer" className="social-link" aria-label="GitHub">
            <FaGithub size={18} />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" className="social-link" aria-label="LinkedIn">
            <FaLinkedin size={18} />
          </a>
        </div>
        </div>
      </div>
    </header>
  );
}

// Splits the headline string around the accent word/phrase so it can be wrapped in <span>
function splitHeadline(headline, accent) {
  const idx = headline.indexOf(accent);
  if (idx === -1) return [headline, "", ""];
  return [
    headline.slice(0, idx),
    accent,
    headline.slice(idx + accent.length),
  ];
}
