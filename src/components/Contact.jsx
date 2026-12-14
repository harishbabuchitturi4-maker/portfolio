import { useEffect, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  RotateCcw,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './Contact.css';

const INQUIRY_TOPICS = [
  { id: 'internship', label: 'Internship / Opportunity', defaultSubject: 'Internship / Entry-Level Opportunity' },
  { id: 'collaboration', label: 'Project Collaboration', defaultSubject: 'Project Collaboration Inquiry' },
  { id: 'aiml', label: 'AI / ML Discussion', defaultSubject: 'AI & Machine Learning Discussion' },
  { id: 'general', label: 'General Inquiry', defaultSubject: '' },
];

const REPLY_METHODS = ['Email', 'Phone', 'LinkedIn'];

const MAX_MESSAGE_LENGTH = 1000;

const INITIAL_FORM = {
  topic: 'general',
  preferredReply: 'Email',
  name: '',
  email: '',
  subject: '',
  message: '',
  botcheck: false,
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
  const [submitState, setSubmitState] = useState({
    status: 'idle',
    message: '',
    receipt: null,
  });
  const [copiedField, setCopiedField] = useState(null);

  useEffect(() => {
    if (prefillSubject) {
      setValues((prev) => ({ ...prev, subject: prefillSubject }));
      setErrors((prev) => ({ ...prev, subject: undefined }));
      setSubmitState({ status: 'idle', message: '', receipt: null });
    }
  }, [prefillSubject]);

  const isDirty = Boolean(
    values.name || values.email || values.subject || values.message
  );

  const isFieldValid = (fieldName) =>
    Boolean(touched[fieldName] && !errors[fieldName] && String(values[fieldName]).trim());

  const handleTopicSelect = (topicObj) => {
    const presetSubjects = INQUIRY_TOPICS.map((t) => t.defaultSubject).filter(Boolean);
    const shouldAutofillSubject =
      !values.subject.trim() || presetSubjects.includes(values.subject.trim());

    setValues((prev) => ({
      ...prev,
      topic: topicObj.id,
      subject:
        shouldAutofillSubject && topicObj.defaultSubject
          ? topicObj.defaultSubject
          : prev.subject,
    }));

    if (shouldAutofillSubject && topicObj.defaultSubject) {
      setErrors((prev) => ({ ...prev, subject: undefined }));
    }
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;
    const nextValues = { ...values, [name]: nextValue };
    setValues(nextValues);

    if (touched[name]) {
      const nextErrors = validateForm(nextValues);
      setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
    }

    if (submitState.status !== 'idle') {
      setSubmitState({ status: 'idle', message: '', receipt: null });
    }
  };

  const handleBlur = (event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const nextErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
  };

  const handleResetForm = () => {
    setValues(INITIAL_FORM);
    setErrors({});
    setTouched({});
    setSubmitState({ status: 'idle', message: '', receipt: null });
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
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\nPreferred Reply: ${values.preferredReply}\n\n${values.message.trim()}`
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

    if (values.botcheck) {
      return;
    }

    if (!contact.endpoint || !contact.web3formsAccessKey) {
      setSubmitState({
        status: 'backend-required',
        message:
          'Backend form service is not configured yet, so this message was not transmitted automatically. Connect a real endpoint or send directly via your email app below.',
        receipt: null,
      });
      return;
    }

    const selectedTopicLabel =
      INQUIRY_TOPICS.find((t) => t.id === values.topic)?.label || 'General Inquiry';

    setSubmitState({ status: 'submitting', message: '', receipt: null });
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
          subject: `[${selectedTopicLabel}] ${values.subject.trim()}`,
          inquiry_type: selectedTopicLabel,
          preferred_reply: values.preferredReply,
          message: values.message.trim(),
          botcheck: values.botcheck,
        }),
      });

      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.success) {
        throw new Error(result?.message || 'Submission request failed');
      }

      const receipt = {
        name: values.name.trim(),
        email: values.email.trim(),
        subject: values.subject.trim(),
        topic: selectedTopicLabel,
        preferredReply: values.preferredReply,
        sentAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setValues(INITIAL_FORM);
      setTouched({});
      setErrors({});
      setSubmitState({
        status: 'success',
        message: 'Thank you. Your message has been sent successfully.',
        receipt,
      });
    } catch (error) {
      setSubmitState({
        status: 'error',
        message:
          error?.message && error.message !== 'Failed to fetch'
            ? `Unable to send message: ${error.message}`
            : 'Unable to send right now. Please try again or email directly using the button below.',
        receipt: null,
      });
    }
  };

  const messageLength = values.message.length;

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
          <aside className="contact__channels">
            <div className="contact__card">
              <div className="contact__availability">
                <span className="contact__availability-dot" aria-hidden="true" />
                <span>Open to internships, AI/ML projects &amp; collaborations</span>
              </div>

              <h3 className="contact__card-title">Direct Channels</h3>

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

                <li className="contact__item">
                  <div className="contact__item-main">
                    <span className="contact__icon" aria-hidden="true">
                      <MapPin size={17} strokeWidth={2} />
                    </span>
                    <div className="contact__item-text">
                      <span className="contact__label">Location</span>
                      <span className="contact__value">{personal.location}</span>
                    </div>
                  </div>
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
          </aside>

          <div className="contact__form-shell">
            {submitState.status === 'success' && submitState.receipt ? (
              <div className="contact__receipt" role="status" aria-live="polite">
                <div className="contact__receipt-badge">
                  <CheckCircle2 size={22} strokeWidth={2} />
                </div>
                <h3 className="contact__receipt-title">Message Sent Successfully</h3>
                <p className="contact__receipt-subtitle">{submitState.message}</p>

                <dl className="contact__receipt-meta">
                  <div>
                    <dt>From</dt>
                    <dd>
                      {submitState.receipt.name} ({submitState.receipt.email})
                    </dd>
                  </div>
                  <div>
                    <dt>Category</dt>
                    <dd>{submitState.receipt.topic}</dd>
                  </div>
                  <div>
                    <dt>Subject</dt>
                    <dd>{submitState.receipt.subject}</dd>
                  </div>
                  <div>
                    <dt>Preferred Reply</dt>
                    <dd>
                      {submitState.receipt.preferredReply} · Sent at {submitState.receipt.sentAt}
                    </dd>
                  </div>
                </dl>

                <button
                  type="button"
                  className="btn btn--secondary"
                  onClick={handleResetForm}
                >
                  <RotateCcw size={15} strokeWidth={2} />
                  <span>Send Another Message</span>
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit} noValidate>
                <div className="contact__form-top">
                  <div>
                    <h3 className="contact__form-title">Send a Direct Message</h3>
                    <p className="contact__form-hint">
                      Select an inquiry topic and fill out the details below.
                    </p>
                  </div>
                  {isDirty && (
                    <button
                      type="button"
                      className="contact__clear-btn"
                      onClick={handleResetForm}
                    >
                      <RotateCcw size={13} strokeWidth={2} />
                      <span>Clear</span>
                    </button>
                  )}
                </div>

                {/* Inquiry Topic Quick-Selector */}
                <div className="form-field">
                  <span className="form-label" id="inquiry-topic-label">
                    Inquiry Type
                  </span>
                  <div
                    className="topic-chips"
                    role="group"
                    aria-labelledby="inquiry-topic-label"
                  >
                    {INQUIRY_TOPICS.map((topic) => {
                      const active = values.topic === topic.id;
                      return (
                        <button
                          key={topic.id}
                          type="button"
                          className={`topic-chip ${active ? 'topic-chip--active' : ''}`}
                          aria-pressed={active}
                          onClick={() => handleTopicSelect(topic)}
                        >
                          {topic.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="form-row form-row--two">
                  <div className="form-field">
                    <div className="form-label-row">
                      <label htmlFor="contact-name" className="form-label">
                        Name <span aria-hidden="true">*</span>
                      </label>
                      {isFieldValid('name') && (
                        <span className="form-valid-tag">
                          <Check size={12} strokeWidth={2.5} /> Valid
                        </span>
                      )}
                    </div>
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
                      className={`form-input ${errors.name ? 'form-input--error' : ''} ${
                        isFieldValid('name') ? 'form-input--valid' : ''
                      }`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="form-error" role="alert">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <div className="form-label-row">
                      <label htmlFor="contact-email" className="form-label">
                        Email <span aria-hidden="true">*</span>
                      </label>
                      {isFieldValid('email') && (
                        <span className="form-valid-tag">
                          <Check size={12} strokeWidth={2.5} /> Valid
                        </span>
                      )}
                    </div>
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
                      className={`form-input ${errors.email ? 'form-input--error' : ''} ${
                        isFieldValid('email') ? 'form-input--valid' : ''
                      }`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="form-error" role="alert">
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="form-row form-row--subject">
                  <div className="form-field">
                    <div className="form-label-row">
                      <label htmlFor="contact-subject" className="form-label">
                        Subject <span aria-hidden="true">*</span>
                      </label>
                      {isFieldValid('subject') && (
                        <span className="form-valid-tag">
                          <Check size={12} strokeWidth={2.5} /> Valid
                        </span>
                      )}
                    </div>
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
                      className={`form-input ${errors.subject ? 'form-input--error' : ''} ${
                        isFieldValid('subject') ? 'form-input--valid' : ''
                      }`}
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" className="form-error" role="alert">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div className="form-field">
                    <span className="form-label" id="preferred-reply-label">
                      Preferred Reply
                    </span>
                    <div
                      className="reply-segmented"
                      role="group"
                      aria-labelledby="preferred-reply-label"
                    >
                      {REPLY_METHODS.map((method) => {
                        const active = values.preferredReply === method;
                        return (
                          <button
                            key={method}
                            type="button"
                            className={`reply-segmented__btn ${
                              active ? 'reply-segmented__btn--active' : ''
                            }`}
                            aria-pressed={active}
                            onClick={() =>
                              setValues((prev) => ({ ...prev, preferredReply: method }))
                            }
                          >
                            {method}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="form-field">
                  <div className="form-label-row">
                    <label htmlFor="contact-message" className="form-label">
                      Message <span aria-hidden="true">*</span>
                    </label>
                    <span
                      className={`form-counter ${
                        messageLength >= MAX_MESSAGE_LENGTH ? 'form-counter--limit' : ''
                      }`}
                    >
                      {messageLength} / {MAX_MESSAGE_LENGTH}
                    </span>
                  </div>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    maxLength={MAX_MESSAGE_LENGTH}
                    placeholder="Share details about the role, project idea, or how we can collaborate (min. 10 characters)..."
                    value={values.message}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`form-input form-textarea ${
                      errors.message ? 'form-input--error' : ''
                    } ${isFieldValid('message') ? 'form-input--valid' : ''}`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="form-error" role="alert">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Anti-spam honeypot field for Web3Forms */}
                <input
                  type="checkbox"
                  name="botcheck"
                  checked={values.botcheck}
                  onChange={handleChange}
                  className="sr-only"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                />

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
                    {submitState.status === 'submitting' ? (
                      <>
                        <Loader2 size={16} strokeWidth={2} className="spin" />
                        <span>Sending Message...</span>
                      </>
                    ) : (
                      <>
                        <Send size={16} strokeWidth={2} />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <span className="contact__security-note">
                    <ShieldCheck size={14} strokeWidth={2} aria-hidden="true" />
                    <span>Protected form delivery via Web3Forms</span>
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
