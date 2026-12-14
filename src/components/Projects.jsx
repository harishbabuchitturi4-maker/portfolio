import { ArrowUpRight, ExternalLink, Github, Route } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Projects.css';

function RouteSchematicVisual() {
  return (
    <div className="project-card__visual" aria-hidden="true">
      <div className="project-card__visual-label">
        <Route size={14} strokeWidth={2} />
        <span>Route Organization Concept</span>
      </div>
      <svg
        viewBox="0 0 420 260"
        className="project-card__svg"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle technical grid */}
        <path
          d="M0 52H420M0 104H420M0 156H420M0 208H420M70 0V260M140 0V260M210 0V260M280 0V260M350 0V260"
          stroke="#E2E8F0"
          strokeWidth="1"
        />

        {/* Secondary unvisited paths */}
        <path
          d="M64 196L138 148L204 186L278 134L356 172"
          stroke="#CBD5E1"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />

        {/* Primary planned route */}
        <path
          d="M64 196L118 96L210 68L298 106L356 64"
          stroke="#2563EB"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Route Direction Chevron */}
        <path
          d="M161 78L170 80L164 87"
          stroke="#2563EB"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M251 82L259 89L249 92"
          stroke="#2563EB"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Depot / Start Node */}
        <circle cx="64" cy="196" r="11" fill="#EFF6FF" stroke="#2563EB" strokeWidth="2" />
        <circle cx="64" cy="196" r="4" fill="#2563EB" />

        {/* Collection Waypoints */}
        <circle cx="118" cy="96" r="7" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
        <circle cx="210" cy="68" r="7" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
        <circle cx="298" cy="106" r="7" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />

        {/* Secondary Nodes */}
        <circle cx="138" cy="148" r="4.5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
        <circle cx="204" cy="186" r="4.5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
        <circle cx="278" cy="134" r="4.5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />
        <circle cx="356" cy="172" r="4.5" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.5" />

        {/* End Node */}
        <rect x="347" y="55" width="18" height="18" rx="4" fill="#0B0F19" />
        <circle cx="356" cy="64" r="3.5" fill="#2563EB" />
      </svg>
    </div>
  );
}

export function Projects() {
  const { ref, isVisible } = useScrollReveal();
  const { projects } = PORTFOLIO_DATA;

  return (
    <section id="projects" className="section section--tinted">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <header className="section-header">
          <span className="section-eyebrow">03 / Selected Work</span>
          <h2 className="section-title">Featured Projects</h2>
        </header>

        <div className="projects__list">
          {projects.map((project) => (
            <article key={project.id} className="project-card">
              <RouteSchematicVisual />

              <div className="project-card__body">
                <div className="project-card__meta">
                  <span className="project-card__badge">Featured Project</span>
                </div>

                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__description">{project.description}</p>

                {project.technologies.length > 0 && (
                  <ul className="project-card__tags" aria-label="Technologies used">
                    {project.technologies.map((tech) => (
                      <li key={tech} className="project-card__tag">
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}

                <div className="project-card__actions">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--secondary"
                    >
                      <Github size={16} strokeWidth={2} />
                      <span>GitHub</span>
                    </a>
                  )}

                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn--primary"
                    >
                      <ExternalLink size={16} strokeWidth={2} />
                      <span>Live Demo</span>
                    </a>
                  )}

                  <a href="#contact" className="project-card__inquiry">
                    <span>Inquire about this project</span>
                    <ArrowUpRight size={16} strokeWidth={2} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
