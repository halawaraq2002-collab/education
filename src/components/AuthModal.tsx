import React, { useState, useEffect, useLayoutEffect, useRef } from 'react';
import { useAuth, isValidEmailFormat } from '../context/AuthContext';
import { gsap } from '../lib/gsapSetup';
import {
  X,
  BookOpen,
  GraduationCap,
  Lock,
  Mail,
  User as UserIcon,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTab?: 'login' | 'register' | 'forgot';
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  defaultTab = 'login',
}) => {
  const { signInWithGoogle, registerWithEmail, loginWithEmail, resetPassword, language } =
    useAuth();
  const isAr = language === 'ar';
  const [tab, setTab] = useState<'login' | 'register' | 'forgot'>(defaultTab);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTab(defaultTab);
      setErrorMsg('');
      setSuccessMsg('');
    }
  }, [isOpen, defaultTab]);

  useLayoutEffect(() => {
    if (!isOpen || !cardRef.current) return;
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          cardRef.current,
          { scale: 0.94, y: 18, opacity: 0 },
          {
            scale: 1,
            y: 0,
            opacity: 1,
            duration: 0.35,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }, cardRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!isValidEmailFormat(email)) {
      setErrorMsg(
        isAr ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.'
      );
      return;
    }

    setSubmitting(true);
    try {
      if (tab === 'forgot') {
        await resetPassword(email);
        setSuccessMsg(
          isAr
            ? 'تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني.'
            : 'Password reset link sent to your email.'
        );
        setTimeout(() => {
          setSuccessMsg('');
          setTab('login');
        }, 2500);
        return;
      }

      if (tab === 'register') {
        await registerWithEmail(name, email, password);
        onClose();
        return;
      }

      await loginWithEmail(email, password);
      onClose();
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : isAr
          ? 'حدث خطأ أثناء المصادقة.'
          : 'Authentication failed.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      data-lenis-prevent
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1E26]/70 backdrop-blur-xs p-4 overflow-y-auto"
    >
      <div
        ref={cardRef}
        className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-[#C9DCE3] overflow-hidden"
      >
        {/* Top Navy Gradient Header */}
        <div className="bg-navy-hero text-white p-6 text-center relative border-b-4 border-[#D4AF37]">
          <button
            onClick={onClose}
            className="absolute left-4 top-4 text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-12 h-12 mx-auto rounded-xl bg-white/10 border border-[#D4AF37]/40 flex items-center justify-center relative mb-3">
            <BookOpen className="w-6 h-6 text-white" />
            <GraduationCap className="w-4 h-4 text-[#D4AF37] absolute -top-1 -right-1" />
          </div>

          <h3 className="text-xl font-bold font-['Cairo']">
            {tab === 'login' && (isAr ? 'تسجيل الدخول' : 'Sign In')}
            {tab === 'register' && (isAr ? 'إنشاء حساب شخصي جديد' : 'Create Personal Account')}
            {tab === 'forgot' && (isAr ? 'استعادة كلمة المرور' : 'Reset Password')}
          </h3>
          <p className="text-xs text-slate-200 mt-1">
            {isAr
              ? 'مساحة عمل شخصية محفوظة لكل متعلم'
              : 'Your private persistent coding workspace'}
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#C9DCE3] bg-[#F3F8FA] text-xs font-bold text-center">
          <button
            onClick={() => {
              setTab('login');
              setErrorMsg('');
            }}
            className={`flex-1 py-3 transition-colors cursor-pointer ${
              tab === 'login'
                ? 'border-b-2 border-[#235367] text-[#235367] bg-white'
                : 'text-[#4C6B78] hover:text-[#235367]'
            }`}
          >
            {isAr ? 'تسجيل الدخول' : 'Sign In'}
          </button>
          <button
            onClick={() => {
              setTab('register');
              setErrorMsg('');
            }}
            className={`flex-1 py-3 transition-colors cursor-pointer ${
              tab === 'register'
                ? 'border-b-2 border-[#235367] text-[#235367] bg-white'
                : 'text-[#4C6B78] hover:text-[#235367]'
            }`}
          >
            {isAr ? 'إنشاء حساب جديد' : 'Create Account'}
          </button>
        </div>

        {/* Form Body */}
        <div className="p-6">
          {successMsg && (
            <div className="mb-4 p-3 rounded-lg bg-[#E6F0F4] border border-[#235367]/30 text-[#235367] text-xs flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#235367] shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {errorMsg && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {tab === 'register' && (
              <div>
                <label className="block text-xs font-bold text-[#142F3A] mb-1">
                  {isAr ? 'الاسم الكامل:' : 'Full Name:'}
                </label>
                <div className="relative">
                  <UserIcon className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isAr ? 'محمد بن عبد الله' : 'Alex Morgan'}
                    className="w-full pr-9 pl-3 py-2 border border-[#C9DCE3] rounded-lg text-xs sm:text-sm focus:border-[#235367] outline-hidden"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-[#142F3A] mb-1">
                {isAr ? 'البريد الإلكتروني:' : 'Email Address:'}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full pr-9 pl-3 py-2 border border-[#C9DCE3] rounded-lg text-xs sm:text-sm focus:border-[#235367] outline-hidden"
                />
              </div>
            </div>

            {tab !== 'forgot' && (
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="block text-xs font-bold text-[#142F3A]">
                    {isAr ? 'كلمة المرور:' : 'Password:'}
                  </label>
                  {tab === 'login' && (
                    <button
                      type="button"
                      onClick={() => {
                        setTab('forgot');
                        setErrorMsg('');
                      }}
                      className="text-[11px] text-[#235367] hover:underline cursor-pointer"
                    >
                      {isAr ? 'نسيت كلمة المرور؟' : 'Forgot password?'}
                    </button>
                  )}
                </div>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute right-3 top-3" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pr-9 pl-3 py-2 border border-[#C9DCE3] rounded-lg text-xs sm:text-sm focus:border-[#235367] outline-hidden"
                  />
                </div>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 rounded-lg btn-gold text-sm cursor-pointer disabled:opacity-60"
            >
              {submitting
                ? isAr
                  ? 'جاري المعالجة...'
                  : 'Processing...'
                : tab === 'login'
                ? isAr
                  ? 'تسجيل الدخول'
                  : 'Sign In'
                : tab === 'register'
                ? isAr
                  ? 'إنشاء الحساب والبدء'
                  : 'Create Account & Start'
                : isAr
                ? 'إرسال رابط الاستعادة'
                : 'Send Reset Link'}
            </button>
          </form>

          {/* Social / Google Sign-in */}
          <div className="my-5 flex items-center">
            <div className="flex-1 border-t border-[#C9DCE3]" />
            <span className="px-3 text-[11px] text-[#4C6B78]">
              {isAr ? 'أو عبر حساب Google الموثق' : 'Or sign in with Google'}
            </span>
            <div className="flex-1 border-t border-[#C9DCE3]" />
          </div>

          <button
            onClick={async () => {
              await signInWithGoogle();
              onClose();
            }}
            className="btn-navy-animated w-full py-2.5 px-4 rounded-lg border border-[#C9DCE3] hover:border-[#235367] bg-white hover:bg-[#F3F8FA] text-xs font-semibold text-[#142F3A] flex items-center justify-center gap-2 shadow-2xs cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
              />
            </svg>
            <span>
              {isAr ? 'تسجيل الدخول الفوري بحساب Google' : 'Continue with Google'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

