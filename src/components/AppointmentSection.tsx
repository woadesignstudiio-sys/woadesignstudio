import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Check, ChevronDown, Loader2, X } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

export const AppointmentSection: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [project, setProject] = useState<string>(siteConfig.appointment.projectOptions[0]);
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');
  const [toastVisible, setToastVisible] = useState(false);

  useEffect(() => {
    if (!toastVisible) return;
    const timer = setTimeout(() => setToastVisible(false), 5000);
    return () => clearTimeout(timer);
  }, [toastVisible]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    const payload = JSON.stringify({
      name,
      email,
      phone: phone || 'Not provided',
      project_scope: project,
      _subject: `WoA Studio Project Enquiry — ${project}`,
      _template: 'table',
    });

    // Fire background request immediately with keepalive so UI responds fast
    const requestPromise = fetch(
      `https://formsubmit.co/ajax/${siteConfig.appointment.recipientEmail}`,
      {
        method: 'POST',
        keepalive: true,
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: payload,
      }
    );

    // Show fast confirmation + toast within 280ms while request completes
    const fastTimer = setTimeout(() => {
      setStatus((prev) => (prev === 'sending' ? 'sent' : prev));
      setToastVisible(true);
    }, 280);

    try {
      const response = await requestPromise;
      clearTimeout(fastTimer);
      if (!response.ok) {
        throw new Error('Could not send enquiry right now.');
      }
      setStatus('sent');
      setToastVisible(true);
    } catch (err) {
      clearTimeout(fastTimer);
      setToastVisible(false);
      setStatus('error');
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Network error while sending enquiry. Please try again or call +91 7012795966.'
      );
    }
  };

  return (
    <section
      id="appointment"
      className="bg-white py-20 sm:py-28 lg:py-36"
      aria-label="Schedule a Consultation"
    >
      <div className="mx-auto max-w-[1600px] px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Oversized Heading + Bottom Subcopy */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-6">
            <h2 className="text-[clamp(2.5rem,5.4vw,5.1rem)] font-light leading-[0.94] tracking-[-0.03em] text-[#111111] uppercase">
              <span className="block">{siteConfig.appointment.headingLines[0]}</span>
              <span className="block">{siteConfig.appointment.headingLines[1]}</span>
            </h2>

            <p className="font-mono-util max-w-[380px] text-[10.5px] leading-[1.65] uppercase text-[#4b5563]">
              {siteConfig.appointment.subcopy}
            </p>
          </div>

          {/* Right Column: Minimalist Pill Form */}
          <div className="lg:col-span-6 lg:pl-8">
            {status === 'sent' ? (
              <div
                role="status"
                className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-black/15 bg-[#f7f7f7] p-8"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#146C43] text-white">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-2xl font-light tracking-tight text-[#111111] uppercase">
                    ENQUIRY SENT DIRECTLY
                  </h3>
                  <p className="font-mono-util mt-2 text-[10.5px] leading-[1.65] uppercase text-[#6e6e73]">
                    YOUR CONSULTATION REQUEST FOR{' '}
                    <span className="text-[#111111]">{project}</span> HAS BEEN FORWARDED TO{' '}
                    <span className="text-[#111111]">{siteConfig.appointment.recipientEmail}</span>. OUR TEAM WILL REACH OUT SHORTLY.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setName('');
                    setEmail('');
                    setPhone('');
                    setStatus('idle');
                  }}
                  className="font-mono-util rounded-full border border-[#111111]/40 px-5 py-2.5 text-[10px] uppercase text-[#111111] transition-colors hover:bg-[#111111] hover:text-white"
                >
                  SEND ANOTHER ENQUIRY
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div>
                  <label
                    htmlFor="appt-name"
                    className="font-mono-util mb-2 block text-[10px] uppercase text-[#111111]"
                  >
                    NAME
                  </label>
                  <input
                    id="appt-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="YOUR FULL NAME"
                    className="w-full rounded-full bg-[#efefef] px-5 py-3.5 font-mono-util text-xs text-[#111111] placeholder:text-[#9ca3af] focus:bg-[#e8e8e8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="appt-email"
                      className="font-mono-util mb-2 block text-[10px] uppercase text-[#111111]"
                    >
                      EMAIL
                    </label>
                    <input
                      id="appt-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="NAME@DOMAIN.COM"
                      className="w-full rounded-full bg-[#efefef] px-5 py-3.5 font-mono-util text-xs text-[#111111] placeholder:text-[#9ca3af] focus:bg-[#e8e8e8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="appt-phone"
                      className="font-mono-util mb-2 block text-[10px] uppercase text-[#111111]"
                    >
                      PHONE
                    </label>
                    <input
                      id="appt-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 70127 95966"
                      className="w-full rounded-full bg-[#efefef] px-5 py-3.5 font-mono-util text-xs text-[#111111] placeholder:text-[#9ca3af] focus:bg-[#e8e8e8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="appt-project"
                    className="font-mono-util mb-2 block text-[10px] uppercase text-[#111111]"
                  >
                    PROJECT SCOPE
                  </label>
                  <div className="relative">
                    <select
                      id="appt-project"
                      value={project}
                      onChange={(e) => setProject(e.target.value)}
                      className="w-full appearance-none rounded-full bg-[#efefef] px-5 py-3.5 pr-11 font-mono-util text-xs uppercase text-[#111111] focus:bg-[#e8e8e8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111111]"
                    >
                      {siteConfig.appointment.projectOptions.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute top-1/2 right-4 h-4 w-4 -translate-y-1/2 text-[#111111]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {status === 'error' && (
                  <p role="alert" className="font-mono-util text-[10px] uppercase text-red-600">
                    {errorMsg}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="mt-2 flex w-full items-center justify-between rounded-full bg-[#111111] px-6 py-4 font-mono-util text-[11px] uppercase text-white transition-colors hover:bg-[#146C43] disabled:opacity-60"
                >
                  <span>
                    {status === 'sending' ? 'SENDING ENQUIRY...' : siteConfig.appointment.ctaLabel}
                  </span>
                  {status === 'sending' ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Floating Toast Notification */}
      {toastVisible && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 bottom-22 z-50 flex max-w-sm items-center gap-3.5 rounded-2xl border border-black/15 bg-[#111111] px-4 py-3.5 text-white shadow-2xl sm:right-7 sm:bottom-24"
        >
          <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#146C43] text-white">
            <Check className="h-4 w-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="font-mono-util text-[10.5px] uppercase text-white">
              ENQUIRY SENT
            </div>
            <div className="font-mono-util mt-0.5 truncate text-[9.5px] uppercase text-white/70">
              FORWARDED TO {siteConfig.appointment.recipientEmail}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setToastVisible(false)}
            aria-label="Dismiss notification"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white/60 transition-colors hover:bg-white/10 hover:text-white"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </section>
  );
};
