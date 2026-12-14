import { Cpu, GraduationCap, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './About.css';

const HIGHLIGHT_ICONS = [GraduationCap, Cpu, Sparkles];

export function About() {
  const { ref, isVisible } = useScrollReveal();
  const { about } = PORTFOLIO_DATA;

  return (
    <section id="about" className="section section--tinted">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <header className="section-header">
          <span className="section-eyebrow">01 / Profile</span>
          <h2 className="section-title">About Me</h2>
        </header>

        <div className="about__grid">
          <div className="about__story">
            {about.paragraphs.map((paragraph, index) => (
              <p key={index} className="about__paragraph">
                {paragraph}
              </p>
            ))}
          </div>

          <ul className="about__highlights" aria-label="Key highlights">
            {about.highlights.map((item, index) => {
              const Icon = HIGHLIGHT_ICONS[index] || Sparkles;
              return (
                <li key={item.title} className="about__highlight-item">
                  <div className="about__highlight-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="about__highlight-title">{item.title}</h3>
                    <p className="about__highlight-detail">{item.detail}</p>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
