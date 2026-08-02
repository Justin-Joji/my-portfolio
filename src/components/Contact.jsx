import { profile } from "../data/portfolioData";
import { useReveal } from "../hooks/useReveal";

export default function Contact() {
  const ref = useReveal();

  return (
    <footer id="contact" ref={ref}>
      <div className="wrap">
        <div className="eyebrow reveal">Contact</div>
        <h2 className="reveal">Let's talk.</h2>
        <p className="reveal">
          Open to data analyst and AI development opportunities, or a
          conversation about data-driven products.
        </p>
        <div className="contact-links reveal">
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
          <a href={`tel:${profile.phone}`}>{profile.phone}</a>
          <a href={profile.linkedin}>LinkedIn</a>
          <a href={profile.github}>GitHub</a>
        </div>
        <div className="copyright">
          © {new Date().getFullYear()} {profile.name}. Based in {profile.location}.
        </div>
      </div>
    </footer>
  );
}
