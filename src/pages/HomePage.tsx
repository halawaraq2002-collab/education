import React, { useLayoutEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { gsap } from '../lib/gsapSetup';
import { SequentialText } from '../components/SequentialText';
import { CourseSlider3D } from '../components/CourseSlider3D';
import { Logo3D } from '../components/Logo3D';
import {
  BookOpen,
  Sparkles,
  Code2,
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Star,
  Bot,
  ClipboardCheck,
  UserCheck,
  BarChart3,
} from 'lucide-react';

interface HomePageProps {
  setCurrentView: (view: string) => void;
  onSelectCourse: (courseId: string) => void;
  openAuthModal: (tab?: 'login' | 'register') => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  setCurrentView,
  onSelectCourse,
  openAuthModal,
}) => {
  const { courses, language, t } = useAuth();
  const isAr = language === 'ar';
  const pageRef = useRef<HTMLDivElement>(null);

  const projectFeatures = isAr
    ? [
        {
          num: '01',
          title: 'دورات ودروس تعليمية',
          desc: 'مناهج متدرجة تغطي أساسيات الويب من HTML وCSS حتى JavaScript وReact مع شروحات نظرية وأمثلة تطبيقية.',
          icon: BookOpen,
          action: () => setCurrentView('courses'),
        },
        {
          num: '02',
          title: 'محرر أكواد مع معاينة مباشرة',
          desc: 'بيئة برمجية تفاعلية داخل المتصفح لكتابة HTML وCSS وJavaScript ومشاهدة النتائج فورياً.',
          icon: Code2,
          action: () => setCurrentView('workspace'),
        },
        {
          num: '03',
          title: 'تمارين واختبارات',
          desc: 'تطبيقات عملية بعد كل درس واختبارات تقييمية فورية تقيس الفهم وتصحح الإجابات تلقائياً.',
          icon: ClipboardCheck,
          action: () => setCurrentView('courses'),
        },
        {
          num: '04',
          title: 'نظام تسجيل للمستخدمين',
          desc: 'حسابات شخصية مستقلة تتيح للمتعلم إنشاء حساب وتسجيل الدخول وحفظ مشاريعه وأكواده بأمان.',
          icon: UserCheck,
          action: () => openAuthModal('register'),
        },
        {
          num: '05',
          title: 'لوحة لمتابعة تقدم الطلاب',
          desc: 'عرض شامل لنسب الإنجاز، الدروس المكتملة، نتائج الاختبارات، والنقاط والأوسمة المحفزة.',
          icon: BarChart3,
          action: () => setCurrentView('dashboard'),
        },
        {
          num: '06',
          title: 'مساعد ذكي لتصحيح أخطاء الكود',
          desc: 'تحليل ذكي للأخطاء البرمجية يشرح سبب المشكلة ويوجه الطالب لتصحيحها خطوة بخطوة.',
          icon: Bot,
          action: () => setCurrentView('ai-tutor'),
        },
      ]
    : [
        {
          num: '01',
          title: 'Educational Courses & Lessons',
          desc: 'Structured tracks from HTML and CSS to JavaScript and React with clear theory and practical examples.',
          icon: BookOpen,
          action: () => setCurrentView('courses'),
        },
        {
          num: '02',
          title: 'Code Editor with Live Preview',
          desc: 'Interactive in-browser coding workspace supporting HTML, CSS, and JavaScript with instant rendered output.',
          icon: Code2,
          action: () => setCurrentView('workspace'),
        },
        {
          num: '03',
          title: 'Exercises & Quizzes',
          desc: 'Hands-on exercises in every lesson and interactive quizzes with automatic grading and feedback.',
          icon: ClipboardCheck,
          action: () => setCurrentView('courses'),
        },
        {
          num: '04',
          title: 'User Registration System',
          desc: 'Personal accounts enabling learners to sign up, sign in, and securely save their projects and code.',
          icon: UserCheck,
          action: () => openAuthModal('register'),
        },
        {
          num: '05',
          title: 'Student Progress Dashboard',
          desc: 'Comprehensive tracking of completion rates, finished lessons, quiz results, points, and badges.',
          icon: BarChart3,
          action: () => setCurrentView('dashboard'),
        },
        {
          num: '06',
          title: 'Smart AI Code Bug Assistant',
          desc: 'Intelligent error analysis that explains why a bug happens and guides students step-by-step to fix it.',
          icon: Bot,
          action: () => setCurrentView('ai-tutor'),
        },
      ];

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Hero Centered Vertical Reveal
        gsap.fromTo(
          '.hero-emblem-reveal',
          { y: -22, scale: 0.9, opacity: 0 },
          { y: 0, scale: 1, opacity: 1, duration: 0.65, ease: 'back.out(1.4)', clearProps: 'transform,opacity' }
        );

        gsap.fromTo(
          '.hero-badge-reveal',
          { y: 12, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, delay: 0.1, ease: 'power3.out', clearProps: 'transform,opacity' }
        );

        gsap.fromTo(
          '.hero-seq-word',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.045,
            delay: 0.15,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );

        gsap.fromTo(
          '.hero-sub-word',
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.018,
            delay: 0.3,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );

        gsap.fromTo(
          '.hero-glassbar-reveal',
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, delay: 0.42, ease: 'power3.out', clearProps: 'transform,opacity' }
        );

        gsap.fromTo(
          '.hero-btn-reveal',
          { y: 18, scale: 0.95, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.55,
            stagger: 0.12,
            delay: 0.5,
            ease: 'back.out(1.4)',
            clearProps: 'transform,opacity',
          }
        );

        // 2. Hero Parallax Orbs Scrub
        gsap.to('.hero-orb-1', {
          yPercent: 28,
          xPercent: -10,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });

        gsap.to('.hero-orb-2', {
          yPercent: -24,
          xPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });

        // 3. Sequential Section Headings & Descriptions
        gsap.utils.toArray<HTMLElement>('.seq-section-header').forEach((header) => {
          const words = header.querySelectorAll('.section-seq-word');
          if (!words.length) return;
          gsap.fromTo(
            words,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.45,
              stagger: 0.04,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: header,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });

        // 4. Project Form 6-Card Features Grid — Harmonious Alternating Left/Right
        gsap.utils.toArray<HTMLElement>('.platform-feature-card').forEach((card, idx) => {
          const fromX = idx % 2 === 0 ? 52 : -52;
          gsap.fromTo(
            card,
            { x: fromX, y: 18, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.65,
              delay: (idx % 3) * 0.09,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                once: true,
              },
            }
          );
        });

        // 5. Stats Strip — Alternating Right / Left Slide + Counter
        gsap.utils.toArray<HTMLElement>('.stat-card').forEach((card, idx) => {
          const fromX = idx % 2 === 0 ? 48 : -48;
          gsap.fromTo(
            card,
            { x: fromX, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.65,
              delay: idx * 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.stats-section',
                start: 'top 88%',
                once: true,
              },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>('.gsap-counter').forEach((el) => {
          const target = Number(el.dataset.target || '0');
          const suffix = el.dataset.suffix || '';
          const obj = { val: 0 };
          gsap.to(obj, {
            val: target,
            duration: 1.5,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.stats-section',
              start: 'top 86%',
              once: true,
            },
            onUpdate: () => {
              el.textContent = `${Math.round(obj.val).toLocaleString('en-US')}${suffix}`;
            },
          });
        });

        // 6. 3D Courses Slider Entrance Reveal
        gsap.fromTo(
          '.courses-3d-wrap',
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.courses-3d-wrap',
              start: 'top 88%',
              once: true,
            },
          }
        );

        // 7. AI Banner — Text From Right, CTA From Left + Parallax Orb
        gsap.fromTo(
          '.ai-banner-text',
          { x: 56, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.ai-banner-card',
              start: 'top 86%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.ai-banner-cta',
          { x: -56, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.75,
            delay: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.ai-banner-card',
              start: 'top 86%',
              once: true,
            },
          }
        );

        gsap.to('.ai-banner-orb', {
          xPercent: 20,
          yPercent: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: '.ai-banner-card',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8,
          },
        });

        // 8. Testimonials — Alternating Right / Center / Left
        gsap.utils.toArray<HTMLElement>('.testimonial-card').forEach((card, idx) => {
          const fromX = idx === 0 ? 54 : idx === 2 ? -54 : 0;
          const fromY = idx === 1 ? 32 : 0;
          gsap.fromTo(
            card,
            { x: fromX, y: fromY, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.7,
              delay: idx * 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: '.testimonials-grid',
                start: 'top 86%',
                once: true,
              },
            }
          );
        });
      }, pageRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [courses.length]);

  return (
    <div ref={pageRef} className="bg-[#F3F8FA] overflow-x-hidden">
      {/* 1. Hero Section — Centered Vertical Composition & #235367 Atmospheric Gradient Matching Reference Image */}
      <section className="hero-section relative overflow-hidden pt-14 pb-28 sm:pt-16 sm:pb-36 bg-navy-hero text-white">
        <div className="hero-orb-1 absolute -top-24 right-1/4 w-[480px] h-[480px] bg-[#2E6E88]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="hero-orb-2 absolute bottom-10 left-1/4 w-[400px] h-[400px] bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center space-y-6">
          {/* Top-Center 3D Animated Emblem */}
          <div className="hero-emblem-reveal inline-flex items-center justify-center p-4 rounded-2xl bg-white/10 border border-white/25 backdrop-blur-md shadow-2xl">
            <Logo3D size="lg" />
          </div>

          {/* Framed Subtitle Tag */}
          <div className="hero-badge-reveal inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-[#0C242F]/40 border border-white/20 text-[#E5C158] text-xs sm:text-sm font-semibold tracking-wide backdrop-blur-xs">
            <span>{t('heroBadge')}</span>
          </div>

          {/* Centered Large Warm-Gold Main Headline */}
          <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#F0D685] tracking-tight leading-[1.3] font-['Cairo'] text-balance max-w-4xl mx-auto drop-shadow-[0_4px_20px_rgba(0,0,0,0.22)]">
            <SequentialText
              text={`${t('heroHeadlineStart')} ${t('heroHeadlineEnd')}`}
              wordClassName="hero-seq-word"
            />
          </h1>

          {/* Centered Clean Light Subtext */}
          <SequentialText
            as="p"
            text={t('heroSubtext')}
            className="text-base sm:text-lg text-white/90 leading-relaxed max-w-2xl mx-auto font-medium"
            wordClassName="hero-sub-word"
          />

          {/* Centered Dark-Glass Info Bar */}
          <div className="hero-glassbar-reveal inline-flex flex-wrap items-center justify-center gap-4 sm:gap-7 px-5 sm:px-7 py-3 rounded-2xl bg-[#0B222C]/45 border border-white/15 backdrop-blur-md text-xs sm:text-sm text-white/95 shadow-lg">
            <button
              type="button"
              onClick={() => setCurrentView('courses')}
              className="flex items-center gap-2 hover:text-[#F0D685] transition-colors cursor-pointer whitespace-nowrap"
            >
              <GraduationCap className="w-4 h-4 text-[#E5C158] shrink-0" />
              <span>{t('badgeAccreditedCert')}</span>
            </button>

            <span className="hidden sm:inline text-white/25" aria-hidden="true">|</span>

            <button
              type="button"
              onClick={() => setCurrentView('workspace')}
              className="flex items-center gap-2 hover:text-[#F0D685] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Code2 className="w-4 h-4 text-[#E5C158] shrink-0" />
              <span>{t('badgeBuiltinIde')}</span>
            </button>

            <span className="hidden sm:inline text-white/25" aria-hidden="true">|</span>

            <button
              type="button"
              onClick={() => setCurrentView('ai-tutor')}
              className="flex items-center gap-2 hover:text-[#F0D685] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Bot className="w-4 h-4 text-[#E5C158] shrink-0" />
              <span>{t('badgeSmartTutor')}</span>
            </button>
          </div>

          {/* Centered Dual Action Buttons (Gold Primary + Dark-Glass Outlined) */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => setCurrentView('courses')}
              className="hero-btn-reveal px-7 py-3.5 rounded-xl btn-gold text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer group whitespace-nowrap"
            >
              <span>{t('exploreCoursesBtn')}</span>
              {isAr ? (
                <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
              ) : (
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setCurrentView('workspace')}
              className="hero-btn-reveal btn-navy-animated px-7 py-3.5 rounded-xl bg-[#0F2C38]/55 hover:bg-[#163C4B]/75 text-white font-bold text-sm sm:text-base border border-white/25 hover:border-[#E5C158]/70 backdrop-blur-md flex items-center justify-center gap-2 cursor-pointer group whitespace-nowrap shadow-lg"
            >
              <Code2 className="w-5 h-5 text-[#E5C158] group-hover:rotate-12 transition-transform duration-300" />
              <span>{t('startFreeBtn')}</span>
            </button>
          </div>
        </div>

        {/* Smooth Bottom Mist Fade Transitioning into Page Background */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-24 sm:h-32 pointer-events-none"
          style={{
            background:
              'linear-gradient(to top, #F3F8FA 0%, rgba(243, 248, 250, 0.72) 42%, rgba(243, 248, 250, 0) 100%)',
          }}
        />
      </section>

      {/* 2. Features Section (6 Verbatim Project Form Components) Directly Below Hero */}
      <section className="py-16 sm:py-20 bg-[#F3F8FA] border-b border-[#C9DCE3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="seq-section-header text-center max-w-3xl mx-auto mb-12 space-y-3">
            <p className="text-xs font-bold text-[#9A7418] tracking-wide">
              {isAr ? 'مكونات المنصة التعليمية المتكاملة' : 'CORE PLATFORM CAPABILITIES'}
            </p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#235367] font-['Cairo'] text-balance">
              <SequentialText
                text={isAr ? 'مميزات المنصة التعليمية' : 'Platform Features'}
                wordClassName="section-seq-word"
              />
            </h2>
            <SequentialText
              as="p"
              text={
                isAr
                  ? 'ست ركائز أساسية تمنحك تجربة تعلم متكاملة تجمع بين الشرح المنهجي، التطبيق المباشر، والتوجيه الذكي.'
                  : 'Six essential pillars delivering a complete learning journey from structured lessons to real-time coding and AI guidance.'
              }
              className="text-sm sm:text-base text-[#4C6B78]"
              wordClassName="section-seq-word"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projectFeatures.map((feat) => {
              const Icon = feat.icon;
              return (
                <button
                  key={feat.num}
                  type="button"
                  onClick={feat.action}
                  className="platform-feature-card text-start bg-white p-7 rounded-2xl border border-[#C9DCE3] hover:border-[#D4AF37] hover:shadow-lg transition-all duration-300 flex flex-col justify-between gap-5 group cursor-pointer"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#13303D] to-[#235367] text-[#E5C158] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-sm font-bold text-[#9A7418] tabular-nums">
                        {feat.num}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-[#235367] group-hover:text-[#235367] transition-colors font-['Cairo']">
                      {feat.title}
                    </h3>

                    <p className="text-sm text-[#4C6B78] leading-relaxed">{feat.desc}</p>
                  </div>

                  <div className="pt-3 border-t border-[#E6EEF7] flex items-center justify-between text-xs font-bold text-[#235367] group-hover:text-[#9A7418] transition-colors">
                    <span>{isAr ? 'استكشف الآن' : 'Explore Now'}</span>
                    {isAr ? (
                      <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                    ) : (
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Statistics Section */}
      <section className="stats-section py-12 bg-white border-b border-[#C9DCE3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="stat-card p-5 rounded-2xl bg-[#F3F8FA] border border-[#C9DCE3] shadow-2xs">
              <div
                className="gsap-counter text-3xl sm:text-4xl font-black text-[#235367] font-['Cairo'] tabular-nums"
                data-target="12500"
                data-suffix="+"
              >
                12,500+
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#4C6B78] mt-1">
                {t('statStudents')}
              </div>
            </div>

            <div className="stat-card p-5 rounded-2xl bg-[#E6F0F4] border border-[#235367]/15 shadow-2xs">
              <div
                className="gsap-counter text-3xl sm:text-4xl font-black text-[#235367] font-['Cairo'] tabular-nums"
                data-target={String(courses.length)}
                data-suffix=""
              >
                {courses.length}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#4C6B78] mt-1">
                {t('statTracks')}
              </div>
            </div>

            <div className="stat-card p-5 rounded-2xl bg-[#FBF6E6] border border-[#D4AF37]/45 shadow-2xs">
              <div
                className="gsap-counter text-3xl sm:text-4xl font-black text-[#9A7418] font-['Cairo'] tabular-nums"
                data-target="140"
                data-suffix="+"
              >
                140+
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#4C6B78] mt-1">
                {t('statLessons')}
              </div>
            </div>

            <div className="stat-card p-5 rounded-2xl bg-[#E6F0F4] border border-[#235367]/15 shadow-2xs">
              <div
                className="gsap-counter text-3xl sm:text-4xl font-black text-[#235367] font-['Cairo'] tabular-nums"
                data-target="48000"
                data-suffix="+"
              >
                48,000+
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#4C6B78] mt-1">
                {t('statExercises')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Featured Courses Section — 3D Slider with Transparent Background & Arrows Only */}
      <section className="py-20 bg-transparent overflow-x-clip">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="seq-section-header text-center max-w-3xl mx-auto mb-10 space-y-3">
            <p className="text-xs font-bold text-[#9A7418] tracking-wide">{t('curriculumTag')}</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#235367] font-['Cairo']">
              <SequentialText
                text={t('featuredCoursesTitle')}
                wordClassName="section-seq-word"
              />
            </h2>
            <SequentialText
              as="p"
              text={t('featuredCoursesSub')}
              className="text-sm sm:text-base text-[#4C6B78]"
              wordClassName="section-seq-word"
            />
          </div>

          <div className="courses-3d-wrap bg-transparent">
            <CourseSlider3D
              courses={courses.slice(0, 6)}
              isAr={isAr}
              onSelectCourse={onSelectCourse}
              onOpenWorkspace={() => setCurrentView('workspace')}
              lessonsCountSuffix={t('lessonsCountSuffix')}
              courseDetailsBtn={t('courseDetailsBtn')}
              startFreeBtn={t('startFreeBtn')}
            />
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => setCurrentView('courses')}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl btn-gold text-sm cursor-pointer group"
            >
              <span>{t('viewAllCoursesBtn')}</span>
              {isAr ? (
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              ) : (
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              )}
            </button>
          </div>
        </div>
      </section>

      {/* 5. AI Assistant Promotional Section */}
      <section className="py-20 bg-[#F3F8FA] border-y border-[#C9DCE3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ai-banner-card bg-navy-hero rounded-3xl p-8 sm:p-12 lg:p-16 text-white shadow-2xl relative overflow-hidden border-2 border-[#D4AF37]/60">
            <div className="ai-banner-orb absolute -left-20 -bottom-20 w-80 h-80 bg-[#D4AF37]/20 rounded-full blur-2xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="ai-banner-text lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 text-[#E5C158] text-xs font-bold">
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <span>{t('aiBannerTag')}</span>
                </div>
                <h2 className="text-2xl sm:text-4xl font-extrabold font-['Cairo']">
                  {t('aiBannerTitle')}
                </h2>
                <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-2xl">
                  {t('aiBannerSub')}
                </p>
                <div className="pt-2 flex flex-wrap gap-4 text-xs font-semibold">
                  <span className="flex items-center gap-1.5 bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg">
                    {t('aiPoint1')}
                  </span>
                  <span className="flex items-center gap-1.5 bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg">
                    {t('aiPoint2')}
                  </span>
                  <span className="flex items-center gap-1.5 bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg">
                    {t('aiPoint3')}
                  </span>
                </div>
              </div>

              <div
                className={`ai-banner-cta lg:col-span-4 text-center ${
                  isAr ? 'lg:text-left' : 'lg:text-right'
                }`}
              >
                <button
                  onClick={() => setCurrentView('ai-tutor')}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl btn-gold text-base cursor-pointer"
                >
                  {t('tryAiBtn')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Student Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="seq-section-header text-center max-w-2xl mx-auto mb-16 space-y-3">
            <p className="text-xs font-bold text-[#9A7418] tracking-wide">{t('testimonialsTag')}</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#235367] font-['Cairo']">
              <SequentialText text={t('testimonialsTitle')} wordClassName="section-seq-word" />
            </h2>
            <SequentialText
              as="p"
              text={t('testimonialsSub')}
              className="text-sm sm:text-base text-[#4C6B78]"
              wordClassName="section-seq-word"
            />
          </div>

          <div className="testimonials-grid grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="testimonial-card bg-[#F3F8FA] p-6 rounded-2xl border border-[#C9DCE3] shadow-xs space-y-4">
              <div className="flex items-center gap-1 text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-[#142F3A] leading-relaxed italic">
                {isAr
                  ? '"المحرر التفاعلي مع المساعد الذكي وفّر علي ساعات من البحث. فكرة شرح الأخطاء بالعربية مع الحفاظ على المصطلحات ممتازة جداً."'
                  : '"The interactive IDE with AI guidance saved me hours of debugging. Having errors explained step-by-step is truly phenomenal."'}
              </p>
              <div className="pt-2 border-t border-[#C9DCE3] flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#13303D] to-[#2B657D] text-white font-bold flex items-center justify-center text-sm">
                  {isAr ? 'ع' : 'A'}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#235367]">
                    {isAr ? 'عبد الرحمن الغامدي' : 'Abdulrahman Al-Ghamdi'}
                  </h4>
                  <p className="text-[11px] text-[#4C6B78]">
                    {isAr ? 'طالب هندسة برمجيات' : 'Software Engineering Student'}
                  </p>
                </div>
              </div>
            </div>

            <div className="testimonial-card bg-[#F3F8FA] p-6 rounded-2xl border border-[#C9DCE3] shadow-xs space-y-4">
              <div className="flex items-center gap-1 text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-[#142F3A] leading-relaxed italic">
                {isAr
                  ? '"أفضل منصة تعليمية ساعدتني في إتقان تطوير الويب وبناء موقع حقيقي بجدارة. التدرج من HTML حتى React واضح وسلس للغاية."'
                  : '"The best educational platform that guided me to master web development and build a production web application. Smooth progression from HTML to React."'}
              </p>
              <div className="pt-2 border-t border-[#C9DCE3] flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37] text-[#0F2630] font-bold flex items-center justify-center text-sm">
                  {isAr ? 'س' : 'S'}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#235367]">
                    {isAr ? 'سارة القحطاني' : 'Sara Al-Qahtani'}
                  </h4>
                  <p className="text-[11px] text-[#4C6B78]">
                    {isAr ? 'مطورة واجهات أمامية' : 'Frontend Web Developer'}
                  </p>
                </div>
              </div>
            </div>

            <div className="testimonial-card bg-[#F3F8FA] p-6 rounded-2xl border border-[#C9DCE3] shadow-xs space-y-4">
              <div className="flex items-center gap-1 text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-[#142F3A] leading-relaxed italic">
                {isAr
                  ? '"نظام الاختبارات التفاعلية والدرجات الفورية يعطي حافزاً كبيراً للاستمرار وجمع النقاط والشارات التعليمية."'
                  : '"The interactive quizzes and automated grading give immense motivation to study and earn honors badges."'}
              </p>
              <div className="pt-2 border-t border-[#C9DCE3] flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#13303D] to-[#2B657D] text-white font-bold flex items-center justify-center text-sm">
                  {isAr ? 'ي' : 'Y'}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#235367]">
                    {isAr ? 'يوسف النجار' : 'Youssef El-Naggar'}
                  </h4>
                  <p className="text-[11px] text-[#4C6B78]">
                    {isAr ? 'طالب تقنية معلومات' : 'IT Student'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

