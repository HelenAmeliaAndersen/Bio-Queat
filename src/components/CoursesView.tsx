import { useState } from 'react';
import { ArrowLeft, BookOpen, CheckCircle2, ClipboardCheck, Play } from 'lucide-react';
import { COURSES } from '../data/courses';
import { TRANSLATIONS } from '../data/translations';
import { Course, CourseId, Lesson, UserProgress } from '../types/bioquest';
import { ScientificIllustration } from './ScientificIllustration';

interface CoursesViewProps {
  progress: UserProgress;
  selectedCourseId: CourseId | null;
  onSelectCourse: (courseId: CourseId | null) => void;
  onStartLesson: (lesson: Lesson) => void;
  onStartCourseQuiz: (course: Course) => void;
}

type FilterState = 'all' | 'in-progress' | 'completed';

export function CoursesView({
  progress,
  selectedCourseId,
  onSelectCourse,
  onStartLesson,
  onStartCourseQuiz,
}: CoursesViewProps) {
  const [filter, setFilter] = useState<FilterState>('all');
  const lang = progress.language;
  const t = TRANSLATIONS[lang];

  const selectedCourse = selectedCourseId
    ? COURSES.find((c) => c.id === selectedCourseId) ?? null
    : null;

  if (selectedCourse) {
    const doneLessons = selectedCourse.lessons.filter((l) =>
      progress.completedLessonIds.includes(l.id)
    ).length;
    const bestScore = progress.quizBestScores[selectedCourse.id];

    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={() => onSelectCourse(null)}
          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#176B4D] hover:underline cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
          <span>{t.courses.backToCourses}</span>
        </button>

        {/* Course Header Split */}
        <section className="bg-white rounded-3xl border border-[#176B4D]/12 overflow-hidden grid grid-cols-1 md:grid-cols-12 items-stretch">
          <div className="md:col-span-5 h-52 md:h-auto bg-[#F7F8F3]">
            <ScientificIllustration
              src={selectedCourse.imagePath}
              alt={selectedCourse.title[lang]}
              courseId={selectedCourse.id}
              className="w-full h-full"
            />
          </div>
          <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-3">
            <div className="text-xs font-medium text-[#176B4D]">
              {selectedCourse.accentLabel[lang]} · {doneLessons}/{selectedCourse.lessons.length}{' '}
              {t.home.completedCount}
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#10241C] text-balance">
              {selectedCourse.title[lang]}
            </h1>
            <p className="text-sm sm:text-base text-[#4C6358] leading-relaxed">
              {selectedCourse.description[lang]}
            </p>
          </div>
        </section>

        {/* Lessons List & Module Quiz Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-3">
            <h2 className="text-lg font-bold text-[#10241C]">{t.courses.lessonsSection}</h2>
            <div className="bg-white rounded-2xl border border-[#176B4D]/12 divide-y divide-[#176B4D]/10">
              {selectedCourse.lessons.map((lesson) => {
                const isDone = progress.completedLessonIds.includes(lesson.id);
                return (
                  <div
                    key={lesson.id}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs text-[#4C6358] tabular-nums">
                        <span className="font-semibold text-[#176B4D]">
                          0{lesson.order}.
                        </span>
                        <span>{lesson.olympiadLevel[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {lesson.durationMinutes} {t.courses.minutesUnit}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>+{lesson.xpReward} XP</span>
                      </div>
                      <h3 className="text-base font-bold text-[#10241C]">{lesson.title[lang]}</h3>
                      <p className="text-xs text-[#4C6358]">{lesson.subtitle[lang]}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => onStartLesson(lesson)}
                      className={`min-h-[44px] px-4 py-2 text-sm font-semibold rounded-xl inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isDone
                          ? 'bg-[#DDF5E8] text-[#176B4D] hover:bg-[#c8edd9]'
                          : 'bg-[#176B4D] text-white hover:bg-[#12563D]'
                      }`}
                    >
                      {isDone ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          <span>{t.courses.reviewLabel}</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4" />
                          <span>{t.courses.startLabel}</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Course Quiz Card */}
          <div className="lg:col-span-5 bg-[#DDF5E8]/60 rounded-2xl border border-[#176B4D]/15 p-5 sm:p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#176B4D]">
              <ClipboardCheck className="w-5 h-5" />
              <h2 className="text-lg font-bold text-[#10241C]">{t.courses.quizSectionTitle}</h2>
            </div>
            <p className="text-sm text-[#4C6358] leading-relaxed">{t.courses.quizSectionDesc}</p>
            <div className="text-xs text-[#10241C] font-medium tabular-nums">
              {selectedCourse.quizQuestions.length} {t.courses.questionsUnit} ·{' '}
              {bestScore !== undefined
                ? `${t.courses.bestScore}: ${bestScore}%`
                : t.courses.notAttempted}
            </div>
            <button
              type="button"
              onClick={() => onStartCourseQuiz(selectedCourse)}
              className="min-h-[44px] w-full px-5 py-2.5 bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
            >
              {bestScore !== undefined ? t.courses.retakeQuiz : t.courses.startQuiz}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Course Catalog Grid View
  const filteredCourses = COURSES.filter((course) => {
    const doneCount = course.lessons.filter((l) =>
      progress.completedLessonIds.includes(l.id)
    ).length;
    if (filter === 'completed') return doneCount === course.lessons.length;
    if (filter === 'in-progress') return doneCount > 0 && doneCount < course.lessons.length;
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold text-[#10241C] tracking-tight">
            {t.courses.title}
          </h1>
          <p className="text-sm sm:text-base text-[#4C6358] max-w-2xl">{t.courses.subtitle}</p>
        </div>

        {/* Interactive Filter Tabs */}
        <div className="flex items-center gap-1 p-1 bg-white rounded-xl border border-[#176B4D]/12 self-start md:self-auto">
          {(
            [
              { id: 'all', label: t.courses.filterAll },
              { id: 'in-progress', label: t.courses.filterInProgress },
              { id: 'completed', label: t.courses.filterCompleted },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`min-h-[38px] px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                filter === tab.id
                  ? 'bg-[#176B4D] text-white'
                  : 'text-[#4C6358] hover:text-[#10241C]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {filteredCourses.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#176B4D]/12 p-8 text-center space-y-2">
          <BookOpen className="w-8 h-8 text-[#176B4D] mx-auto opacity-75" />
          <p className="text-sm text-[#4C6358]">
            {lang === 'fa'
              ? 'هنوز دوره‌ای در این فیلتر قرار ندارد. همه دوره‌ها را مشاهده کنید.'
              : 'No tracks match this filter yet. Switch back to All Tracks to begin.'}
          </p>
          <button
            type="button"
            onClick={() => setFilter('all')}
            className="mt-2 px-4 py-2 text-xs font-semibold text-[#176B4D] bg-[#DDF5E8] rounded-lg cursor-pointer"
          >
            {t.courses.filterAll}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCourses.map((course) => {
            const doneCount = course.lessons.filter((l) =>
              progress.completedLessonIds.includes(l.id)
            ).length;
            const pct = Math.round((doneCount / course.lessons.length) * 100);
            const bestScore = progress.quizBestScores[course.id];

            return (
              <button
                key={course.id}
                type="button"
                onClick={() => onSelectCourse(course.id)}
                className="group text-start bg-white rounded-2xl border border-[#176B4D]/12 overflow-hidden hover:border-[#176B4D]/35 transition-colors flex flex-col cursor-pointer"
              >
                <div className="h-44 w-full bg-[#F7F8F3] overflow-hidden">
                  <ScientificIllustration
                    src={course.imagePath}
                    alt={course.title[lang]}
                    courseId={course.id}
                    className="w-full h-full group-hover:scale-[1.02] transition-transform duration-200"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4 w-full">
                  <div className="space-y-1.5">
                    <div className="text-xs text-[#4C6358]">
                      {course.accentLabel[lang]} · {course.lessons.length} {t.home.lessonsCount} ·{' '}
                      {course.quizQuestions.length} {t.courses.questionsUnit}
                    </div>
                    <h2 className="text-lg font-bold text-[#10241C]">{course.title[lang]}</h2>
                    <p className="text-sm text-[#4C6358] leading-relaxed">
                      {course.description[lang]}
                    </p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-[#176B4D]/10">
                    <div className="flex items-center justify-between text-xs tabular-nums">
                      <span className="text-[#4C6358]">
                        {bestScore !== undefined
                          ? `${t.courses.bestScore}: ${bestScore}%`
                          : `${doneCount}/${course.lessons.length} ${t.home.completedCount}`}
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
      )}
    </div>
  );
}
