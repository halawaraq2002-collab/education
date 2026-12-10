import React, { useState, useLayoutEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { gsap } from '../lib/gsapSetup';
import { Logo3D } from './Logo3D';
import {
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
  openAuthModal: (tab?: 'login' | 'register') => void;
  onGoBack?: () => void;
  canGoBack?: boolean;
  isAiActive?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  setCurrentView,
  openAuthModal,
  onGoBack,
  canGoBack,
  isAiActive = false,
}) => {
  const { userProfile, signOutUser, language, setLanguage, isAdmin, t } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  const isAr = language === 'ar';

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.nav-animate-right',
          { x: 26, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
        gsap.fromTo(
          '.nav-animate-item',
          { y: -12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.05,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
          }
        );
        gsap.fromTo(
          '.nav-animate-left',
          { x: -26, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.6,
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
    { id: 'workspace', label: t('navEditor') },
    { id: 'ai-tutor', label: t('navAiTutor') },
    { id: 'dashboard', label: t('navProgress') },
  ];

  const isLinkActive = (id: string) => {
    if (id === 'ai-tutor') return isAiActive;
    if (id === 'workspace') return currentView === 'workspace' && !isAiActive;
    return currentView === id;
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 w-full bg-navy-header text-white border-b-2 border-[#D4AF37]/65 shadow-lg"
    >
      <div className="w-full px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="flex justify-between items-center h-16 lg:h-[76px] gap-4 lg:gap-6">
          {/* Brand Zone — Standalone Animated 3D Logo Without Text */}
          <div className="flex items-center gap-3 nav-animate-right shrink-0">
            <button
              type="button"
              onClick={() => setCurrentView('home')}
              className="flex items-center justify-center cursor-pointer group select-none p-1 rounded-xl focus-visible:outline-2 focus-visible:outline-[#E5C158]"
              aria-label={t('brandName')}
              title={t('brandName')}
            >
              <Logo3D size="md" />
            </button>

            {canGoBack && onGoBack && (
              <button
                onClick={onGoBack}
                className="btn-navy-animated flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-[#D4AF37]/40 bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer shrink-0 whitespace-nowrap"
                title={isAr ? 'الرجوع إلى الصفحة السابقة' : 'Go back to previous page'}
              >
                {isAr ? (
                  <ArrowRight className="w-3.5 h-3.5 text-[#E5C158]" />
                ) : (
                  <ArrowLeft className="w-3.5 h-3.5 text-[#E5C158]" />
                )}
                <span className="hidden xl:inline">{isAr ? 'رجوع' : 'Back'}</span>
              </button>
            )}
          </div>

          {/* Desktop Full Menu — Stretches Evenly Across Full Available Width */}
          <nav
            aria-label={isAr ? 'القائمة الرئيسية' : 'Main Navigation'}
            className="hidden lg:flex flex-1 items-stretch justify-evenly h-full mx-2 xl:mx-6 border-x border-white/10"
          >
            {navLinks.map((link) => {
              const active = isLinkActive(link.id);
              return (
                <button
                  key={link.id}
                  onClick={() => setCurrentView(link.id)}
                  className={`nav-animate-item relative flex-1 flex items-center justify-center px-3 xl:px-5 text-sm xl:text-[15px] font-semibold cursor-pointer whitespace-nowrap transition-colors duration-200 ${
                    active
                      ? 'text-[#E5C158] font-bold bg-white/[0.08]'
                      : 'text-slate-100 hover:text-[#E5C158] hover:bg-white/[0.05]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`absolute bottom-0 inset-x-0 h-[3px] bg-[#D4AF37] transition-transform duration-300 origin-center ${
                      active ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </button>
              );
            })}
          </nav>

          {/* Right Auth Actions & Language Toggle */}
          <div className="hidden md:flex items-center gap-2.5 nav-animate-left shrink-0">
            <button
              onClick={() => setLanguage(isAr ? 'en' : 'ar')}
              className="btn-navy-animated flex items-center gap-1 px-2.5 py-2 rounded-lg text-slate-200 hover:text-[#E5C158] hover:bg-white/10 transition-colors cursor-pointer text-xs font-bold whitespace-nowrap shrink-0"
              title={isAr ? 'Switch to English' : 'التحويل إلى اللغة العربية'}
            >
              <Globe className="w-3.5 h-3.5" />
              <span>{isAr ? 'EN' : 'عربي'}</span>
            </button>

            {userProfile ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="btn-navy-animated flex items-center gap-2.5 px-3 py-1.5 rounded-xl border border-[#D4AF37]/40 hover:border-[#D4AF37] bg-white/10 backdrop-blur-xs cursor-pointer"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#ECCB62] to-[#B38A1F] text-[#0B1E26] flex items-center justify-center font-extrabold text-sm">
                    {userProfile.displayName ? userProfile.displayName.charAt(0) : 'ط'}
                  </div>
                  <div className={isAr ? 'text-right' : 'text-left'}>
                    <div className="text-xs font-bold text-white leading-tight flex items-center gap-1 whitespace-nowrap">
                      {userProfile.displayName}
                      {isAdmin && <ShieldCheck className="w-3.5 h-3.5 text-[#E5C158]" />}
                    </div>
                    <div className="text-[10px] text-slate-300 flex items-center gap-1 whitespace-nowrap">
                      <Award className="w-3 h-3 text-[#E5C158]" />
                      <span className="tabular-nums">
                        {userProfile.points} {t('pointsCount')}
                      </span>
                    </div>
                  </div>
                  <ChevronDown className="w-3.5 h-3.5 text-slate-300" />
                </button>

                {profileDropdownOpen && (
                  <div
                    className={`absolute ${
                      isAr ? 'left-0' : 'right-0'
                    } mt-2 w-60 bg-white text-[#142F3A] rounded-xl shadow-2xl border border-[#C9DCE3] py-2 z-50`}
                  >
                    <div className="px-4 py-2 border-b border-[#E6EEF7]">
                      <div className="text-xs text-[#4C6B78]">{t('personalAccountLabel')}</div>
                      <div className="text-xs font-bold text-[#235367] truncate">
                        {userProfile.displayName}
                      </div>
                      <div className="text-[11px] text-[#142F3A] mt-0.5 truncate">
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
                      } px-4 py-2 text-sm text-[#142F3A] hover:bg-[#E6F0F4] hover:text-[#235367] flex items-center gap-2 cursor-pointer`}
                    >
                      <UserIcon className="w-4 h-4 text-[#235367]" />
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
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => openAuthModal('login')}
                  className="btn-navy-animated px-4 py-2 rounded-lg text-sm font-semibold text-white hover:bg-white/10 border border-white/25 cursor-pointer whitespace-nowrap shrink-0"
                >
                  {t('signIn')}
                </button>
                <button
                  onClick={() => openAuthModal('register')}
                  className="px-5 py-2 rounded-lg text-sm btn-gold cursor-pointer whitespace-nowrap shrink-0"
                >
                  {t('register')}
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={() => setLanguage(isAr ? 'en' : 'ar')}
              className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-slate-200 hover:bg-white/10 cursor-pointer md:hidden"
              aria-label="Toggle language"
            >
              {isAr ? 'EN' : 'عربي'}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#0F2630] px-4 pt-3 pb-6 space-y-2">
          {canGoBack && onGoBack && (
            <button
              onClick={() => {
                onGoBack();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white/10 text-white font-bold text-xs border border-[#D4AF37]/40 mb-2"
            >
              <div className="flex items-center gap-2">
                {isAr ? <ArrowRight className="w-4 h-4" /> : <ArrowLeft className="w-4 h-4" />}
                <span>{isAr ? 'الرجوع إلى الصفحة السابقة' : 'Back to Previous Page'}</span>
              </div>
            </button>
          )}
          {navLinks.map((link) => {
            const active = isLinkActive(link.id);
            return (
              <button
                key={link.id}
                onClick={() => {
                  setCurrentView(link.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full ${
                  isAr ? 'text-right' : 'text-left'
                } px-3.5 py-2.5 rounded-lg text-sm font-semibold ${
                  active
                    ? 'bg-white/15 text-[#E5C158] border border-[#D4AF37]/40'
                    : 'text-slate-100 hover:bg-white/10'
                }`}
              >
                {link.label}
              </button>
            );
          })}

          {!userProfile ? (
            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={() => {
                  openAuthModal('login');
                  setMobileMenuOpen(false);
                }}
                className="py-2.5 px-3 rounded-lg text-sm font-semibold text-white border border-white/25 hover:bg-white/10"
              >
                {t('signIn')}
              </button>
              <button
                onClick={() => {
                  openAuthModal('register');
                  setMobileMenuOpen(false);
                }}
                className="py-2.5 px-3 rounded-lg text-sm btn-gold"
              >
                {t('register')}
              </button>
            </div>
          ) : (
            <div className="space-y-2 pt-2">
              <button
                onClick={() => {
                  setCurrentView('workspace');
                  setMobileMenuOpen(false);
                }}
                className="w-full px-3.5 py-2.5 rounded-lg text-sm btn-gold flex items-center justify-between"
              >
                <span>{t('navEditor')}</span>
                <Code2 className="w-4 h-4" />
              </button>
              {isAdmin && (
                <button
                  onClick={() => {
                    setCurrentView('admin');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full px-3.5 py-2.5 rounded-lg text-sm font-bold text-[#E5C158] bg-white/10 border border-[#D4AF37]/40 flex items-center justify-between"
                >
                  <span>{t('adminPortal')}</span>
                  <ShieldCheck className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => {
                  signOutUser();
                  setMobileMenuOpen(false);
                }}
                className="w-full px-3.5 py-2.5 rounded-lg text-sm font-semibold text-red-300 border border-red-400/30 flex items-center justify-between"
              >
                <span>{t('signOut')}</span>
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </header>
  );
};

