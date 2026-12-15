import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { STUDIO_CONFIG } from '../config/studioConfig';
import { ContactEnquiry } from '../types';

export const ContactPage: React.FC = () => {
  const [showForm, setShowForm] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submittedEnquiry, setSubmittedEnquiry] = useState<ContactEnquiry | null>(null);

  const validate = (): boolean => {
    const nextErrors: { [key: string]: string } = {};
    if (!fullName.trim()) nextErrors.fullName = 'Please enter your full name.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!phone.trim() || phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (!subject.trim()) nextErrors.subject = 'Please enter a subject.';
    if (!message.trim() || message.trim().length < 10) {
      nextErrors.message = 'Please provide a brief message (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const now = new Date();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const reference = `PBS-ENQ-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}${String(
      now.getDate()
    ).padStart(2, '0')}-${randomCode}`;

    const record: ContactEnquiry = {
      reference,
      submittedAt: now.toISOString(),
      fullName: fullName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      subject: subject.trim(),
      message: message.trim(),
    };

    try {
      const existingRaw = localStorage.getItem('presh_beauty_enquiries');
      const existing: ContactEnquiry[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem('presh_beauty_enquiries', JSON.stringify([record, ...existing]));
    } catch {
      // ignore storage failure
    }

    setSubmittedEnquiry(record);
    setFullName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
    setErrors({});
  };

  return (
    <div className="bg-[#FFF7F2] text-[#32101F] min-h-screen">
      {/* Header */}
      <section className="bg-[#350016] text-[#FFFFFF] py-14 sm:py-16 border-b border-[#E8BD70]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-3">
          <p className="text-xs tracking-[0.24em] uppercase font-medium text-[#E8BD70]">
            {STUDIO_CONFIG.businessName}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-bold text-[#FFFFFF]">
            Contact the Studio
          </h1>
          <p className="text-sm sm:text-base text-[#FFF7F2]/85 max-w-xl mx-auto">
            Reach out for service pricing, bridal consultations, gele styling questions, or training enquiries.
          </p>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-18 space-y-10">
        
        {/* Verified Studio Information Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-7 rounded-2xl bg-[#FFFFFF] border border-[#350016]/12 space-y-4">
            <h2 className="font-serif text-2xl font-bold text-[#350016]">
              Studio Information
            </h2>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#490B29]/75 font-medium">Business Name</dt>
                <dd className="font-medium text-[#32101F] mt-0.5">{STUDIO_CONFIG.businessName}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#490B29]/75 font-medium">Location</dt>
                <dd className="font-medium text-[#32101F] mt-0.5">{STUDIO_CONFIG.location}</dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#490B29]/75 font-medium">Opening Hours</dt>
                <dd className="font-medium text-[#32101F] mt-0.5">{STUDIO_CONFIG.openingHours}</dd>
              </div>
            </dl>
          </div>

          <div className="p-7 rounded-2xl bg-[#FFFFFF] border border-[#350016]/12 space-y-4">
            <h2 className="font-serif text-2xl font-bold text-[#350016]">
              Direct Channels
            </h2>
            <dl className="space-y-3 text-sm">
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#490B29]/75 font-medium">WhatsApp</dt>
                <dd className="mt-0.5">
                  {STUDIO_CONFIG.contact.whatsappUrl ? (
                    <a
                      href={STUDIO_CONFIG.contact.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#350016] underline hover:text-[#490B29]"
                    >
                      WhatsApp
                    </a>
                  ) : (
                    <span className="text-[#32101F]/75">{STUDIO_CONFIG.contact.whatsappNumberPlaceholder}</span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#490B29]/75 font-medium">Telephone</dt>
                <dd className="mt-0.5">
                  {STUDIO_CONFIG.contact.telephoneHref ? (
                    <a href={STUDIO_CONFIG.contact.telephoneHref} className="font-medium text-[#350016] underline">
                      {STUDIO_CONFIG.contact.telephonePlaceholder}
                    </a>
                  ) : (
                    <span className="text-[#32101F]/75">{STUDIO_CONFIG.contact.telephonePlaceholder}</span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs uppercase tracking-wider text-[#490B29]/75 font-medium">Social Media</dt>
                <dd className="mt-0.5 flex flex-wrap gap-4">
                  {STUDIO_CONFIG.contact.instagramUrl ? (
                    <a
                      href={STUDIO_CONFIG.contact.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#350016] underline"
                    >
                      Instagram
                    </a>
                  ) : (
                    <span className="text-[#32101F]/75">Instagram ({STUDIO_CONFIG.contact.instagramHandlePlaceholder})</span>
                  )}
                  {STUDIO_CONFIG.contact.tiktokUrl && (
                    <a
                      href={STUDIO_CONFIG.contact.tiktokUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#350016] underline"
                    >
                      TikTok
                    </a>
                  )}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Gated Contact CTA or Contact Form */}
        {!showForm && !submittedEnquiry && (
          <div className="p-8 sm:p-10 rounded-3xl bg-[#490B29] text-[#FFFFFF] text-center space-y-5 border border-[#E8BD70]/30">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#FFFFFF]">
              Have a Question or Pricing Enquiry?
            </h2>
            <p className="text-sm text-[#FFF7F2]/85 max-w-lg mx-auto leading-relaxed">
              Send a direct message to our studio team, or proceed straight to our appointment scheduler if you already know your preferred date.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setShowForm(true)}
                className="cta-float px-8 py-3.5 min-h-[44px] rounded-full bg-[#E8BD70] text-[#350016] hover:bg-[#f0cb88] font-semibold text-xs sm:text-sm uppercase tracking-wider transition-colors cursor-pointer"
              >
                CONTACT THE STUDIO
              </button>
              <Link
                to="/booking"
                className="px-7 py-3.5 min-h-[44px] rounded-full border border-[#E8BD70]/60 text-[#E8BD70] hover:bg-[#350016] font-medium text-xs sm:text-sm uppercase tracking-wider transition-colors"
              >
                Go to Booking
              </Link>
            </div>
          </div>
        )}

        {/* Revealed Contact Form */}
        {showForm && !submittedEnquiry && (
          <div className="p-6 sm:p-10 rounded-3xl bg-[#FFFFFF] border border-[#350016]/15 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#350016]/10 pb-4">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#350016]">
                  Send an Enquiry
                </h2>
                <p className="text-xs sm:text-sm text-[#32101F]/75 mt-1">
                  All fields marked required help us respond accurately during studio hours ({STUDIO_CONFIG.openingHours}).
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-4 py-2 min-h-[40px] rounded-full border border-[#350016]/25 text-xs font-medium text-[#350016] hover:bg-[#FFF7F2] cursor-pointer"
              >
                Close Form
              </button>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-fullName" className="block text-xs font-medium text-[#32101F] mb-1.5">
                    Full Name (Required)
                  </label>
                  <input
                    id="contact-fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F] focus:outline-none focus:border-[#350016]"
                  />
                  {errors.fullName && <p className="text-xs text-[#9e1c3b] mt-1">{errors.fullName}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-[#32101F] mb-1.5">
                    Email (Required)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F] focus:outline-none focus:border-[#350016]"
                  />
                  {errors.email && <p className="text-xs text-[#9e1c3b] mt-1">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-medium text-[#32101F] mb-1.5">
                    Phone Number (Required)
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number"
                    className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F] focus:outline-none focus:border-[#350016]"
                  />
                  {errors.phone && <p className="text-xs text-[#9e1c3b] mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="contact-subject" className="block text-xs font-medium text-[#32101F] mb-1.5">
                    Subject (Required)
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Bridal Pricing Enquiry"
                    className="w-full px-4 py-3 min-h-[44px] rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F] focus:outline-none focus:border-[#350016]"
                  />
                  {errors.subject && <p className="text-xs text-[#9e1c3b] mt-1">{errors.subject}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-[#32101F] mb-1.5">
                  Message (Required)
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your questions, preferred dates, or service details"
                  className="w-full px-4 py-3 rounded-xl bg-[#FFF7F2] border border-[#350016]/25 text-sm text-[#32101F] focus:outline-none focus:border-[#350016]"
                />
                {errors.message && <p className="text-xs text-[#9e1c3b] mt-1">{errors.message}</p>}
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-8 py-3.5 min-h-[44px] rounded-full bg-[#350016] text-[#E8BD70] hover:bg-[#490B29] font-semibold text-sm transition-colors cursor-pointer"
                >
                  Submit Enquiry
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Confirmation Screen */}
        {submittedEnquiry && (
          <div className="p-8 sm:p-10 rounded-3xl bg-[#FFFFFF] border border-[#E8BD70] text-center space-y-4">
            <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[#490B29]">
              Enquiry Received
            </p>
            <h2 className="font-serif text-3xl font-bold text-[#350016]">
              Thank You, {submittedEnquiry.fullName}
            </h2>
            <p className="text-sm text-[#32101F]/85 max-w-lg mx-auto leading-relaxed">
              Your message has been logged with reference{' '}
              <strong className="font-semibold text-[#350016] tabular-nums">{submittedEnquiry.reference}</strong>.
              Presh Beauty Studio will review your enquiry and reach out during studio hours ({STUDIO_CONFIG.openingHours}).
            </p>
            <div className="pt-2 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSubmittedEnquiry(null);
                  setShowForm(false);
                }}
                className="px-6 py-2.5 min-h-[44px] rounded-full border border-[#350016]/30 text-xs font-semibold text-[#350016] hover:bg-[#FFF7F2] cursor-pointer"
              >
                Return to Contact Info
              </button>
              <Link
                to="/booking"
                className="px-6 py-2.5 min-h-[44px] rounded-full bg-[#350016] text-[#E8BD70] text-xs font-semibold inline-flex items-center"
              >
                Start a Booking Request
              </Link>
            </div>
          </div>
        )}

      </section>
    </div>
  );
};
