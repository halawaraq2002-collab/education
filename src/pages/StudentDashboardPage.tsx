import React, { useLayoutEffect, useRef } from 'react';
import { badgesList } from '../data/coursesData';
import { Badge } from '../types';
import { useAuth } from '../context/AuthContext';
import { gsap } from '../lib/gsapSetup';
import { SequentialText } from '../components/SequentialText';
import {
  Award,
  BookOpen,
  CheckCircle2,
  Play,
  TrendingUp,
  Calendar,
  Code2,
  FileQuestion,
} from 'lucide-react';

interface StudentDashboardPageProps {
  onSelectCourse: (courseId: string) => void;
  onStartLesson: (courseId: string, lessonId: string) => void;
  setCurrentView: (view: string) => void;
}

export const StudentDashboardPage: React.FC<StudentDashboardPageProps> = ({
  onSelectCourse,
  onStartLesson,
  setCurrentView,
}) => {
  const { userProfile, courses, language, t } = useAuth();
  const isAr = language === 'ar';
  const pageRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.dash-hero-right',
          { x: 48, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.65, ease: 'power3.out', clearProps: 'transform,opacity' }
        );

        gsap.fromTo(
          '.dash-seq-word',
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.04,
            ease: 'power2.out',
            clearProps: 'transform,opacity',
          }
        );

        gsap.utils.toArray<HTMLElement>('.dash-kpi-card').forEach((card, idx) => {
          const fromX = idx % 2 === 0 ? 44 : -44;
          gsap.fromTo(
            card,
            { x: fromX, y: 16, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.6,
              delay: idx * 0.07,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          );
        });

        gsap.fromTo(
          '.dash-col-right',
          { x: 52, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.dash-col-right',
              start: 'top 90%',
              once: true,
            },
          }
        );

        gsap.fromTo(
          '.dash-col-left',
          { x: -52, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.7,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: '.dash-col-left',
              start: 'top 90%',
              once: true,
            },
          }
        );

        gsap.utils.toArray<HTMLElement>('.dash-badge-card').forEach((badge, idx) => {
          const fromX = idx % 2 === 0 ? 36 : -36;
          gsap.fromTo(
            badge,
            { x: fromX, y: 14, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.55,
              delay: (idx % 5) * 0.05,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: badge,
                start: 'top 93%',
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

  const profile = userProfile || {
    uid: 'guest',
    displayName: isAr ? 'أحمد بن عبد الرحمن' : 'Ahmed Al-Mansour',
    email: 'student@platform.edu',
    role: 'student' as const,
    enrolledCourseIds: ['html-fundamentals', 'css-responsive', 'javascript-programming'],
    completedLessonIds: ['html-1'],
    quizScores: { 'html-fundamentals': 85 },
    points: 340,
    badges: ['first-step', 'html-master'],
  };

  const enrolledCourses = courses.filter((c) => profile.enrolledCourseIds.includes(c.id));

  let totalAvailableLessons = 0;
  courses.forEach((c) => {
    c.modules?.forEach((m) => {
      totalAvailableLessons += m.lessons?.length || 0;
    });
  });

  const completedCount = profile.completedLessonIds.length;
  const overallProgress = totalAvailableLessons
    ? Math.round((completedCount / totalAvailableLessons) * 100)
    : 0;

  const weeklyActivity = isAr
    ? [
        { day: 'السبت', hours: 2.5 },
        { day: 'الأحد', hours: 4.0 },
        { day: 'الإثنين', hours: 3.2 },
        { day: 'الثلاثاء', hours: 5.5 },
        { day: 'الأربعاء', hours: 2.0 },
        { day: 'الخميس', hours: 4.8 },
        { day: 'الجمعة', hours: 1.5 },
      ]
    : [
        { day: 'Sat', hours: 2.5 },
        { day: 'Sun', hours: 4.0 },
        { day: 'Mon', hours: 3.2 },
        { day: 'Tue', hours: 5.5 },
        { day: 'Wed', hours: 2.0 },
        { day: 'Thu', hours: 4.8 },
        { day: 'Fri', hours: 1.5 },
      ];

  const maxHours = Math.max(...weeklyActivity.map((d) => d.hours));

  return (
    <div ref={pageRef} className="bg-[#F5F8FC] min-h-screen py-10 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Welcome Banner */}
        <div
          className={`dash-hero-right bg-navy-hero text-white rounded-3xl border-b-4 border-[#D4AF37] shadow-lg p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 ${
            isAr ? 'text-right' : 'text-left'
          }`}
        >
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-[#D4AF37] text-[#07152B] flex items-center justify-center text-2xl font-black shadow-md shrink-0">
              {profile.displayName ? profile.displayName.charAt(0) : 'S'}
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-extrabold text-white">
                  <SequentialText
                    text={`${t('welcomeStudentPrefix')} ${profile.displayName}`}
                    wordClassName="dash-seq-word"
                  />
                </h1>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/15 text-[#E5C158] border border-[#D4AF37]/40">
                  {t('regularStudentBadge')}
                </span>
              </div>
              <p className="text-xs text-slate-200 mt-1 flex flex-wrap items-center gap-3">
                <span className="font-semibold text-[#E5C158]">{t('personalAccountLabel')}</span>
                <span>•</span>
                <span>{profile.email}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentView('workspace')}
              className="px-5 py-2.5 rounded-xl btn-gold text-xs sm:text-sm flex items-center gap-2 cursor-pointer"
            >
              <Code2 className="w-4 h-4" />
              <span>{t('continueInIdeBtn')}</span>
            </button>
          </div>
        </div>

        {/* 4 Overview Statistics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="dash-kpi-card bg-white p-5 rounded-2xl border border-[#D3DFEE] shadow-xs">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-semibold text-[#5B6B82]">
                {t('overallProgressCard')}
              </span>
              <div className="p-2 rounded-lg bg-[#EAF0F8] text-[#0F274A]">
                <TrendingUp className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-[#0F274A]">{overallProgress}%</div>
            <div className="w-full bg-[#EAF0F8] h-1.5 rounded-full mt-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#0F274A] to-[#D4AF37] h-full rounded-full"
                style={{ width: `${overallProgress}%` }}
              />
            </div>
          </div>

          <div className="dash-kpi-card bg-white p-5 rounded-2xl border border-[#D3DFEE] shadow-xs">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-semibold text-[#5B6B82]">
                {t('enrolledCoursesCard')}
              </span>
              <div className="p-2 rounded-lg bg-[#FBF6E6] text-[#9A7418]">
                <BookOpen className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-[#162235]">
              {enrolledCourses.length}{' '}
              <span className="text-xs font-normal text-[#5B6B82]">/ {courses.length}</span>
            </div>
            <p className="text-[11px] text-[#5B6B82] mt-2">{t('activeSpecializedTracks')}</p>
          </div>

          <div className="dash-kpi-card bg-white p-5 rounded-2xl border border-[#D3DFEE] shadow-xs">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-semibold text-[#5B6B82]">
                {t('completedLessonsCard')}
              </span>
              <div className="p-2 rounded-lg bg-[#EAF0F8] text-[#0F274A]">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-[#0F274A]">
              {completedCount}{' '}
              <span className="text-xs font-normal text-[#5B6B82]">{t('lessonsCountSuffix')}</span>
            </div>
            <p className="text-[11px] text-[#5B6B82] mt-2">{t('successfullyApplied')}</p>
          </div>

          <div className="dash-kpi-card bg-white p-5 rounded-2xl border border-[#D3DFEE] shadow-xs">
            <div className="flex justify-between items-start mb-2">
              <span className="text-xs font-semibold text-[#5B6B82]">
                {t('pointsAndBadgesCard')}
              </span>
              <div className="p-2 rounded-lg bg-[#FBF6E6] text-[#9A7418]">
                <Award className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-black text-[#9A7418]">
              {profile.points}{' '}
              <span className="text-xs font-normal text-[#5B6B82]">{t('pointsCount')}</span>
            </div>
            <p className="text-[11px] text-[#5B6B82] mt-2">
              {profile.badges.length} {t('honoraryBadgesCount')}
            </p>
          </div>
        </div>

        {/* Middle Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="dash-col-right lg:col-span-8 bg-white p-6 sm:p-8 rounded-3xl border border-[#D3DFEE] shadow-xs space-y-6">
            <div className="flex justify-between items-center pb-2 border-b border-[#E6EEF7]">
              <h2 className="text-lg font-bold text-[#0F274A] flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-[#D4AF37]" />
                <span>{t('currentCoursesHeading')}</span>
              </h2>
              <button
                onClick={() => setCurrentView('courses')}
                className="text-xs font-bold text-[#0F274A] hover:underline cursor-pointer"
              >
                {t('browseAllCoursesLink')}
              </button>
            </div>

            <div className="space-y-4">
              {enrolledCourses.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-xs">
                  {t('noEnrolledCoursesYet')}
                </div>
              ) : (
                enrolledCourses.map((course) => {
                  let courseLessonsCount = 0;
                  let courseCompletedCount = 0;
                  course.modules?.forEach((m) => {
                    m.lessons?.forEach((l) => {
                      courseLessonsCount++;
                      if (profile.completedLessonIds.includes(l.id)) courseCompletedCount++;
                    });
                  });
                  const progress = courseLessonsCount
                    ? Math.round((courseCompletedCount / courseLessonsCount) * 100)
                    : 0;

                  return (
                    <div
                      key={course.id}
                      className="p-5 rounded-2xl border border-[#D3DFEE] hover:border-[#0F274A] transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#F5F8FC]/60"
                    >
                      <div className="space-y-1.5 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#EAF0F8] text-[#0F274A]">
                            {isAr ? course.level : course.levelEn}
                          </span>
                          <h4 className="text-sm sm:text-base font-bold text-[#162235]">
                            {isAr ? course.title : course.titleEn}
                          </h4>
                        </div>
                        <div className="w-full max-w-md bg-[#D3DFEE] h-2 rounded-full overflow-hidden">
                          <div
                            className="bg-gradient-to-r from-[#0F274A] to-[#D4AF37] h-full rounded-full"
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <div className="text-[11px] text-[#5B6B82] flex items-center gap-3">
                          <span>
                            {isAr
                              ? `${courseCompletedCount} من ${courseLessonsCount} دروس مكتملة`
                              : `${courseCompletedCount} of ${courseLessonsCount} lessons completed`}
                          </span>
                          <span>•</span>
                          <span>
                            {t('progressRatePrefix')} {progress}%
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => {
                            const firstIncomplete =
                              course.modules?.[0]?.lessons?.[0]?.id || 'html-1';
                            onStartLesson(course.id, firstIncomplete);
                          }}
                          className="px-4 py-2 rounded-xl btn-gold group text-xs flex items-center gap-1.5 cursor-pointer"
                        >
                          <Play className="w-3.5 h-3.5 fill-[#07152B] transition-transform duration-300 group-hover:scale-110" />
                          <span>{t('continueBtn')}</span>
                        </button>
                        <button
                          onClick={() => onSelectCourse(course.id)}
                          className="px-3 py-2 rounded-xl border border-[#D3DFEE] bg-white btn-navy-animated text-xs font-bold text-[#0F274A] cursor-pointer"
                        >
                          {t('detailsBtn')}
                        </button>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="dash-col-left lg:col-span-4 space-y-6">
            {/* Weekly Activity Bar Chart */}
            <div className="bg-white p-6 rounded-3xl border border-[#D3DFEE] shadow-xs space-y-4">
              <div className="flex justify-between items-center pb-2 border-b border-[#E6EEF7]">
                <h3 className="text-sm font-bold text-[#0F274A] flex items-center gap-1.5">
                  <Calendar className="w-4 h-4 text-[#D4AF37]" />
                  <span>{t('weeklyActivityHeading')}</span>
                </h3>
                <span className="text-[11px] text-[#5B6B82]">{t('weeklyHoursCount')}</span>
              </div>

              <div className="h-44 flex items-end justify-between gap-2 pt-6 pb-2">
                {weeklyActivity.map((d, i) => {
                  const heightPercent = Math.round((d.hours / maxHours) * 100);
                  return (
                    <div key={i} className="flex-1 flex flex-col items-center gap-2 group">
                      <div className="text-[10px] text-slate-500 font-mono opacity-0 group-hover:opacity-100 transition-opacity">
                        {d.hours}h
                      </div>
                      <div className="w-full bg-[#EAF0F8] rounded-t-lg h-32 relative overflow-hidden flex items-end">
                        <div
                          className="w-full bg-gradient-to-t from-[#0B1F3E] to-[#1D4680] group-hover:from-[#B58E24] group-hover:to-[#E5C158] transition-all rounded-t-lg"
                          style={{ height: `${heightPercent}%` }}
                        />
                      </div>
                      <span className="text-[10px] font-semibold text-slate-600 truncate">
                        {d.day}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Quiz Scores Overview */}
            <div className="bg-white p-6 rounded-3xl border border-[#D3DFEE] shadow-xs space-y-3">
              <h3 className="text-sm font-bold text-[#0F274A] flex items-center gap-1.5 pb-2 border-b border-[#E6EEF7]">
                <FileQuestion className="w-4 h-4 text-[#D4AF37]" />
                <span>{t('quizResultsHeading')}</span>
              </h3>
              <div className="space-y-2.5">
                {Object.keys(profile.quizScores).length === 0 ? (
                  <p className="text-xs text-slate-500 italic">{t('noQuizzesTakenYet')}</p>
                ) : (
                  Object.entries(profile.quizScores).map(([cId, score]) => {
                    const c = courses.find((item) => item.id === cId);
                    return (
                      <div
                        key={cId}
                        className="flex justify-between items-center text-xs p-2.5 rounded-xl bg-[#F5F8FC] border border-[#E6EEF7]"
                      >
                        <span className="font-bold text-[#162235] truncate">
                          {c ? (isAr ? c.title : c.titleEn) : cId}
                        </span>
                        <span className="font-mono font-bold text-[#0F274A] bg-[#EAF0F8] px-2 py-0.5 rounded">
                          {score}%
                        </span>
                      </div>
                    );
                  })
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Badges Section */}
        <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#D3DFEE] shadow-xs space-y-6">
          <div className="flex justify-between items-center pb-2 border-b border-[#E6EEF7]">
            <div>
              <h2 className="text-lg font-bold text-[#0F274A] flex items-center gap-2">
                <Award className="w-5 h-5 text-[#D4AF37]" />
                <span>{t('badgesHeading')}</span>
              </h2>
              <p className="text-xs text-[#5B6B82] mt-0.5">{t('badgesSub')}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {badgesList.map((badge: Badge) => {
              const isUnlocked = profile.badges.includes(badge.id);

              return (
                <div
                  key={badge.id}
                  className={`dash-badge-card p-4 rounded-2xl border text-center transition-all flex flex-col items-center justify-between ${
                    isUnlocked
                      ? 'bg-gradient-to-b from-[#FBF6E6] to-white border-[#D4AF37]/60 shadow-xs'
                      : 'bg-slate-50 border-slate-200 opacity-40 grayscale'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-3 shadow-xs ${
                      isUnlocked
                        ? 'bg-gradient-to-br from-[#0B1F3E] to-[#1D4680] text-[#D4AF37]'
                        : 'bg-slate-400 text-white'
                    }`}
                  >
                    <Award className="w-6 h-6" />
                  </div>
                  <h4 className="text-xs font-bold text-[#162235] mb-1">
                    {isAr ? badge.title : badge.titleEn}
                  </h4>
                  <p className="text-[10px] text-[#5B6B82] leading-tight line-clamp-2">
                    {badge.description}
                  </p>
                  <span
                    className={`text-[9px] font-bold mt-2 px-2 py-0.5 rounded-full ${
                      isUnlocked ? 'bg-[#EAF0F8] text-[#0F274A]' : 'bg-slate-200 text-slate-500'
                    }`}
                  >
                    {isUnlocked ? t('badgeUnlockedBadge') : t('badgeInProgressBadge')}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
