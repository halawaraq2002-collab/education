import React, { useState, useLayoutEffect, useRef } from 'react';
import { Course } from '../types';
import { useAuth } from '../context/AuthContext';
import { QuizModal } from '../components/QuizModal';
import { gsap } from '../lib/gsapSetup';
import { SequentialText } from '../components/SequentialText';
import {
  BookOpen,
  Clock,
  CheckCircle2,
  Play,
  Award,
  ShieldCheck,
  Code2,
  FileQuestion,
  Sparkles,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';

interface CourseDetailsPageProps {
  course: Course;
  onBack: () => void;
  onStartLesson: (courseId: string, lessonId: string) => void;
}

export const CourseDetailsPage: React.FC<CourseDetailsPageProps> = ({
  course,
  onBack,
  onStartLesson,
}) => {
  const { userProfile, enrollCourse, language, t } = useAuth();
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const pageRef = useRef<HTMLDivElement>(null);

  const isAr = language === 'ar';
  const quizScore = userProfile?.quizScores[course.id];

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.course-hero-reveal',
          { y: 24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' }
        );

        gsap.fromTo(
          '.details-seq-word',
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
          '.details-col-main',
          { x: 50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.details-grid',
              start: 'top 88%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.details-col-side',
          { x: -50, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.7,
            delay: 0.1,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.details-grid',
              start: 'top 88%',
              once: true,
            },
          }
        );

        gsap.to('.course-hero-bg-img', {
          yPercent: 18,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '.course-hero-box',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });

        document.querySelectorAll<HTMLElement>('.lesson-row-reveal').forEach((row, idx) => {
          const fromX = idx % 2 === 0 ? 34 : -34;
          gsap.fromTo(
            row,
            { x: fromX, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.5,
              delay: (idx % 4) * 0.05,
              ease: 'power2.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: row,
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
  }, [course.id]);

  let totalLessons = 0;
  let completedCount = 0;
  course.modules?.forEach((mod) => {
    mod.lessons?.forEach((les) => {
      totalLessons++;
      if (userProfile?.completedLessonIds.includes(les.id)) {
        completedCount++;
      }
    });
  });
  const progressPercent = totalLessons ? Math.round((completedCount / totalLessons) * 100) : 0;
  const firstLessonId = course.modules?.[0]?.lessons?.[0]?.id || 'wf-1';

  return (
    <div ref={pageRef} className="bg-[#F3F8FA] min-h-screen py-10 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Prominent Back Button */}
        <button
          onClick={onBack}
          className="btn-navy-animated inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#235367] hover:text-[#2B657D] bg-white px-4 py-2.5 rounded-xl border border-[#C9DCE3] shadow-xs hover:border-[#235367]/50 cursor-pointer group"
        >
          {isAr ? (
            <ArrowRight className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-[#235367]" />
          ) : (
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-[#235367]" />
          )}
          <span>
            {isAr ? 'الرجوع إلى الصفحة السابقة (المقررات)' : 'Back to Previous Page (Courses)'}
          </span>
        </button>

        {/* Hero Course Header with Harmonized Navy-Gold Color-Graded Image */}
        <div className="course-hero-reveal course-hero-box bg-white rounded-3xl border border-[#C9DCE3] shadow-md overflow-hidden">
          <div className="navy-media-frame">
            {course.imageUrl && (
              <div className="absolute inset-0 h-full w-full overflow-hidden">
                <img
                  src={course.imageUrl}
                  alt={course.title}
                  className="course-hero-bg-img navy-media-img w-full h-full object-cover"
                />
                <div className="navy-media-grade" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#091820]/95 via-[#13303D]/88 to-[#16396B]/82" />
              </div>
            )}

            <div
              className={`relative z-10 p-8 sm:p-12 text-white ${
                !course.imageUrl ? 'bg-navy-hero' : ''
              }`}
            >
              <div className="max-w-3xl space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#D4AF37] text-[#0F2630]">
                    {isAr ? course.level : course.levelEn}
                  </span>
                  <span className="text-xs font-bold px-3 py-1 rounded-full bg-white/15 text-white border border-white/20 backdrop-blur-xs">
                    {course.category}
                  </span>
                  <span className="text-xs text-slate-300 font-mono" dir="ltr">
                    {t('courseIdLabel')} {course.id}
                  </span>
                </div>

                <h1 className="text-2xl sm:text-4xl font-extrabold font-['Cairo']">
                  <SequentialText
                    text={isAr ? course.title : course.titleEn}
                    wordClassName="details-seq-word"
                  />
                </h1>

                <div className="text-sm text-slate-300 font-mono tracking-wide" dir="ltr">
                  {isAr ? course.titleEn : course.title}
                </div>

                <SequentialText
                  as="p"
                  text={isAr ? course.shortDescription : course.shortDescriptionEn}
                  className="text-sm sm:text-base text-slate-200 leading-relaxed pt-2"
                  wordClassName="details-seq-word"
                />

                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => {
                      enrollCourse(course.id);
                      onStartLesson(course.id, firstLessonId);
                    }}
                    className="px-7 py-3 rounded-xl btn-gold text-sm flex items-center gap-2 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-[#0F2630]" />
                    <span>
                      {progressPercent > 0 ? t('resumeCurrentLessonBtn') : t('startFirstLessonBtn')}
                    </span>
                  </button>

                  {course.quiz && (
                    <button
                      onClick={() => setIsQuizOpen(true)}
                      className="btn-navy-animated px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-[#D4AF37]/50 backdrop-blur-xs flex items-center gap-2 cursor-pointer"
                    >
                      <FileQuestion className="w-4 h-4 text-[#E5C158]" />
                      <span>
                        {t('academicQuizBtn')} {quizScore !== undefined ? `(${quizScore}%)` : ''}
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[#F3F8FA] px-8 py-4 border-t border-[#C9DCE3] flex flex-wrap items-center justify-between gap-6 text-xs text-[#142F3A]">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 font-semibold">
                <BookOpen className="w-4 h-4 text-[#235367]" />
                <span>
                  {totalLessons || course.totalLessons} {t('lessonsCountSuffix')}
                </span>
              </div>
              <div className="flex items-center gap-2 font-semibold">
                <Clock className="w-4 h-4 text-[#D4AF37]" />
                <span>
                  {course.duration} {t('trainingHoursSuffix')}
                </span>
              </div>
              <div className="flex items-center gap-2 font-semibold">
                <Award className="w-4 h-4 text-[#235367]" />
                <span>{t('accreditedCertificate')}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-bold text-[#4C6B78]">{t('yourProgressRate')}</span>
              <div className="w-32 h-2.5 bg-[#C9DCE3] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#235367] to-[#D4AF37] rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="font-mono font-bold text-[#235367]">{progressPercent}%</span>
            </div>
          </div>
        </div>

        {/* Content Layout: Main From Right, Sidebar From Left */}
        <div className="details-grid grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="details-col-main lg:col-span-8 space-y-8">
            <div
              className={`bg-white p-8 rounded-3xl border border-[#C9DCE3] shadow-xs space-y-4 ${
                isAr ? 'text-right' : 'text-left'
              }`}
            >
              <h2 className="text-xl font-bold text-[#235367] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#D4AF37]" />
                <span>{t('overviewHeading')}</span>
              </h2>
              <p className="text-sm text-[#142F3A] leading-relaxed">{course.overview}</p>

              {course.learningObjectives?.length > 0 && (
                <div className="pt-4">
                  <h3 className="text-sm font-bold text-[#235367] mb-3">
                    {t('learningOutcomesHeading')}
                  </h3>
                  <ul className="space-y-2">
                    {course.learningObjectives.map((obj, i) => (
                      <li
                        key={i}
                        className="text-xs sm:text-sm text-[#4C6B78] flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#235367] shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div
              className={`curriculum-card bg-white p-8 rounded-3xl border border-[#C9DCE3] shadow-xs space-y-6 ${
                isAr ? 'text-right' : 'text-left'
              }`}
            >
              <div className="flex justify-between items-center pb-3 border-b border-[#E6EEF7]">
                <h2 className="text-xl font-bold text-[#235367]">{t('curriculumHeading')}</h2>
                <span className="text-xs text-[#4C6B78] font-semibold">
                  {course.modules?.length || 1} {t('unitsCountSuffix')}
                </span>
              </div>

              <div className="space-y-6">
                {course.modules?.map((mod, modIdx) => (
                  <div key={modIdx} className="space-y-3">
                    <div className="bg-[#F3F8FA] p-3.5 rounded-xl border border-[#D4AF37]/40 flex justify-between items-center">
                      <div>
                        <h4 className="text-sm font-bold text-[#235367]">
                          {isAr ? mod.title : mod.titleEn}
                        </h4>
                        <div className="text-[11px] text-[#4C6B78] font-mono" dir="ltr">
                          {isAr ? mod.titleEn : mod.title}
                        </div>
                      </div>
                      <span className="text-xs font-bold text-[#9A7418]">
                        {mod.lessons.length} {t('lessonsCountSuffix')}
                      </span>
                    </div>

                    <div
                      className={`space-y-2 ${
                        isAr ? 'pr-4 border-r-2' : 'pl-4 border-l-2'
                      } border-[#235367]/20`}
                    >
                      {mod.lessons.map((lesson) => {
                        const isDone = userProfile?.completedLessonIds.includes(lesson.id);

                        return (
                          <div
                            key={lesson.id}
                            className={`lesson-row-reveal p-4 rounded-xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                              isDone
                                ? 'bg-[#E6F0F4]/70 border-[#235367]/30'
                                : 'bg-white border-[#C9DCE3] hover:border-[#235367]/50'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div
                                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                                  isDone
                                    ? 'bg-[#235367] text-[#D4AF37]'
                                    : 'bg-[#E6F0F4] text-[#235367]'
                                }`}
                              >
                                {isDone ? (
                                  <CheckCircle2 className="w-4 h-4" />
                                ) : (
                                  <Code2 className="w-4 h-4" />
                                )}
                              </div>
                              <div>
                                <h5 className="text-xs sm:text-sm font-bold text-[#142F3A]">
                                  {isAr ? lesson.title : lesson.titleEn}
                                </h5>
                                <p className="text-[11px] text-[#4C6B78] line-clamp-1 mt-0.5">
                                  {lesson.objective}
                                </p>
                              </div>
                            </div>

                            <button
                              onClick={() => {
                                enrollCourse(course.id);
                                onStartLesson(course.id, lesson.id);
                              }}
                              className={`px-4 py-1.5 rounded-lg text-xs font-bold shrink-0 cursor-pointer ${
                                isDone
                                  ? 'btn-navy-animated bg-white border border-[#235367] text-[#235367] hover:bg-[#E6F0F4]'
                                  : 'btn-gold'
                              }`}
                            >
                              {isDone ? t('repeatExerciseBtn') : t('startLessonBtn')}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right/Sidebar Info Column */}
          <div className="details-col-side lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-[#C9DCE3] shadow-xs space-y-4 text-center">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#E6F0F4] flex items-center justify-center text-[#235367]">
                <ShieldCheck className="w-8 h-8 text-[#235367]" />
              </div>
              <h3 className="font-bold text-base text-[#235367]">{t('accreditationTitle')}</h3>
              <p className="text-xs text-[#4C6B78] leading-relaxed">{t('accreditationDesc')}</p>
              <div className="pt-2 border-t border-[#E6EEF7] flex justify-between text-xs text-[#142F3A]">
                <span className="text-[#4C6B78]">{t('academicCredits')}</span>
                <span className="font-bold">{t('threeCreditHours')}</span>
              </div>
              <div className="flex justify-between text-xs text-[#142F3A]">
                <span className="text-[#4C6B78]">{t('evaluationSystem')}</span>
                <span className="font-bold">{t('evalSysDesc')}</span>
              </div>
            </div>

            {course.quiz && (
              <div className="bg-gradient-to-br from-[#FBF6E6] to-white p-6 rounded-3xl border-2 border-[#D4AF37]/60 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-[#9A7418] text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <span>{isAr ? 'تقييم الكفاءة' : 'Competency Test'}</span>
                </div>
                <h4 className="font-bold text-base text-[#235367]">
                  {t('proficiencyQuizTitle')}
                </h4>
                <p className="text-xs text-[#4C6B78] leading-relaxed">{t('proficiencyQuizDesc')}</p>
                {quizScore !== undefined && (
                  <div className="p-2.5 bg-[#E6F0F4] rounded-xl text-center text-xs font-bold text-[#235367]">
                    {t('previousScorePrefix')} {quizScore}%
                  </div>
                )}
                <button
                  onClick={() => setIsQuizOpen(true)}
                  className="w-full py-2.5 rounded-xl btn-gold text-xs cursor-pointer"
                >
                  {quizScore !== undefined ? t('retakeQuizBtn') : t('startQuizNowBtn')}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {isQuizOpen && course.quiz && (
        <QuizModal
          quiz={course.quiz}
          courseTitle={isAr ? course.title : course.titleEn}
          onClose={() => setIsQuizOpen(false)}
        />
      )}
    </div>
  );
};
