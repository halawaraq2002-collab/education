import React, { useState, useLayoutEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { gsap } from '../lib/gsapSetup';
import { SequentialText } from '../components/SequentialText';
import { Send, CheckCircle2 } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const { language, t } = useAuth();
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const pageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.contact-header-right',
          { x: 48, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' }
        );

        gsap.fromTo(
          '.contact-seq-word',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.04,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );

        gsap.fromTo(
          '.contact-form-left',
          { x: -48, y: 18, opacity: 0 },
          {
            x: 0,
            y: 0,
            opacity: 1,
            duration: 0.7,
            delay: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }, pageRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <div ref={pageRef} className="bg-[#F5F8FC] min-h-screen overflow-x-hidden">
      {/* Navy Gradient Hero Header */}
      <div className="bg-navy-hero text-white py-12 border-b-4 border-[#D4AF37]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="contact-header-right text-center space-y-2.5">
            <span className="text-xs font-bold text-[#E5C158] tracking-wider uppercase px-3 py-1 rounded-full bg-white/10 border border-[#D4AF37]/40 inline-block">
              {t('contactDeanshipBadge')}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-['Cairo']">
              <SequentialText text={t('contactTitle')} wordClassName="contact-seq-word" />
            </h1>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="contact-form-left max-w-2xl mx-auto bg-white p-6 sm:p-8 rounded-3xl border border-[#D3DFEE] shadow-sm">
          {submitted ? (
            <div className="p-8 text-center space-y-3">
              <CheckCircle2 className="w-12 h-12 text-[#0F274A] mx-auto" />
              <h4 className="font-bold text-lg text-[#0F274A]">{t('messageSuccessTitle')}</h4>
              <p className="text-xs text-[#5B6B82]">{t('messageSuccessDesc')}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-start">
              <div>
                <label className="block text-xs font-bold text-[#162235] mb-1">
                  {t('fullNameLabel')}
                </label>
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder={language === 'ar' ? 'م. أحمد محمد' : 'Eng. Alex Smith'}
                  className="w-full px-3.5 py-2.5 border border-[#D3DFEE] rounded-xl text-xs sm:text-sm focus:border-[#0F274A] outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#162235] mb-1">
                  {t('emailLabel')}
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="student@platform.edu"
                  className="w-full px-3.5 py-2.5 border border-[#D3DFEE] rounded-xl text-xs sm:text-sm focus:border-[#0F274A] outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#162235] mb-1">
                  {t('subjectLabel')}
                </label>
                <input
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  placeholder={
                    language === 'ar'
                      ? 'استفسار بخصوص الدروس أو التطبيق العملي'
                      : 'Course or lab assignment inquiry'
                  }
                  className="w-full px-3.5 py-2.5 border border-[#D3DFEE] rounded-xl text-xs sm:text-sm focus:border-[#0F274A] outline-hidden"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#162235] mb-1">
                  {t('messageLabel')}
                </label>
                <textarea
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder={
                    language === 'ar' ? 'اكتب استفسارك بالتفصيل...' : 'Write your detailed question...'
                  }
                  className="w-full px-3.5 py-2.5 border border-[#D3DFEE] rounded-xl text-xs sm:text-sm focus:border-[#0F274A] outline-hidden"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl btn-gold group text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                <Send className="w-4 h-4 rtl:rotate-180 transition-transform duration-300 group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
                <span>{t('sendMessageBtn')}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

