import React, { useState, useLayoutEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { gsap, ScrollTrigger } from '../lib/gsapSetup';
import { SequentialText } from '../components/SequentialText';
import {
  Milestone,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Code2,
  Server,
  Rocket,
  Sparkles,
  Play,
} from 'lucide-react';

interface LearningPathsPageProps {
  onSelectCourse: (courseId: string) => void;
  setCurrentView: (view: string) => void;
}

export const LearningPathsPage: React.FC<LearningPathsPageProps> = ({
  onSelectCourse,
  setCurrentView,
}) => {
  const { language } = useAuth();
  const [activeTrackTab, setActiveTrackTab] = useState<'all' | 'frontend' | 'backend' | 'fullstack'>('all');
  const pageRef = useRef<HTMLDivElement>(null);

  const isAr = language === 'ar';

  const tracks = [
    {
      id: 'frontend',
      titleAr: 'المسار الأول: تطوير الواجهات الأمامية (Frontend Development)',
      titleEn: 'Track 1: Frontend Web Development',
      badgeAr: 'المستويات 1 - 5 و 7',
      badgeEn: 'Levels 1 - 5 & 7',
      descAr: 'بناء هياكل الويب، التنسيق المتقدم، التفاعل بـ JavaScript، التصميم المتجاوب، وهندسة المكونات بـ React.js.',
      descEn: 'Semantic HTML5, CSS layouts, interactive JavaScript, mobile-first responsive design, and React.js components.',
      icon: Code2,
    },
    {
      id: 'backend',
      titleAr: 'المسار الثاني: تطوير الواجهة الخلفية وقواعد البيانات (Backend & Database)',
      titleEn: 'Track 2: Backend & Database Engineering',
      badgeAr: 'المستويات 6 و 8 و 9',
      badgeEn: 'Levels 6, 8 & 9',
      descAr: 'إدارة الإصدارات بـ Git/GitHub، بناء خوادم Node.js و Express، مسارات RESTful APIs، وهندسة قواعد البيانات و SQL.',
      descEn: 'Git & GitHub version control, Node.js and Express servers, RESTful APIs, and relational SQL database design.',
      icon: Server,
    },
    {
      id: 'fullstack',
      titleAr: 'المسار الثالث: التطوير الشامل والنشر السحابي (Full Stack & Cloud)',
      titleEn: 'Track 3: Full-Stack Integration & Cloud Deployment',
      badgeAr: 'المستويات 10 و 11',
      badgeEn: 'Levels 10 & 11',
      descAr: 'دمج الواجهات مع الخادم وقاعدة البيانات، فحص الأمان واختبار الجودة، والنشر السحابي المباشر لمشروع التخرج.',
      descEn: 'End-to-end integration, automated testing, cloud deployment pipelines, domain setup, and live capstone defense.',
      icon: Rocket,
    },
  ];

  const steps = [
    {
      step: 1,
      track: 'frontend',
      courseId: 'web-fundamentals',
      titleAr: 'المستوى الأول: أساسيات الويب (Web Fundamentals)',
      titleEn: 'Level 1: Web Fundamentals & HTTP Protocol',
      descriptionAr: 'فهم معمارية الإنترنت، خوادم الويب، المتصفحات، والفرق الجوهري بين Frontend و Backend وإعداد أدوات التطوير.',
      descriptionEn: 'Understand internet architecture, browsers, servers, DNS, HTTP, and developer tools.',
      projectAr: 'مشروع المستوى: إعداد بيئة التطوير وفحص أدوات المتصفح DevTools ومحاكاة دورة طلب الويب.',
      projectEn: 'Practical Project: Configure dev environment, inspect DevTools, and simulate an HTTP cycle.',
      durationAr: '8 ساعات',
      durationEn: '8 Hours',
      levelAr: 'مبتدئ',
      levelEn: 'Beginner',
    },
    {
      step: 2,
      track: 'frontend',
      courseId: 'html-fundamentals',
      titleAr: 'المستوى الثاني: HTML – بناء وهيكلة صفحات الويب',
      titleEn: 'Level 2: HTML – Semantic Structure & Web Architecture',
      descriptionAr: 'بناء هيكل صفحات المواقع، العناوين، الروابط، الصور، القوائم، الجداول، النماذج، والوسوم الدلالية وفق معايير W3C.',
      descriptionEn: 'Master semantic HTML5 tags, interactive forms, tables, accessibility, and modern web page structuring.',
      projectAr: 'مشروع المستوى: تصميم صفحة تعريفية شخصية (Portfolio) متكاملة بالوسوم الدلالية ومعرض الأعمال.',
      projectEn: 'Practical Project: Design a comprehensive semantic portfolio with about section and contact form.',
      durationAr: '14 ساعة',
      durationEn: '14 Hours',
      levelAr: 'مبتدئ',
      levelEn: 'Beginner',
    },
    {
      step: 3,
      track: 'frontend',
      courseId: 'css-styling',
      titleAr: 'المستوى الثالث: CSS – تصميم وتنسيق المواقع',
      titleEn: 'Level 3: CSS – Styling, Flexbox & Grid Systems',
      descriptionAr: 'تحويل الهياكل إلى تصاميم جذابة بنظامي Flexbox و CSS Grid والظلال والتحريك والانتقالات السلسة.',
      descriptionEn: 'Transform layouts into modern designs with Flexbox, CSS Grid, animations, variables, and typography.',
      projectAr: 'مشروع المستوى: تصميم موقع تعريفي كامل لشركة أو مؤسسة تعليمية باستخدام HTML و CSS.',
      projectEn: 'Practical Project: Code a full corporate landing page featuring hero banner, service cards, and grid gallery.',
      durationAr: '18 ساعة',
      durationEn: '18 Hours',
      levelAr: 'مبتدئ إلى متوسط',
      levelEn: 'Beginner to Intermediate',
    },
    {
      step: 4,
      track: 'frontend',
      courseId: 'javascript-programming',
      titleAr: 'المستوى الرابع: JavaScript – برمجة وتفاعل المواقع',
      titleEn: 'Level 4: JavaScript – DOM Manipulation & Fetch API',
      descriptionAr: 'كتابة شيفرات ES6+ الحديثة، التحكم في شجرة العناصر DOM، معالجة الأحداث، التحقق من النماذج، والـ Fetch API.',
      descriptionEn: 'Write modern ES6+ code, handle asynchronous events, manage DOM nodes, and integrate APIs.',
      projectAr: 'مشروع المستوى: بناء تطبيق إدارة مهام تفاعلي (To-Do App) يسمح بحفظ وتعديل وشطب المهام بالـ LocalStorage.',
      projectEn: 'Practical Project: Build a CRUD task management app with dynamic DOM creation and browser persistence.',
      durationAr: '24 ساعة',
      durationEn: '24 Hours',
      levelAr: 'متوسط',
      levelEn: 'Intermediate',
    },
    {
      step: 5,
      track: 'frontend',
      courseId: 'responsive-design',
      titleAr: 'المستوى الخامس: تصميم المواقع المتجاوبة (Responsive Design)',
      titleEn: 'Level 5: Responsive Design & Mobile-First Patterns',
      descriptionAr: 'جعل الموقع يعمل بشكل ممتاز على مختلف مقاسات الشاشات باستخدام Media Queries والتصميم الموجه للهاتف أولاً.',
      descriptionEn: 'Master responsive breakpoints, viewport configurations, mobile navigation, and fluid layouts.',
      projectAr: 'مشروع المستوى: تحويل الموقع إلى تصميم متجاوب 100% مع الهاتف والتابلت والكمبيوتر مع قائمة برغر ذكية.',
      projectEn: 'Practical Project: Convert a static website to a 100% responsive experience with mobile drawer navigation.',
      durationAr: '12 ساعة',
      durationEn: '12 Hours',
      levelAr: 'متوسط',
      levelEn: 'Intermediate',
    },
    {
      step: 6,
      track: 'backend',
      courseId: 'git-github',
      titleAr: 'المستوى السادس: Git و GitHub – حفظ المشاريع وإدارة الأكواد',
      titleEn: 'Level 6: Git & GitHub – Version Control & Team Work',
      descriptionAr: 'إدارة الإصدارات، حفظ تاريخ التعديلات، إنشاء الفروع البرمجية، الدمج وحل التعارضات، ورفع المشاريع على GitHub.',
      descriptionEn: 'Master Git commits, branches, pull requests, merge conflict resolution, and cloud repositories.',
      projectAr: 'مشروع المستوى: تهيئة مستودع على GitHub، إنشاء فروع، ورفع مشروع موقع كامل مع ملف README احترافي.',
      projectEn: 'Practical Project: Create a local repository, stage commits, create feature branches, and publish on GitHub.',
      durationAr: '10 ساعات',
      durationEn: '10 Hours',
      levelAr: 'متوسط',
      levelEn: 'Intermediate',
    },
    {
      step: 7,
      track: 'frontend',
      courseId: 'react-fundamentals',
      titleAr: 'المستوى السابع: React.js – بناء تطبيقات ويب حديثة',
      titleEn: 'Level 7: React.js – Component Architecture & Hooks',
      descriptionAr: 'بناء تطبيقات أحادية الصفحة (SPA)، تصميم الواجهات بنظام المكونات القابلة لإعادة الاستخدام، وإدارة الحالة بالـ Hooks.',
      descriptionEn: 'Build scalable single-page apps (SPAs), state workflows with hooks, and reactive component lifecycles.',
      projectAr: 'مشروع المستوى: تصميم واجهة منصة تعليمية متكاملة تحتوي على الصفحة الرئيسية والدورات ولوحة الطالب.',
      projectEn: 'Practical Project: Build a modular education dashboard featuring interactive state updates and tabs.',
      durationAr: '26 ساعة',
      durationEn: '26 Hours',
      levelAr: 'متوسط إلى متقدم',
      levelEn: 'Intermediate to Advanced',
    },
    {
      step: 8,
      track: 'backend',
      courseId: 'backend-nodejs',
      titleAr: 'المستوى الثامن: Backend – تطوير الواجهة الخلفية بـ Node.js و Express',
      titleEn: 'Level 8: Backend – Server-Side Architecture with Node & Express',
      descriptionAr: 'فهم كيف يعمل الجزء الخلفي، إنشاء خادم HTTP، بناء مسارات RESTful API، البرمجيات الوسيطة Middleware، ونظام المصادقة.',
      descriptionEn: 'Build HTTP servers, RESTful endpoints, middleware chains, controllers, and JWT auth.',
      projectAr: 'مشروع المستوى: إنشاء خادم REST API يسمح بتسجيل الطلاب وعرض الدورات وإضافة الدروس مع حماية المسارات.',
      projectEn: 'Practical Project: Build an Express.js backend with endpoints for students, courses, and role authentication.',
      durationAr: '22 ساعة',
      durationEn: '22 Hours',
      levelAr: 'متوسط إلى متقدم',
      levelEn: 'Intermediate to Advanced',
    },
    {
      step: 9,
      track: 'backend',
      courseId: 'database-sql',
      titleAr: 'المستوى التاسع: قواعد البيانات (Database & SQL)',
      titleEn: 'Level 9: Database – Relational Schemas & SQL Queries',
      descriptionAr: 'تخزين واسترجاع وإدارة البيانات، الفرق بين SQL و NoSQL، إنشاء الجداول والمفاتيح الأساسية والأجنبية، وعمليات CRUD و JOIN.',
      descriptionEn: 'Master relational schema design, primary & foreign keys, SQL joins, and database integrations.',
      projectAr: 'مشروع المستوى: تصميم وتنفيذ مخطط قاعدة بيانات متكامل (ERD) لمنصة تعليمية تشمل الطلاب والمقررات ودرجات الاختبارات.',
      projectEn: 'Practical Project: Design an ERD and write SQL statements for students, courses, enrollments, and transcripts.',
      durationAr: '20 ساعة',
      durationEn: '20 Hours',
      levelAr: 'متوسط إلى متقدم',
      levelEn: 'Intermediate to Advanced',
    },
    {
      step: 10,
      track: 'fullstack',
      courseId: 'testing-deployment',
      titleAr: 'المستوى العاشر: الاختبار والنشر السحابي (Testing & Deployment)',
      titleEn: 'Level 10: Testing, CI/CD & Cloud Deployment',
      descriptionAr: 'تحويل المشروع إلى موقع حقيقي متاح على الإنترنت، اختبار الواجهات والوظائف، تحسين الأداء و SEO، والنشر السحابي وربط النطاق.',
      descriptionEn: 'Master unit testing, SEO optimization, security audits, and cloud deployment pipelines.',
      projectAr: 'مشروع المستوى: نشر موقع حقيقي على السحابة مع شهادة SSL ونطاق مخصص متاح لأي زائر على الإنترنت.',
      projectEn: 'Practical Project: Deploy web app to cloud platform, configure SSL certificates, and verify public URL.',
      durationAr: '16 ساعة',
      durationEn: '16 Hours',
      levelAr: 'متقدم',
      levelEn: 'Advanced',
    },
    {
      step: 11,
      track: 'fullstack',
      courseId: 'frontend-fullstack',
      titleAr: 'المستوى الحادي عشر: المشروع النهائي الشامل (Final Capstone Platform)',
      titleEn: 'Level 11: Final Capstone Web Platform – Full-Stack System',
      descriptionAr: 'جمع كافة المهارات التي تعلمها الطالب لبناء منصة تعليمية إلكترونية متكاملة مع محرر أكواد ومساعد ذكاء اصطناعي وقاعدة بيانات.',
      descriptionEn: 'Integrate the complete stack: responsive UI, REST API, database, auth, AI tutor, and cloud deploy.',
      projectAr: 'المشروع البرمجي الشامل النهائي: منصة تعليمية إلكترونية متكاملة جاهزة للاستخدام والنشر السحابي الكامل.',
      projectEn: 'Final Capstone Project: A production-ready educational platform with live coding IDE and AI mentor.',
      durationAr: '35 ساعة',
      durationEn: '35 Hours',
      levelAr: 'مستوى متقدم احترافي',
      levelEn: 'Advanced Professional Level',
    },
  ];

  const filteredSteps = steps.filter((st) => {
    if (activeTrackTab === 'all') return true;
    return st.track === activeTrackTab;
  });

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.paths-seq-word',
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

        document.querySelectorAll<HTMLElement>('.track-pillar-card').forEach((card, idx) => {
          const fromX = idx === 0 ? 50 : idx === 2 ? -50 : 0;
          const fromY = idx === 1 ? 30 : 0;
          gsap.fromTo(
            card,
            { x: fromX, y: fromY, opacity: 0 },
            {
              x: 0,
              y: 0,
              opacity: 1,
              duration: 0.6,
              delay: idx * 0.1,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
            }
          );
        });

        gsap.fromTo(
          '.timeline-progress-line',
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.timeline-container',
              start: 'top 75%',
              end: 'bottom 85%',
              scrub: 0.6,
            },
          }
        );

        document.querySelectorAll<HTMLElement>('.timeline-step-item').forEach((item, idx) => {
          const fromX = idx % 2 === 0 ? 52 : -52;
          gsap.fromTo(
            item,
            { x: fromX, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              duration: 0.68,
              ease: 'power3.out',
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: item,
                start: 'top 88%',
                once: true,
              },
            }
          );
        });
      }, pageRef);
      return () => ctx.revert();
    });
    ScrollTrigger.refresh();
    return () => mm.revert();
  }, [activeTrackTab]);

  return (
    <div ref={pageRef} className="bg-[#F3F8FA] min-h-screen py-12 overflow-x-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <button
            onClick={() => setCurrentView('home')}
            className="btn-navy-animated inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#235367] hover:text-[#2B657D] bg-white px-4 py-2.5 rounded-xl border border-[#C9DCE3] shadow-xs hover:border-[#235367]/50 cursor-pointer group"
          >
            {isAr ? (
              <ArrowRight className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-[#235367]" />
            ) : (
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-[#235367]" />
            )}
            <span>{isAr ? 'الرجوع إلى الصفحة السابقة (الرئيسية)' : 'Back to Home Page'}</span>
          </button>
        </div>

        <div className="bg-navy-hero text-white p-8 sm:p-10 rounded-3xl border-b-4 border-[#D4AF37] shadow-lg text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-[#D4AF37]/40 text-[#E5C158] text-xs font-bold">
            <Milestone className="w-4 h-4 text-[#D4AF37]" />
            <span>
              {isAr ? 'المنهج التعليمي الكامل لتطوير مواقع الويب' : 'Full Web Development Learning Path'}
            </span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white font-['Cairo']">
            <SequentialText
              text={
                isAr
                  ? 'خارطة الطريق: من الصفر إلى إطلاق موقع حقيقي متكامل'
                  : 'Roadmap: From Zero to a Live, Deployed Web Application'
              }
              wordClassName="paths-seq-word"
            />
          </h1>
          <SequentialText
            as="p"
            text={
              isAr
                ? 'رحلة تعليمية عملية منظمة في 11 مستوى و 3 مسارات رئيسية، لا تكتفي بتقديم المعلومات النظرية بل تتضمن تطبيقات عملية واختبارات ومشروعاً تطبيقياً في نهاية كل مرحلة.'
                : 'A structured learning path spanning 11 progressive levels across 3 core tracks, culminating in hands-on projects and a live deployed website.'
            }
            className="text-xs sm:text-sm text-slate-200 max-w-3xl mx-auto leading-relaxed"
            wordClassName="paths-seq-word"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {tracks.map((tr) => {
            const Icon = tr.icon;
            const isSelected = activeTrackTab === tr.id;
            return (
              <div
                key={tr.id}
                onClick={() => setActiveTrackTab(isSelected ? 'all' : (tr.id as any))}
                className={`track-pillar-card bg-white rounded-3xl p-6 border transition-all cursor-pointer shadow-xs hover:shadow-md flex flex-col justify-between space-y-4 text-start ${
                  isSelected
                    ? 'border-[#235367] ring-2 ring-[#235367]/20 bg-[#E6F0F4]/50'
                    : 'border-[#C9DCE3]'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#13303D] to-[#2B657D] text-[#D4AF37] flex items-center justify-center shadow-xs">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#FBF6E6] border border-[#D4AF37]/40 text-[#9A7418]">
                      {isAr ? tr.badgeAr : tr.badgeEn}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#235367] leading-snug">
                    {isAr ? tr.titleAr : tr.titleEn}
                  </h3>

                  <p className="text-xs text-[#4C6B78] leading-relaxed">
                    {isAr ? tr.descAr : tr.descEn}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E6EEF7] flex items-center justify-between text-xs font-bold text-[#235367]">
                  <span>
                    {isSelected
                      ? isAr
                        ? '✓ المسار محدد'
                        : '✓ Selected'
                      : isAr
                      ? 'استعراض مستويات المسار'
                      : 'View Levels'}
                  </span>
                  <span>←</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-[#C9DCE3] shadow-2xs">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-[#142F3A]">
              {isAr ? 'عرض المستويات:' : 'Showing Levels:'}
            </span>
            <span className="text-xs font-semibold text-[#4C6B78]">
              {activeTrackTab === 'all'
                ? isAr
                  ? 'كافة المستويات الـ 11'
                  : 'All 11 Levels'
                : isAr
                ? `مستويات المسار المحدد (${filteredSteps.length})`
                : `Filtered Track Levels (${filteredSteps.length})`}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {(['all', 'frontend', 'backend', 'fullstack'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTrackTab(tab)}
                className={`btn-navy-animated px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer ${
                  activeTrackTab === tab
                    ? 'bg-gradient-to-r from-[#13303D] to-[#235367] text-white'
                    : 'bg-[#E6F0F4] text-[#235367] hover:bg-[#C9DCE3]'
                }`}
              >
                {tab === 'all' && (isAr ? 'عرض الكل (11)' : 'Show All (11)')}
                {tab === 'frontend' && 'Frontend'}
                {tab === 'backend' && 'Backend'}
                {tab === 'fullstack' && 'Full-Stack'}
              </button>
            ))}
          </div>
        </div>

        <div className="timeline-container space-y-6 relative before:absolute before:inset-0 rtl:before:right-6 rtl:md:before:right-8 ltr:before:left-6 ltr:md:before:left-8 before:w-0.5 before:bg-[#C9DCE3]">
          <div
            aria-hidden="true"
            className="timeline-progress-line absolute top-0 bottom-0 rtl:right-6 rtl:md:right-8 ltr:left-6 ltr:md:left-8 w-0.5 bg-gradient-to-b from-[#D4AF37] via-[#235367] to-[#D4AF37] pointer-events-none"
          />

          {filteredSteps.map((st) => (
            <div
              key={st.step}
              className="timeline-step-item relative flex items-start gap-5 rtl:pr-2 rtl:md:pr-4 ltr:pl-2 ltr:md:pl-4 group"
            >
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-gradient-to-br from-[#13303D] to-[#2B657D] border-2 border-[#D4AF37] text-[#E5C158] flex items-center justify-center font-black text-sm md:text-base shrink-0 z-10 shadow-md shadow-[#235367]/25 group-hover:scale-110 transition-transform">
                {st.step}
              </div>

              <div className="flex-1 bg-white p-6 sm:p-7 rounded-3xl border border-[#C9DCE3] shadow-xs hover:shadow-lg transition-all space-y-4 text-start">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#9A7418] bg-[#FBF6E6] px-2.5 py-0.5 rounded-full border border-[#D4AF37]/40">
                      {isAr ? st.levelAr : st.levelEn}
                    </span>
                    <span className="text-[11px] font-semibold text-[#235367] bg-[#E6F0F4] px-2.5 py-0.5 rounded-full uppercase">
                      {st.track}
                    </span>
                  </div>

                  <span className="text-xs text-[#4C6B78] font-mono">
                    {isAr ? `المدة المقدرة: ${st.durationAr}` : `Duration: ${st.durationEn}`}
                  </span>
                </div>

                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#235367]">
                    {isAr ? st.titleAr : st.titleEn}
                  </h3>
                  <div className="text-[11px] text-[#4C6B78] font-mono mt-0.5" dir="ltr">
                    {isAr ? st.titleEn : st.titleAr}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-[#4C6B78] leading-relaxed">
                  {isAr ? st.descriptionAr : st.descriptionEn}
                </p>

                <div className="p-3.5 bg-[#F3F8FA] rounded-2xl border border-[#D4AF37]/40 space-y-1">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#235367]">
                    <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                    <span>
                      {isAr ? 'المشروع العملي التطبيقي للمستوى:' : 'Level Practical Project:'}
                    </span>
                  </div>
                  <p className="text-xs text-[#142F3A] font-semibold leading-relaxed">
                    {isAr ? st.projectAr : st.projectEn}
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => onSelectCourse(st.courseId)}
                    className="px-4 py-2.5 rounded-xl btn-gold text-xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{isAr ? 'استعراض وحدات المنهج' : 'View Syllabus & Lessons'}</span>
                  </button>
                  <button
                    onClick={() => setCurrentView('workspace')}
                    className="btn-navy-animated px-4 py-2.5 rounded-xl border border-[#235367]/30 hover:bg-[#E6F0F4] text-xs font-bold text-[#235367] cursor-pointer flex items-center gap-1.5"
                  >
                    <Play className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{isAr ? 'تطبيق في المحرر التفاعلي' : 'Practice in Code IDE'}</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
