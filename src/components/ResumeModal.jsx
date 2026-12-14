import { useEffect } from 'react';
import { FileWarning, Mail, X } from 'lucide-react';
import './ResumeModal.css';

export function ResumeModal({ isOpen, onClose, onRequestResume }) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-card">
        <div className="modal-card__header">
          <div className="modal-card__icon" aria-hidden="true">
            <FileWarning size={20} strokeWidth={2} />
          </div>
          <button
            type="button"
            className="modal-card__close"
            aria-label="Close resume notice"
            onClick={onClose}
          >
            <X size={18} strokeWidth={2} />
          </button>
        </div>

        <h3 id="resume-modal-title" className="modal-card__title">
          Resume PDF Not Connected Yet
        </h3>

        <p className="modal-card__body">
          The Google Drive link currently supplied for the resume resolves to a PNG portrait
          image rather than a downloadable PDF document, so a direct download has been disabled
          to avoid serving the wrong file.
        </p>

        <div className="modal-card__note">
          <strong>For portfolio owner:</strong> Place your PDF at <code>public/resume.pdf</code>{' '}
          or set <code>VITE_RESUME_URL</code> to a verified PDF link.
        </div>

        <div className="modal-card__actions">
          <button type="button" className="btn btn--primary" onClick={onRequestResume}>
            <Mail size={16} strokeWidth={2} />
            <span>Request Resume via Contact</span>
          </button>
          <button type="button" className="btn btn--secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
