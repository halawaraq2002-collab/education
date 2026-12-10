import React, { useLayoutEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { gsap } from '../lib/gsapSetup';
import { SequentialText } from '../components/SequentialText';
import {
  BookOpen,
  Sparkles,
  Code2,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  GraduationCap,
  Terminal,
  Award,
  Star,
} from 'lucide-react';

interface HomePageProps {
  setCurrentView: (view: string) => void;
  onSelectCourse: (courseId: string) => void;
  openAuthModal: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  setCurrentView,
  onSelectCourse,
}) => {
  const { courses, language, t } = useAuth();
  const isAr = language === 'ar';
  const pageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        // 1. Hero Sequential Word-by-Word Typography + Symmetrical Left/Right Entrance
        gsap.fromTo(
          '.hero-badge-reveal',
          { x: 40, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' }
        );

        gsap.fromTo(
          '.hero-seq-word',
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.045,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );

        gsap.fromTo(
          '.hero-sub-word',
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.02,
            delay: 0.25,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );

        gsap.fromTo(
          '.hero-btn-reveal',
          { y: 20, scale: 0.94, opacity: 0 },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 0.55,
            stagger: 0.12,
            delay: 0.45,
            ease: 'back.out(1.4)',
            clearProps: 'transform,opacity',
          }
        );

        gsap.fromTo(
          '.hero-ide-card',
          { x: -64, opacity: 0, scale: 0.95 },
          {
            x: 0,
            opacity: 1,
            scale: 1,
            duration: 0.85,
            delay: 0.22,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );

        // 2. Hero Parallax Orbs & IDE Scrub
        gsap.to('.hero-orb-1', {
          yPercent: 32,
          xPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });

        gsap.to('.hero-orb-2', {
          yPercent: -28,
          xPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });

        gsap.to('.hero-parallax-ide', {
          y: -44,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-section',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.9,
          },
        });

        // 3. Stats Strip — Alternating Right / Left Slide + Counter
        document.querySelectorAll<HTMLElement>('.stat-card').forEach((card, idx) => {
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

        document.querySelectorAll<HTMLElement>('.gsap-counter').forEach((el) => {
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

        // 4. Sequential Section Headings & Descriptions
        document.querySelectorAll<HTMLElement>('.seq-section-header').forEach((header) => {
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

        // 5. Core Pillars — Harmonious Right, Center, Left Entrance
        document.querySelectorAll<HTMLElement>('.pillar-card').forEach((card, idx) => {
          const fromX = idx === 0 ? 55 : idx === 2 ? -55 : 0;
          const fromY = idx === 1 ? 36 : 0;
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
                trigger: '.pillars-grid',
                start: 'top 86%',
                once: true,
              },
            }
          );
        });

        // 6. Course Cards — Alternating Right / Left Slide + Parallax Image
        document.querySelectorAll<HTMLElement>('.course-card').forEach((card, idx) => {
          const fromX = idx % 2 === 0 ? 52 : -52;
          gsap.fromTo(
            card,
            { x: fromX, y: 20, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.7,
              delay: (idx % 3) * 0.1,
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

        document.querySelectorAll<HTMLElement>('.parallax-img').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -8, scale: 1.12 },
            {
              yPercent: 8,
              scale: 1.12,
              ease: 'none',
              scrollTrigger: {
                trigger: img.parentElement,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        });

        // 7. Why Choose Us — Alternating Right / Center / Left
        document.querySelectorAll<HTMLElement>('.feature-card').forEach((card, idx) => {
          const fromX = idx === 0 ? 56 : idx === 2 ? -56 : 0;
          const fromY = idx === 1 ? 36 : 0;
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
                trigger: '.features-grid',
                start: 'top 86%',
                once: true,
              },
            }
          );
        });

        // 8. AI Banner — Text From Right, CTA From Left + Parallax Orb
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

        // 9. Testimonials — Alternating Right / Center / Left
        document.querySelectorAll<HTMLElement>('.testimonial-card').forEach((card, idx) => {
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
    <div ref={pageRef} className="bg-[#F5F8FC] overflow-x-hidden">
      {/* Hero Section — Layered Multi-Stop Royal Navy Gradient + Gold CTAs + Parallax */}
      <section className="hero-section relative overflow-hidden pt-14 pb-24 md:py-24 bg-navy-hero text-white border-b-4 border-[#D4AF37]">
        <div className="hero-orb-1 absolute -top-24 right-0 w-[460px] h-[460px] bg-[#2559A7]/30 rounded-full blur-3xl pointer-events-none" />
        <div className="hero-orb-2 absolute -bottom-24 left-0 w-[400px] h-[400px] bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Main Text & CTAs */}
            <div
              className={`lg:col-span-7 space-y-6 text-center ${
                isAr ? 'lg:text-right' : 'lg:text-left'
              }`}
            >
              {/* Badge */}
              <div className="hero-badge-reveal inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-[#D4AF37]/45 text-[#E5C158] text-xs font-bold shadow-2xs backdrop-blur-xs">
                <GraduationCap className="w-4 h-4 text-[#D4AF37]" />
                <span>{t('heroBadge')}</span>
              </div>

              {/* Main Headline with Sequential Word-by-Word Reveal */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.28] font-['Cairo']">
                <SequentialText
                  text={t('heroHeadlineStart')}
                  wordClassName="hero-seq-word"
                />{' '}
                <span className="text-[#E5C158] relative inline-block">
                  <SequentialText
                    text={t('heroHeadlineEnd')}
                    wordClassName="hero-seq-word"
                  />
                  <svg
                    className="absolute w-full h-3 -bottom-1 right-0 text-[#D4AF37] opacity-80"
                    viewBox="0 0 100 20"
                    preserveAspectRatio="none"
                  >
                    <path
                      d="M0,15 Q50,0 100,15"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              {/* Supporting Copy Sequential Reveal */}
              <SequentialText
                as="p"
                text={t('heroSubtext')}
                className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl mx-auto lg:mx-0"
                wordClassName="hero-sub-word"
              />

              {/* Animated Gold CTA Buttons */}
              <div
                className={`flex flex-col sm:flex-row items-center justify-center ${
                  isAr ? 'lg:justify-start' : 'lg:justify-start'
                } gap-3.5 pt-2`}
              >
                <button
                  onClick={() => setCurrentView('courses')}
                  className="hero-btn-reveal w-full sm:w-auto px-8 py-3.5 rounded-xl btn-gold text-base flex items-center justify-center gap-2 cursor-pointer group"
                >
                  <span>{t('exploreCoursesBtn')}</span>
                  {isAr ? (
                    <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1.5 transition-transform duration-300" />
                  ) : (
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
                  )}
                </button>

                <button
                  onClick={() => setCurrentView('workspace')}
                  className="hero-btn-reveal btn-navy-animated w-full sm:w-auto px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-base border border-[#D4AF37]/65 backdrop-blur-xs shadow-xs flex items-center justify-center gap-2 cursor-pointer group"
                >
                  <Code2 className="w-5 h-5 text-[#E5C158] group-hover:rotate-12 transition-transform duration-300" />
                  <span>{t('startFreeBtn')}</span>
                </button>
              </div>

              {/* Trust Indicators */}
              <div
                className={`pt-4 flex flex-wrap items-center justify-center ${
                  isAr ? 'lg:justify-start' : 'lg:justify-start'
                } gap-6 text-xs text-slate-300`}
              >
                <div className="hero-btn-reveal flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                  <span>{t('badgeBuiltinIde')}</span>
                </div>
                <div className="hero-btn-reveal flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                  <span>{t('badgeSmartTutor')}</span>
                </div>
                <div className="hero-btn-reveal flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
                  <span>{t('badgeAccreditedCert')}</span>
                </div>
              </div>
            </div>

            {/* Left Column: High-Tech Interactive IDE Visual with Parallax */}
            <div className="lg:col-span-5 relative hero-parallax-ide">
              <div className="hero-ide-card relative mx-auto max-w-md lg:max-w-none">
                <div className="rounded-2xl bg-[#071122] p-4 sm:p-5 shadow-2xl border-2 border-[#D4AF37]/55 text-white relative">
                  <div className="flex items-center justify-between pb-3 mb-3 border-b border-white/10 text-xs">
                    <div className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-400" />
                      <div className="w-3 h-3 rounded-full bg-emerald-400" />
                    </div>
                    <div className="text-slate-400 font-mono text-[11px] flex items-center gap-1">
                      <Terminal className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>workspace/main.js</span>
                    </div>
                    <span className="text-[10px] bg-[#D4AF37] text-[#07152B] px-2 py-0.5 rounded font-extrabold">
                      LIVE IDE
                    </span>
                  </div>

                  <div
                    className="font-mono text-xs text-left leading-relaxed text-slate-300 pb-3"
                    dir="ltr"
                  >
                    <div className="text-slate-500">// Full-Stack Web Engineering 2026</div>
                    <div>
                      <span className="text-[#E5C158]">const</span> student ={' '}
                      <span className="text-sky-400">new</span>{' '}
                      <span className="text-amber-300">WebDeveloper</span>();
                    </div>
                    <div>
                      student.<span className="text-sky-300">learnCourse</span>(
                      <span className="text-emerald-300">'HTML, CSS, JS, React'</span>);
                    </div>
                    <div>
                      student.<span className="text-sky-300">askAiAssistant</span>(
                      <span className="text-emerald-300">'Diagnose &amp; Optimize Code'</span>);
                    </div>
                    <div className="text-slate-400">// Mastery Level: Honor Grade (A+)</div>
                  </div>

                  <div
                    className={`mt-2 p-3 bg-white text-[#162235] rounded-xl ${
                      isAr ? 'text-right' : 'text-left'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1 text-[11px]">
                      <span className="font-bold text-[#0F274A]">
                        {isAr ? 'معاينة حية للمشروع' : 'Live Responsive Output'}
                      </span>
                      <span className="text-[10px] bg-[#EAF0F8] text-[#0F274A] px-1.5 py-0.5 rounded font-semibold">
                        {isAr ? 'استجابة 100%' : '100% Mobile Ready'}
                      </span>
                    </div>
                    <div className="bg-[#F5F8FC] border border-[#D4AF37]/40 p-2.5 rounded-lg flex items-center justify-between">
                      <div className="text-xs font-bold text-[#0F274A]">
                        {isAr ? 'منصة تطوير الويب التفاعلية' : 'Interactive Web Platform'}
                      </div>
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#0B1F3E] to-[#1D4680] text-[#E5C158] flex items-center justify-center text-[10px] font-bold">
                        A+
                      </div>
                    </div>
                  </div>

                  <div
                    className={`absolute -bottom-6 ${
                      isAr ? '-right-4 sm:-right-7' : '-left-4 sm:-left-7'
                    } bg-white text-[#162235] p-3.5 rounded-xl shadow-xl border border-[#D3DFEE] flex items-center gap-3`}
                  >
                    <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#E5C158] to-[#B88E24] text-[#07152B] flex items-center justify-center shrink-0">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div className={isAr ? 'text-right' : 'text-left'}>
                      <div className="text-xs font-bold text-[#0F274A]">
                        {isAr ? 'مساعد الذكاء الاصطناعي' : 'Smart AI Assistant'}
                      </div>
                      <div className="text-[11px] text-[#5B6B82]">
                        {isAr
                          ? 'كودك سليم ومتوافق مع المعايير العالمية!'
                          : 'Syntax verified against W3C standards!'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="stats-section py-12 bg-white border-b border-[#D3DFEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div className="stat-card p-5 rounded-2xl bg-[#F5F8FC] border border-[#D3DFEE] shadow-2xs">
              <div
                className="gsap-counter text-3xl sm:text-4xl font-black text-[#0F274A] font-['Cairo']"
                data-target="12500"
                data-suffix="+"
              >
                12,500+
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#5B6B82] mt-1">
                {t('statStudents')}
              </div>
            </div>

            <div className="stat-card p-5 rounded-2xl bg-[#EAF0F8] border border-[#0F274A]/15 shadow-2xs">
              <div
                className="gsap-counter text-3xl sm:text-4xl font-black text-[#0F274A] font-['Cairo']"
                data-target={String(courses.length)}
                data-suffix=""
              >
                {courses.length}
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#5B6B82] mt-1">
                {t('statTracks')}
              </div>
            </div>

            <div className="stat-card p-5 rounded-2xl bg-[#FBF6E6] border border-[#D4AF37]/45 shadow-2xs">
              <div
                className="gsap-counter text-3xl sm:text-4xl font-black text-[#9A7418] font-['Cairo']"
                data-target="140"
                data-suffix="+"
              >
                140+
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#5B6B82] mt-1">
                {t('statLessons')}
              </div>
            </div>

            <div className="stat-card p-5 rounded-2xl bg-[#EAF0F8] border border-[#0F274A]/15 shadow-2xs">
              <div
                className="gsap-counter text-3xl sm:text-4xl font-black text-[#0F274A] font-['Cairo']"
                data-target="48000"
                data-suffix="+"
              >
                48,000+
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[#5B6B82] mt-1">
                {t('statExercises')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses Section with Harmonized Navy-Gold Images & Left/Right Motion */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="seq-section-header text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-[#9A7418] tracking-wider uppercase px-3 py-1 rounded-full bg-[#FBF6E6] border border-[#D4AF37]/40 inline-block">
              {t('curriculumTag')}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F274A]">
              <SequentialText
                text={t('featuredCoursesTitle')}
                wordClassName="section-seq-word"
              />
            </h2>
            <SequentialText
              as="p"
              text={t('featuredCoursesSub')}
              className="text-sm sm:text-base text-[#5B6B82]"
              wordClassName="section-seq-word"
            />
          </div>

          {/* 3 Core Tracks Pillars */}
          <div className="pillars-grid grid grid-cols-1 md:grid-cols-3 gap-6 mb-14 text-start">
            <div
              onClick={() => setCurrentView('paths')}
              className="pillar-card p-6 rounded-3xl bg-[#F5F8FC] border border-[#D3DFEE] hover:border-[#0F274A] transition-all cursor-pointer shadow-2xs space-y-3 group"
            >
              <div className="flex justify-between items-center">
                <span className="text-2xl">🎨</span>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#0B1F3E] to-[#1A3F73] text-white">
                  {isAr ? 'المسار 1' : 'Track 1'}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#0F274A] group-hover:text-[#1D4680] transition-colors">
                {isAr ? 'مسار الواجهات (Frontend)' : 'Frontend Track'}
              </h3>
              <p className="text-xs text-[#5B6B82] leading-relaxed">
                {isAr
                  ? 'HTML5 و CSS3 و JavaScript الحديثة وتصميم المواقع المتجاوبة وأطر العمل بـ React.js.'
                  : 'Modern HTML5, CSS3, ES6+ JavaScript, Responsive Design, and React.js components.'}
              </p>
            </div>

            <div
              onClick={() => setCurrentView('paths')}
              className="pillar-card p-6 rounded-3xl bg-[#F5F8FC] border border-[#D3DFEE] hover:border-[#0F274A] transition-all cursor-pointer shadow-2xs space-y-3 group"
            >
              <div className="flex justify-between items-center">
                <span className="text-2xl">⚙️</span>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-gradient-to-r from-[#0B1F3E] to-[#1A3F73] text-white">
                  {isAr ? 'المسار 2' : 'Track 2'}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#0F274A] group-hover:text-[#1D4680] transition-colors">
                {isAr ? 'مسار الخادم والبيانات (Backend)' : 'Backend & DB Track'}
              </h3>
              <p className="text-xs text-[#5B6B82] leading-relaxed">
                {isAr
                  ? 'إدارة الإصدارات بـ Git/GitHub، بناء خوادم Node.js و Express، ومخططات قواعد البيانات و SQL.'
                  : 'Git & GitHub, Node.js & Express REST APIs, and relational SQL database modeling.'}
              </p>
            </div>

            <div
              onClick={() => setCurrentView('paths')}
              className="pillar-card p-6 rounded-3xl bg-[#F5F8FC] border border-[#D3DFEE] hover:border-[#D4AF37] transition-all cursor-pointer shadow-2xs space-y-3 group"
            >
              <div className="flex justify-between items-center">
                <span className="text-2xl">🚀</span>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#D4AF37] text-[#07152B]">
                  {isAr ? 'المسار 3' : 'Track 3'}
                </span>
              </div>
              <h3 className="text-lg font-bold text-[#0F274A] group-hover:text-[#1D4680] transition-colors">
                {isAr ? 'التطوير الشامل والنشر (Full-Stack)' : 'Full-Stack & Cloud'}
              </h3>
              <p className="text-xs text-[#5B6B82] leading-relaxed">
                {isAr
                  ? 'دمج الواجهات مع الخادم وقاعدة البيانات، فحص الجودة والأمان، والنشر السحابي المباشر.'
                  : 'End-to-end integration, automated testing, cloud deployment, and live capstone defense.'}
              </p>
            </div>
          </div>

          <div className="courses-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {courses.slice(0, 6).map((course) => (
              <div
                key={course.id}
                className="course-card bg-white rounded-2xl border border-[#D3DFEE] overflow-hidden shadow-xs hover:shadow-xl transition-all hover:-translate-y-1.5 flex flex-col group"
              >
                {/* Course Visual Image Header — Harmonized Navy & Gold Color Grading */}
                <div className="navy-media-frame h-48 w-full">
                  {course.imageUrl ? (
                    <img
                      src={course.imageUrl}
                      alt={isAr ? course.title : course.titleEn}
                      className="parallax-img navy-media-img w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#08172E] to-[#1A3F73] flex items-center justify-center text-white">
                      <BookOpen className="w-12 h-12 text-[#D4AF37]" />
                    </div>
                  )}
                  <div className="navy-media-grade" />
                  <div className="navy-media-scrim" />

                  <div className="absolute top-3 inset-x-3 flex justify-between items-center z-10">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#07152B]/75 backdrop-blur-md text-white border border-white/25">
                      {course.category}
                    </span>
                    <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#D4AF37] text-[#07152B] shadow-xs">
                      {isAr ? course.level : course.levelEn}
                    </span>
                  </div>

                  <div className="absolute bottom-3 inset-x-3 z-10">
                    <h3 className="text-lg font-bold text-white drop-shadow-sm leading-tight">
                      {isAr ? course.title : course.titleEn}
                    </h3>
                  </div>
                </div>

                {/* Course Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <p className="text-sm text-[#5B6B82] line-clamp-3 leading-relaxed">
                    {isAr ? course.shortDescription : course.shortDescriptionEn}
                  </p>

                  <div className="pt-4 border-t border-[#E6EEF7] flex items-center justify-between text-xs text-[#5B6B82]">
                    <div className="flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-[#0F274A]" />
                      <span>
                        {course.totalLessons} {t('lessonsCountSuffix')}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <GraduationCap className="w-4 h-4 text-[#D4AF37]" />
                      <span>{course.duration}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex items-center gap-2">
                    <button
                      onClick={() => onSelectCourse(course.id)}
                      className="flex-1 py-2.5 px-4 rounded-xl btn-gold text-xs sm:text-sm text-center cursor-pointer"
                    >
                      {t('courseDetailsBtn')}
                    </button>
                    <button
                      onClick={() => setCurrentView('workspace')}
                      className="btn-navy-animated py-2.5 px-3.5 rounded-xl border border-[#0F274A] text-[#0F274A] hover:bg-[#EAF0F8] text-xs font-bold cursor-pointer"
                      title={t('startFreeBtn')}
                    >
                      <Code2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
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

      {/* Why Choose Our Platform Section */}
      <section className="py-20 bg-[#F5F8FC] border-y border-[#D3DFEE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="seq-section-header text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F274A]">
              <SequentialText text={t('whyChooseTitle')} wordClassName="section-seq-word" />
            </h2>
            <SequentialText
              as="p"
              text={t('whyChooseSub')}
              className="text-sm sm:text-base text-[#5B6B82]"
              wordClassName="section-seq-word"
            />
          </div>

          <div className="features-grid grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="feature-card bg-white p-8 rounded-2xl border border-[#D3DFEE] shadow-xs hover:shadow-lg transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#EAF0F8] flex items-center justify-center text-[#0F274A]">
                <Code2 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0F274A]">{t('featureIdeTitle')}</h3>
              <p className="text-sm text-[#5B6B82] leading-relaxed">{t('featureIdeDesc')}</p>
            </div>

            <div className="feature-card bg-white p-8 rounded-2xl border border-[#D3DFEE] shadow-xs hover:shadow-lg transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#FBF6E6] border border-[#D4AF37]/40 flex items-center justify-center text-[#9A7418]">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0F274A]">{t('featureAiTitle')}</h3>
              <p className="text-sm text-[#5B6B82] leading-relaxed">{t('featureAiDesc')}</p>
            </div>

            <div className="feature-card bg-white p-8 rounded-2xl border border-[#D3DFEE] shadow-xs hover:shadow-lg transition-all space-y-4">
              <div className="w-12 h-12 rounded-xl bg-[#EAF0F8] flex items-center justify-center text-[#0F274A]">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#0F274A]">{t('featureAssessmentTitle')}</h3>
              <p className="text-sm text-[#5B6B82] leading-relaxed">
                {t('featureAssessmentDesc')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Assistant Promotional Section — Deep Navy Gradient + Left/Right Motion */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="ai-banner-card bg-navy-hero rounded-3xl p-8 sm:p-12 lg:p-16 text-white shadow-2xl relative overflow-hidden border-2 border-[#D4AF37]/60">
            <div className="ai-banner-orb absolute -left-20 -bottom-20 w-80 h-80 bg-[#D4AF37]/20 rounded-full blur-2xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
              <div className="ai-banner-text lg:col-span-8 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#D4AF37]/40 text-[#E5C158] text-xs font-bold">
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
                  onClick={() => setCurrentView('workspace')}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl btn-gold text-base cursor-pointer"
                >
                  {t('tryAiBtn')}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Student Testimonials */}
      <section className="py-20 bg-[#F5F8FC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="seq-section-header text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-bold text-[#0F274A] tracking-wider uppercase px-3 py-1 rounded-full bg-[#EAF0F8] border border-[#D3DFEE] inline-block">
              {t('testimonialsTag')}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F274A]">
              <SequentialText text={t('testimonialsTitle')} wordClassName="section-seq-word" />
            </h2>
            <SequentialText
              as="p"
              text={t('testimonialsSub')}
              className="text-sm sm:text-base text-[#5B6B82]"
              wordClassName="section-seq-word"
            />
          </div>

          <div className="testimonials-grid grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="testimonial-card bg-white p-6 rounded-2xl border border-[#D3DFEE] shadow-xs space-y-4">
              <div className="flex items-center gap-1 text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-[#162235] leading-relaxed italic">
                {isAr
                  ? '"المحرر التفاعلي مع المساعد الذكي وفّر علي ساعات من البحث. فكرة شرح الأخطاء بالعربية مع الحفاظ على المصطلحات ممتازة جداً."'
                  : '"The interactive IDE with AI guidance saved me hours of debugging. Having errors explained step-by-step is truly phenomenal."'}
              </p>
              <div className="pt-2 border-t border-[#E6EEF7] flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0B1F3E] to-[#1D4680] text-white font-bold flex items-center justify-center text-sm">
                  {isAr ? 'ع' : 'A'}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#0F274A]">
                    {isAr ? 'عبد الرحمن الغامدي' : 'Abdulrahman Al-Ghamdi'}
                  </h4>
                  <p className="text-[11px] text-[#5B6B82]">
                    {isAr ? 'طالب هندسة برمجيات' : 'Software Engineering Student'}
                  </p>
                </div>
              </div>
            </div>

            <div className="testimonial-card bg-white p-6 rounded-2xl border border-[#D3DFEE] shadow-xs space-y-4">
              <div className="flex items-center gap-1 text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-[#162235] leading-relaxed italic">
                {isAr
                  ? '"أفضل منصة تعليمية ساعدتني في إتقان تطوير الويب وبناء موقع حقيقي بجدارة. التدرج من HTML حتى React واضح وسلس للغاية."'
                  : '"The best educational platform that guided me to master web development and build a production web application. Smooth progression from HTML to React."'}
              </p>
              <div className="pt-2 border-t border-[#E6EEF7] flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#D4AF37] text-[#07152B] font-bold flex items-center justify-center text-sm">
                  {isAr ? 'س' : 'S'}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#0F274A]">
                    {isAr ? 'سارة القحطاني' : 'Sara Al-Qahtani'}
                  </h4>
                  <p className="text-[11px] text-[#5B6B82]">
                    {isAr ? 'مطورة واجهات أمامية' : 'Frontend Web Developer'}
                  </p>
                </div>
              </div>
            </div>

            <div className="testimonial-card bg-white p-6 rounded-2xl border border-[#D3DFEE] shadow-xs space-y-4">
              <div className="flex items-center gap-1 text-[#D4AF37]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <p className="text-sm text-[#162235] leading-relaxed italic">
                {isAr
                  ? '"نظام الاختبارات التفاعلية والدرجات الفورية يعطي حافزاً كبيراً للاستمرار وجمع النقاط والشارات التعليمية."'
                  : '"The interactive quizzes and automated grading give immense motivation to study and earn honors badges."'}
              </p>
              <div className="pt-2 border-t border-[#E6EEF7] flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#0B1F3E] to-[#1D4680] text-white font-bold flex items-center justify-center text-sm">
                  {isAr ? 'ي' : 'Y'}
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#0F274A]">
                    {isAr ? 'يوسف النجار' : 'Youssef El-Naggar'}
                  </h4>
                  <p className="text-[11px] text-[#5B6B82]">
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
