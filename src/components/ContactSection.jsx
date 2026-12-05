import { AlertCircle, CheckCircle2, Mail, RotateCcw, Send } from 'lucide-react';
import { useRef, useState } from 'react';
import { siteContent } from '../content';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { SectionHeading } from './ui/SectionHeading';
import { SocialIcon } from './ui/SocialIcon';

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const INITIAL_TOUCHED = {
  name: false,
  email: false,
  subject: false,
  message: false,
};

function validateField(field, value, messages) {
  const trimmed = value.trim();
  if (field === 'name') {
    if (!trimmed) return messages.nameRequired;
    if (trimmed.length < 2) return messages.nameMin;
    return '';
  }
  if (field === 'email') {
    if (!trimmed) return messages.emailRequired;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return messages.emailInvalid;
    }
    return '';
  }
  if (field === 'subject') {
    if (!trimmed) return messages.subjectRequired;
    return '';
  }
  if (field === 'message') {
    if (!trimmed) return messages.messageRequired;
    if (trimmed.length < 10) return messages.messageMin;
    return '';
  }
  return '';
}

export function ContactSection() {
  const { contact, socials } = siteContent;
  const [values, setValues] = useState({
    ...INITIAL_VALUES,
    subject: contact.subjects[0] || 'Collab',
  });
  const [touched, setTouched] = useState(INITIAL_TOUCHED);
  const [submitted, setSubmitted] = useState(false);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');

  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const subjectRef = useRef(null);
  const messageRef = useRef(null);

  const validationMessages = contact.form.validation;

  const errors = {
    name: touched.name ? validateField('name', values.name, validationMessages) : '',
    email: touched.email ? validateField('email', values.email, validationMessages) : '',
    subject: touched.subject ? validateField('subject', values.subject, validationMessages) : '',
    message: touched.message ? validateField('message', values.message, validationMessages) : '',
  };

  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, values[field], validationMessages);
    if (err) {
      setLiveAnnouncement(err);
    }
  };

  const handleChange = (field, nextVal) => {
    setValues((prev) => ({ ...prev, [field]: nextVal }));
    if (touched[field]) {
      const err = validateField(field, nextVal, validationMessages);
      if (!err) setLiveAnnouncement('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, subject: true, message: true };
    setTouched(allTouched);

    const validationResults = {
      name: validateField('name', values.name, validationMessages),
      email: validateField('email', values.email, validationMessages),
      subject: validateField('subject', values.subject, validationMessages),
      message: validateField('message', values.message, validationMessages),
    };

    const firstInvalidField = Object.keys(validationResults).find(
      (key) => validationResults[key]
    );

    if (firstInvalidField) {
      const refs = {
        name: nameRef,
        email: emailRef,
        subject: subjectRef,
        message: messageRef,
      };
      refs[firstInvalidField]?.current?.focus();
      setLiveAnnouncement(validationResults[firstInvalidField]);
      return;
    }

    setSubmitted(true);
    setLiveAnnouncement(contact.form.successTitle);
  };

  const handleReset = () => {
    setValues({ ...INITIAL_VALUES, subject: contact.subjects[0] || 'Collab' });
    setTouched(INITIAL_TOUCHED);
    setSubmitted(false);
    setLiveAnnouncement('');
  };

  const inputBase =
    'mt-1.5 w-full rounded-xl border border-white/15 bg-[#090714]/85 px-4 py-3 text-sm text-white placeholder:text-[var(--color-text-subtle)] transition focus:border-[var(--color-accent-cyan)] focus:outline-none';

  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-heading" className="py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="contact-heading"
          eyebrow={contact.eyebrow}
          title={contact.heading}
          subtitle={contact.subtitle}
        />

        {/* Single polite live region for assistive error announcements */}
        <div aria-live="polite" className="visually-hidden">
          {liveAnnouncement}
        </div>

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact Form Card */}
          <Card hover={false} className="p-6 sm:p-8 lg:col-span-7">
            {submitted ? (
              <div className="flex flex-col items-center justify-center py-10 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-[var(--color-success)]">
                  <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-display text-2xl font-bold text-white">
                  {contact.form.successTitle}
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {contact.form.successBody}
                </p>
                <div className="mt-6 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-left text-xs text-[var(--color-text-muted)]">
                  <p>
                    <strong className="text-white">Subject:</strong> {values.subject}
                  </p>
                  <p className="mt-1">
                    <strong className="text-white">From:</strong> {values.name} ({values.email})
                  </p>
                </div>
                <Button variant="secondary" onClick={handleReset} className="mt-6">
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  {contact.form.resetLabel}
                </Button>
              </div>
            ) : (
              <form noValidate onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  {/* Name */}
                  <div className="vt-field">
                    <label htmlFor="contact-name" className="block text-sm font-medium text-white">
                      {contact.form.nameLabel}
                    </label>
                    <input
                      ref={nameRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      autoComplete="name"
                      placeholder={contact.form.namePlaceholder}
                      value={values.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      onBlur={() => handleBlur('name')}
                      aria-invalid={errors.name ? 'true' : 'false'}
                      aria-describedby={errors.name ? 'contact-name-error' : undefined}
                      className={`${inputBase} ${errors.name ? 'user-invalid-fallback' : ''}`}
                    />
                    {errors.name && (
                      <p id="contact-name-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--color-error)]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  {/* Email (hint placed above input) */}
                  <div className="vt-field">
                    <label htmlFor="contact-email" className="block text-sm font-medium text-white">
                      {contact.form.emailLabel}
                    </label>
                    <span id="contact-email-hint" className="mt-0.5 block text-xs text-[var(--color-text-subtle)]">
                      {contact.form.emailHint}
                    </span>
                    <input
                      ref={emailRef}
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder={contact.form.emailPlaceholder}
                      value={values.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      onBlur={() => handleBlur('email')}
                      aria-invalid={errors.email ? 'true' : 'false'}
                      aria-describedby={
                        errors.email
                          ? 'contact-email-hint contact-email-error'
                          : 'contact-email-hint'
                      }
                      className={`${inputBase} ${errors.email ? 'user-invalid-fallback' : ''}`}
                    />
                    {errors.email && (
                      <p id="contact-email-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--color-error)]">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject Dropdown */}
                <div className="vt-field">
                  <label htmlFor="contact-subject" className="block text-sm font-medium text-white">
                    {contact.form.subjectLabel}
                  </label>
                  <select
                    ref={subjectRef}
                    id="contact-subject"
                    name="subject"
                    required
                    value={values.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    onBlur={() => handleBlur('subject')}
                    aria-invalid={errors.subject ? 'true' : 'false'}
                    aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                    className={`${inputBase} ${errors.subject ? 'user-invalid-fallback' : ''}`}
                  >
                    {contact.subjects.map((subject) => (
                      <option key={subject} value={subject} className="bg-[#0e0c1b] text-white">
                        {subject}
                      </option>
                    ))}
                  </select>
                  {errors.subject && (
                    <p id="contact-subject-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--color-error)]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                {/* Message */}
                <div className="vt-field">
                  <label htmlFor="contact-message" className="block text-sm font-medium text-white">
                    {contact.form.messageLabel}
                  </label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    minLength={10}
                    placeholder={contact.form.messagePlaceholder}
                    value={values.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    onBlur={() => handleBlur('message')}
                    aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={errors.message ? 'contact-message-error' : undefined}
                    className={`${inputBase} resize-y ${errors.message ? 'user-invalid-fallback' : ''}`}
                  />
                  {errors.message && (
                    <p id="contact-message-error" className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--color-error)]">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                <Button type="submit" size="lg" className="w-full sm:w-auto">
                  <Send className="h-4 w-4" aria-hidden="true" />
                  {contact.form.submitLabel}
                </Button>
              </form>
            )}
          </Card>

          {/* Direct Email & Social Links Card */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Card hover={false} className="p-6 sm:p-8">
              <p className="text-xs font-semibold tracking-wider text-[var(--color-accent-cyan)] uppercase">
                {contact.directEmailLabel}
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="mt-2 inline-flex items-center gap-2.5 font-display text-lg font-bold text-white transition hover:text-[var(--color-accent-pink)] break-all"
              >
                <Mail className="h-5 w-5 shrink-0 text-[var(--color-accent-purple)]" aria-hidden="true" />
                {contact.email}
              </a>
            </Card>

            <Card hover={false} className="flex-1 p-6 sm:p-8">
              <h3 className="font-display text-lg font-bold text-white">
                {contact.socialHeading}
              </h3>
              <ul className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
                {socials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.url}
                      className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm transition hover:border-[var(--color-accent-purple)]/60 hover:bg-white/[0.06]"
                    >
                      <span className="flex items-center gap-3 font-medium text-white">
                        <span className="text-[var(--color-accent-cyan)]">
                          <SocialIcon id={social.id} className="h-4 w-4" />
                        </span>
                        {social.name}
                      </span>
                      <span className="text-xs text-[var(--color-text-muted)]">
                        {social.handle}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
