import React, { useState, useLayoutEffect, useRef } from 'react';
import confetti from 'canvas-confetti';
import { Quiz } from '../types';
import { useAuth } from '../context/AuthContext';
import { gsap } from '../lib/gsapSetup';
import {
  X,
  CheckCircle,
  XCircle,
  Award,
  HelpCircle,
  RotateCcw,
} from 'lucide-react';

interface QuizModalProps {
  quiz: Quiz;
  courseTitle: string;
  onClose: () => void;
  onCompleted?: (score: number) => void;
}

export const QuizModal: React.FC<QuizModalProps> = ({
  quiz,
  courseTitle,
  onClose,
  onCompleted,
}) => {
  const { saveQuizScore } = useAuth();
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [scorePercentage, setScorePercentage] = useState(0);
  const modalCardRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (!modalCardRef.current) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          modalCardRef.current,
          { scale: 0.94, y: 18, opacity: 0 },
          { scale: 1, y: 0, opacity: 1, duration: 0.35, ease: 'power3.out', clearProps: 'transform,opacity' }
        );
      }, modalCardRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const handleSelectOption = (qIndex: number, optionIndex: number) => {
    if (isSubmitted) return;
    setSelectedAnswers((prev) => ({
      ...prev,
      [qIndex]: optionIndex,
    }));
  };

  const handleSubmit = () => {
    let correctCount = 0;
    quiz.questions.forEach((q, index) => {
      if (selectedAnswers[index] === q.correctIndex) {
        correctCount++;
      }
    });

    const percent = Math.round((correctCount / quiz.questions.length) * 100);
    setScorePercentage(percent);
    setIsSubmitted(true);

    if (percent >= quiz.passingScore) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#0F274A', '#D4AF37', '#EAF0F8'],
      });
    }

    saveQuizScore(quiz.courseId, percent);
    if (onCompleted) onCompleted(percent);
  };

  const handleRetry = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
    setScorePercentage(0);
  };

  const allAnswered = quiz.questions.every((_, idx) => selectedAnswers[idx] !== undefined);
  const passed = scorePercentage >= quiz.passingScore;

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#061124]/70 backdrop-blur-xs p-4 overflow-y-auto"
    >
      <div
        ref={modalCardRef}
        className="bg-white w-full max-w-2xl rounded-2xl shadow-2xl border border-[#D3DFEE] overflow-hidden my-8"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-[#08172E] via-[#0F274A] to-[#1A3F73] text-white p-5 flex items-center justify-between border-b-4 border-[#D4AF37]">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 border border-[#D4AF37]/40 flex items-center justify-center">
              <Award className="w-6 h-6 text-[#D4AF37]" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg">{quiz.title}</h3>
              <p className="text-xs text-slate-200">
                {courseTitle} — درجة النجاح: {quiz.passingScore}%
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div data-lenis-prevent className="p-6 max-h-[75vh] overflow-y-auto space-y-6">
          {/* Result Banner if submitted */}
          {isSubmitted && (
            <div
              className={`p-5 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-4 ${
                passed
                  ? 'bg-[#EAF0F8] border-[#0F274A] text-[#0F274A]'
                  : 'bg-red-50 border-red-300 text-red-800'
              }`}
            >
              <div className="flex items-center gap-3">
                {passed ? (
                  <CheckCircle className="w-8 h-8 text-[#0F274A] shrink-0" />
                ) : (
                  <XCircle className="w-8 h-8 text-red-600 shrink-0" />
                )}
                <div>
                  <h4 className="font-bold text-base">
                    {passed ? 'تهانينا! لقد اجتزت الاختبار بنجاح' : 'لم تحقق درجة النجاح المطلوبة'}
                  </h4>
                  <p className="text-xs mt-0.5 opacity-90">
                    {passed
                      ? 'تم تسجيل الدرجة في سجلك وإضافة نقاط الإنجاز.'
                      : 'يمكنك مراجعة الأخطاء أدناه والمحاولة مرة أخرى لرفع معدلك.'}
                  </p>
                </div>
              </div>

              <div className="text-center bg-white px-4 py-2 rounded-xl shadow-xs border border-current">
                <div className="text-2xl font-black">{scorePercentage}%</div>
                <div className="text-[11px] font-semibold uppercase">النتيجة النهائية</div>
              </div>
            </div>
          )}

          {/* Question List */}
          <div className="space-y-6">
            {quiz.questions.map((q, qIndex) => {
              const selected = selectedAnswers[qIndex];
              const isCorrect = selected === q.correctIndex;

              return (
                <div
                  key={q.id}
                  className={`p-5 rounded-xl border transition-all ${
                    isSubmitted
                      ? isCorrect
                        ? 'border-emerald-300 bg-emerald-50/40'
                        : 'border-red-300 bg-red-50/40'
                      : 'border-[#D3DFEE] bg-[#F5F8FC]/60 hover:border-[#0F274A]/40'
                  }`}
                >
                  <div className="flex items-start gap-2.5 mb-3.5">
                    <span className="w-6 h-6 rounded-full bg-gradient-to-br from-[#0B1F3E] to-[#1A3F73] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {qIndex + 1}
                    </span>
                    <h5 className="font-bold text-sm sm:text-base text-[#162235] leading-relaxed">
                      {q.question}
                    </h5>
                  </div>

                  <div className="space-y-2 pr-8">
                    {q.options.map((opt, optIndex) => {
                      const isOptionSelected = selected === optIndex;
                      let optionStyle = 'border-[#D3DFEE] bg-white hover:border-[#0F274A]/50';

                      if (isSubmitted) {
                        if (optIndex === q.correctIndex) {
                          optionStyle = 'border-emerald-600 bg-emerald-100 text-emerald-900 font-bold';
                        } else if (isOptionSelected) {
                          optionStyle = 'border-red-500 bg-red-100 text-red-900 line-through';
                        } else {
                          optionStyle = 'border-slate-200 opacity-60';
                        }
                      } else if (isOptionSelected) {
                        optionStyle = 'border-[#0F274A] bg-[#EAF0F8] text-[#0F274A] font-bold shadow-xs';
                      }

                      return (
                        <button
                          key={optIndex}
                          onClick={() => handleSelectOption(qIndex, optIndex)}
                          disabled={isSubmitted}
                          className={`w-full text-right p-3 rounded-lg border text-xs sm:text-sm transition-all flex items-center justify-between cursor-pointer disabled:cursor-default ${optionStyle}`}
                        >
                          <span>{opt}</span>
                          {isSubmitted && optIndex === q.correctIndex && (
                            <CheckCircle className="w-4 h-4 text-emerald-600" />
                          )}
                          {isSubmitted && isOptionSelected && optIndex !== q.correctIndex && (
                            <XCircle className="w-4 h-4 text-red-600" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Explanation after submit */}
                  {isSubmitted && (
                    <div className="mt-3.5 pr-8 text-xs bg-white p-3 rounded-lg border border-[#D3DFEE] text-slate-700 leading-relaxed flex items-start gap-2">
                      <HelpCircle className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <div>
                        <strong className="text-[#0F274A]">التفسير العلمي: </strong>
                        <span>{q.explanation}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="bg-[#F5F8FC] px-6 py-4 border-t border-[#D3DFEE] flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-[#5B6B82]">
            {isSubmitted ? (
              <span>تم تقييم الإجابات تلقائياً</span>
            ) : (
              <span>
                تمت الإجابة على {Object.keys(selectedAnswers).length} من {quiz.questions.length} أسئلة
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {isSubmitted ? (
              <>
                <button
                  onClick={handleRetry}
                  className="px-4 py-2 rounded-lg border border-[#0F274A] text-[#0F274A] text-xs font-bold hover:bg-[#EAF0F8] flex items-center gap-1.5 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>إعادة الاختبار</span>
                </button>
                <button
                  onClick={onClose}
                  className="px-5 py-2 rounded-lg btn-gold text-xs cursor-pointer"
                >
                  إغلاق ومتابعة المسار
                </button>
              </>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!allAnswered}
                className="px-6 py-2.5 rounded-lg btn-gold text-xs sm:text-sm disabled:opacity-50 transition-all cursor-pointer"
              >
                تسليم الإجابات للتصحيح
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
