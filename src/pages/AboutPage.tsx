import React, { useLayoutEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { gsap } from '../lib/gsapSetup';
import { SequentialText } from '../components/SequentialText';
import { GraduationCap, CheckCircle2, ArrowLeft } from 'lucide-react';

export const AboutPage: React.FC<{ setCurrentView: (view: string) => void }> = ({
  setCurrentView,
}) => {
  const { language, t } = useAuth();
  const pageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.about-hero-right',
          { x: 52, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.7, ease: 'power3.out', clearProps: 'transform,opacity' }
        );

        gsap.fromTo(
          '.about-seq-word',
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
          '.about-card-left',
          { x: -52, y: 18, opacity: 0 },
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

        gsap.utils.toArray<HTMLElement>('.about-bullet-item').forEach((item, idx) => {
          const fromX = idx % 2 === 0 ? 44 : -44;
          gsap.fromTo(
            item,
            { x: fromX, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.55,
              delay: idx * 0.06,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: item,
                start: 'top 92%',
                once: true,
              },
            }
          );
        });
      }, pageRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={pageRef} className="bg-[#F3F8FA] min-h-screen overflow-x-hidden">
      {/* Navy Gradient Hero Header */}
      <div className="bg-navy-hero text-white py-12 border-b-4 border-[#D4AF37]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="about-hero-right flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-start">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#0B1E26] via-[#13303D] to-[#235367] text-white flex items-center justify-center shrink-0 shadow-lg shadow-[#020813]/40 border border-[#D4AF37]/50">
              <GraduationCap className="w-9 h-9 text-[#E5C158]" />
            </div>

            <div className="space-y-2.5">
              <span className="text-xs font-bold text-[#E5C158] tracking-wider uppercase px-3 py-1 rounded-full bg-white/10 border border-[#D4AF37]/40 inline-block">
                {t('aboutProjectBadge')}
              </span>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-['Cairo'] leading-snug">
                <SequentialText text={t('aboutTitle')} wordClassName="about-seq-word" />
              </h1>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-3xl">
                <SequentialText text={t('aboutSub')} wordClassName="about-seq-word" />
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="about-card-left bg-white p-8 sm:p-12 rounded-3xl border border-[#C9DCE3] shadow-sm space-y-6">
          <div className="space-y-4 text-sm text-[#142F3A] leading-relaxed text-start">
            <h3 className="font-bold text-[#235367] text-base">
              {language === 'ar' ? 'الرؤية والرسالة التعليمية:' : 'Educational Vision & Mission:'}
            </h3>
            <p>
              {language === 'ar'
                ? 'تجسير الفجوة بين المقررات النظرية واحتياجات سوق العمل التقني المعاصر من خلال توفير بيئة برمجية تفاعلية مباشرة داخل المتصفح، مدعومة بتقنيات الذكاء الاصطناعي التعليمي، لتدريب الطلاب على منهجية التفكير التحليلي وحل المشكلات بدلاً من التلقين.'
                : 'Bridging the gap between theoretical curricula and modern software industry demands by providing an interactive in-browser development environment powered by pedagogical AI, training students in algorithmic problem-solving rather than rote memorization.'}
            </p>

            <h3 className="font-bold text-[#235367] text-base pt-2">
              {language === 'ar' ? 'أبرز الخصائص والابتكارات:' : 'Key Platform Innovations:'}
            </h3>
            <ul className="space-y-3 text-xs sm:text-sm text-[#4C6B78]">
              <li className="about-bullet-item flex items-center gap-2.5 p-3 rounded-xl bg-[#F3F8FA] border border-[#E6EEF7]">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>
                  {language === 'ar'
                    ? 'محرر أكواد حقيقي مدمج يدعم HTML و CSS و JavaScript مع المعاينة الحية الفورية.'
                    : 'Integrated real-time code editor supporting HTML, CSS, and JavaScript with responsive live preview.'}
                </span>
              </li>
              <li className="about-bullet-item flex items-center gap-2.5 p-3 rounded-xl bg-[#F3F8FA] border border-[#E6EEF7]">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>
                  {language === 'ar'
                    ? 'مرشد ذكاء اصطناعي تعليمي يقدم التوجيه والتحليل دون حرق الحلول البرمجية.'
                    : 'Dedicated pedagogical AI assistant providing diagnostic hints without spoiling answers.'}
                </span>
              </li>
              <li className="about-bullet-item flex items-center gap-2.5 p-3 rounded-xl bg-[#F3F8FA] border border-[#E6EEF7]">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>
                  {language === 'ar'
                    ? 'نظام تقييم واختبارات قياس معتمد بنقاط وشارات تميز تعليمية.'
                    : 'Accredited assessment system with automated grading, instant feedback, and merit badges.'}
                </span>
              </li>
              <li className="about-bullet-item flex items-center gap-2.5 p-3 rounded-xl bg-[#F3F8FA] border border-[#E6EEF7]">
                <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>
                  {language === 'ar'
                    ? 'هوية بصرية راقية باللونين الكحلي وتدرجاته مع الذهب الملكي وحركات GSAP السلسة.'
                    : 'Prestigious visual identity featuring deep navy blue gradients, royal gold buttons, and smooth GSAP motion.'}
                </span>
              </li>
            </ul>
          </div>

          <div className="pt-4 border-t border-[#E6EEF7] flex justify-center md:justify-start">
            <button
              onClick={() => setCurrentView('courses')}
              className="px-7 py-3 rounded-xl btn-gold group text-sm flex items-center gap-2 cursor-pointer"
            >
              <span>{t('exploreAccreditedCoursesBtn')}</span>
              <ArrowLeft className="w-4 h-4 ltr:rotate-180 transition-transform duration-300 group-hover:-translate-x-1 ltr:group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

