import { education, certifications } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

export default function Education() {
  const ref = useReveal();

  return (
    <section className="section" id="education" ref={ref}>
      <div className="wrap">
        <div className="eyebrow reveal">Background</div>
        <h2 className="section-title reveal">Education &amp; Certifications</h2>
        <div className="edu-cert-grid">
          <div className="reveal">
            <div className="edu-item">
              <div className="edu-degree">{education.degree}</div>
              <div className="edu-school">{education.school}</div>
              <div className="edu-date">{education.date}</div>
            </div>
          </div>
          <div className="reveal">
            {certifications.map((cert) => (
              <div className="cert-item" key={cert.name}>
                <span className="cert-name">{cert.name}</span>
                <span className="cert-date mono">{cert.date}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
