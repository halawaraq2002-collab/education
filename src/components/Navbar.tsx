import React, { useState, useLayoutEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { gsap } from '../lib/gsapSetup';
import {
  BookOpen,
  GraduationCap,
  Code2,
  User as UserIcon,
  LogOut,
  ShieldCheck,
  Menu,
  X,
  Globe,
  Award,
  ChevronDown,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  openAuthModal: () => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  openAuthModal,
  onGoBack,
  canGoBack,
}) => {
  const {
    userProfile,
    signOutUser,
    language,
    setLanguage,
    loginAsDemoStudent,
    loginAsDemoAdmin,
    isAdmin,
    t,
  } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const isAr = language === 'ar';

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.nav-animate-item',
          { y: -12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
      }, headerRef);
      return () => ctx.revert();
    });
    return () => mm.revert();
  }, []);

  const navLinks = [
    { id: 'home', label: t('navHome') },
    { id: 'courses', label: t('navCourses') },
    { id: 'paths', label: t('navPaths') },
    { id: 'about', label: t('navAbout') },
    { id: 'contact', label: t('navContact') },
  ];

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#D3DFEE] shadow-xs"
    >
      {/* Top Navy Gradient Sub-bar */}
      <div className="bg-gradient-to-r from-[#061124] via-[#0B1F3E] to-[#16396B] text-white text-xs py-1.5 px-4 sm:px-8 flex justify-between items-center border-b border-[#D4AF37]/30">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#D4AF37]" />
          <span className="font-medium text-slate-100">{t('universityTitle')}</span>
        </div>
        <div className="flex items-center gap-3 sm:gap-4">
          {/* Language Switcher */}
          <button
            onClick={() => setLanguage(isAr ? 'en' : 'ar')}
            className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-[#07152B] text-white transition-colors cursor-pointer text-[11px] font-bold whitespace-nowrap"
            title={isAr ? 'Switch to English' : 'التحويل إلى اللغة العربية'}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>{isAr ? 'English 🇺🇸' : 'العربية 🇸🇦'}</span>
          </button>

          <div className="h-3 w-px bg-white/20" />

          {/* Demo Role Switcher */}
          <div className="flex items-center gap-2">
            <span className="text-slate-300 hidden sm:inline">{t('demoMode')}</span>
            <button
              onClick={loginAsDemoStudent}
              className={`px-2.5 py-0.5 rounded text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                userProfile?.role === 'student'
                  ? 'bg-[#D4AF37] text-[#07152B] shadow-xs'
                  : 'hover:bg-white/10 text-slate-200'
              }`}
            >
              {t('demoStudent')}
            </button>
            <button
              onClick={loginAsDemoAdmin}
              className={`px-2.5 py-0.5 rounded text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                userProfile?.role === 'admin'
                  ? 'bg-[#D4AF37] text-[#07152B] shadow-xs'
                  : 'hover:bg-white/10 text-slate-200'
              }`}
            >
              {t('demoAdmin')}
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo & Back Button */}
          <div className="flex items-center gap-3 nav-animate-item">
            <div
              onClick={() => setCurrentView('home')}
              className="flex items-center gap-3.5 cursor-pointer group select-none"
            >
              <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-[#0B1F3E] via-[#0F274A] to-[#1D4680] flex items-center justify-center shadow-md shadow-[#0F274A]/25 border border-[#D4AF37]/40 group-hover:scale-105 transition-transform shrink-0">
                <BookOpen className="w-6 h-6 text-white absolute" />
                <GraduationCap className="w-4 h-4 text-[#D4AF37] absolute -top-1.5 -right-1.5 transform rotate-12 drop-shadow" />
                <Code2 className="w-3.5 h-3.5 text-[#D4AF37] absolute -bottom-1 -left-1" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-[#0F274A] font-['Cairo'] flex items-center gap-1.5">
                  {t('brandName')}
                  <span className="text-[#9A7418] text-[10px] font-bold px-1.5 py-0.5 rounded bg-[#FBF6E6] border border-[#D4AF37]/40">
                    {t('brandTag')}
                  </span>
                </span>
                <span className="text-[10px] tracking-widest text-[#5B6B82] font-semibold uppercase">
                  {t('brandSubtitle')}
                </span>
              </div>
            </div>

            {/* Prominent Back to Previous Page Button */}
            {canGoBack && onGoBack && (
              <button
                onClick={onGoBack}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#D3DFEE] bg-[#F5F8FC] hover:bg-[#EAF0F8] hover:border-[#0F274A] text-[#0F274A] text-xs font-bold transition-all cursor-pointer shadow-2xs group shrink-0 whitespace-nowrap"
                title={isAr ? 'الرجوع إلى الصفحة السابقة' : 'Go back to previous page'}
              >
                {isAr ? (
                  <ArrowRight className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-[#0F274A]" />
                ) : (
                  <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-[#0F274A]" />
                )}
                <span className="hidden sm:inline">{isAr ? 'رجوع للصفحة السابقة' : 'Back'}</span>
                <span className="sm:hidden">{isAr ? 'رجوع' : 'Back'}</span>
              </button>
            )}
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2 nav-animate-item">
            {navLinks.map((link) => {
              const active = currentView === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => setCurrentView(link.id)}
                  className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'text-white bg-gradient-to-r from-[#0B1F3E] to-[#1A3F73] font-bold shadow-sm'
                      : 'text-[#162235] hover:text-[#0F274A] hover:bg-[#EAF0F8]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}

            {/* Quick Link to Interactive IDE */}
            <button
              onClick={() => setCurrentView('workspace')}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                currentView === 'workspace'
                  ? 'btn-gold'
                  : 'bg-[#FBF6E6] text-[#8B6814] border border-[#D4AF37]/50 hover:bg-[#D4AF37] hover:text-[#07152B]'
              }`}
            >
              <Code2 className="w-4 h-4" />
              <span>{t('navEditor')}</span>
            </button>
          </nav>

          {/* Right Action Buttons & User Menu */}
          <div className="hidden md:flex items-center gap-3 nav-animate-item">
            {userProfile ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2.5 px-3 py-1.5 rounded-xl border border-[#D3DFEE] hover:border-[#0F274A] bg-[#F5F8FC] transition-all cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0B1F3E] to-[#1D4680] text-white flex items-center justify-center font-bold text-sm border border-[#D4AF37]/50">
                    {userProfile.displayName ? userProfile.displayName.charAt(0) : 'ط'}
                  </div>
                  <div className={isAr ? 'text-right' : 'text-left'}>
                    <div className="text-xs font-bold text-[#162235] leading-tight flex items-center gap-1">
                      {userProfile.displayName}
                      {isAdmin && <ShieldCheck className="w-3.5 h-3.5 text-[#D4AF37]" />}
                    </div>
                    <div className="text-[10px] text-[#5B6B82] flex items-center gap-1">
                      <Award className="w-3 h-3 text-[#D4AF37]" />
                      <span>
                        {userProfile.points} {t('pointsCount')}
                      </span>
                    </div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-[#5B6B82]" />
                </button>

                {/* Profile Dropdown */}
                {profileDropdownOpen && (
                  <div
                    className={`absolute ${
                      isAr ? 'right-0' : 'left-0'
                    } mt-2 w-60 bg-white rounded-xl shadow-xl border border-[#D3DFEE] py-2 z-50`}
                  >
                    <div className="px-4 py-2 border-b border-[#E6EEF7]">
                      <div className="text-xs text-[#5B6B82]">{t('academicId')}</div>
                      <div className="text-xs font-bold text-[#0F274A] font-mono">
                        {userProfile.academicId || 'CS-2026'}
                      </div>
                      <div className="text-[11px] text-[#162235] mt-0.5 truncate">
                        {userProfile.email}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setCurrentView('dashboard');
                        setProfileDropdownOpen(false);
                      }}
                      className={`w-full ${
                        isAr ? 'text-right' : 'text-left'
                      } px-4 py-2 text-sm text-[#162235] hover:bg-[#EAF0F8] hover:text-[#0F274A] flex items-center gap-2 cursor-pointer`}
                    >
                      <UserIcon className="w-4 h-4 text-[#0F274A]" />
                      <span>{t('studentDashboard')}</span>
                    </button>

                    {isAdmin && (
                      <button
                        onClick={() => {
                          setCurrentView('admin');
                          setProfileDropdownOpen(false);
                        }}
                        className={`w-full ${
                          isAr ? 'text-right' : 'text-left'
                        } px-4 py-2 text-sm text-[#9A7418] hover:bg-[#FBF6E6] font-semibold flex items-center gap-2 cursor-pointer`}
                      >
                        <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
                        <span>{t('adminPortal')}</span>
                      </button>
                    )}

                    <div className="border-t border-[#E6EEF7] my-1" />

                    <button
                      onClick={() => {
                        signOutUser();
                        setProfileDropdownOpen(false);
                      }}
                      className={`w-full ${
                        isAr ? 'text-right' : 'text-left'
                      } px-4 py-2 text-sm text-red-600 hover:bg-red-50 flex items-center gap-2 cursor-pointer`}
                    >
                      <LogOut className="w-4 h-4" />
                      <span>{t('signOut')}</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={openAuthModal}
                  className="px-4 py-2 rounded-lg text-sm font-semibold text-[#0F274A] hover:bg-[#EAF0F8] transition-all cursor-pointer whitespace-nowrap"
                >
                  {t('signIn')}
                </button>
                <button
                  onClick={openAuthModal}
                  className="px-5 py-2 rounded-lg text-sm btn-gold cursor-pointer whitespace-nowrap"
                >
                  {t('register')}
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-[#0F274A] hover:bg-[#EAF0F8] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#D3DFEE] bg-white px-4 pt-3 pb-6 space-y-2">
          {canGoBack && onGoBack && (
            <button
              onClick={() => {
                onGoBack();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#F5F8FC] text-[#0F274A] font-bold text-xs border border-[#0F274A]/30 mb-2"
            >
              <div className="flex items-center gap-2">
                {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                <span>{isAr ? 'الرجوع إلى الصفحة السابقة' : 'Back to Previous Page'}</span>
              </div>
            </button>
          )}
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => {
                setCurrentView(link.id);
                setMobileMenuOpen(false);
              }}
              className={`w-full ${
                isAr ? 'text-right' : 'text-left'
              } px-3 py-2.5 rounded-lg text-sm font-semibold ${
                currentView === link.id
                  ? 'bg-[#0F274A] text-white'
                  : 'text-[#162235] hover:bg-[#EAF0F8] hover:text-[#0F274A]'
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            onClick={() => {
              setCurrentView('workspace');
              setMobileMenuOpen(false);
            }}
            className="w-full px-3 py-2.5 rounded-lg text-sm btn-gold flex items-center justify-between"
          >
            <span>{t('navEditor')}</span>
            <Code2 className="w-4 h-4" />
          </button>

          {userProfile && (
            <button
              onClick={() => {
                setCurrentView('dashboard');
                setMobileMenuOpen(false);
              }}
              className="w-full px-3 py-2.5 rounded-lg text-sm font-bold text-[#0F274A] border border-[#0F274A] flex items-center justify-between"
            >
              <span>{t('studentDashboard')}</span>
              <UserIcon className="w-4 h-4" />
            </button>
          )}

          {isAdmin && (
            <button
              onClick={() => {
                setCurrentView('admin');
                setMobileMenuOpen(false);
              }}
              className="w-full px-3 py-2.5 rounded-lg text-sm font-bold text-[#9A7418] bg-[#FBF6E6] border border-[#D4AF37]/40 flex items-center justify-between"
            >
              <span>{t('adminPortal')}</span>
              <ShieldCheck className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </header>
  );
};
