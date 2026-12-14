import { useState } from 'react';
import { ArrowRight, Download, MapPin, User } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import './Hero.css';

export function Hero({ onOpenResumeModal }) {
  const [imageError, setImageError] = useState(false);
  const { personal, hero } = PORTFOLIO_DATA;

  const handleResumeClick = () => {
    if (personal.resumePdfUrl) {
      window.open(personal.resumePdfUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    onOpenResumeModal();
  };

  return (
    <section id="home" className="hero">
      <div className="hero__backdrop" aria-hidden="true" />
      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__greeting">{hero.greeting}</p>
          <h1 className="hero__name">{personal.fullName}</h1>
          <p className="hero__role">
            <span>{personal.title}</span>
            <span className="hero__role-sep" aria-hidden="true">
              |
            </span>
            <span>CSE STUDENT</span>
          </p>

          <p className="hero__intro">{hero.intro}</p>

          <div className="hero__actions">
            <a href="#projects" className="btn btn--primary">
              <span>View My Projects</span>
              <ArrowRight size={17} strokeWidth={2} />
            </a>

            <button
              type="button"
              className="btn btn--secondary"
              onClick={handleResumeClick}
            >
              <Download size={17} strokeWidth={2} />
              <span>Download Resume</span>
            </button>
          </div>

          <div className="hero__meta">
            <span className="hero__meta-item">
              <MapPin size={15} strokeWidth={2} />
              <span>{personal.location}</span>
            </span>
            <span className="hero__meta-divider" aria-hidden="true" />
            <span className="hero__meta-item">
              <span>{personal.college}</span>
            </span>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__frame">
            <div className="hero__photo-stage">
              <div className="hero__frame-accent" aria-hidden="true" />
              <div className="hero__photo-wrap">
                {!imageError ? (
                  <img
                    src={personal.profilePhotoUrl}
                    alt="Portrait of Chitturi Harish Babu"
                    className="hero__photo"
                    referrerPolicy="no-referrer"
                    loading="eager"
                    decoding="async"
                    onError={() => setImageError(true)}
                  />
                ) : (
                  <div className="hero__photo-fallback" role="img" aria-label="Profile image unavailable">
                    <User size={44} strokeWidth={1.5} />
                    <p className="hero__photo-fallback-title">Profile Photo Unavailable</p>
                    <p className="hero__photo-fallback-note">
                      Unable to load image directly from Google Drive. Place a local photo in{' '}
                      <code>src/assets/</code> to display offline.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="hero__caption">
              <span className="hero__status-dot" aria-hidden="true" />
              <span>
                {personal.educationShort} · {personal.academicYear}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
