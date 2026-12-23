import React, { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react';
import { LinkedInIcon } from './icons/LinkedInIcon';
import { personalInfo } from '../data/portfolioData';
import { useReveal } from '../hooks/useReveal';

export const Contact: React.FC = () => {
  const scope = useReveal<HTMLElement>();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // The form is replaced on success, so move focus to the confirmation
  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    const firstInvalid = Object.keys(newErrors)[0];
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
    }
    return !firstInvalid;
  };

  const showSuccess = () => {
    setStatus('success');
    setFormData({ name: '', email: '', subject: '', message: '' });
    setErrors({});
  };

  const showError = (message: string) => {
    setSubmitError(message);
    setStatus('error');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');

    // 1. Send through our own SMTP email API
    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showSuccess();
        return;
      }
      // The API rejected this message, so don't resend it through the fallback
      if (res.status === 400 || res.status === 429) {
        showError(data.message);
        return;
      }
      console.warn(`SMTP email failed (${data.code}), trying FormSubmit instead.`);
    } catch {
      console.warn('Email API unavailable, trying FormSubmit instead.');
    }

    // 2. Only if that API is down, use FormSubmit so the message is not lost
    try {
      const response = await fetch(`https://formsubmit.co/ajax/${personalInfo.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          _subject: `Portfolio Inquiry: ${formData.subject} - From ${formData.name}`,
          _captcha: 'false',
          _template: 'table'
        })
      });
      // FormSubmit can report a failure in the body of a 200 response
      const data = await response.json();
      if (response.ok && String(data.success) === 'true') {
        showSuccess();
        return;
      }
    } catch {
      console.warn('FormSubmit unavailable.');
    }

    showError('Your message could not be sent.');
  };

  const mailtoUrl = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
    formData.subject
  )}&body=${encodeURIComponent(
    `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
  )}`;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <section id="contact" ref={scope} className="border-t border-line bg-surface py-24 md:py-36">
      <div className="wrap">
        <h2 data-lines className="display text-ink text-[clamp(2.9rem,9.4vw,9.5rem)]">
          Let's build something <span className="text-accent">useful.</span>
        </h2>

        <div className="mt-14 grid gap-14 md:mt-20 lg:grid-cols-12 lg:gap-16">

          {/* Left Column - Contact Details */}
          <div data-rise className="lg:col-span-5">
            <div className="space-y-8">
              <p className="max-w-md text-lg leading-relaxed text-body">
                Have a Laravel/PHP project, backend requirement, or business application idea? Let's connect and discuss how I can help.
              </p>

              <div className="space-y-5">
                
                {/* Email */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="p-3 rounded-full bg-page border border-line text-accent">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs text-muted block">Email Address</span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-ink font-medium hover:text-accent transition-colors inline-block py-1 break-all max-sm:text-[min(0.94rem,3.75vw)]"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded bg-page border border-control text-muted hover:text-ink hover:border-accent transition-colors cursor-pointer"
                    title="Copy Email"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-ok" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="p-3 rounded-full bg-page border border-line text-accent">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-muted block">Phone Number</span>
                    <a
                      href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                      className="text-ink font-medium hover:text-accent transition-colors inline-block py-1"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="p-3 rounded-full bg-page border border-line text-accent">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-muted block">Location</span>
                    <span className="text-ink font-medium">
                      {personalInfo.location}
                    </span>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="flex items-start gap-3 sm:gap-4">
                  <div className="p-3 rounded-full bg-page border border-line text-accent">
                    <LinkedInIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-muted block">LinkedIn Profile</span>
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ink font-medium hover:text-accent transition-colors inline-block py-1 break-all max-sm:text-[min(0.94rem,3.75vw)]"
                    >
                      {personalInfo.linkedinDisplay}
                    </a>
                  </div>
                </div>

              </div>

              <p className="flex items-center gap-2.5 font-semibold text-ok">
                <span className="size-2 rounded-full bg-ok" />
                Available for full-time roles & business projects
              </p>

            </div>

          </div>

          {/* Right Column - Contact Form */}
          <div data-rise className="lg:col-span-7">
            <div>
              
              {status === 'success' ? (
                <div className="p-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-ok/20 border-2 border-ok text-ok flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 ref={successRef} tabIndex={-1} className="text-2xl font-bold text-ink focus:outline-none">Message Sent Successfully!</h3>
                  <p className="text-body text-sm max-w-md mx-auto">
                    Thank you for reaching out. I have received your message and will respond promptly via email.
                  </p>
                  <button
                    onClick={() => setStatus('idle')}
                    className="btn btn-primary"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} noValidate className="space-y-5">
                  <h3 className="text-xl font-bold text-ink">Send a message</h3>

                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-xs text-body font-semibold block">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        autoComplete="name"
                        maxLength={100}
                        aria-required="true"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Rahul Sharma"
                        className={`w-full px-4 py-3 rounded-xl bg-page border text-ink text-base focus:outline-none focus:border-accent transition-colors ${
                          errors.name ? 'border-error focus:border-error! focus:ring-2 focus:ring-error/40' : 'border-muted/70'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="text-xs font-semibold text-error flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="text-xs text-body font-semibold block">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        autoComplete="email"
                        maxLength={254}
                        aria-required="true"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="e.g. rahul@example.com"
                        className={`w-full px-4 py-3 rounded-xl bg-page border text-ink text-base focus:outline-none focus:border-accent transition-colors ${
                          errors.email ? 'border-error focus:border-error! focus:ring-2 focus:ring-error/40' : 'border-muted/70'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="text-xs font-semibold text-error flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="text-xs text-body font-semibold block">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      maxLength={150}
                      aria-required="true"
                      aria-invalid={!!errors.subject}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g. Laravel Project / Opportunity Discussion"
                      className={`w-full px-4 py-3 rounded-xl bg-page border text-ink text-base focus:outline-none focus:border-accent transition-colors ${
                        errors.subject ? 'border-error focus:border-error! focus:ring-2 focus:ring-error/40' : 'border-muted/70'
                      }`}
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" className="text-xs font-semibold text-error flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-xs text-body font-semibold block">
                      Message *
                    </label>
                    <textarea
                      rows={5}
                      id="contact-message"
                      name="message"
                      maxLength={5000}
                      aria-required="true"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Briefly describe your application requirements or discussion topic..."
                      className={`w-full px-4 py-3 rounded-xl bg-page border text-ink text-base focus:outline-none focus:border-accent transition-colors resize-none ${
                        errors.message ? 'border-error focus:border-error! focus:ring-2 focus:ring-error/40' : 'border-muted/70'
                      }`}
                    ></textarea>
                    {errors.message && (
                      <p id="contact-message-error" className="text-xs font-semibold text-error flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.message}
                      </p>
                    )}
                  </div>

                  {status === 'error' && (
                    <div role="alert" className="p-4 rounded-xl bg-error/5 border border-error text-sm font-semibold text-error">
                      {submitError} Your text is still here. You can try again or{' '}
                      <a href={mailtoUrl} className="font-semibold text-ink underline">
                        send it from your email app
                      </a>
                      .
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn btn-primary w-full"
                  >
                    {status === 'submitting' ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
