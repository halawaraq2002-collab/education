import React, { useState, useRef } from 'react';
import { BookOpen, Code2, GraduationCap, ChevronLeft, ChevronRight } from 'lucide-react';
import { Course } from '../types';

interface CourseSlider3DProps {
  courses: Course[];
  isAr: boolean;
  onSelectCourse: (courseId: string) => void;
  onOpenWorkspace: () => void;
  lessonsCountSuffix: string;
  courseDetailsBtn: string;
  startFreeBtn: string;
}

export const CourseSlider3D: React.FC<CourseSlider3DProps> = ({
  courses,
  isAr,
  onSelectCourse,
  onOpenWorkspace,
  lessonsCountSuffix,
  courseDetailsBtn,
  startFreeBtn,
}) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const pointerStartX = useRef<number | null>(null);
  const total = courses.length;

  if (total === 0) return null;

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const getRelativeOffset = (index: number): number => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartX.current === null) return;
    const delta = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(delta) < 42) return;
    if (isAr) {
      if (delta > 0) goNext();
      else goPrev();
    } else {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      if (isAr) goNext();
      else goPrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      if (isAr) goPrev();
      else goNext();
    }
  };

  return (
    <div
      className="relative w-full bg-transparent select-none outline-hidden"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      aria-roledescription="carousel"
      aria-label={isAr ? 'سلايدر المقررات الدراسية ثلاثي الأبعاد' : '3D Featured Courses Slider'}
    >
      {/* 3D Perspective Stage — Transparent Background */}
      <div className="slider-3d-stage relative w-full h-[460px] sm:h-[480px] flex items-center justify-center overflow-visible bg-transparent">
        {courses.map((course, idx) => {
          const offset = getRelativeOffset(idx);
          const absOffset = Math.abs(offset);
          const isCenter = offset === 0;
          const isVisible = absOffset <= 2;

          // Symmetrical 3D Coverflow geometry adapted for RTL/LTR
          const dirMultiplier = isAr ? -1 : 1;
          const translateXPercent =
            offset === 0
              ? 0
              : offset === 1 || offset === -1
              ? offset * dirMultiplier * 56
              : offset * dirMultiplier * 96;
          const translateZPx = absOffset === 0 ? 0 : absOffset === 1 ? -140 : -260;
          const rotateYDeg = offset === 0 ? 0 : -offset * dirMultiplier * (absOffset === 1 ? 24 : 36);
          const scale = absOffset === 0 ? 1 : absOffset === 1 ? 0.86 : 0.72;
          const opacity = !isVisible ? 0 : absOffset === 0 ? 1 : absOffset === 1 ? 0.86 : 0.45;
          const zIndex = 30 - absOffset * 10;

          return (
            <div
              key={course.id}
              onClick={() => {
                if (!isCenter) setActiveIndex(idx);
              }}
              style={{
                transform: `translateX(${translateXPercent}%) translateZ(${translateZPx}px) rotateY(${rotateYDeg}deg) scale(${scale})`,
                opacity,
                zIndex,
                pointerEvents: isVisible ? 'auto' : 'none',
              }}
              className={`slider-3d-card absolute w-[285px] sm:w-[360px] md:w-[390px] rounded-2xl border overflow-hidden flex flex-col bg-white group ${
                isCenter
                  ? 'border-[#D4AF37] shadow-[0_26px_60px_-15px_rgba(35,83,103,0.38)] cursor-default'
                  : 'border-[#C9DCE3] shadow-[0_18px_36px_-15px_rgba(35,83,103,0.22)] cursor-pointer hover:border-[#D4AF37]/70'
              }`}
              aria-hidden={!isVisible}
            >
              {/* Course Visual Header */}
              <div className="navy-media-frame h-44 sm:h-48 w-full shrink-0">
                {course.imageUrl ? (
                  <img
                    src={course.imageUrl}
                    alt={isAr ? course.title : course.titleEn}
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="navy-media-img w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#102935] to-[#235367] flex items-center justify-center text-white">
                    <BookOpen className="w-12 h-12 text-[#D4AF37]" />
                  </div>
                )}
                <div className="navy-media-grade" />
                <div className="navy-media-scrim" />

                <div className="absolute bottom-3 inset-x-4 z-10 space-y-1 text-start">
                  <div className="text-[11px] font-semibold text-[#E5C158] flex items-center gap-1.5">
                    <span>{course.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{isAr ? course.level : course.levelEn}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-white drop-shadow-sm leading-tight">
                    {isAr ? course.title : course.titleEn}
                  </h3>
                </div>
              </div>

              {/* Course Details */}
              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4 text-start bg-white">
                <p className="text-xs sm:text-sm text-[#4C6B78] line-clamp-3 leading-relaxed">
                  {isAr ? course.shortDescription : course.shortDescriptionEn}
                </p>

                <div className="pt-3 border-t border-[#DCE9EE] flex items-center justify-between text-xs text-[#4C6B78]">
                  <div className="flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-[#235367]" />
                    <span className="tabular-nums">
                      {course.totalLessons} {lessonsCountSuffix}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <GraduationCap className="w-4 h-4 text-[#D4AF37]" />
                    <span>{course.duration}</span>
                  </div>
                </div>

                <div className="pt-1 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (isCenter) {
                        onSelectCourse(course.id);
                      } else {
                        setActiveIndex(idx);
                      }
                    }}
                    className="flex-1 py-2.5 px-4 rounded-xl btn-gold text-xs sm:text-sm text-center cursor-pointer"
                  >
                    {courseDetailsBtn}
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenWorkspace();
                    }}
                    className="btn-navy-animated py-2.5 px-3.5 rounded-xl border border-[#235367] text-[#235367] hover:bg-[#E6F0F4] text-xs font-bold cursor-pointer"
                    title={startFreeBtn}
                    aria-label={startFreeBtn}
                  >
                    <Code2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          );
        })}

        {/* Only Arrows Navigation (Zero Dots) */}
        <button
          type="button"
          onClick={isAr ? goPrev : goPrev}
          aria-label={isAr ? 'المقرر السابق' : 'Previous course'}
          className="absolute top-1/2 -translate-y-1/2 start-1 sm:start-3 lg:start-6 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#235367]/90 hover:bg-[#235367] text-[#E5C158] border border-[#D4AF37]/75 shadow-xl backdrop-blur-xs flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
        >
          {isAr ? <ChevronRight className="w-6 h-6" /> : <ChevronLeft className="w-6 h-6" />}
        </button>

        <button
          type="button"
          onClick={isAr ? goNext : goNext}
          aria-label={isAr ? 'المقرر التالي' : 'Next course'}
          className="absolute top-1/2 -translate-y-1/2 end-1 sm:end-3 lg:end-6 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#235367]/90 hover:bg-[#235367] text-[#E5C158] border border-[#D4AF37]/75 shadow-xl backdrop-blur-xs flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer"
        >
          {isAr ? <ChevronLeft className="w-6 h-6" /> : <ChevronRight className="w-6 h-6" />}
        </button>
      </div>
    </div>
  );
};
