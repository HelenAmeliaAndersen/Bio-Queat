import { useCallback, useEffect, useState } from 'react';
import { Language, UserProgress } from '../types/bioquest';

const STORAGE_KEY = 'bioquest_progress_v1';
export const DAILY_MISSION_TARGET_XP = 50;
export const DAILY_MISSION_BONUS_XP = 25;

function getTodayKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function getYesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function createDefaultProgress(): UserProgress {
  const today = getTodayKey();
  return {
    learnerName: 'Ariana Scholar',
    olympiadTrack: 'IBO Preparation',
    language: 'en',
    xp: 45,
    streakDays: 1,
    bestStreak: 1,
    lastActiveDate: today,
    completedLessonIds: [],
    quizBestScores: {},
    totalQuestionsAnswered: 0,
    totalCorrectAnswers: 0,
    dailyXpDate: today,
    dailyXpEarned: 15,
    dailyMissionClaimedDate: null,
    studyDates: [today],
  };
}

function loadStoredProgress(): UserProgress {
  const today = getTodayKey();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProgress();
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    const defaults = createDefaultProgress();

    const isSameDay = parsed.dailyXpDate === today;
    return {
      ...defaults,
      ...parsed,
      language: parsed.language === 'fa' ? 'fa' : 'en',
      completedLessonIds: Array.isArray(parsed.completedLessonIds)
        ? parsed.completedLessonIds
        : [],
      quizBestScores:
        parsed.quizBestScores && typeof parsed.quizBestScores === 'object'
          ? parsed.quizBestScores
          : {},
      studyDates: Array.isArray(parsed.studyDates) ? parsed.studyDates : [today],
      dailyXpDate: today,
      dailyXpEarned: isSameDay && typeof parsed.dailyXpEarned === 'number' ? parsed.dailyXpEarned : 0,
    };
  } catch {
    return createDefaultProgress();
  }
}

function applyActivityStreak(prev: UserProgress, today: string): Pick<UserProgress, 'streakDays' | 'bestStreak' | 'lastActiveDate' | 'studyDates'> {
  const yesterday = getYesterdayKey();
  let streakDays = prev.streakDays;

  if (prev.lastActiveDate === today) {
    streakDays = Math.max(1, prev.streakDays);
  } else if (prev.lastActiveDate === yesterday) {
    streakDays = prev.streakDays + 1;
  } else {
    streakDays = 1;
  }

  const bestStreak = Math.max(prev.bestStreak, streakDays);
  const studyDates = prev.studyDates.includes(today)
    ? prev.studyDates
    : [...prev.studyDates, today];

  return {
    streakDays,
    bestStreak,
    lastActiveDate: today,
    studyDates,
  };
}

export function useBioQuestStore() {
  const [progress, setProgress] = useState<UserProgress>(() => loadStoredProgress());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota errors cleanly
    }
  }, [progress]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = progress.language;
    root.dir = progress.language === 'fa' ? 'rtl' : 'ltr';
  }, [progress.language]);

  const setLanguage = useCallback((language: Language) => {
    setProgress((prev) => ({ ...prev, language }));
  }, []);

  const setLearnerName = useCallback((name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    setProgress((prev) => ({ ...prev, learnerName: trimmed.slice(0, 32) }));
  }, []);

  const recordLessonComplete = useCallback(
    (lessonId: string, earnedXp: number, questionsAnswered: number, correctAnswers: number) => {
      const today = getTodayKey();
      setProgress((prev) => {
        const alreadyDone = prev.completedLessonIds.includes(lessonId);
        const awardedXp = alreadyDone ? Math.round(earnedXp * 0.4) : earnedXp;
        const currentDailyXp = prev.dailyXpDate === today ? prev.dailyXpEarned : 0;
        const streakUpdate = applyActivityStreak(prev, today);

        return {
          ...prev,
          ...streakUpdate,
          xp: prev.xp + awardedXp,
          completedLessonIds: alreadyDone
            ? prev.completedLessonIds
            : [...prev.completedLessonIds, lessonId],
          totalQuestionsAnswered: prev.totalQuestionsAnswered + questionsAnswered,
          totalCorrectAnswers: prev.totalCorrectAnswers + correctAnswers,
          dailyXpDate: today,
          dailyXpEarned: currentDailyXp + awardedXp,
        };
      });
    },
    []
  );

  const recordQuizComplete = useCallback(
    (quizKey: string, scorePct: number, earnedXp: number, totalQuestions: number, correctCount: number) => {
      const today = getTodayKey();
      setProgress((prev) => {
        const currentBest = prev.quizBestScores[quizKey] ?? 0;
        const currentDailyXp = prev.dailyXpDate === today ? prev.dailyXpEarned : 0;
        const streakUpdate = applyActivityStreak(prev, today);

        return {
          ...prev,
          ...streakUpdate,
          xp: prev.xp + earnedXp,
          quizBestScores: {
            ...prev.quizBestScores,
            [quizKey]: Math.max(currentBest, scorePct),
          },
          totalQuestionsAnswered: prev.totalQuestionsAnswered + totalQuestions,
          totalCorrectAnswers: prev.totalCorrectAnswers + correctCount,
          dailyXpDate: today,
          dailyXpEarned: currentDailyXp + earnedXp,
        };
      });
    },
    []
  );

  const claimDailyMission = useCallback(() => {
    const today = getTodayKey();
    setProgress((prev) => {
      const dailyXp = prev.dailyXpDate === today ? prev.dailyXpEarned : 0;
      if (dailyXp < DAILY_MISSION_TARGET_XP || prev.dailyMissionClaimedDate === today) {
        return prev;
      }
      return {
        ...prev,
        xp: prev.xp + DAILY_MISSION_BONUS_XP,
        dailyMissionClaimedDate: today,
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    const fresh = createDefaultProgress();
    setProgress(fresh);
  }, []);

  const today = getTodayKey();
  const dailyXpEarned = progress.dailyXpDate === today ? progress.dailyXpEarned : 0;
  const dailyMissionClaimed = progress.dailyMissionClaimedDate === today;
  const dailyMissionReady = dailyXpEarned >= DAILY_MISSION_TARGET_XP && !dailyMissionClaimed;

  const level = Math.floor(progress.xp / 100) + 1;
  const xpIntoLevel = progress.xp % 100;
  const xpToNextLevel = 100 - xpIntoLevel;
  const accuracy =
    progress.totalQuestionsAnswered > 0
      ? Math.round((progress.totalCorrectAnswers / progress.totalQuestionsAnswered) * 100)
      : 100;

  return {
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
  };
}
