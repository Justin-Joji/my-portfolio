import { experience } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

export default function Experience() {
  const ref = useReveal();

  return (
    <section className="section" id="experience" ref={ref}>
      <div className="wrap">
        <div className="eyebrow reveal">Career</div>
        <h2 className="section-title reveal">Experience</h2>

        {experience.map((job) => (
          <div className="log-entry reveal" key={job.role}>
            <div className="log-date mono">{job.date}</div>
            <div>
              <div className="log-role">{job.role}</div>
              <div className="log-company">{job.company}</div>
              <ul className="log-detail">
                {job.points.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
