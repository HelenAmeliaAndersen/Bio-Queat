import { ArrowRight, CheckCircle2, Flame, Target } from 'lucide-react';
import { COURSES } from '../data/courses';
import { TRANSLATIONS } from '../data/translations';
import { DAILY_MISSION_TARGET_XP } from '../hooks/useBioQuestStore';
import { CourseId, Language, Lesson, UserProgress } from '../types/bioquest';
import { ScientificIllustration } from './ScientificIllustration';
import { PWAInstallButton } from './PWAInstallButton';

interface HomeDashboardProps {
  progress: UserProgress;
  level: number;
  xpIntoLevel: number;
  xpToNextLevel: number;
  accuracy: number;
  dailyXpEarned: number;
  dailyMissionClaimed: boolean;
  dailyMissionReady: boolean;
  onClaimDailyMission: () => void;
  onStartLesson: (lesson: Lesson) => void;
  onSelectCourse: (courseId: CourseId) => void;
  onViewAllCourses: () => void;
  onLaunchDailyQuiz: () => void;
  onToggleLanguage: (lang: Language) => void;
}

export function HomeDashboard({
  progress,
  level,
  xpIntoLevel,
  xpToNextLevel,
  accuracy,
  dailyXpEarned,
  dailyMissionClaimed,
  dailyMissionReady,
  onClaimDailyMission,
  onStartLesson,
  onSelectCourse,
  onViewAllCourses,
  onLaunchDailyQuiz,
  onToggleLanguage,
}: HomeDashboardProps) {
  const lang = progress.language;
  const t = TRANSLATIONS[lang];

  // Find next uncompleted lesson
  const allLessons = COURSES.flatMap((c) => c.lessons);
  const nextLesson =
    allLessons.find((lesson) => !progress.completedLessonIds.includes(lesson.id)) ?? null;
  const nextCourse = nextLesson
    ? COURSES.find((c) => c.id === nextLesson.courseId) ?? COURSES[0]
    : null;

  const missionPct = Math.min(100, Math.round((dailyXpEarned / DAILY_MISSION_TARGET_XP) * 100));

  return (
    <div className="space-y-8">
      {/* Hero Greeting & Workspace Language Control */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <p className="text-xs font-medium text-[#176B4D]">
            {t.home.level} {level} · {progress.olympiadTrack}
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#10241C] tracking-tight text-balance">
            {t.home.greeting}, {progress.learnerName}
          </h1>
          <p className="text-sm sm:text-base text-[#4C6358] max-w-2xl">{t.home.subtitle}</p>
        </div>

        {/* Workspace Controls: Install App + Desktop Language Switcher */}
        <div className="flex items-center gap-2.5 shrink-0">
          <PWAInstallButton lang={lang} />
          <div className="hidden md:flex items-center gap-1 p-1 bg-white rounded-xl border border-[#176B4D]/12 shrink-0">
            <button
              type="button"
              onClick={() => onToggleLanguage('en')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                lang === 'en' ? 'bg-[#176B4D] text-white' : 'text-[#4C6358] hover:text-[#10241C]'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => onToggleLanguage('fa')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                lang === 'fa' ? 'bg-[#176B4D] text-white' : 'text-[#4C6358] hover:text-[#10241C]'
              }`}
            >
              فارسی
            </button>
          </div>
        </div>
      </section>

      {/* Primary KPI Strip (Single-level elevation, tabular numerals) */}
      <section className="grid grid-cols-3 gap-3 sm:gap-5">
        <div className="bg-white rounded-2xl border border-[#176B4D]/12 p-4 sm:p-5">
          <div className="text-xs text-[#4C6358]">{t.home.xpLabel}</div>
          <div className="text-2xl sm:text-3xl font-bold text-[#176B4D] font-mono-tabular mt-1">
            {progress.xp}
          </div>
          <div className="mt-2.5 h-1.5 w-full bg-[#DDF5E8] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#176B4D] rounded-full transition-all duration-300"
              style={{ width: `${xpIntoLevel}%` }}
            />
          </div>
          <div className="text-[11px] text-[#4C6358] mt-1.5 tabular-nums">
            {xpToNextLevel} {t.home.xpToNext}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#176B4D]/12 p-4 sm:p-5">
          <div className="text-xs text-[#4C6358]">{t.home.streakLabel}</div>
          <div className="flex items-baseline gap-1.5 mt-1">
            <span className="text-2xl sm:text-3xl font-bold text-[#10241C] font-mono-tabular">
              {progress.streakDays}
            </span>
            <span className="text-xs text-[#4C6358]">{t.home.daysUnit}</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-[#176B4D] mt-3">
            <Flame className="w-4 h-4 shrink-0" />
            <span className="truncate">{progress.completedLessonIds.length} {t.home.completedCount}</span>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#176B4D]/12 p-4 sm:p-5">
          <div className="text-xs text-[#4C6358]">{t.home.accuracyLabel}</div>
          <div className="text-2xl sm:text-3xl font-bold text-[#10241C] font-mono-tabular mt-1">
            {accuracy}%
          </div>
          <div className="text-xs text-[#4C6358] mt-3 tabular-nums">
            {progress.totalCorrectAnswers}/{progress.totalQuestionsAnswered || 0}
          </div>
        </div>
      </section>

      {/* Main Split: Recommended Next Lesson + Daily Mission */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Dominant Focal Anchor: Next Recommended Lesson */}
        <div className="lg:col-span-7 bg-white rounded-3xl border border-[#176B4D]/12 overflow-hidden flex flex-col sm:flex-row">
          {nextLesson && nextCourse ? (
            <>
              <div className="sm:w-2/5 h-44 sm:h-auto shrink-0 bg-[#F7F8F3]">
                <ScientificIllustration
                  src={nextCourse.imagePath}
                  alt={nextCourse.title[lang]}
                  courseId={nextCourse.id}
                  className="w-full h-full"
                />
              </div>
              <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 gap-4">
                <div className="space-y-2">
                  <div className="text-xs font-medium text-[#176B4D]">
                    {t.home.nextUp} · {nextCourse.title[lang]}
                  </div>
                  <h2 className="text-xl font-bold text-[#10241C] text-balance">
                    {nextLesson.title[lang]}
                  </h2>
                  <p className="text-sm text-[#4C6358] leading-relaxed">
                    {nextLesson.subtitle[lang]}
                  </p>
                  <div className="text-xs text-[#4C6358] pt-1 tabular-nums">
                    {nextLesson.olympiadLevel[lang]} · {nextLesson.durationMinutes} {t.courses.minutesUnit} · +{nextLesson.xpReward} XP
                  </div>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onStartLesson(nextLesson)}
                    className="min-h-[44px] w-full sm:w-auto px-5 py-2.5 bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{t.home.startLesson}</span>
                    <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="p-6 flex flex-col justify-between gap-4 w-full bg-[#DDF5E8]/40">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#176B4D]">{t.home.continueLearning}</div>
                <h2 className="text-xl font-bold text-[#10241C]">{t.home.allLessonsDone}</h2>
              </div>
              <div>
                <button
                  type="button"
                  onClick={onLaunchDailyQuiz}
                  className="min-h-[44px] px-5 py-2.5 bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold rounded-xl inline-flex items-center gap-2 transition-colors cursor-pointer"
                >
                  <span>{t.home.takeDailyChallenge}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Daily Mission Card */}
        <div className="lg:col-span-5 bg-[#DDF5E8]/65 rounded-3xl border border-[#176B4D]/15 p-5 sm:p-6 flex flex-col justify-between gap-4">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[#176B4D]">
                <Target className="w-5 h-5 shrink-0" />
                <h2 className="text-base font-bold text-[#10241C]">{t.home.dailyMissionTitle}</h2>
              </div>
              <span className="text-sm font-bold font-mono-tabular text-[#176B4D]">
                {Math.min(dailyXpEarned, DAILY_MISSION_TARGET_XP)}/{DAILY_MISSION_TARGET_XP} XP
              </span>
            </div>
            <p className="text-sm text-[#4C6358] leading-relaxed">{t.home.dailyMissionDesc}</p>
          </div>

          <div className="space-y-3">
            <div className="h-2.5 w-full bg-white rounded-full overflow-hidden">
              <div
                className="h-full bg-[#176B4D] rounded-full transition-all duration-300"
                style={{ width: `${missionPct}%` }}
              />
            </div>

            {dailyMissionClaimed ? (
              <div className="flex items-center gap-2 text-xs font-semibold text-[#176B4D] py-1">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{t.home.dailyMissionClaimed}</span>
              </div>
            ) : dailyMissionReady ? (
              <button
                type="button"
                onClick={onClaimDailyMission}
                className="min-h-[44px] w-full px-4 py-2.5 bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
              >
                {t.home.dailyMissionClaim}
              </button>
            ) : (
              <button
                type="button"
                onClick={onLaunchDailyQuiz}
                className="min-h-[44px] w-full px-4 py-2.5 bg-white hover:bg-[#F7F8F3] text-[#176B4D] border border-[#176B4D]/20 text-sm font-semibold rounded-xl transition-colors cursor-pointer"
              >
                {t.home.takeDailyChallenge}
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 5 Core Courses Grid */}
      <section className="space-y-4">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-xl font-bold text-[#10241C]">{t.home.curriculumTitle}</h2>
          <button
            type="button"
            onClick={onViewAllCourses}
            className="text-sm font-semibold text-[#176B4D] hover:underline whitespace-nowrap cursor-pointer"
          >
            {t.home.viewAllCourses}
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {COURSES.map((course) => {
            const doneCount = course.lessons.filter((l) =>
              progress.completedLessonIds.includes(l.id)
            ).length;
            const totalCount = course.lessons.length;
            const pct = Math.round((doneCount / totalCount) * 100);
            const bestQuiz = progress.quizBestScores[course.id];

            return (
              <button
                key={course.id}
                type="button"
                onClick={() => onSelectCourse(course.id)}
                className="group text-start bg-white rounded-2xl border border-[#176B4D]/12 overflow-hidden hover:border-[#176B4D]/35 transition-colors flex flex-col cursor-pointer"
              >
                <div className="h-36 w-full bg-[#F7F8F3] overflow-hidden">
                  <ScientificIllustration
                    src={course.imagePath}
                    alt={course.title[lang]}
                    courseId={course.id}
                    className="w-full h-full group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3 w-full">
                  <div className="space-y-1">
                    <div className="text-xs text-[#4C6358]">
                      {course.accentLabel[lang]} · {totalCount} {t.home.lessonsCount}
                      {bestQuiz !== undefined ? ` · ${bestQuiz}%` : ''}
                    </div>
                    <h3 className="text-base font-bold text-[#10241C]">{course.title[lang]}</h3>
                    <p className="text-xs text-[#4C6358] line-clamp-2">{course.subtitle[lang]}</p>
                  </div>

                  <div className="space-y-1.5 pt-1">
                    <div className="flex items-center justify-between text-xs tabular-nums">
                      <span className="text-[#4C6358]">
                        {doneCount}/{totalCount} {t.home.completedCount}
                      </span>
                      <span className="font-semibold text-[#176B4D]">{pct}%</span>
                    </div>
                    <div className="h-1.5 w-full bg-[#DDF5E8] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#176B4D] rounded-full transition-all duration-300"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
