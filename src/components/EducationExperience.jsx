import { BookOpen, Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './EducationExperience.css';

export function EducationExperience() {
  const { ref, isVisible } = useScrollReveal();
  const { education, experience, academicHighlights } = PORTFOLIO_DATA;

  return (
    <section id="education" className="section">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <div className="edu-exp__grid">
          {/* Section 6: Education */}
          <div className="edu-exp__column">
            <header className="section-header edu-exp__header">
              <span className="section-eyebrow">04 / Academic Background</span>
              <h2 className="section-title">Education</h2>
            </header>

            <ol className="timeline">
              {education.map((item) => (
                <li key={item.degree} className="timeline__item">
                  <span className="timeline__node" aria-hidden="true" />
                  <div className="timeline__card">
                    <div className="timeline__badge">
                      <GraduationCap size={14} strokeWidth={2} />
                      <span>{item.status}</span>
                    </div>
                    <h3 className="timeline__degree">{item.degree}</h3>
                    <p className="timeline__institution">{item.institution}</p>
                    <p className="timeline__location">
                      <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                      <span>Location: {item.location}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Section 7 & 8: Experience & Academic Highlights */}
          <div className="edu-exp__column edu-exp__stack">
            <article className="info-block" aria-labelledby="experience-heading">
              <header className="section-header edu-exp__header">
                <span className="section-eyebrow">05 / Career Status</span>
                <h2 id="experience-heading" className="section-title">
                  Experience
                </h2>
              </header>

              <div className="info-card">
                <div className="info-card__top">
                  <span className="info-card__icon" aria-hidden="true">
                    <Briefcase size={18} strokeWidth={2} />
                  </span>
                  <h3 className="info-card__title">{experience.headline}</h3>
                </div>
                <p className="info-card__text">{experience.description}</p>
              </div>
            </article>

            <article className="info-block" aria-labelledby="highlights-heading">
              <header className="section-header edu-exp__header">
                <span className="section-eyebrow">06 / Focus</span>
                <h2 id="highlights-heading" className="section-title">
                  Academic Highlights
                </h2>
              </header>

              <div className="info-card info-card--subtle">
                <div className="info-card__top">
                  <span className="info-card__icon" aria-hidden="true">
                    <BookOpen size={18} strokeWidth={2} />
                  </span>
                  <p className="info-card__statement">{academicHighlights.statement}</p>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
