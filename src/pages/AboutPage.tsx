import React, { useLayoutEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { gsap } from '../lib/gsapSetup';
import { GraduationCap, CheckCircle2 } from 'lucide-react';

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
          '.about-reveal',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }, pageRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <div ref={pageRef} className="bg-[#F5F8FC] min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Main Card */}
        <div className="about-reveal bg-white p-8 sm:p-12 rounded-3xl border border-[#D3DFEE] shadow-xs space-y-6 text-center md:text-start">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#061124] via-[#0B1F3E] to-[#1A3F73] text-white flex items-center justify-center mx-auto md:mx-0 shadow-lg shadow-[#0F274A]/25 border border-[#D4AF37]/40">
            <GraduationCap className="w-9 h-9 text-[#D4AF37]" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold text-[#9A7418] tracking-wider uppercase px-3 py-1 rounded-full bg-[#FBF6E6] border border-[#D4AF37]/40 inline-block">
              {t('aboutProjectBadge')}
            </span>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#0F274A] font-['Cairo']">
              {t('aboutTitle')}
            </h1>
            <p className="text-sm sm:text-base text-[#5B6B82] leading-relaxed">{t('aboutSub')}</p>
          </div>

          <div className="pt-4 border-t border-[#E6EEF7] space-y-4 text-sm text-[#162235] leading-relaxed text-start">
            <h3 className="font-bold text-[#0F274A] text-base">
              {language === 'ar' ? 'الرؤية والرسالة التعليمية:' : 'Educational Vision & Mission:'}
            </h3>
            <p>
              {language === 'ar'
                ? 'تجسير الفجوة بين المقررات النظرية واحتياجات سوق العمل التقني المعاصر من خلال توفير بيئة برمجية تفاعلية مباشرة داخل المتصفح، مدعومة بتقنيات الذكاء الاصطناعي التعليمي، لتدريب الطلاب على منهجية التفكير التحليلي وحل المشكلات بدلاً من التلقين.'
                : 'Bridging the gap between theoretical curricula and modern software industry demands by providing an interactive in-browser development environment powered by pedagogical AI, training students in algorithmic problem-solving rather than rote memorization.'}
            </p>

            <h3 className="font-bold text-[#0F274A] text-base pt-2">
              {language === 'ar' ? 'أبرز الخصائص والابتكارات:' : 'Key Platform Innovations:'}
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm text-[#5B6B82]">
              <li className="about-reveal flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0F274A] shrink-0" />
                <span>
                  {language === 'ar'
                    ? 'محرر أكواد حقيقي مدمج يدعم HTML و CSS و JavaScript مع المعاينة الحية الفورية.'
                    : 'Integrated real-time code editor supporting HTML, CSS, and JavaScript with responsive live preview.'}
                </span>
              </li>
              <li className="about-reveal flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0F274A] shrink-0" />
                <span>
                  {language === 'ar'
                    ? 'مرشد ذكاء اصطناعي تعليمي يقدم التوجيه والتحليل دون حرق الحلول البرمجية.'
                    : 'Dedicated pedagogical AI assistant providing diagnostic hints without spoiling answers.'}
                </span>
              </li>
              <li className="about-reveal flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0F274A] shrink-0" />
                <span>
                  {language === 'ar'
                    ? 'نظام تقييم واختبارات قياس معتمد بنقاط وشارات تميز تعليمية.'
                    : 'Accredited assessment system with automated grading, instant feedback, and merit badges.'}
                </span>
              </li>
              <li className="about-reveal flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0F274A] shrink-0" />
                <span>
                  {language === 'ar'
                    ? 'هوية بصرية راقية باللونين الكحلي وتدرجاته مع الذهب الملكي وحركات GSAP السلسة.'
                    : 'Prestigious visual identity featuring deep navy blue gradients, royal gold buttons, and smooth GSAP motion.'}
                </span>
              </li>
            </ul>
          </div>

          <div className="pt-6 flex justify-center md:justify-start">
            <button
              onClick={() => setCurrentView('courses')}
              className="px-7 py-3 rounded-xl btn-gold text-sm cursor-pointer"
            >
              {t('exploreAccreditedCoursesBtn')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
