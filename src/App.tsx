import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AuthModal } from './components/AuthModal';
import { PageTransition } from './components/PageTransition';
import { SmoothScrollProvider, useMotion } from './lib/gsapSetup';
import { HomePage } from './pages/HomePage';
import { CoursesPage } from './pages/CoursesPage';
import { CourseDetailsPage } from './pages/CourseDetailsPage';
import { LearningWorkspacePage } from './pages/LearningWorkspacePage';
import { StudentDashboardPage } from './pages/StudentDashboardPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { LearningPathsPage } from './pages/LearningPathsPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { initialCourses } from './data/coursesData';
import { testFirestoreConnection } from './lib/firebase';

interface AppShellProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  navigateToView: (view: string) => void;
  handleGoBack: () => void;
  selectedCourseId: string;
  selectedLessonId: string;
  workspaceOpenAi: boolean;
  setWorkspaceOpenAi: (open: boolean) => void;
  handleSelectCourse: (courseId: string) => void;
  handleStartLesson: (courseId: string, lessonId: string) => void;
  isAuthModalOpen: boolean;
  authModalTab: 'login' | 'register';
  openAuthModal: (tab?: 'login' | 'register') => void;
  closeAuthModal: () => void;
}

const AppShell: React.FC<AppShellProps> = ({
  currentView,
  navigateToView,
  handleGoBack,
  selectedCourseId,
  selectedLessonId,
  workspaceOpenAi,
  setWorkspaceOpenAi,
  handleSelectCourse,
  handleStartLesson,
  isAuthModalOpen,
  authModalTab,
  openAuthModal,
  closeAuthModal,
}) => {
  const { courses } = useAuth();
  const { scrollToTop } = useMotion();
  const activeCourses = courses && courses.length > 0 ? courses : initialCourses;
  const selectedCourse = activeCourses.find((c) => c.id === selectedCourseId) || activeCourses[0];

  const handleNavigate = (v: string) => {
    if (v === 'ai-tutor') {
      setWorkspaceOpenAi(true);
      navigateToView('workspace');
      scrollToTop(false);
      return;
    }
    setWorkspaceOpenAi(false);
    navigateToView(v);
    scrollToTop(false);
  };

  const handleBack = () => {
    setWorkspaceOpenAi(false);
    handleGoBack();
    scrollToTop(false);
  };

  const transitionKey =
    currentView === 'course-details' ? `${currentView}-${selectedCourseId}` : currentView;

  return (
    <div className="min-h-screen flex flex-col bg-[#F3F8FA] text-[#142F3A] selection:bg-[#E6F0F4] selection:text-[#235367]">
      {/* Navigation Bar */}
      <Navbar
        currentView={currentView}
        setCurrentView={handleNavigate}
        openAuthModal={openAuthModal}
        onGoBack={handleBack}
        canGoBack={currentView !== 'home'}
        isAiActive={currentView === 'workspace' && workspaceOpenAi}
      />

      {/* Dynamic Page View with GSAP Page Transitions */}
      <main className="flex-1 flex flex-col">
        <PageTransition viewKey={transitionKey}>
          {currentView === 'home' && (
            <HomePage
              setCurrentView={handleNavigate}
              onSelectCourse={handleSelectCourse}
              openAuthModal={openAuthModal}
            />
          )}

          {currentView === 'courses' && (
            <CoursesPage
              onSelectCourse={handleSelectCourse}
              onStartLesson={handleStartLesson}
            />
          )}

          {currentView === 'course-details' && (
            <CourseDetailsPage
              course={selectedCourse}
              onBack={handleBack}
              onStartLesson={handleStartLesson}
            />
          )}

          {currentView === 'workspace' && (
            <LearningWorkspacePage
              initialCourseId={selectedCourseId}
              initialLessonId={selectedLessonId}
              initialOpenAi={workspaceOpenAi}
              onBackToCourses={handleBack}
            />
          )}

          {currentView === 'dashboard' && (
            <StudentDashboardPage
              onSelectCourse={handleSelectCourse}
              onStartLesson={handleStartLesson}
              setCurrentView={handleNavigate}
            />
          )}

          {currentView === 'admin' && <AdminDashboardPage />}

          {currentView === 'paths' && (
            <LearningPathsPage
              onSelectCourse={handleSelectCourse}
              setCurrentView={handleNavigate}
            />
          )}

          {currentView === 'about' && <AboutPage setCurrentView={handleNavigate} />}

          {currentView === 'contact' && <ContactPage />}
        </PageTransition>
      </main>

      {/* Footer (hidden in Workspace to maximize coding view) */}
      {currentView !== 'workspace' && <Footer setCurrentView={handleNavigate} />}

      {/* Authentication Modal */}
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={closeAuthModal}
        defaultTab={authModalTab}
      />
    </div>
  );
};

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [viewHistory, setViewHistory] = useState<string[]>(['home']);
  const [selectedCourseId, setSelectedCourseId] = useState<string>('web-fundamentals');
  const [selectedLessonId, setSelectedLessonId] = useState<string>('wf-1');
  const [workspaceOpenAi, setWorkspaceOpenAi] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);
  const [authModalTab, setAuthModalTab] = useState<'login' | 'register'>('login');

  useEffect(() => {
    testFirestoreConnection();
  }, []);

  const openAuthModal = (tab: 'login' | 'register' = 'login') => {
    setAuthModalTab(tab);
    setIsAuthModalOpen(true);
  };

  const navigateToView = (v: string) => {
    setViewHistory((prev) => (prev[prev.length - 1] === v ? prev : [...prev, v]));
    setCurrentView(v);
  };

  const handleGoBack = () => {
    if (viewHistory.length > 1) {
      const updated = [...viewHistory];
      updated.pop();
      const previous = updated[updated.length - 1] || 'home';
      setViewHistory(updated);
      setCurrentView(previous);
    } else {
      if (currentView === 'workspace') {
        setCurrentView('course-details');
      } else if (currentView === 'course-details') {
        setCurrentView('courses');
      } else {
        setCurrentView('home');
      }
    }
  };

  const handleSelectCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
    navigateToView('course-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartLesson = (courseId: string, lessonId: string) => {
    setWorkspaceOpenAi(false);
    setSelectedCourseId(courseId);
    setSelectedLessonId(lessonId);
    navigateToView('workspace');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <AuthProvider>
      <SmoothScrollProvider isDisabled={currentView === 'workspace'}>
        <AppShell
          currentView={currentView}
          setCurrentView={setCurrentView}
          navigateToView={navigateToView}
          handleGoBack={handleGoBack}
          selectedCourseId={selectedCourseId}
          selectedLessonId={selectedLessonId}
          workspaceOpenAi={workspaceOpenAi}
          setWorkspaceOpenAi={setWorkspaceOpenAi}
          handleSelectCourse={handleSelectCourse}
          handleStartLesson={handleStartLesson}
          isAuthModalOpen={isAuthModalOpen}
          authModalTab={authModalTab}
          openAuthModal={openAuthModal}
          closeAuthModal={() => setIsAuthModalOpen(false)}
        />
      </SmoothScrollProvider>
    </AuthProvider>
  );
}
