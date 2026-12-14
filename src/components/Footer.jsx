import { Github, Linkedin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import './Footer.css';

export function Footer() {
  const { personal, footer } = PORTFOLIO_DATA;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__identity">
          <div className="footer__title-row">
            <span className="footer__name">{personal.fullName}</span>
            <span className="footer__role">{personal.title}</span>
          </div>
          <p className="footer__tagline">{footer.tagline}</p>
        </div>

        <div className="footer__right">
          <div className="footer__links">
            <a
              href={personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link"
              aria-label="GitHub profile"
            >
              <Github size={17} strokeWidth={2} />
              <span>GitHub</span>
            </a>
            <a
              href={personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="footer__link"
              aria-label="LinkedIn profile"
            >
              <Linkedin size={17} strokeWidth={2} />
              <span>LinkedIn</span>
            </a>
          </div>
          <p className="footer__copyright">
            © {currentYear} {personal.displayName}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
