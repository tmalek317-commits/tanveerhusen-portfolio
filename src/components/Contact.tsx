import React, { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle, Copy, Check } from 'lucide-react';
import { LinkedInIcon } from './icons/LinkedInIcon';
import { personalInfo } from '../data/portfolioData';

export const Contact: React.FC = () => {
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

    // 1. Try the Express email API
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
    } catch {
      console.warn('Email API unavailable, trying FormSubmit instead.');
    }

    // 2. Fall back to FormSubmit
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
    <section id="contact" className="py-16 md:py-20 bg-[#08090B] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-[#FF2D20]/10 border border-[#FF2D20]/20 text-[#FF2D20] text-xs font-mono font-semibold uppercase">
            <Mail className="w-3.5 h-3.5" />
            Get In Touch
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Let's Build Something Useful.
          </h2>
          <p className="text-gray-400 text-base">
            Have a Laravel/PHP project, backend requirement, or business application idea? Let's connect and discuss how I can help.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column - Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6 red-border-glow">
              <h3 className="text-xl font-bold text-white tracking-wide border-b border-white/10 pb-4">
                Contact Information
              </h3>

              <div className="space-y-5">
                
                {/* Email */}
                <div className="flex items-start gap-4 group">
                  <div className="p-3 rounded-xl bg-[#08090B] border border-white/10 text-[#FF2D20] group-hover:border-[#FF2D20]/50 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs text-gray-400 font-mono block">Email Address</span>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-white font-medium hover:text-[#FF2D20] transition-colors break-all"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded bg-[#08090B] border border-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
                    title="Copy Email"
                    aria-label="Copy email address"
                  >
                    {copiedEmail ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4 group">
                  <div className="p-3 rounded-xl bg-[#08090B] border border-white/10 text-amber-400 group-hover:border-amber-400/50 transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 font-mono block">Phone Number</span>
                    <a
                      href={`tel:${personalInfo.phone.replace(/\s+/g, '')}`}
                      className="text-white font-medium hover:text-amber-400 transition-colors font-mono inline-block py-1"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>

                {/* Location */}
                <div className="flex items-start gap-4 group">
                  <div className="p-3 rounded-xl bg-[#08090B] border border-white/10 text-sky-400 group-hover:border-sky-400/50 transition-colors">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 font-mono block">Location</span>
                    <span className="text-white font-medium">
                      {personalInfo.location}
                    </span>
                  </div>
                </div>

                {/* LinkedIn */}
                <div className="flex items-start gap-4 group">
                  <div className="p-3 rounded-xl bg-[#08090B] border border-white/10 text-indigo-400 group-hover:border-indigo-400/50 transition-colors">
                    <LinkedInIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 font-mono block">LinkedIn Profile</span>
                    <a
                      href={personalInfo.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white font-medium hover:text-[#FF2D20] transition-colors break-all"
                    >
                      {personalInfo.linkedinDisplay}
                    </a>
                  </div>
                </div>

              </div>

              {/* Status Note */}
              <div className="pt-4 border-t border-white/10">
                <div className="p-3.5 rounded-xl bg-[#08090B] border border-emerald-500/30 text-xs text-emerald-300 font-mono flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                  <span>Available for Full-time Roles & Business Projects</span>
                </div>
              </div>

            </div>

          </div>

          {/* Right Column - Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10">
              
              {status === 'success' ? (
                <div className="p-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 ref={successRef} tabIndex={-1} className="text-2xl font-bold text-white focus:outline-none">Message Sent Successfully!</h3>
                  <p className="text-gray-300 text-sm max-w-md mx-auto">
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
                  <h3 className="text-xl font-bold text-white tracking-wide border-b border-white/10 pb-4">
                    Send a Message
                  </h3>

                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-xs font-mono text-gray-300 font-semibold block">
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
                        className={`w-full px-4 py-3 rounded-xl bg-[#08090B] border text-white text-sm focus:outline-none focus:border-[#FF2D20] transition-colors ${
                          errors.name ? 'border-rose-500' : 'border-white/10'
                        }`}
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="text-xs text-rose-400 font-mono flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.name}
                        </p>
                      )}
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="text-xs font-mono text-gray-300 font-semibold block">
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
                        className={`w-full px-4 py-3 rounded-xl bg-[#08090B] border text-white text-sm focus:outline-none focus:border-[#FF2D20] transition-colors ${
                          errors.email ? 'border-rose-500' : 'border-white/10'
                        }`}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="text-xs text-rose-400 font-mono flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" /> {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="text-xs font-mono text-gray-300 font-semibold block">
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
                      className={`w-full px-4 py-3 rounded-xl bg-[#08090B] border text-white text-sm focus:outline-none focus:border-[#FF2D20] transition-colors ${
                        errors.subject ? 'border-rose-500' : 'border-white/10'
                      }`}
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" className="text-xs text-rose-400 font-mono flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.subject}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-xs font-mono text-gray-300 font-semibold block">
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
                      className={`w-full px-4 py-3 rounded-xl bg-[#08090B] border text-white text-sm focus:outline-none focus:border-[#FF2D20] transition-colors resize-none ${
                        errors.message ? 'border-rose-500' : 'border-white/10'
                      }`}
                    ></textarea>
                    {errors.message && (
                      <p id="contact-message-error" className="text-xs text-rose-400 font-mono flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.message}
                      </p>
                    )}
                  </div>

                  {status === 'error' && (
                    <div role="alert" className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/40 text-sm text-rose-200">
                      {submitError} Your text is still here. You can try again or{' '}
                      <a href={mailtoUrl} className="font-semibold text-white underline">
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
