import { useState } from 'react';
import { COURSES } from './data/courses';
import { TRANSLATIONS } from './data/translations';
import { useBioQuestStore } from './hooks/useBioQuestStore';
import { Course, CourseId, Lesson, QuizQuestion, TabId } from './types/bioquest';
import { MobileBottomNav, TopNav } from './components/Navigation';
import { HomeDashboard } from './components/HomeDashboard';
import { CoursesView } from './components/CoursesView';
import { LeaderboardView } from './components/LeaderboardView';
import { ProfileView } from './components/ProfileView';
import { LessonPlayer } from './components/LessonPlayer';
import { QuizRunner } from './components/QuizRunner';
import { OfflineIndicator } from './components/OfflineIndicator';

type ActiveSession =
  | { type: 'lesson'; lesson: Lesson }
  | { type: 'quiz'; title: string; quizKey: string; questions: QuizQuestion[] }
  | null;

export default function App() {
  const {
    progress,
    level,
    xpIntoLevel,
    xpToNextLevel,
    accuracy,
    dailyXpEarned,
    dailyMissionClaimed,
    dailyMissionReady,
    setLanguage,
    setLearnerName,
    recordLessonComplete,
    recordQuizComplete,
    claimDailyMission,
    resetProgress,
  } = useBioQuestStore();

  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [selectedCourseId, setSelectedCourseId] = useState<CourseId | null>(null);
  const [activeSession, setActiveSession] = useState<ActiveSession>(null);

  const lang = progress.language;
  const t = TRANSLATIONS[lang];

  const handleSelectTab = (tab: TabId) => {
    setActiveSession(null);
    setActiveTab(tab);
    if (tab !== 'courses') {
      setSelectedCourseId(null);
    }
  };

  const handleSelectCourseFromHome = (courseId: CourseId) => {
    setSelectedCourseId(courseId);
    setActiveTab('courses');
  };

  const handleStartLesson = (lesson: Lesson) => {
    setActiveSession({ type: 'lesson', lesson });
  };

  const handleStartCourseQuiz = (course: Course) => {
    setActiveSession({
      type: 'quiz',
      title: `${course.title[lang]} — ${t.quiz.courseQuizTitle}`,
      quizKey: course.id,
      questions: course.quizQuestions,
    });
  };

  const handleLaunchDailyQuiz = () => {
    // 1 olympiad question from each of the 5 core disciplines
    const dailyQuestions = COURSES.map((course) => course.quizQuestions[0]);
    setActiveSession({
      type: 'quiz',
      title: t.quiz.dailyTitle,
      quizKey: 'daily-mix',
      questions: dailyQuestions,
    });
  };

  return (
    <div className="min-h-screen bg-[#F7F8F3] text-[#10241C] flex flex-col">
      {!activeSession && (
        <TopNav
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          onLaunchDailyQuiz={handleLaunchDailyQuiz}
          lang={lang}
          onToggleLanguage={() => setLanguage(lang === 'en' ? 'fa' : 'en')}
        />
      )}

      <main className={`flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 ${!activeSession ? 'pb-24 md:pb-10' : ''}`}>
        {activeSession?.type === 'lesson' ? (
          <LessonPlayer
            lesson={activeSession.lesson}
            lang={lang}
            onComplete={(earnedXp, answered, correct) =>
              recordLessonComplete(activeSession.lesson.id, earnedXp, answered, correct)
            }
            onExit={() => setActiveSession(null)}
          />
        ) : activeSession?.type === 'quiz' ? (
          <QuizRunner
            title={activeSession.title}
            quizKey={activeSession.quizKey}
            questions={activeSession.questions}
            previousBest={progress.quizBestScores[activeSession.quizKey]}
            lang={lang}
            onComplete={recordQuizComplete}
            onExit={() => setActiveSession(null)}
          />
        ) : activeTab === 'home' ? (
          <HomeDashboard
            progress={progress}
            level={level}
            xpIntoLevel={xpIntoLevel}
            xpToNextLevel={xpToNextLevel}
            accuracy={accuracy}
            dailyXpEarned={dailyXpEarned}
            dailyMissionClaimed={dailyMissionClaimed}
            dailyMissionReady={dailyMissionReady}
            onClaimDailyMission={claimDailyMission}
            onStartLesson={handleStartLesson}
            onSelectCourse={handleSelectCourseFromHome}
            onViewAllCourses={() => handleSelectTab('courses')}
            onLaunchDailyQuiz={handleLaunchDailyQuiz}
            onToggleLanguage={setLanguage}
          />
        ) : activeTab === 'courses' ? (
          <CoursesView
            progress={progress}
            selectedCourseId={selectedCourseId}
            onSelectCourse={setSelectedCourseId}
            onStartLesson={handleStartLesson}
            onStartCourseQuiz={handleStartCourseQuiz}
          />
        ) : activeTab === 'leaderboard' ? (
          <LeaderboardView
            progress={progress}
            accuracy={accuracy}
            dailyXpEarned={dailyXpEarned}
          />
        ) : (
          <ProfileView
            progress={progress}
            level={level}
            accuracy={accuracy}
            onUpdateName={setLearnerName}
            onSelectLanguage={setLanguage}
            onResetProgress={resetProgress}
          />
        )}
      </main>

      {!activeSession && (
        <MobileBottomNav
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          lang={lang}
        />
      )}

      <OfflineIndicator lang={lang} />
    </div>
  );
}
