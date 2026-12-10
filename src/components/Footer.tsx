import React, { useLayoutEffect, useRef } from 'react';
import { BookOpen, GraduationCap, Code2, Award, Heart } from 'lucide-react';
import { gsap } from '../lib/gsapSetup';

interface FooterProps {
  setCurrentView: (view: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setCurrentView }) => {
  const footerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.footer-col',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }, footerRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  return (
    <footer
      ref={footerRef}
      className="bg-gradient-to-b from-[#08172E] via-[#0B1F3E] to-[#050E1E] text-white pt-16 pb-12 border-t-4 border-[#D4AF37]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-white/10">
          {/* Brand & Project Info */}
          <div className="space-y-4 footer-col">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#0F274A] to-[#1D4680] border border-[#D4AF37]/40 flex items-center justify-center relative">
                <BookOpen className="w-5 h-5 text-white" />
                <GraduationCap className="w-3.5 h-3.5 text-[#D4AF37] absolute -top-1 -right-1" />
              </div>
              <div>
                <span className="text-lg font-bold text-white block">منصة تعليمية</span>
                <span className="text-[10px] tracking-wider text-[#D4AF37] uppercase font-semibold">
                  EDUCATIONAL PLATFORM
                </span>
              </div>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              منصة تعليمية تفاعلية لتطوير الويب صُممت لتعكس أعلى معايير الجودة والتعليم التقني الحديث.
            </p>
            <div className="flex items-center gap-2 text-xs text-[#E5C158] font-semibold">
              <Award className="w-4 h-4" />
              <span>منصة تعليمية معتمدة بمرتبة الشرف</span>
            </div>
          </div>

          {/* Quick Educational Navigation */}
          <div className="footer-col">
            <h4 className="text-base font-bold text-[#E5C158] mb-4 pb-2 border-b border-white/10">
              المقررات والمسارات
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  onClick={() => setCurrentView('courses')}
                  className="hover:text-[#E5C158] transition-colors cursor-pointer"
                >
                  أساسيات HTML5 وبنية الويب
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('courses')}
                  className="hover:text-[#E5C158] transition-colors cursor-pointer"
                >
                  تنسيق CSS3 والتصميم المتجاوب
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('courses')}
                  className="hover:text-[#E5C158] transition-colors cursor-pointer"
                >
                  برمجة JavaScript التفاعلية المتقدمة
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('courses')}
                  className="hover:text-[#E5C158] transition-colors cursor-pointer"
                >
                  تطوير المكونات بـ React.js
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('courses')}
                  className="hover:text-[#E5C158] transition-colors cursor-pointer"
                >
                  المشروع الشامل للواجهات
                </button>
              </li>
            </ul>
          </div>

          {/* Educational Features */}
          <div className="footer-col">
            <h4 className="text-base font-bold text-[#E5C158] mb-4 pb-2 border-b border-white/10">
              المزايا التعليمية
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <button
                  onClick={() => setCurrentView('workspace')}
                  className="hover:text-[#E5C158] flex items-center gap-2 cursor-pointer transition-colors"
                >
                  <Code2 className="w-4 h-4 text-[#D4AF37]" />
                  <span>محرر أكواد حقيقي (Online IDE)</span>
                </button>
              </li>
              <li>
                <span className="flex items-center gap-2 text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  <span>مساعد الذكاء الاصطناعي التعليمي</span>
                </span>
              </li>
              <li>
                <span className="flex items-center gap-2 text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  <span>اختبارات تقييم فورية مع التصحيح الذاتي</span>
                </span>
              </li>
              <li>
                <span className="flex items-center gap-2 text-slate-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
                  <span>شهادات إنجاز معتمدة بمعدل GPA</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>
            © 2026 جميع الحقوق محفوظة لـ <strong className="text-white font-medium">منصة تعليمية</strong> — تطوير مواقع الويب.
          </p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>صُنعت بشغف وإتقان</span>
            <Heart className="w-3.5 h-3.5 text-[#D4AF37] fill-[#D4AF37] inline" />
            <span>لطلاب هندسة البرمجيات</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
