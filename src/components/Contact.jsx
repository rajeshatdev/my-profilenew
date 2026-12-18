import { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PERSONAL_INFO } from '../data/portfolio';

const CONTACT_ENDPOINT = import.meta.env.VITE_CONTACT_ENDPOINT || '/api/contact';

export default function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    botcheck: '',
  });
  const [status, setStatus] = useState('idle');
  const [feedback, setFeedback] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.botcheck) return;

    if (!form.name.trim() || !form.email.trim() || !form.subject.trim() || !form.message.trim()) {
      setStatus('error');
      setFeedback('Please fill in all required fields.');
      return;
    }

    if (!CONTACT_ENDPOINT) {
      setStatus('error');
      setFeedback(
        'Contact form endpoint is not configured yet. Set VITE_CONTACT_ENDPOINT in your .env file to enable live submissions.'
      );
      return;
    }

    setStatus('loading');
    setFeedback('');

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        }),
      });

      if (!response.ok) throw new Error('Failed to send message.');

      setStatus('success');
      setFeedback('Thank you! Your message has been sent.');
      setForm({ name: '', email: '', subject: '', message: '', botcheck: '' });
    } catch {
      setStatus('error');
      setFeedback('Unable to send message right now. Please try again later or reach out via LinkedIn.');
    }
  };

  return (
    <section id="contact" className="py-20 sm:py-24 bg-[#111B29]/40">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-5 space-y-6">
            <p className="font-mono text-[11px] tracking-[0.18em] text-[#55D6BE] uppercase">
              Contact
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F4F7FB]">
              Let&apos;s Build Something Intelligent.
            </h2>
            <p className="text-base text-[#9AA9BA] leading-relaxed">
              I&apos;m always interested in connecting with developers, AI enthusiasts,
              recruiters and people building innovative technology.
            </p>

            <div className="space-y-3 pt-2 text-sm text-[#9AA9BA]">
              <div className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#55D6BE]" aria-hidden="true" />
                <span>{PERSONAL_INFO.email}</span>
              </div>
              <a
                href={PERSONAL_INFO.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-[#55D6BE] transition-colors"
              >
                <LinkedinIcon className="w-4 h-4 text-[#55D6BE]" />
                <span>linkedin.com/in/rajeshatdev</span>
              </a>
              <a
                href={PERSONAL_INFO.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 hover:text-[#55D6BE] transition-colors"
              >
                <GithubIcon className="w-4 h-4 text-[#55D6BE]" />
                <span>github.com/rajeshs-dev</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="p-6 sm:p-8 rounded-2xl bg-[#131F30] border border-[#263449] space-y-5"
            >
              <input
                type="text"
                name="botcheck"
                value={form.botcheck}
                onChange={handleChange}
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden="true"
              />

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="name" className="block text-xs font-mono text-[#9AA9BA] mb-2">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    className="w-full px-4 py-2.5 rounded-lg bg-[#0A0F18] border border-[#263449] text-[#F4F7FB] text-sm focus:outline-none focus:border-[#55D6BE]"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-xs font-mono text-[#9AA9BA] mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 rounded-lg bg-[#0A0F18] border border-[#263449] text-[#F4F7FB] text-sm focus:outline-none focus:border-[#55D6BE]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-xs font-mono text-[#9AA9BA] mb-2">
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Project collaboration, internship, or inquiry"
                  className="w-full px-4 py-2.5 rounded-lg bg-[#0A0F18] border border-[#263449] text-[#F4F7FB] text-sm focus:outline-none focus:border-[#55D6BE]"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-xs font-mono text-[#9AA9BA] mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project or idea..."
                  className="w-full px-4 py-2.5 rounded-lg bg-[#0A0F18] border border-[#263449] text-[#F4F7FB] text-sm focus:outline-none focus:border-[#55D6BE]"
                />
              </div>

              {status !== 'idle' && feedback && (
                <div
                  role="status"
                  className={`flex items-start gap-2.5 p-3.5 rounded-lg text-sm border ${
                    status === 'success'
                      ? 'bg-[#173D3A]/60 border-[#55D6BE]/40 text-[#55D6BE]'
                      : 'bg-red-500/10 border-red-500/30 text-red-300'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" />
                  ) : (
                    <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                  )}
                  <span>{feedback}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#55D6BE] text-[#0A0F18] font-semibold text-sm hover:bg-[#55D6BE]/90 disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                <span>{status === 'loading' ? 'Sending...' : 'Send Message'}</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
