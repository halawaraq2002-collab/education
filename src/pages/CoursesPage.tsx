import React, { useState, useLayoutEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { gsap, ScrollTrigger } from '../lib/gsapSetup';
import { SequentialText } from '../components/SequentialText';
import {
  Search,
  BookOpen,
  Clock,
  GraduationCap,
  Play,
  Layers,
  Sparkles,
  Code2,
  Server,
  Rocket,
} from 'lucide-react';

interface CoursesPageProps {
  onSelectCourse: (courseId: string) => void;
  onStartLesson: (courseId: string, lessonId: string) => void;
}

export const CoursesPage: React.FC<CoursesPageProps> = ({
  onSelectCourse,
  onStartLesson,
}) => {
  const { courses, userProfile, enrollCourse, language, t } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [selectedTrack, setSelectedTrack] = useState<string>('all');
  const pageRef = useRef<HTMLDivElement>(null);

  const isAr = language === 'ar';

  const filteredCourses = courses.filter((c) => {
    const title = isAr ? c.title : c.titleEn;
    const desc = isAr ? c.shortDescription : c.shortDescriptionEn;

    const matchesSearch =
      title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesLevel =
      selectedLevel === 'all' ||
      (selectedLevel === 'beginner' && (c.level === 'مبتدئ' || c.levelEn === 'Beginner')) ||
      (selectedLevel === 'intermediate' && (c.level === 'متوسط' || c.levelEn === 'Intermediate')) ||
      (selectedLevel === 'advanced' && (c.level === 'متقدم' || c.levelEn === 'Advanced'));

    const matchesTrack =
      selectedTrack === 'all' ||
      (selectedTrack === 'frontend' && (c.track === 'frontend' || (!c.track && c.category.includes('الويب')))) ||
      (selectedTrack === 'backend' && (c.track === 'backend' || c.category.includes('الواجهة الخلفية') || c.category.includes('قواعد'))) ||
      (selectedTrack === 'fullstack' && (c.track === 'fullstack' || c.category.includes('مشروع')));

    return matchesSearch && matchesLevel && matchesTrack;
  });

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.courses-header-reveal',
          { x: 44, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' }
        );

        gsap.fromTo(
          '.courses-seq-word',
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
          '.courses-toolbar-reveal',
          { x: -44, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.65, delay: 0.12, ease: 'power3.out', clearProps: 'transform,opacity' }
        );

        document.querySelectorAll<HTMLElement>('.catalog-course-card').forEach((card, idx) => {
          const fromX = idx % 2 === 0 ? 50 : -50;
          gsap.fromTo(
            card,
            { x: fromX, y: 18, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.65,
              delay: (idx % 3) * 0.08,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: card,
                start: 'top 92%',
                once: true,
              },
            }
          );
        });

        document.querySelectorAll<HTMLElement>('.catalog-parallax-img').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -6, scale: 1.1 },
            {
              yPercent: 6,
              scale: 1.1,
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
      }, pageRef);
      return () => ctx.revert();
    });
    ScrollTrigger.refresh();
    return () => mm.revert();
  }, [filteredCourses.length, selectedTrack, selectedLevel]);

  const getCourseProgress = (courseId: string) => {
    if (!userProfile) return 0;
    const course = courses.find((c) => c.id === courseId);
    if (!course) return 0;

    let totalLessonsCount = 0;
    let completedCount = 0;

    course.modules.forEach((mod) => {
      mod.lessons.forEach((les) => {
        totalLessonsCount++;
        if (userProfile.completedLessonIds.includes(les.id)) {
          completedCount++;
        }
      });
    });

    if (totalLessonsCount === 0) return 0;
    return Math.round((completedCount / totalLessonsCount) * 100);
  };

  return (
    <div ref={pageRef} className="bg-[#F5F8FC] min-h-screen py-12 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Page Header — Navy Gradient Hero Card */}
        <div
          className={`courses-header-reveal bg-navy-hero text-white p-8 rounded-3xl border-b-4 border-[#D4AF37] shadow-lg text-center ${
            isAr ? 'md:text-right' : 'md:text-left'
          } flex flex-col md:flex-row justify-between items-center gap-6`}
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#D4AF37]/40 text-[#E5C158] text-xs font-bold mb-3">
              <GraduationCap className="w-4 h-4 text-[#D4AF37]" />
              <span>
                {isAr
                  ? 'المنهج الشامل: من الصفر حتى بناء موقع متكامل ونشره'
                  : 'Complete 11-Level Curriculum: Zero to Deployed Production Website'}
              </span>
            </div>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-white">
              <SequentialText text={t('coursesPageTitle')} wordClassName="courses-seq-word" />
            </h1>
            <SequentialText
              as="p"
              text={
                isAr
                  ? 'خطة دراسية متكاملة مقسمة إلى 3 مسارات رئيسية و 11 مستوى تعليمي مع مشاريع عملية وتطبيقات برمجية في كل مرحلة.'
                  : 'A structured curriculum divided into 3 specialized tracks and 11 progressive levels, with hands-on coding labs and real-world projects in every level.'
              }
              className="text-sm text-slate-200 mt-2 max-w-2xl leading-relaxed"
              wordClassName="courses-seq-word"
            />
          </div>

          <div className="flex items-center gap-3">
            <div className="text-center bg-white/10 backdrop-blur-xs px-4 py-3 rounded-2xl border border-white/20">
              <div className="text-xl font-black text-[#E5C158]">{courses.length}</div>
              <div className="text-[11px] font-semibold text-slate-200">
                {isAr ? 'مستويات دراسية' : 'Learning Levels'}
              </div>
            </div>
            <div className="text-center bg-white/10 backdrop-blur-xs px-4 py-3 rounded-2xl border border-[#D4AF37]/40">
              <div className="text-xl font-black text-[#E5C158]">3</div>
              <div className="text-[11px] font-semibold text-slate-200">
                {isAr ? 'مسارات تخصصية' : 'Core Tracks'}
              </div>
            </div>
          </div>
        </div>

        {/* 3 Main Tracks Selector */}
        <div className="courses-toolbar-reveal grid grid-cols-1 sm:grid-cols-4 gap-3 bg-white p-2.5 rounded-2xl border border-[#D3DFEE] shadow-2xs text-xs font-bold">
          <button
            onClick={() => setSelectedTrack('all')}
            className={`btn-navy-animated py-3 px-4 rounded-xl cursor-pointer flex items-center justify-center gap-2 ${
              selectedTrack === 'all'
                ? 'bg-gradient-to-r from-[#0B1F3E] to-[#1A3F73] text-white shadow-sm'
                : 'text-[#162235] hover:bg-[#EAF0F8]'
            }`}
          >
            <Layers className="w-4 h-4 text-[#D4AF37]" />
            <span>
              {isAr ? 'كافة المقررات والمستويات' : 'All Levels & Tracks'} ({courses.length})
            </span>
          </button>

          <button
            onClick={() => setSelectedTrack('frontend')}
            className={`btn-navy-animated py-3 px-4 rounded-xl cursor-pointer flex items-center justify-center gap-2 ${
              selectedTrack === 'frontend'
                ? 'bg-gradient-to-r from-[#0B1F3E] to-[#1A3F73] text-white shadow-sm'
                : 'text-[#162235] hover:bg-[#EAF0F8]'
            }`}
          >
            <Code2 className="w-4 h-4 text-[#D4AF37]" />
            <span>{isAr ? 'مسار الواجهات (Frontend)' : 'Frontend Track'}</span>
          </button>

          <button
            onClick={() => setSelectedTrack('backend')}
            className={`btn-navy-animated py-3 px-4 rounded-xl cursor-pointer flex items-center justify-center gap-2 ${
              selectedTrack === 'backend'
                ? 'bg-gradient-to-r from-[#0B1F3E] to-[#1A3F73] text-white shadow-sm'
                : 'text-[#162235] hover:bg-[#EAF0F8]'
            }`}
          >
            <Server className="w-4 h-4 text-[#D4AF37]" />
            <span>{isAr ? 'مسار الخادم والبيانات (Backend)' : 'Backend & DB Track'}</span>
          </button>

          <button
            onClick={() => setSelectedTrack('fullstack')}
            className={`btn-navy-animated py-3 px-4 rounded-xl cursor-pointer flex items-center justify-center gap-2 ${
              selectedTrack === 'fullstack'
                ? 'bg-gradient-to-r from-[#0B1F3E] to-[#1A3F73] text-white shadow-sm'
                : 'text-[#162235] hover:bg-[#EAF0F8]'
            }`}
          >
            <Rocket className="w-4 h-4 text-[#D4AF37]" />
            <span>{isAr ? 'مسار النشر والمشروع الشامل' : 'Full-Stack & Cloud'}</span>
          </button>
        </div>

        {/* Filter and Search Bar */}
        <div className="bg-white p-4 rounded-2xl border border-[#D3DFEE] shadow-2xs flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-80">
            <Search
              className={`w-4 h-4 text-slate-400 absolute ${isAr ? 'right-3.5' : 'left-3.5'} top-3`}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('searchCoursesPlaceholder')}
              className={`w-full ${
                isAr ? 'pr-10 pl-4' : 'pl-10 pr-4'
              } py-2 border border-[#D3DFEE] rounded-xl text-xs sm:text-sm focus:border-[#0F274A] focus:outline-hidden`}
            />
          </div>

          <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0 text-xs font-bold">
            <span className="text-[#5B6B82] text-[11px] shrink-0">{t('levelFilterLabel')}</span>
            {(['all', 'beginner', 'intermediate', 'advanced'] as const).map((lvl) => (
              <button
                key={lvl}
                onClick={() => setSelectedLevel(lvl)}
                className={`btn-navy-animated px-3 py-1.5 rounded-lg cursor-pointer whitespace-nowrap ${
                  selectedLevel === lvl
                    ? 'bg-[#0F274A] text-white shadow-2xs'
                    : 'bg-[#F5F8FC] text-[#162235] hover:bg-[#EAF0F8]'
                }`}
              >
                {lvl === 'all' && t('filterAll')}
                {lvl === 'beginner' && t('filterBeginner')}
                {lvl === 'intermediate' && t('filterIntermediate')}
                {lvl === 'advanced' && t('filterAdvanced')}
              </button>
            ))}
          </div>
        </div>

        {/* Course Cards Grid */}
        <div className="catalog-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => {
            const progress = getCourseProgress(course.id);
            const firstLessonId = course.modules[0]?.lessons[0]?.id || 'html-1';

            return (
              <div
                key={course.id}
                className="catalog-course-card bg-white rounded-3xl border border-[#D3DFEE] overflow-hidden shadow-xs hover:shadow-xl transition-all hover:-translate-y-1 flex flex-col justify-between group"
              >
                <div>
                  {/* Card Visual Header with Harmonized Navy-Gold Image */}
                  <div className="navy-media-frame h-48 w-full">
                    {course.imageUrl ? (
                      <img
                        src={course.imageUrl}
                        alt={isAr ? course.title : course.titleEn}
                        className="catalog-parallax-img navy-media-img w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#08172E] to-[#1A3F73] flex items-center justify-center text-white">
                        <BookOpen className="w-12 h-12 text-[#D4AF37]" />
                      </div>
                    )}
                    <div className="navy-media-grade" />
                    <div className="navy-media-scrim" />

                    <div className="absolute top-3 inset-x-3 flex justify-between items-start z-10">
                      <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[#07152B]/75 backdrop-blur-md text-white border border-white/25">
                        {course.category}
                      </span>
                      <span className="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-[#D4AF37] text-[#07152B] shadow-xs">
                        {isAr ? course.level : course.levelEn}
                      </span>
                    </div>

                    <div className="absolute bottom-3 inset-x-3 text-start z-10">
                      <h3 className="text-base sm:text-lg font-bold text-white drop-shadow-sm leading-snug">
                        {isAr ? course.title : course.titleEn}
                      </h3>
                      <div className="text-[11px] text-slate-300 font-mono tracking-wide" dir="ltr">
                        {isAr ? course.titleEn : course.title}
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-4 text-start">
                    <p className="text-xs sm:text-sm text-[#5B6B82] line-clamp-2 leading-relaxed">
                      {isAr ? course.shortDescription : course.shortDescriptionEn}
                    </p>

                    {course.practicalProject && (
                      <div className="p-3 bg-[#F5F8FC] rounded-xl border border-[#D4AF37]/40 space-y-1">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold text-[#0F274A]">
                          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                          <span>{isAr ? 'المشروع العملي التطبيقي:' : 'Hands-on Project:'}</span>
                        </div>
                        <p className="text-xs text-[#162235] font-semibold leading-relaxed line-clamp-1">
                          {isAr ? course.practicalProject.title : course.practicalProject.titleEn}
                        </p>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-3 py-3 border-y border-[#E6EEF7] text-xs text-[#162235]">
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-4 h-4 text-[#0F274A]" />
                        <span>
                          {course.modules?.reduce((acc, m) => acc + (m.lessons?.length || 0), 0) ||
                            course.totalLessons}{' '}
                          {t('lessonsCountSuffix')}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-[#D4AF37]" />
                        <span>{course.duration}</span>
                      </div>
                    </div>

                    <div className="space-y-1.5 pt-1">
                      <div className="flex justify-between text-xs font-semibold">
                        <span className="text-[#5B6B82]">{t('courseProgressLabel')}</span>
                        <span className="text-[#0F274A] font-bold">{progress}%</span>
                      </div>
                      <div className="h-2 w-full bg-[#EAF0F8] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-[#0F274A] to-[#D4AF37] transition-all duration-500 rounded-full"
                          style={{ width: `${progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-6 pt-0 flex items-center gap-2.5">
                  <button
                    onClick={() => {
                      enrollCourse(course.id);
                      onStartLesson(course.id, firstLessonId);
                    }}
                    className="flex-1 py-3 px-4 rounded-xl btn-gold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-[#07152B]" />
                    <span>{progress > 0 ? t('continueCourse') : t('startCourseNow')}</span>
                  </button>

                  <button
                    onClick={() => onSelectCourse(course.id)}
                    className="btn-navy-animated py-3 px-3.5 rounded-xl border border-[#D3DFEE] hover:border-[#0F274A] hover:bg-[#EAF0F8] text-[#0F274A] text-xs font-bold cursor-pointer"
                    title={t('viewCurriculumBtn')}
                  >
                    {t('viewCurriculumBtn')}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
