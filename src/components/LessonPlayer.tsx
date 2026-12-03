import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Lightbulb, X, XCircle } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import { Language, Lesson } from '../types/bioquest';
import { InteractiveConceptVisual } from './InteractiveConceptVisual';

interface LessonPlayerProps {
  lesson: Lesson;
  lang: Language;
  onComplete: (earnedXp: number, questionsAnswered: number, correctAnswers: number) => void;
  onExit: () => void;
}

export function LessonPlayer({ lesson, lang, onComplete, onExit }: LessonPlayerProps) {
  const t = TRANSLATIONS[lang];
  const [stepIndex, setStepIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isChecked, setIsChecked] = useState(false);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [bonusXp, setBonusXp] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const currentStep = lesson.steps[stepIndex];
  const totalSteps = lesson.steps.length;
  const progressPct = isFinished
    ? 100
    : Math.round(((stepIndex + (isChecked || currentStep.kind === 'concept' ? 1 : 0.4)) / totalSteps) * 100);

  const handleCheck = () => {
    if (currentStep.kind !== 'question' || selectedOption === null || isChecked) return;
    const isCorrect = selectedOption === currentStep.correctIndex;
    setIsChecked(true);
    setAnsweredCount((c) => c + 1);
    if (isCorrect) {
      setCorrectCount((c) => c + 1);
      setBonusXp((x) => x + currentStep.xpReward);
    }
  };

  const handleNext = () => {
    if (stepIndex + 1 < totalSteps) {
      setStepIndex((i) => i + 1);
      setSelectedOption(null);
      setIsChecked(false);
    } else {
      const totalEarned = lesson.xpReward + bonusXp;
      onComplete(totalEarned, answeredCount, correctCount);
      setIsFinished(true);
    }
  };

  if (isFinished) {
    const totalEarned = lesson.xpReward + bonusXp;
    const accuracyPct =
      answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 100;

    return (
      <div className="max-w-2xl mx-auto py-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-3xl border border-[#176B4D]/15 p-6 sm:p-8 text-center space-y-6"
        >
          <div className="w-16 h-16 rounded-2xl bg-[#DDF5E8] text-[#176B4D] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#10241C]">
              {t.lesson.completedTitle}
            </h1>
            <p className="text-sm text-[#4C6358]">{t.lesson.completedSubtitle}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
            <div className="bg-[#F7F8F3] rounded-2xl p-4 border border-[#176B4D]/10">
              <div className="text-xs text-[#4C6358]">{t.lesson.xpEarned}</div>
              <div className="text-2xl font-bold text-[#176B4D] font-mono-tabular mt-1">
                +{totalEarned}
              </div>
            </div>
            <div className="bg-[#F7F8F3] rounded-2xl p-4 border border-[#176B4D]/10">
              <div className="text-xs text-[#4C6358]">{t.lesson.accuracyScore}</div>
              <div className="text-2xl font-bold text-[#10241C] font-mono-tabular mt-1">
                {accuracyPct}%
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onExit}
            className="min-h-[48px] px-8 py-3 bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
          >
            {t.lesson.returnToCourse}
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-8">
      {/* Top Progress Bar */}
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onExit}
          aria-label={t.lesson.exitLesson}
          className="min-h-[44px] min-w-[44px] rounded-xl bg-white border border-[#176B4D]/12 flex items-center justify-center text-[#4C6358] hover:text-[#10241C] cursor-pointer shrink-0"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#4C6358] tabular-nums">
            <span className="font-medium text-[#10241C] truncate">{lesson.title[lang]}</span>
            <span className="shrink-0">
              {t.lesson.stepOf} {stepIndex + 1}/{totalSteps}
            </span>
          </div>
          <div className="h-2.5 w-full bg-[#DDF5E8] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#176B4D] rounded-full transition-all duration-300"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Step Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentStep.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.18 }}
          className="bg-white rounded-3xl border border-[#176B4D]/12 p-5 sm:p-8 space-y-6"
        >
          {currentStep.kind === 'concept' ? (
            <>
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#176B4D]">
                  {t.lesson.conceptLabel}
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-[#10241C] text-balance">
                  {currentStep.title[lang]}
                </h2>
              </div>

              <p className="text-sm sm:text-base text-[#10241C] leading-relaxed">
                {currentStep.body[lang]}
              </p>

              {currentStep.visualId && (
                <InteractiveConceptVisual visualId={currentStep.visualId} lang={lang} />
              )}

              {currentStep.formula && (
                <div
                  dir="ltr"
                  className="rounded-xl bg-[#F7F8F3] border border-[#176B4D]/12 px-4 py-3 text-xs sm:text-sm font-mono-tabular text-[#176B4D] font-medium overflow-x-auto"
                >
                  {currentStep.formula}
                </div>
              )}

              <div className="rounded-2xl bg-[#DDF5E8]/60 p-4 flex items-start gap-3">
                <Lightbulb className="w-5 h-5 text-[#176B4D] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-xs font-bold text-[#176B4D]">{t.lesson.keyTakeaway}</div>
                  <p className="text-sm text-[#10241C] leading-relaxed">
                    {currentStep.keyTakeaway[lang]}
                  </p>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={handleNext}
                  className="min-h-[48px] w-full sm:w-auto px-6 py-3 bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                >
                  {stepIndex + 1 === totalSteps ? t.lesson.finishLesson : t.lesson.continueBtn}
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[#176B4D] tabular-nums">
                  {t.lesson.questionLabel} · +{currentStep.xpReward} XP
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-[#10241C] leading-snug">
                  {currentStep.prompt[lang]}
                </h2>
              </div>

              <div className="space-y-2.5">
                {currentStep.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrectOption = idx === currentStep.correctIndex;

                  let styleClass =
                    'bg-[#F7F8F3] border-[#176B4D]/12 text-[#10241C] hover:border-[#176B4D]/40';
                  if (!isChecked && isSelected) {
                    styleClass = 'bg-[#DDF5E8] border-[#176B4D] text-[#10241C]';
                  } else if (isChecked && isCorrectOption) {
                    styleClass = 'bg-[#DDF5E8] border-[#176B4D] text-[#10241C]';
                  } else if (isChecked && isSelected && !isCorrectOption) {
                    styleClass = 'bg-red-50 border-red-600 text-red-900';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isChecked}
                      onClick={() => setSelectedOption(idx)}
                      className={`w-full min-h-[52px] text-start p-4 rounded-2xl border text-sm font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${styleClass}`}
                    >
                      <span className="leading-relaxed">{opt[lang]}</span>
                      {isChecked && isCorrectOption && (
                        <CheckCircle2 className="w-5 h-5 text-[#176B4D] shrink-0" />
                      )}
                      {isChecked && isSelected && !isCorrectOption && (
                        <XCircle className="w-5 h-5 text-red-700 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>

              {isChecked && (
                <div
                  className={`rounded-2xl p-4 space-y-1.5 border ${
                    selectedOption === currentStep.correctIndex
                      ? 'bg-[#DDF5E8]/60 border-[#176B4D]/25'
                      : 'bg-red-50/70 border-red-200'
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-bold">
                    {selectedOption === currentStep.correctIndex ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-[#176B4D]" />
                        <span className="text-[#176B4D]">{t.lesson.correctFeedback}</span>
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4 text-red-700" />
                        <span className="text-red-800">{t.lesson.incorrectFeedback}</span>
                      </>
                    )}
                  </div>
                  <div className="text-xs font-semibold text-[#4C6358] pt-1">
                    {t.lesson.explanationTitle}
                  </div>
                  <p className="text-sm text-[#10241C] leading-relaxed">
                    {currentStep.explanation[lang]}
                  </p>
                </div>
              )}

              <div className="flex justify-end pt-2">
                {!isChecked ? (
                  <button
                    type="button"
                    disabled={selectedOption === null}
                    onClick={handleCheck}
                    className="min-h-[48px] w-full sm:w-auto px-6 py-3 bg-[#176B4D] hover:bg-[#12563D] disabled:opacity-45 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:cursor-not-allowed"
                  >
                    {t.lesson.checkAnswer}
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="min-h-[48px] w-full sm:w-auto px-6 py-3 bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
                  >
                    {stepIndex + 1 === totalSteps ? t.lesson.finishLesson : t.lesson.continueBtn}
                  </button>
                )}
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
