import { Code2, Compass, Layout } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Skills.css';

const CATEGORY_ICONS = {
  Programming: Code2,
  Frontend: Layout,
};

export function Skills() {
  const { ref, isVisible } = useScrollReveal();
  const { skills } = PORTFOLIO_DATA;

  return (
    <section id="skills" className="section">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <header className="section-header">
          <span className="section-eyebrow">02 / Capabilities</span>
          <h2 className="section-title">Technical Skills</h2>
          <p className="section-subtitle">
            Core programming and web fundamentals I work with today, alongside emerging areas I am actively learning.
          </p>
        </header>

        <div className="skills__layout">
          <div className="skills__core">
            {skills.coreCategories.map((group) => {
              const Icon = CATEGORY_ICONS[group.category] || Code2;
              return (
                <div key={group.category} className="skill-panel">
                  <div className="skill-panel__header">
                    <span className="skill-panel__icon" aria-hidden="true">
                      <Icon size={18} strokeWidth={2} />
                    </span>
                    <h3 className="skill-panel__title">{group.category}</h3>
                  </div>

                  <ul className="skill-panel__list">
                    {group.items.map((skill) => (
                      <li key={skill} className="skill-chip">
                        <span className="skill-chip__dot" aria-hidden="true" />
                        <span>{skill}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>

          <aside className="skills__exploring" aria-labelledby="exploring-heading">
            <div className="skill-panel__header">
              <span className="skill-panel__icon skill-panel__icon--accent" aria-hidden="true">
                <Compass size={18} strokeWidth={2} />
              </span>
              <div>
                <span className="skills__exploring-label">Learning Track</span>
                <h3 id="exploring-heading" className="skill-panel__title">
                  Currently Exploring
                </h3>
              </div>
            </div>

            <p className="skills__exploring-desc">
              Building academic and project-based foundations in modern intelligent systems and full-stack software engineering.
            </p>

            <ul className="skills__exploring-list">
              {skills.exploring.map((topic) => (
                <li key={topic} className="exploring-item">
                  <span className="exploring-item__marker" aria-hidden="true" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
