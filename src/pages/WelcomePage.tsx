import React, { useState } from 'react';
import { useAuth, isValidEmailFormat } from '../context/AuthContext';
import {
  BookOpen,
  Code2,
  FolderGit2,
  Sparkles,
  UserPlus,
  LogIn,
  Mail,
  Lock,
  User as UserIcon,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  KeyRound,
  Globe,
  ShieldCheck,
  ArrowRight,
  ArrowLeft,
  Layers,
} from 'lucide-react';

type WelcomeMode = 'choice' | 'login' | 'register' | 'forgot';

export const WelcomePage: React.FC = () => {
  const {
    registerWithEmail,
    loginWithEmail,
    resetPassword,
    signInWithGoogle,
    language,
    setLanguage,
  } = useAuth();

  const isAr = language === 'ar';

  const [mode, setMode] = useState<WelcomeMode>('choice');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const switchMode = (next: WelcomeMode) => {
    setMode(next);
    setErrorMsg('');
    setSuccessMsg('');
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (fullName.trim().length < 2) {
      setErrorMsg(
        isAr ? 'يرجى إدخال الاسم الكامل بشكل صحيح.' : 'Please enter your full name.'
      );
      return;
    }
    if (!isValidEmailFormat(email)) {
      setErrorMsg(
        isAr
          ? 'صيغة البريد الإلكتروني غير صحيحة. مثال: name@example.com'
          : 'Please enter a valid email address (e.g. name@example.com).'
      );
      return;
    }
    if (password.length < 6) {
      setErrorMsg(
        isAr
          ? 'كلمة المرور يجب أن تتكون من 6 أحرف على الأقل.'
          : 'Password must be at least 6 characters.'
      );
      return;
    }

    setSubmitting(true);
    try {
      await registerWithEmail(fullName, email, password);
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!isValidEmailFormat(email)) {
      setErrorMsg(
        isAr
          ? 'صيغة البريد الإلكتروني غير صحيحة.'
          : 'Please enter a valid email address.'
      );
      return;
    }
    if (!password) {
      setErrorMsg(isAr ? 'يرجى إدخال كلمة المرور.' : 'Please enter your password.');
      return;
    }

    setSubmitting(true);
    try {
      await loginWithEmail(email, password);
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleForgot = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!isValidEmailFormat(email)) {
      setErrorMsg(
        isAr
          ? 'يرجى إدخال البريد الإلكتروني المسجل لاستعادة كلمة المرور.'
          : 'Please enter your registered email address.'
      );
      return;
    }

    setSubmitting(true);
    try {
      await resetPassword(email);
      setSuccessMsg(
        isAr
          ? 'تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني بنجاح. تحقق من صندوق الوارد أو البريد غير الهام.'
          : 'A password reset link has been sent to your email address. Please check your inbox.'
      );
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setErrorMsg('');
    setSubmitting(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setErrorMsg((err as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F2] text-[#252B27]">
      {/* Clean Top Bar */}
      <header className="bg-white border-b border-[#E8F2EC] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#176B45] to-[#0f482e] flex items-center justify-center shadow-sm">
              <Code2 className="w-5 h-5 text-[#C6A34A]" />
            </div>
            <div>
              <div className="text-base sm:text-lg font-extrabold text-[#176B45] font-['Cairo'] leading-tight">
                {isAr ? 'منصة تعليمية لتطوير مواقع الويب' : 'Web Development Learning Platform'}
              </div>
              <div className="text-[10px] text-[#747C76] font-semibold tracking-wider uppercase">
                {isAr ? 'مساحة عمل شخصية متكاملة' : 'Personal Interactive Cloud Workspace'}
              </div>
            </div>
          </div>

          <button
            onClick={() => setLanguage(isAr ? 'en' : 'ar')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#dbe6df] bg-[#FAF8F2] hover:bg-[#E8F2EC] text-[#176B45] text-xs font-bold transition-colors cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{isAr ? 'English' : 'العربية'}</span>
          </button>
        </div>
      </header>

      {/* Main Welcome Content */}
      <main className="flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Platform Intro & Benefits */}
          <div className={`lg:col-span-6 space-y-6 ${isAr ? 'text-right' : 'text-left'}`}>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8F2EC] border border-[#176B45]/20 text-[#176B45] text-xs font-bold">
              <Sparkles className="w-4 h-4 text-[#C6A34A]" />
              <span>
                {isAr
                  ? 'مرحباً بك في منصتك الشخصية لتعلّم برمجة الويب'
                  : 'Welcome to Your Personal Web Engineering Platform'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#252B27] font-['Cairo'] leading-tight">
              {isAr ? 'تعلّم تصميم وبرمجة المواقع من الصفر داخل ' : 'Learn Web Development from Scratch in Your '}
              <span className="text-[#176B45]">
                {isAr ? 'مساحة عملك الخاصة' : 'Private Cloud Workspace'}
              </span>
            </h1>

            <p className="text-sm sm:text-base text-[#747C76] leading-relaxed">
              {isAr
                ? 'أنشئ حسابك الشخصي المستقل الآن لحفظ جميع مشاريعك وأكوادك في HTML و CSS و JavaScript، ومتابعة تقدمك في الدروس والتمارين والاختبارات من أي جهاز وفي أي وقت.'
                : 'Create your personal account to save all your HTML, CSS, and JavaScript projects, lesson code edits, completed exercises, and course progress securely across devices.'}
            </p>

            {/* Feature Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="bg-white p-4 rounded-2xl border border-[#dbe6df] flex items-start gap-3 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-[#E8F2EC] text-[#176B45] flex items-center justify-center shrink-0">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#252B27]">
                    {isAr ? 'منهج متكامل من 11 مستوى' : '11-Level Complete Path'}
                  </h3>
                  <p className="text-[11px] text-[#747C76] mt-0.5 leading-relaxed">
                    {isAr
                      ? 'من أساسيات الويب وHTML وCSS وJS حتى React وبناء المشاريع.'
                      : 'From Web fundamentals & HTML/CSS/JS to React & full-stack apps.'}
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#dbe6df] flex items-start gap-3 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-[#FAF8F2] text-[#C6A34A] border border-[#C6A34A]/30 flex items-center justify-center shrink-0">
                  <FolderGit2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#252B27]">
                    {isAr ? 'مشاريعك ومحرر الأكواد الخاص بك' : 'Private Projects & Live IDE'}
                  </h3>
                  <p className="text-[11px] text-[#747C76] mt-0.5 leading-relaxed">
                    {isAr
                      ? 'تُحفظ أكوادك ومشاريعك وتعديلاتك في حسابك بشكل تلقائي وآمن.'
                      : 'Your code edits and personal projects sync automatically to your account.'}
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#dbe6df] flex items-start gap-3 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-[#E8F2EC] text-[#176B45] flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#252B27]">
                    {isAr ? 'تتبع الدروس والتمارين' : 'Lessons & Exercises Tracking'}
                  </h3>
                  <p className="text-[11px] text-[#747C76] mt-0.5 leading-relaxed">
                    {isAr
                      ? 'سجل شخصي للتمارين المنجزة ونتائج الاختبارات والنقاط.'
                      : 'Personal history of completed exercises, quiz scores, and points.'}
                  </p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-2xl border border-[#dbe6df] flex items-start gap-3 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-[#FAF8F2] text-[#176B45] border border-[#176B45]/20 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-xs sm:text-sm font-bold text-[#252B27]">
                    {isAr ? 'خصوصية تامة وحساب مستقل' : 'Complete Account Isolation'}
                  </h3>
                  <p className="text-[11px] text-[#747C76] mt-0.5 leading-relaxed">
                    {isAr
                      ? 'بياناتك وأكوادك معزولة ومحمية بكلمة مرور مشفرة.'
                      : 'Your data and code are isolated and protected by hashed credentials.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Welcome Gate Card */}
          <div className="lg:col-span-6">
            <div className="bg-white rounded-3xl border border-[#dbe6df] shadow-xl overflow-hidden max-w-lg mx-auto">
              {/* Card Header */}
              <div className="bg-gradient-to-r from-[#176B45] to-[#115234] text-white p-6 text-center border-b-4 border-[#C6A34A]">
                <div className="w-12 h-12 mx-auto rounded-2xl bg-white/15 flex items-center justify-center mb-3">
                  {mode === 'register' ? (
                    <UserPlus className="w-6 h-6 text-[#C6A34A]" />
                  ) : mode === 'forgot' ? (
                    <KeyRound className="w-6 h-6 text-[#C6A34A]" />
                  ) : (
                    <LogIn className="w-6 h-6 text-[#C6A34A]" />
                  )}
                </div>

                <h2 className="text-xl font-extrabold font-['Cairo']">
                  {mode === 'choice' &&
                    (isAr ? 'ابدأ رحلتك التعليمية الآن' : 'Start Your Learning Journey')}
                  {mode === 'register' && (isAr ? 'إنشاء حساب جديد' : 'Create New Account')}
                  {mode === 'login' && (isAr ? 'تسجيل الدخول' : 'Sign In to Your Account')}
                  {mode === 'forgot' && (isAr ? 'استعادة كلمة المرور' : 'Reset Password')}
                </h2>
                <p className="text-xs text-white/85 mt-1">
                  {mode === 'choice' &&
                    (isAr
                      ? 'اختر إنشاء حساب جديد أو تسجيل الدخول للوصول إلى مساحة عملك الخاصة'
                      : 'Choose to create a new account or sign in to access your private workspace')}
                  {mode === 'register' &&
                    (isAr
                      ? 'أدخل اسمك الكامل وبريدك الإلكتروني لإنشاء مساحة عمل مستقلة'
                      : 'Enter your full name and email to set up your personal workspace')}
                  {mode === 'login' &&
                    (isAr
                      ? 'سجّل الدخول ببريدك الإلكتروني وكلمة المرور لمتابعة مشاريعك ودروسك'
                      : 'Sign in with your email and password to resume your projects')}
                  {mode === 'forgot' &&
                    (isAr
                      ? 'أدخل بريدك الإلكتروني وسنرسل لك رابط تعيين كلمة مرور جديدة'
                      : 'Enter your email address to receive a password reset link')}
                </p>
              </div>

              {/* Welcome Choice Screen (Two Options: Create Account / Sign In) */}
              {mode === 'choice' && (
                <div className="p-6 sm:p-8 space-y-5">
                  <div className="space-y-3">
                    <button
                      type="button"
                      onClick={() => switchMode('register')}
                      className="w-full p-4 rounded-2xl bg-[#176B45] hover:bg-[#0f482e] text-white flex items-center justify-between shadow-lg shadow-[#176B45]/20 transition-all cursor-pointer group"
                    >
                      <div className="flex items-center gap-3.5 text-start">
                        <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                          <UserPlus className="w-5 h-5 text-[#C6A34A]" />
                        </div>
                        <div>
                          <div className="text-sm sm:text-base font-extrabold">
                            {isAr ? 'إنشاء حساب جديد' : 'Create New Account'}
                          </div>
                          <div className="text-[11px] text-white/80 mt-0.5">
                            {isAr
                              ? 'مستخدم جديد؟ افتح مساحة عمل خاصة بك مجاناً'
                              : 'New here? Open your private coding workspace'}
                          </div>
                        </div>
                      </div>
                      {isAr ? (
                        <ArrowLeft className="w-5 h-5 text-[#C6A34A] group-hover:-translate-x-1 transition-transform" />
                      ) : (
                        <ArrowRight className="w-5 h-5 text-[#C6A34A] group-hover:translate-x-1 transition-transform" />
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => switchMode('login')}
                      className="w-full p-4 rounded-2xl bg-[#FAF8F2] hover:bg-[#E8F2EC] text-[#176B45] border-2 border-[#176B45]/30 hover:border-[#176B45] flex items-center justify-between transition-all cursor-pointer group"
                    >
                      <div className="flex items-center gap-3.5 text-start">
                        <div className="w-11 h-11 rounded-xl bg-white border border-[#dbe6df] flex items-center justify-center shrink-0">
                          <LogIn className="w-5 h-5 text-[#176B45]" />
                        </div>
                        <div>
                          <div className="text-sm sm:text-base font-extrabold">
                            {isAr ? 'تسجيل الدخول' : 'Sign In'}
                          </div>
                          <div className="text-[11px] text-[#747C76] mt-0.5">
                            {isAr
                              ? 'لديك حساب مسبقاً؟ عد إلى مشاريعك وأكوادك المحفوظة'
                              : 'Already registered? Return to your saved projects and lessons'}
                          </div>
                        </div>
                      </div>
                      {isAr ? (
                        <ArrowLeft className="w-5 h-5 text-[#176B45] group-hover:-translate-x-1 transition-transform" />
                      ) : (
                        <ArrowRight className="w-5 h-5 text-[#176B45] group-hover:translate-x-1 transition-transform" />
                      )}
                    </button>
                  </div>

                  {/* Quick link for forgotten password */}
                  <div className="text-center pt-1">
                    <button
                      type="button"
                      onClick={() => switchMode('forgot')}
                      className="text-xs font-semibold text-[#747C76] hover:text-[#176B45] underline cursor-pointer"
                    >
                      {isAr ? 'نسيت كلمة المرور؟ استعادة الحساب' : 'Forgot password? Recover your account'}
                    </button>
                  </div>
                </div>
              )}

              {/* Forms Screen (Register / Login / Forgot Password) */}
              {mode !== 'choice' && (
                <>
                  {mode !== 'forgot' && (
                    <div className="flex border-b border-[#E8F2EC] bg-[#FAF8F2] text-xs font-bold text-center">
                      <button
                        type="button"
                        onClick={() => switchMode('login')}
                        className={`flex-1 py-3.5 transition-colors cursor-pointer ${
                          mode === 'login'
                            ? 'border-b-2 border-[#176B45] text-[#176B45] bg-white'
                            : 'text-[#747C76] hover:text-[#176B45]'
                        }`}
                      >
                        {isAr ? 'تسجيل الدخول' : 'Sign In'}
                      </button>
                      <button
                        type="button"
                        onClick={() => switchMode('register')}
                        className={`flex-1 py-3.5 transition-colors cursor-pointer ${
                          mode === 'register'
                            ? 'border-b-2 border-[#176B45] text-[#176B45] bg-white'
                            : 'text-[#747C76] hover:text-[#176B45]'
                        }`}
                      >
                        {isAr ? 'إنشاء حساب جديد' : 'Create Account'}
                      </button>
                    </div>
                  )}

                  <div className="p-6 sm:p-7 space-y-4">
                    {errorMsg && (
                      <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-start gap-2">
                        <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{errorMsg}</span>
                      </div>
                    )}

                    {successMsg && (
                      <div className="p-3 rounded-xl bg-green-50 border border-green-200 text-green-800 text-xs flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0 mt-0.5" />
                        <span className="leading-relaxed">{successMsg}</span>
                      </div>
                    )}

                    <form
                      onSubmit={
                        mode === 'register'
                          ? handleRegister
                          : mode === 'login'
                          ? handleLogin
                          : handleForgot
                      }
                      className="space-y-4"
                      noValidate
                    >
                      {mode === 'register' && (
                        <div>
                          <label className="block text-xs font-bold text-[#252B27] mb-1.5">
                            {isAr ? 'الاسم الكامل:' : 'Full Name:'}
                          </label>
                          <div className="relative">
                            <UserIcon className="w-4 h-4 text-gray-400 absolute rtl:right-3 ltr:left-3 top-3" />
                            <input
                              type="text"
                              required
                              value={fullName}
                              onChange={(e) => setFullName(e.target.value)}
                              placeholder={isAr ? 'اكتب اسمك الكامل' : 'Enter your full name'}
                              className="w-full rtl:pr-10 rtl:pl-3 ltr:pl-10 ltr:pr-3 py-2.5 border border-gray-200 rounded-xl text-xs sm:text-sm focus:border-[#176B45] outline-hidden"
                            />
                          </div>
                        </div>
                      )}

                      <div>
                        <label className="block text-xs font-bold text-[#252B27] mb-1.5">
                          {isAr ? 'البريد الإلكتروني:' : 'Email Address:'}
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-gray-400 absolute rtl:right-3 ltr:left-3 top-3" />
                          <input
                            type="email"
                            required
                            dir="ltr"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@example.com"
                            className="w-full rtl:pr-10 rtl:pl-3 ltr:pl-10 ltr:pr-3 py-2.5 border border-gray-200 rounded-xl text-xs sm:text-sm text-left focus:border-[#176B45] outline-hidden"
                          />
                        </div>
                      </div>

                      {mode !== 'forgot' && (
                        <div>
                          <div className="flex justify-between items-center mb-1.5">
                            <label className="block text-xs font-bold text-[#252B27]">
                              {isAr ? 'كلمة المرور:' : 'Password:'}
                            </label>
                            {mode === 'login' && (
                              <button
                                type="button"
                                onClick={() => switchMode('forgot')}
                                className="text-[11px] font-bold text-[#176B45] hover:underline cursor-pointer"
                              >
                                {isAr ? 'نسيت كلمة المرور؟' : 'Forgot password?'}
                              </button>
                            )}
                          </div>
                          <div className="relative">
                            <Lock className="w-4 h-4 text-gray-400 absolute rtl:right-3 ltr:left-3 top-3" />
                            <input
                              type={showPassword ? 'text' : 'password'}
                              required
                              dir="ltr"
                              value={password}
                              onChange={(e) => setPassword(e.target.value)}
                              placeholder="••••••••"
                              className="w-full px-10 py-2.5 border border-gray-200 rounded-xl text-xs sm:text-sm text-left focus:border-[#176B45] outline-hidden"
                            />
                            <button
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute rtl:left-3 ltr:right-3 top-2.5 text-gray-400 hover:text-[#176B45] cursor-pointer"
                              aria-label={showPassword ? 'Hide password' : 'Show password'}
                            >
                              {showPassword ? (
                                <EyeOff className="w-4 h-4" />
                              ) : (
                                <Eye className="w-4 h-4" />
                              )}
                            </button>
                          </div>
                          {mode === 'register' && (
                            <p className="text-[11px] text-[#747C76] mt-1">
                              {isAr
                                ? 'يجب أن تتكون كلمة المرور من 6 أحرف أو أرقام على الأقل.'
                                : 'Must be at least 6 characters long.'}
                            </p>
                          )}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full py-3 rounded-xl bg-[#176B45] hover:bg-[#0f482e] text-white text-sm font-bold shadow-md shadow-[#176B45]/20 transition-all cursor-pointer disabled:opacity-60"
                      >
                        {submitting
                          ? isAr
                            ? 'جاري المعالجة...'
                            : 'Processing...'
                          : mode === 'register'
                          ? isAr
                            ? 'إنشاء الحساب والدخول للمنصة'
                            : 'Create Account & Enter'
                          : mode === 'login'
                          ? isAr
                            ? 'تسجيل الدخول'
                            : 'Sign In'
                          : isAr
                          ? 'إرسال رابط استعادة كلمة المرور'
                          : 'Send Password Reset Link'}
                      </button>
                    </form>

                    {mode === 'forgot' ? (
                      <div className="text-center pt-1">
                        <button
                          type="button"
                          onClick={() => switchMode('login')}
                          className="text-xs font-bold text-[#176B45] hover:underline cursor-pointer"
                        >
                          {isAr ? 'العودة إلى تسجيل الدخول' : 'Back to Sign In'}
                        </button>
                      </div>
                    ) : (
                      <>
                        <div className="flex items-center my-2">
                          <div className="flex-1 border-t border-gray-200"></div>
                          <span className="px-3 text-[11px] text-[#747C76]">
                            {isAr ? 'أو الدخول السريع' : 'or quick sign-in'}
                          </span>
                          <div className="flex-1 border-t border-gray-200"></div>
                        </div>

                        <button
                          type="button"
                          onClick={handleGoogle}
                          disabled={submitting}
                          className="w-full py-2.5 px-4 rounded-xl border border-gray-300 hover:border-[#176B45] bg-white hover:bg-gray-50 text-xs font-semibold text-gray-700 flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60"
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
                            {isAr ? 'المتابعة باستخدام Google' : 'Continue with Google'}
                          </span>
                        </button>
                      </>
                    )}

                    <div className="pt-1 text-center">
                      <button
                        type="button"
                        onClick={() => switchMode('choice')}
                        className="text-[11px] text-[#747C76] hover:text-[#176B45] cursor-pointer"
                      >
                        {isAr ? 'الرجوع إلى خيارات البداية' : 'Back to welcome options'}
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
