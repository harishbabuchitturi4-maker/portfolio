import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}

export function Contact({ prefillSubject }) {
  const { ref, isVisible } = useScrollReveal();
  const { personal, contact } = PORTFOLIO_DATA;

  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [submitState, setSubmitState] = useState({ status: 'idle', message: '' });
  const [copiedField, setCopiedField] = useState(null);

  useEffect(() => {
    if (prefillSubject) {
      setValues((prev) => ({ ...prev, subject: prefillSubject }));
      setErrors((prev) => ({ ...prev, subject: undefined }));
    }
  }, [prefillSubject]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    const nextValues = { ...values, [name]: value };
    setValues(nextValues);

    if (touched[name]) {
      const nextErrors = validateForm(nextValues);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }

    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle', message: '' });
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
  };

  const handleCopy = async (text, label) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(label);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(values.subject.trim() || 'Portfolio Inquiry');
    const body = encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`
    );
    return `mailto:${personal.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    setTouched({ name: true, email: true, subject: true, message: true });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (!contact.endpoint || !contact.web3formsAccessKey) {
      setSubmitState({
        status: 'backend-required',
        message:
          'Backend form service is not configured yet, so this message was not transmitted automatically. Connect a real endpoint or send directly via your email app below.',
      });
      return;
    }

    setSubmitState({ status: 'submitting', message: '' });
    try {
      const response = await fetch(contact.endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: contact.web3formsAccessKey,
          from_name: `${personal.displayName} Portfolio`,
          name: values.name.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
        }),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) {
        throw new Error(result?.message || 'Submission request failed');
      }

      setValues(INITIAL_FORM);
      setTouched({});
      setErrors({});
      setSubmitState({
        status: 'success',
        message: 'Thank you. Your message has been sent successfully.',
      });
    } catch (error) {
      setSubmitState({
        status: 'error',
        message:
          error?.message && error.message !== 'Failed to fetch'
            ? `Unable to send message: ${error.message}`
            : 'Unable to send right now. Please try again or email directly using the button below.',
      });
    }
  };

  return (
    <section id="contact" className="section section--tinted">
      <div
        ref={ref}
        className={`container reveal ${isVisible ? 'is-visible' : ''}`}
      >
        <header className="section-header">
          <span className="section-eyebrow">07 / Contact</span>
          <h2 className="section-title">{contact.heading}</h2>
          <p className="section-subtitle">{contact.description}</p>
        </header>

        <div className="contact__grid">
          <div className="contact__channels">
            <div className="contact__card">
              <h3 className="contact__card-title">Direct Contact</h3>
              <ul className="contact__list">
                <li className="contact__item">
                  <div className="contact__item-main">
                    <span className="contact__icon" aria-hidden="true">
                      <Mail size={17} strokeWidth={2} />
                    </span>
                    <div className="contact__item-text">
                      <span className="contact__label">Email</span>
                      <a href={`mailto:${personal.email}`} className="contact__value">
                        {personal.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="contact__copy"
                    onClick={() => handleCopy(personal.email, 'email')}
                    aria-label="Copy email address"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check size={14} strokeWidth={2} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} strokeWidth={2} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </li>

                <li className="contact__item">
                  <div className="contact__item-main">
                    <span className="contact__icon" aria-hidden="true">
                      <Phone size={17} strokeWidth={2} />
                    </span>
                    <div className="contact__item-text">
                      <span className="contact__label">Phone</span>
                      <a href={personal.phoneHref} className="contact__value">
                        {personal.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="contact__copy"
                    onClick={() => handleCopy(personal.phone, 'phone')}
                    aria-label="Copy phone number"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check size={14} strokeWidth={2} />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={14} strokeWidth={2} />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </li>
              </ul>

              <div className="contact__socials">
                <a
                  href={personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <Github size={17} strokeWidth={2} />
                  <span>GitHub</span>
                  <ExternalLink size={14} strokeWidth={2} className="social-link__ext" />
                </a>

                <a
                  href={personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                >
                  <Linkedin size={17} strokeWidth={2} />
                  <span>LinkedIn</span>
                  <ExternalLink size={14} strokeWidth={2} className="social-link__ext" />
                </a>
              </div>
            </div>
          </div>

          <form className="contact__form" onSubmit={handleSubmit} noValidate>
            <div className="form-row form-row--two">
              <div className="form-field">
                <label htmlFor="contact-name" className="form-label">
                  Name <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Your full name"
                  value={values.name}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                />
                {errors.name && (
                  <p id="contact-name-error" className="form-error" role="alert">
                    {errors.name}
                  </p>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-email" className="form-label">
                  Email <span aria-hidden="true">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={values.email}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                />
                {errors.email && (
                  <p id="contact-email-error" className="form-error" role="alert">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div className="form-field">
              <label htmlFor="contact-subject" className="form-label">
                Subject <span aria-hidden="true">*</span>
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                placeholder="Opportunity, collaboration, or question"
                value={values.subject}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.subject)}
                aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                className={`form-input ${errors.subject ? 'form-input--error' : ''}`}
              />
              {errors.subject && (
                <p id="contact-subject-error" className="form-error" role="alert">
                  {errors.subject}
                </p>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="contact-message" className="form-label">
                Message <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={5}
                placeholder="Write your message here..."
                value={values.message}
                onChange={handleChange}
                onBlur={handleBlur}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className={`form-input form-textarea ${errors.message ? 'form-input--error' : ''}`}
              />
              {errors.message && (
                <p id="contact-message-error" className="form-error" role="alert">
                  {errors.message}
                </p>
              )}
            </div>

            {submitState.status === 'backend-required' && (
              <div className="form-notice form-notice--info" role="status">
                <AlertCircle size={18} strokeWidth={2} className="form-notice__icon" />
                <div className="form-notice__body">
                  <p className="form-notice__title">Backend Integration Required</p>
                  <p className="form-notice__text">{submitState.message}</p>
                  <a href={buildMailtoHref()} className="btn btn--secondary form-notice__btn">
                    <Mail size={15} strokeWidth={2} />
                    <span>Open Pre-filled Email</span>
                  </a>
                </div>
              </div>
            )}

            {submitState.status === 'success' && (
              <div className="form-notice form-notice--success" role="status">
                <CheckCircle2 size={18} strokeWidth={2} className="form-notice__icon" />
                <p className="form-notice__text">{submitState.message}</p>
              </div>
            )}

            {submitState.status === 'error' && (
              <div className="form-notice form-notice--error" role="alert">
                <AlertCircle size={18} strokeWidth={2} className="form-notice__icon" />
                <div className="form-notice__body">
                  <p className="form-notice__text">{submitState.message}</p>
                  <a href={buildMailtoHref()} className="btn btn--secondary form-notice__btn">
                    <Mail size={15} strokeWidth={2} />
                    <span>Open Pre-filled Email</span>
                  </a>
                </div>
              </div>
            )}

            <div className="contact__submit-row">
              <button
                type="submit"
                className="btn btn--primary"
                disabled={submitState.status === 'submitting'}
              >
                <Send size={16} strokeWidth={2} />
                <span>
                  {submitState.status === 'submitting' ? 'Sending...' : 'Send Message'}
                </span>
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
