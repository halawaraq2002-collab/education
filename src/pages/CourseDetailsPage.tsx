import React, { useState, useLayoutEffect, useRef } from 'react';
import { Course } from '../types';
import { useAuth } from '../context/AuthContext';
import { QuizModal } from '../components/QuizModal';
import { gsap } from '../lib/gsapSetup';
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

        gsap.fromTo(
          '.lesson-row-reveal',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.06,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.curriculum-card',
              start: 'top 86%',
              once: true,
            },
          }
        );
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
    <div ref={pageRef} className="bg-[#F5F8FC] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Prominent Back Button */}
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#0F274A] hover:text-[#1D4680] bg-white px-4 py-2.5 rounded-xl border border-[#D3DFEE] shadow-xs hover:shadow-sm hover:border-[#0F274A]/50 transition-all cursor-pointer group"
        >
          {isAr ? (
            <ArrowRight className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-[#0F274A]" />
          ) : (
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-[#0F274A]" />
          )}
          <span>
            {isAr ? 'الرجوع إلى الصفحة السابقة (المقررات)' : 'Back to Previous Page (Courses)'}
          </span>
        </button>

        {/* Hero Course Header with Parallax Image & Deep Navy Gradient */}
        <div className="course-hero-reveal course-hero-box bg-white rounded-3xl border border-[#D3DFEE] shadow-md overflow-hidden">
          <div className="relative overflow-hidden">
            {course.imageUrl && (
              <div className="absolute inset-0 h-full w-full overflow-hidden">
                <img
                  src={course.imageUrl}
                  alt={course.title}
                  className="course-hero-bg-img w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#061124]/95 via-[#0B1F3E]/90 to-[#16396B]/85" />
              </div>
            )}

            <div
              className={`relative p-8 sm:p-12 text-white ${
                !course.imageUrl
                  ? 'bg-gradient-to-r from-[#061124] via-[#0B1F3E] to-[#173A6E]'
                  : ''
              }`}
            >
              <div className="max-w-3xl space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-extrabold px-3 py-1 rounded-full bg-[#D4AF37] text-[#07152B]">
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
                  {isAr ? course.title : course.titleEn}
                </h1>

                <div className="text-sm text-slate-300 font-mono tracking-wide" dir="ltr">
                  {isAr ? course.titleEn : course.title}
                </div>

                <p className="text-sm sm:text-base text-slate-200 leading-relaxed pt-2">
                  {isAr ? course.shortDescription : course.shortDescriptionEn}
                </p>

                {/* Action Buttons */}
                <div className="pt-4 flex flex-wrap items-center gap-4">
                  <button
                    onClick={() => {
                      enrollCourse(course.id);
                      onStartLesson(course.id, firstLessonId);
                    }}
                    className="px-7 py-3 rounded-xl btn-gold text-sm flex items-center gap-2 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-[#07152B]" />
                    <span>
                      {progressPercent > 0 ? t('resumeCurrentLessonBtn') : t('startFirstLessonBtn')}
                    </span>
                  </button>

                  {course.quiz && (
                    <button
                      onClick={() => setIsQuizOpen(true)}
                      className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-[#D4AF37]/50 backdrop-blur-xs flex items-center gap-2 transition-all cursor-pointer"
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

          {/* Quick Metrics Bar */}
          <div className="bg-[#F5F8FC] px-8 py-4 border-t border-[#D3DFEE] flex flex-wrap items-center justify-between gap-6 text-xs text-[#162235]">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 font-semibold">
                <BookOpen className="w-4 h-4 text-[#0F274A]" />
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
                <Award className="w-4 h-4 text-[#0F274A]" />
                <span>{t('accreditedCertificate')}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="font-bold text-[#5B6B82]">{t('yourProgressRate')}</span>
              <div className="w-32 h-2.5 bg-[#D3DFEE] rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#0F274A] to-[#D4AF37] rounded-full"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="font-mono font-bold text-[#0F274A]">{progressPercent}%</span>
            </div>
          </div>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left/Curriculum Column */}
          <div className="lg:col-span-8 space-y-8">
            <div
              className={`bg-white p-8 rounded-3xl border border-[#D3DFEE] shadow-xs space-y-4 ${
                isAr ? 'text-right' : 'text-left'
              }`}
            >
              <h2 className="text-xl font-bold text-[#0F274A] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#D4AF37]" />
                <span>{t('overviewHeading')}</span>
              </h2>
              <p className="text-sm text-[#162235] leading-relaxed">{course.overview}</p>

              {course.learningObjectives?.length > 0 && (
                <div className="pt-4">
                  <h3 className="text-sm font-bold text-[#0F274A] mb-3">
                    {t('learningOutcomesHeading')}
                  </h3>
                  <ul className="space-y-2">
                    {course.learningObjectives.map((obj, i) => (
                      <li
                        key={i}
                        className="text-xs sm:text-sm text-[#5B6B82] flex items-start gap-2.5"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#0F274A] shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {/* Curriculum Modules & Lessons */}
            <div
              className={`curriculum-card bg-white p-8 rounded-3xl border border-[#D3DFEE] shadow-xs space-y-6 ${
                isAr ? 'text-right' : 'text-left'
              }`}
            >
              <div className="flex justify-between items-center pb-3 border-b border-[#E6EEF7]">
                <h2 className="text-xl font-bold text-[#0F274A]">{t('curriculumHeading')}</h2>
                <span className="text-xs text-[#5B6B82] font-semibold">
                  {course.modules?.length || 1} {t('unitsCountSuffix')}
                </span>
              </div>

              <div className="space-y-6">
                {course.modules?.map((mod, modIdx) => (
                  <div key={modIdx} className="space-y-3">
                    <div className="bg-[#F5F8FC] p-3.5 rounded-xl border border-[#D4AF37]/40 flex justify-between items-center">
                      <div>
                        <h4 className="text-sm font-bold text-[#0F274A]">
                          {isAr ? mod.title : mod.titleEn}
                        </h4>
                        <div className="text-[11px] text-[#5B6B82] font-mono" dir="ltr">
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
                      } border-[#0F274A]/20`}
                    >
                      {mod.lessons.map((lesson) => {
                        const isDone = userProfile?.completedLessonIds.includes(lesson.id);

                        return (
                          <div
                            key={lesson.id}
                            className={`lesson-row-reveal p-4 rounded-xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                              isDone
                                ? 'bg-[#EAF0F8]/70 border-[#0F274A]/30'
                                : 'bg-white border-[#D3DFEE] hover:border-[#0F274A]/50'
                            }`}
                          >
                            <div className="flex items-start gap-3">
                              <div
                                className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                                  isDone
                                    ? 'bg-[#0F274A] text-[#D4AF37]'
                                    : 'bg-[#EAF0F8] text-[#0F274A]'
                                }`}
                              >
                                {isDone ? (
                                  <CheckCircle2 className="w-4 h-4" />
                                ) : (
                                  <Code2 className="w-4 h-4" />
                                )}
                              </div>
                              <div>
                                <h5 className="text-xs sm:text-sm font-bold text-[#162235]">
                                  {isAr ? lesson.title : lesson.titleEn}
                                </h5>
                                <p className="text-[11px] text-[#5B6B82] line-clamp-1 mt-0.5">
                                  {lesson.objective}
                                </p>
                              </div>
                            </div>

                            <button
                              onClick={() => {
                                enrollCourse(course.id);
                                onStartLesson(course.id, lesson.id);
                              }}
                              className={`px-4 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-all cursor-pointer ${
                                isDone
                                  ? 'bg-white border border-[#0F274A] text-[#0F274A] hover:bg-[#EAF0F8]'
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
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-3xl border border-[#D3DFEE] shadow-xs space-y-4 text-center">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#EAF0F8] flex items-center justify-center text-[#0F274A]">
                <ShieldCheck className="w-8 h-8 text-[#0F274A]" />
              </div>
              <h3 className="font-bold text-base text-[#0F274A]">{t('accreditationTitle')}</h3>
              <p className="text-xs text-[#5B6B82] leading-relaxed">{t('accreditationDesc')}</p>
              <div className="pt-2 border-t border-[#E6EEF7] flex justify-between text-xs text-[#162235]">
                <span className="text-[#5B6B82]">{t('academicCredits')}</span>
                <span className="font-bold">{t('threeCreditHours')}</span>
              </div>
              <div className="flex justify-between text-xs text-[#162235]">
                <span className="text-[#5B6B82]">{t('evaluationSystem')}</span>
                <span className="font-bold">{t('evalSysDesc')}</span>
              </div>
            </div>

            {course.quiz && (
              <div className="bg-gradient-to-br from-[#FBF6E6] to-white p-6 rounded-3xl border-2 border-[#D4AF37]/60 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-[#9A7418] text-xs font-bold uppercase tracking-wider">
                  <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                  <span>{isAr ? 'تقييم الكفاءة' : 'Competency Test'}</span>
                </div>
                <h4 className="font-bold text-base text-[#0F274A]">
                  {t('proficiencyQuizTitle')}
                </h4>
                <p className="text-xs text-[#5B6B82] leading-relaxed">{t('proficiencyQuizDesc')}</p>
                {quizScore !== undefined && (
                  <div className="p-2.5 bg-[#EAF0F8] rounded-xl text-center text-xs font-bold text-[#0F274A]">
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
