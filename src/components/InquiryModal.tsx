import { FormEvent, useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';

interface InquiryModalProps {
  open: boolean;
  presetService: string;
  onClose: () => void;
}

const SERVICE_OPTIONS = [
  'The Website Week ($3,900+)',
  'The Website Day ($2,200)',
  'Fully Custom Web Design ($9,400+)',
  'Branding or Brand Refresh',
  'Extended Multi-Page Website Week',
  'Flodesk Design Day',
  'Designer Mentorship',
  'Actor / Performer Inquiry',
  'Not sure yet — let’s chat!',
];

export function InquiryModal({
  open,
  presetService,
  onClose,
}: InquiryModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [service, setService] = useState(SERVICE_OPTIONS[0]);
  const [timeline, setTimeline] = useState('Next 1–2 months');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (presetService) {
      setService(presetService);
    }
  }, [presetService]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (open) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKeyDown);
      setSubmitted(false);
      setError('');
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim()) {
      setError('Tell me a little about your brand or vision.');
      return;
    }

    setError('');
    setSubmitted(true);
    try {
      const existing = JSON.parse(
        localStorage.getItem('kleist_inquiries') || '[]'
      );
      existing.unshift({
        name: name.trim(),
        email: email.trim(),
        website: website.trim(),
        service,
        timeline,
        message: message.trim(),
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem(
        'kleist_inquiries',
        JSON.stringify(existing.slice(0, 20))
      );
    } catch {
      // Ignore storage failures
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 backdrop-blur-md p-4 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[640px] max-h-[92vh] overflow-y-auto rounded-none bg-[#0F0F0F] border border-[#383838] p-6 md:p-10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close inquiry modal"
          className="absolute top-5 right-5 inline-flex items-center justify-center w-10 h-10 rounded-none border border-[#383838] text-[#F2F6FC] hover:border-[#D2DE63] hover:text-[#D2DE63] transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="py-10 text-center space-y-5">
            <div className="mx-auto inline-flex items-center justify-center w-14 h-14 rounded-none bg-[#0E2521] border border-[#D2DE63]/45 text-[#D2DE63]">
              <Check className="w-6 h-6" />
            </div>
            <h3
              id="inquiry-modal-title"
              className="font-montreal-light text-[32px] text-[#F2F6FC]"
            >
              Got it, {name.trim().split(' ')[0]}!
            </h3>
            <p className="font-sans font-light text-[15px] leading-[1.68] text-[#F2F6FC]/78 max-w-[44ch] mx-auto">
              Your inquiry for <span className="text-[#D2DE63]">{service}</span>{' '}
              is saved. Sarah replies within 2 business days with next steps and
              available Website Week dates.
            </p>
            <div className="pt-4">
              <button
                type="button"
                onClick={onClose}
                className="btn-primary"
              >
                Back to page
              </button>
            </div>
          </div>
        ) : (
          <div>
            <p className="font-jane text-[22px] text-[#D2DE63]">
              let&apos;s build your next era
            </p>
            <h3
              id="inquiry-modal-title"
              className="mt-1 font-montreal-light text-[clamp(26px,3vw,36px)] leading-[1.1] text-[#F2F6FC]"
            >
              Inquire for your project
            </h3>
            <p className="mt-2 font-sans font-light text-[14px] text-[#F2F6FC]/72">
              Fill out the basics below and I&apos;ll send over open dates and a
              link to book your complimentary intro call.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inq-name"
                    className="block text-[12px] font-medium text-[#F2F6FC]/80 mb-1.5"
                  >
                    Name *
                  </label>
                  <input
                    id="inq-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Alex Rivera"
                    className="w-full px-4 py-3 rounded-none bg-[#161616] border border-[#383838] text-[14px] text-[#F2F6FC] placeholder:text-[#F2F6FC]/40 focus:outline-none focus:border-[#D2DE63]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="inq-email"
                    className="block text-[12px] font-medium text-[#F2F6FC]/80 mb-1.5"
                  >
                    Email *
                  </label>
                  <input
                    id="inq-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="alex@yourbrand.com"
                    className="w-full px-4 py-3 rounded-none bg-[#161616] border border-[#383838] text-[14px] text-[#F2F6FC] placeholder:text-[#F2F6FC]/40 focus:outline-none focus:border-[#D2DE63]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="inq-service"
                    className="block text-[12px] font-medium text-[#F2F6FC]/80 mb-1.5"
                  >
                    What are we building?
                  </label>
                  <select
                    id="inq-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full px-4 py-3 rounded-none bg-[#161616] border border-[#383838] text-[14px] text-[#F2F6FC] focus:outline-none focus:border-[#D2DE63]"
                  >
                    {SERVICE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#121212]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="inq-timeline"
                    className="block text-[12px] font-medium text-[#F2F6FC]/80 mb-1.5"
                  >
                    Ideal timing
                  </label>
                  <select
                    id="inq-timeline"
                    value={timeline}
                    onChange={(e) => setTimeline(e.target.value)}
                    className="w-full px-4 py-3 rounded-none bg-[#161616] border border-[#383838] text-[14px] text-[#F2F6FC] focus:outline-none focus:border-[#D2DE63]"
                  >
                    <option value="ASAP (this month)" className="bg-[#121212]">
                      ASAP (this month)
                    </option>
                    <option value="Next 1–2 months" className="bg-[#121212]">
                      Next 1–2 months
                    </option>
                    <option value="Next quarter" className="bg-[#121212]">
                      Next quarter
                    </option>
                    <option value="Just exploring" className="bg-[#121212]">
                      Just exploring
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="inq-website"
                  className="block text-[12px] font-medium text-[#F2F6FC]/80 mb-1.5"
                >
                  Current website or Instagram
                </label>
                <input
                  id="inq-website"
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="https:// or @handle"
                  className="w-full px-4 py-3 rounded-none bg-[#161616] border border-[#383838] text-[14px] text-[#F2F6FC] placeholder:text-[#F2F6FC]/40 focus:outline-none focus:border-[#D2DE63]"
                />
              </div>

              <div>
                <label
                  htmlFor="inq-message"
                  className="block text-[12px] font-medium text-[#F2F6FC]/80 mb-1.5"
                >
                  Tell me about your business &amp; vision *
                </label>
                <textarea
                  id="inq-message"
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="What do you do, who are you speaking to, and what makes this the moment for a new site?"
                  className="w-full px-4 py-3 rounded-none bg-[#161616] border border-[#383838] text-[14px] text-[#F2F6FC] placeholder:text-[#F2F6FC]/40 focus:outline-none focus:border-[#D2DE63] resize-none"
                />
              </div>

              {error && (
                <p className="text-[12.5px] text-[#F59E9B]" role="alert">
                  {error}
                </p>
              )}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <p className="text-[12px] text-[#A6ADB8]">
                  Replies within 2 business days.
                </p>
                <button
                  type="submit"
                  className="btn-primary"
                >
                  <span>Send Inquiry →</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
