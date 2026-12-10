import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  User,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  collection,
  getDocs,
} from 'firebase/firestore';
import {
  auth,
  googleAuthProvider,
  db,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import {
  UserProfile,
  Course,
  UserProject,
  LessonCodeState,
  ExerciseResult,
} from '../types';
import { initialCourses } from '../data/coursesData';
import { translations, Language } from '../lib/translations';

interface AuthContextType {
  user: User | null;
  userProfile: UserProfile | null;
  loading: boolean;
  isAdmin: boolean;
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: keyof typeof translations.ar) => string;
  courses: Course[];
  addCourse: (course: Course) => Promise<void>;
  deleteCourse: (courseId: string) => Promise<void>;
  updateCourse: (course: Course) => Promise<void>;
  registerWithEmail: (fullName: string, email: string, password: string) => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOutUser: () => Promise<void>;
  enrollCourse: (courseId: string) => Promise<void>;
  markLessonComplete: (courseId: string, lessonId: string) => Promise<void>;
  saveQuizScore: (courseId: string, score: number, totalQuestions?: number) => Promise<void>;
  // Per-user private workspace data & CRUD
  projects: UserProject[];
  lessonCodes: Record<string, LessonCodeState>;
  exerciseResults: Record<string, ExerciseResult>;
  createProject: (
    name: string,
    description?: string,
    starterCode?: { html: string; css: string; js: string }
  ) => Promise<UserProject>;
  updateProject: (
    projectId: string,
    updates: Partial<Pick<UserProject, 'name' | 'description' | 'html' | 'css' | 'js'>>
  ) => Promise<void>;
  deleteProject: (projectId: string) => Promise<void>;
  saveLessonCode: (
    lessonId: string,
    courseId: string,
    code: { html: string; css: string; js: string }
  ) => Promise<void>;
  saveExerciseCompletion: (
    lessonId: string,
    courseId: string,
    code: { html: string; css: string; js: string }
  ) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmailFormat(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

function mapFirebaseAuthError(error: unknown, lang: Language): string {
  const code = (error as { code?: string })?.code || '';
  const isAr = lang === 'ar';

  switch (code) {
    case 'auth/email-already-in-use':
      return isAr
        ? 'هذا البريد الإلكتروني مسجل مسبقاً. يرجى تسجيل الدخول أو استخدام بريد إلكتروني آخر.'
        : 'This email address is already registered. Please sign in or use another email.';
    case 'auth/invalid-email':
      return isAr
        ? 'صيغة البريد الإلكتروني غير صحيحة. تأكد من كتابة البريد بشكل سليم.'
        : 'Invalid email address format.';
    case 'auth/weak-password':
      return isAr
        ? 'كلمة المرور ضعيفة. يجب أن تتكون من 6 أحرف على الأقل.'
        : 'Password is too weak. Please use at least 6 characters.';
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return isAr
        ? 'البريد الإلكتروني أو كلمة المرور غير صحيحة.'
        : 'Incorrect email address or password.';
    case 'auth/too-many-requests':
      return isAr
        ? 'تم إيقاف المحاولات مؤقتاً بسبب كثرة المحاولات الخاطئة. حاول بعد قليل.'
        : 'Too many failed attempts. Please wait a moment before trying again.';
    case 'auth/operation-not-allowed':
      return isAr
        ? 'تسجيل الحسابات بالبريد وكلمة المرور غير مفعّل بعد في إعدادات Firebase Authentication. يرجى تفعيله من لوحة Firebase.'
        : 'Email/Password sign-in is not enabled in Firebase Authentication Console yet.';
    case 'auth/network-request-failed':
      return isAr
        ? 'تعذر الاتصال بالخادم. تحقق من اتصال الإنترنت وحاول مجدداً.'
        : 'Network connection error. Please check your internet connection.';
    case 'auth/popup-closed-by-user':
      return isAr
        ? 'تم إغلاق نافذة تسجيل الدخول قبل إتمام العملية.'
        : 'Sign-in window was closed before completion.';
    default: {
      const msg = (error as { message?: string })?.message;
      return msg || (isAr ? 'حدث خطأ أثناء المصادقة. حاول مرة أخرى.' : 'Authentication error occurred.');
    }
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [language, setLanguageState] = useState<Language>('ar');
  const [courses, setCourses] = useState<Course[]>(initialCourses);

  // Per-user private workspace collections
  const [projects, setProjects] = useState<UserProject[]>([]);
  const [lessonCodes, setLessonCodes] = useState<Record<string, LessonCodeState>>({});
  const [exerciseResults, setExerciseResults] = useState<Record<string, ExerciseResult>>({});

  // Sync document direction and language on language change
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  };

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  // Load courses from Firestore if available
  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, 'courses'));
        if (!querySnapshot.empty) {
          const firestoreCourses: Course[] = [];
          querySnapshot.forEach((docSnap) => {
            firestoreCourses.push(docSnap.data() as Course);
          });
          const merged = [...initialCourses];
          firestoreCourses.forEach((fc) => {
            const idx = merged.findIndex((m) => m.id === fc.id);
            if (idx >= 0) {
              merged[idx] = fc;
            } else {
              merged.push(fc);
            }
          });
          setCourses(merged);
        }
      } catch (e) {
        console.warn('Using local initial courses:', e);
      }
    };
    fetchCourses();
  }, []);

  // Load all user-scoped workspace collections cleanly
  const loadUserWorkspaceData = useCallback(async (uid: string) => {
    try {
      const [projectsSnap, lessonCodesSnap, exerciseSnap] = await Promise.all([
        getDocs(collection(db, 'users', uid, 'projects')),
        getDocs(collection(db, 'users', uid, 'lessonCodes')),
        getDocs(collection(db, 'users', uid, 'exerciseResults')),
      ]);

      const loadedProjects: UserProject[] = [];
      projectsSnap.forEach((d) => {
        loadedProjects.push(d.data() as UserProject);
      });
      loadedProjects.sort(
        (a, b) => new Date(b.updatedAt || 0).getTime() - new Date(a.updatedAt || 0).getTime()
      );
      setProjects(loadedProjects);

      const loadedLessonCodes: Record<string, LessonCodeState> = {};
      lessonCodesSnap.forEach((d) => {
        const data = d.data() as LessonCodeState;
        loadedLessonCodes[data.lessonId || d.id] = data;
      });
      setLessonCodes(loadedLessonCodes);

      const loadedExercises: Record<string, ExerciseResult> = {};
      exerciseSnap.forEach((d) => {
        const data = d.data() as ExerciseResult;
        loadedExercises[data.lessonId || d.id] = data;
      });
      setExerciseResults(loadedExercises);
    } catch (err) {
      console.warn('Error loading workspace collections:', err);
    }
  }, []);

  // Sync Firebase Auth state strictly — NO fallback demo users
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        try {
          const userDocRef = doc(db, 'users', currentUser.uid);
          const docSnap = await getDoc(userDocRef);

          if (docSnap.exists()) {
            const loaded = docSnap.data() as UserProfile;
            setUserProfile({
              ...loaded,
              enrolledCourseIds: loaded.enrolledCourseIds || [],
              completedLessonIds: loaded.completedLessonIds || [],
              completedExerciseIds: loaded.completedExerciseIds || [],
              quizScores: loaded.quizScores || {},
              points: typeof loaded.points === 'number' ? loaded.points : 0,
              badges: loaded.badges || [],
            });
          } else {
            const now = new Date().toISOString();
            const isAdminEmail =
              currentUser.email === 'halawaraq2002@gmail.com' && currentUser.emailVerified;
            const fallbackName =
              currentUser.displayName?.trim() ||
              currentUser.email?.split('@')[0] ||
              'مستخدم';
            const newProfile: UserProfile = {
              uid: currentUser.uid,
              email: currentUser.email || '',
              displayName: fallbackName,
              role: isAdminEmail ? 'admin' : 'student',
              avatarUrl: currentUser.photoURL || '',
              enrolledCourseIds: ['web-fundamentals'],
              completedLessonIds: [],
              completedExerciseIds: [],
              quizScores: {},
              points: 100,
              badges: ['first-step'],
              createdAt: now,
              updatedAt: now,
            };

            await setDoc(userDocRef, newProfile);
            setUserProfile(newProfile);
          }

          await loadUserWorkspaceData(currentUser.uid);
        } catch (error) {
          console.warn('Firestore profile load warning:', error);
        }
      } else {
        setUserProfile(null);
        setProjects([]);
        setLessonCodes({});
        setExerciseResults({});
      }

      setLoading(false);
    });

    return () => unsubscribe();
  }, [loadUserWorkspaceData]);

  // Register a brand new personal account using Full Name, Email, and Password
  const registerWithEmail = async (fullName: string, email: string, password: string) => {
    const trimmedName = fullName.trim();
    const normalizedEmail = email.trim().toLowerCase();

    if (trimmedName.length < 2) {
      throw new Error(
        language === 'ar'
          ? 'يرجى إدخال الاسم الكامل (حرفان على الأقل).'
          : 'Please enter your full name (at least 2 characters).'
      );
    }

    if (!isValidEmailFormat(normalizedEmail)) {
      throw new Error(
        language === 'ar'
          ? 'يرجى إدخال بريد إلكتروني صحيح.'
          : 'Please enter a valid email address.'
      );
    }

    if (password.length < 6) {
      throw new Error(
        language === 'ar'
          ? 'كلمة المرور يجب أن تتكون من 6 أحرف على الأقل.'
          : 'Password must be at least 6 characters long.'
      );
    }

    try {
      const cred = await createUserWithEmailAndPassword(auth, normalizedEmail, password);
      await updateProfile(cred.user, { displayName: trimmedName });

      const now = new Date().toISOString();
      const profile: UserProfile = {
        uid: cred.user.uid,
        email: normalizedEmail,
        displayName: trimmedName,
        role: 'student',
        avatarUrl: '',
        enrolledCourseIds: ['web-fundamentals'],
        completedLessonIds: [],
        completedExerciseIds: [],
        quizScores: {},
        points: 100,
        badges: ['first-step'],
        createdAt: now,
        updatedAt: now,
      };

      await setDoc(doc(db, 'users', cred.user.uid), profile, { merge: true });
      setUserProfile(profile);
    } catch (err) {
      throw new Error(mapFirebaseAuthError(err, language));
    }
  };

  // Sign in using Email & Password
  const loginWithEmail = async (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();

    if (!isValidEmailFormat(normalizedEmail)) {
      throw new Error(
        language === 'ar'
          ? 'يرجى إدخال بريد إلكتروني صحيح.'
          : 'Please enter a valid email address.'
      );
    }

    if (!password) {
      throw new Error(
        language === 'ar' ? 'يرجى إدخال كلمة المرور.' : 'Please enter your password.'
      );
    }

    try {
      await signInWithEmailAndPassword(auth, normalizedEmail, password);
    } catch (err) {
      throw new Error(mapFirebaseAuthError(err, language));
    }
  };

  // Send Firebase Password Recovery email
  const resetPassword = async (email: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (!isValidEmailFormat(normalizedEmail)) {
      throw new Error(
        language === 'ar'
          ? 'يرجى إدخال بريد إلكتروني صحيح لإرسال رابط الاستعادة.'
          : 'Please enter a valid email address to reset your password.'
      );
    }

    try {
      await sendPasswordResetEmail(auth, normalizedEmail);
    } catch (err) {
      throw new Error(mapFirebaseAuthError(err, language));
    }
  };

  const signInWithGoogle = async () => {
    try {
      await signInWithPopup(auth, googleAuthProvider);
    } catch (err) {
      throw new Error(mapFirebaseAuthError(err, language));
    }
  };

  const signOutUser = async () => {
    await signOut(auth);
    setUser(null);
    setUserProfile(null);
    setProjects([]);
    setLessonCodes({});
    setExerciseResults({});
  };

  const addCourse = async (course: Course) => {
    setCourses((prev) => [course, ...prev.filter((c) => c.id !== course.id)]);
    try {
      await setDoc(doc(db, 'courses', course.id), course);
    } catch (e) {
      console.warn('Course saved to local state:', e);
    }
  };

  const deleteCourse = async (courseId: string) => {
    setCourses((prev) => prev.filter((c) => c.id !== courseId));
    try {
      await deleteDoc(doc(db, 'courses', courseId));
    } catch (e) {
      console.warn('Course deleted from local state:', e);
    }
  };

  const updateCourse = async (course: Course) => {
    setCourses((prev) => prev.map((c) => (c.id === course.id ? course : c)));
    try {
      await setDoc(doc(db, 'courses', course.id), course, { merge: true });
    } catch (e) {
      console.warn('Course updated in local state:', e);
    }
  };

  const enrollCourse = async (courseId: string) => {
    if (!user || !userProfile) return;
    if (userProfile.enrolledCourseIds.includes(courseId)) return;

    const updatedCourses = [...userProfile.enrolledCourseIds, courseId];
    const now = new Date().toISOString();
    setUserProfile({ ...userProfile, enrolledCourseIds: updatedCourses, updatedAt: now });

    try {
      await setDoc(
        doc(db, 'users', user.uid),
        { enrolledCourseIds: updatedCourses, updatedAt: now },
        { merge: true }
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  const markLessonComplete = async (courseId: string, lessonId: string) => {
    if (!user || !userProfile) return;
    if (userProfile.completedLessonIds.includes(lessonId)) return;

    const updatedLessons = [...userProfile.completedLessonIds, lessonId];
    const updatedCourses = userProfile.enrolledCourseIds.includes(courseId)
      ? userProfile.enrolledCourseIds
      : [...userProfile.enrolledCourseIds, courseId];
    const newPoints = userProfile.points + 50;
    const now = new Date().toISOString();

    const updatedBadges = [...userProfile.badges];
    if (updatedLessons.length >= 3 && !updatedBadges.includes('html-master')) {
      updatedBadges.push('html-master');
    }
    if (updatedLessons.length >= 8 && !updatedBadges.includes('css-designer')) {
      updatedBadges.push('css-designer');
    }

    setUserProfile({
      ...userProfile,
      enrolledCourseIds: updatedCourses,
      completedLessonIds: updatedLessons,
      points: newPoints,
      badges: updatedBadges,
      updatedAt: now,
    });

    try {
      await setDoc(
        doc(db, 'users', user.uid),
        {
          enrolledCourseIds: updatedCourses,
          completedLessonIds: updatedLessons,
          points: newPoints,
          badges: updatedBadges,
          updatedAt: now,
        },
        { merge: true }
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  const saveQuizScore = async (courseId: string, score: number, totalQuestions = 5) => {
    if (!user || !userProfile) return;
    const updatedScores = { ...userProfile.quizScores, [courseId]: score };
    const newPoints = userProfile.points + (score >= 75 ? 100 : 30);
    const now = new Date().toISOString();

    setUserProfile({
      ...userProfile,
      quizScores: updatedScores,
      points: newPoints,
      updatedAt: now,
    });

    const submissionId = `${user.uid}_${courseId}_${Date.now()}`;
    try {
      await Promise.all([
        setDoc(
          doc(db, 'users', user.uid),
          { quizScores: updatedScores, points: newPoints, updatedAt: now },
          { merge: true }
        ),
        setDoc(doc(db, 'quizSubmissions', submissionId), {
          userId: user.uid,
          courseId,
          score,
          totalQuestions,
          passed: score >= 70,
          submittedAt: now,
        }),
      ]);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}`);
    }
  };

  // Create a new private personal project in Firestore
  const createProject = async (
    name: string,
    description = '',
    starterCode?: { html: string; css: string; js: string }
  ): Promise<UserProject> => {
    if (!user) throw new Error('Authentication required');

    const cleanName = name.trim().slice(0, 120) || (language === 'ar' ? 'مشروع جديد' : 'New Project');
    const projectId = `proj_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    const now = new Date().toISOString();

    const defaultHtml =
      starterCode?.html ??
      `<div class="card">\n  <h1>${cleanName}</h1>\n  <p>ابدأ ببناء مشروعك البرمجي الخاص هنا، وسيتم حفظ كل تعديل في حسابك تلقائياً.</p>\n  <button id="actionBtn">اضغط للتجربة</button>\n</div>`;
    const defaultCss =
      starterCode?.css ??
      `body {\n  font-family: 'Cairo', sans-serif;\n  background: #FAF8F2;\n  color: #252B27;\n  padding: 24px;\n}\n.card {\n  background: #ffffff;\n  border: 2px solid #176B45;\n  border-radius: 16px;\n  padding: 24px;\n  max-width: 520px;\n  margin: 0 auto;\n}\nbutton {\n  background: #176B45;\n  color: white;\n  border: none;\n  padding: 10px 18px;\n  border-radius: 10px;\n  cursor: pointer;\n  font-weight: bold;\n}`;
    const defaultJs =
      starterCode?.js ??
      `const btn = document.getElementById('actionBtn');\nif (btn) {\n  btn.addEventListener('click', () => {\n    console.log('المشروع يعمل بنجاح!');\n    btn.textContent = 'تم التشغيل بنجاح ✓';\n  });\n}`;

    const newProject: UserProject = {
      id: projectId,
      ownerId: user.uid,
      name: cleanName,
      description: description.trim().slice(0, 500),
      html: defaultHtml,
      css: defaultCss,
      js: defaultJs,
      createdAt: now,
      updatedAt: now,
    };

    setProjects((prev) => [newProject, ...prev]);

    try {
      await setDoc(doc(db, 'users', user.uid, 'projects', projectId), newProject);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `users/${user.uid}/projects/${projectId}`);
    }

    return newProject;
  };

  // Update a personal project in Firestore
  const updateProject = async (
    projectId: string,
    updates: Partial<Pick<UserProject, 'name' | 'description' | 'html' | 'css' | 'js'>>
  ) => {
    if (!user) return;
    const now = new Date().toISOString();

    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId
          ? {
              ...p,
              ...updates,
              name: updates.name !== undefined ? updates.name.trim().slice(0, 120) : p.name,
              updatedAt: now,
            }
          : p
      )
    );

    const payload: Record<string, string> = { updatedAt: now };
    if (updates.name !== undefined) payload.name = updates.name.trim().slice(0, 120);
    if (updates.description !== undefined) payload.description = updates.description.slice(0, 500);
    if (updates.html !== undefined) payload.html = updates.html;
    if (updates.css !== undefined) payload.css = updates.css;
    if (updates.js !== undefined) payload.js = updates.js;

    try {
      await setDoc(doc(db, 'users', user.uid, 'projects', projectId), payload, { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `users/${user.uid}/projects/${projectId}`);
    }
  };

  // Delete a personal project from Firestore
  const deleteProject = async (projectId: string) => {
    if (!user) return;
    setProjects((prev) => prev.filter((p) => p.id !== projectId));

    try {
      await deleteDoc(doc(db, 'users', user.uid, 'projects', projectId));
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `users/${user.uid}/projects/${projectId}`);
    }
  };

  // Persist user's lesson editor code in Firestore
  const saveLessonCode = async (
    lessonId: string,
    courseId: string,
    code: { html: string; css: string; js: string }
  ) => {
    if (!user) return;
    const now = new Date().toISOString();
    const record: LessonCodeState = {
      lessonId,
      courseId,
      ownerId: user.uid,
      html: code.html,
      css: code.css,
      js: code.js,
      updatedAt: now,
    };

    setLessonCodes((prev) => ({ ...prev, [lessonId]: record }));

    try {
      await setDoc(doc(db, 'users', user.uid, 'lessonCodes', lessonId), record, { merge: true });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/lessonCodes/${lessonId}`);
    }
  };

  // Persist completed practical exercise result + snapshot in Firestore
  const saveExerciseCompletion = async (
    lessonId: string,
    courseId: string,
    code: { html: string; css: string; js: string }
  ) => {
    if (!user || !userProfile) return;
    const now = new Date().toISOString();
    const record: ExerciseResult = {
      lessonId,
      courseId,
      ownerId: user.uid,
      status: 'completed',
      html: code.html,
      css: code.css,
      js: code.js,
      completedAt: now,
    };

    const alreadyCompleted = (userProfile.completedExerciseIds || []).includes(lessonId);
    const updatedExerciseIds = alreadyCompleted
      ? userProfile.completedExerciseIds || []
      : [...(userProfile.completedExerciseIds || []), lessonId];
    const newPoints = alreadyCompleted ? userProfile.points : userProfile.points + 25;

    setExerciseResults((prev) => ({ ...prev, [lessonId]: record }));
    setUserProfile({
      ...userProfile,
      completedExerciseIds: updatedExerciseIds,
      points: newPoints,
      updatedAt: now,
    });

    try {
      await Promise.all([
        setDoc(doc(db, 'users', user.uid, 'exerciseResults', lessonId), record, { merge: true }),
        setDoc(
          doc(db, 'users', user.uid),
          {
            completedExerciseIds: updatedExerciseIds,
            points: newPoints,
            updatedAt: now,
          },
          { merge: true }
        ),
      ]);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}/exerciseResults/${lessonId}`);
    }
  };

  const isAdmin = userProfile?.role === 'admin';

  const t = (key: keyof typeof translations.ar): string => {
    const val = translations[language][key];
    if (typeof val === 'string') return val;
    return String(val || key);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        userProfile,
        loading,
        isAdmin,
        language,
        setLanguage,
        t,
        courses,
        addCourse,
        deleteCourse,
        updateCourse,
        registerWithEmail,
        loginWithEmail,
        resetPassword,
        signInWithGoogle,
        signOutUser,
        enrollCourse,
        markLessonComplete,
        saveQuizScore,
        projects,
        lessonCodes,
        exerciseResults,
        createProject,
        updateProject,
        deleteProject,
        saveLessonCode,
        saveExerciseCompletion,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
