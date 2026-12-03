import { useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, RotateCcw, Trophy, X, XCircle } from 'lucide-react';
import { TRANSLATIONS } from '../data/translations';
import { Language, QuizQuestion } from '../types/bioquest';

interface QuizRunnerProps {
  title: string;
  quizKey: string;
  questions: QuizQuestion[];
  previousBest?: number;
  lang: Language;
  onComplete: (
    quizKey: string,
    scorePct: number,
    earnedXp: number,
    totalQuestions: number,
    correctCount: number
  ) => void;
  onExit: () => void;
}

export function QuizRunner({
  title,
  quizKey,
  questions,
  previousBest,
  lang,
  onComplete,
  onExit,
}: QuizRunnerProps) {
  const t = TRANSLATIONS[lang];
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [answers, setAnswers] = useState<number[]>([]);
  const [isFinished, setIsFinished] = useState(false);
  const [earnedXpFinal, setEarnedXpFinal] = useState(0);
  const [isNewBest, setIsNewBest] = useState(false);

  const currentQuestion = questions[currentIdx];
  const progressPct = isFinished
    ? 100
    : Math.round(((currentIdx + (isSubmitted ? 1 : 0.35)) / questions.length) * 100);

  const handleSubmitOption = () => {
    if (selectedIdx === null || isSubmitted) return;
    setIsSubmitted(true);
    setAnswers((prev) => [...prev, selectedIdx]);
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedIdx(null);
      setIsSubmitted(false);
    } else {
      const correctCount = answers.reduce(
        (acc, ans, idx) => (ans === questions[idx].correctIndex ? acc + 1 : acc),
        0
      );
      const scorePct = Math.round((correctCount / questions.length) * 100);
      const earnedXp = Math.max(15, correctCount * 20);
      setEarnedXpFinal(earnedXp);
      setIsNewBest(previousBest === undefined || scorePct > previousBest);
      onComplete(quizKey, scorePct, earnedXp, questions.length, correctCount);
      setIsFinished(true);
    }
  };

  const handleRetry = () => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setIsSubmitted(false);
    setAnswers([]);
    setIsFinished(false);
  };

  if (isFinished) {
    const correctCount = answers.reduce(
      (acc, ans, idx) => (ans === questions[idx].correctIndex ? acc + 1 : acc),
      0
    );
    const scorePct = Math.round((correctCount / questions.length) * 100);

    return (
      <div className="max-w-3xl mx-auto space-y-6 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="bg-white rounded-3xl border border-[#176B4D]/15 p-6 sm:p-8 text-center space-y-5"
        >
          <div className="w-16 h-16 rounded-2xl bg-[#DDF5E8] text-[#176B4D] flex items-center justify-center mx-auto">
            <Trophy className="w-8 h-8" />
          </div>

          <div className="space-y-1.5">
            {isNewBest && (
              <div className="text-xs font-bold text-[#176B4D]">{t.quiz.newBestLabel}</div>
            )}
            <h1 className="text-2xl sm:text-3xl font-bold text-[#10241C]">{t.quiz.summaryTitle}</h1>
            <p className="text-sm text-[#4C6358]">{t.quiz.summarySubtitle}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
            <div className="bg-[#F7F8F3] rounded-2xl p-4 border border-[#176B4D]/10">
              <div className="text-xs text-[#4C6358]">{t.quiz.scoreLabel}</div>
              <div className="text-2xl font-bold text-[#10241C] font-mono-tabular mt-1">
                {scorePct}%
              </div>
              <div className="text-xs text-[#4C6358] tabular-nums mt-0.5">
                {correctCount}/{questions.length}
              </div>
            </div>
            <div className="bg-[#F7F8F3] rounded-2xl p-4 border border-[#176B4D]/10">
              <div className="text-xs text-[#4C6358]">{t.quiz.xpEarnedLabel}</div>
              <div className="text-2xl font-bold text-[#176B4D] font-mono-tabular mt-1">
                +{earnedXpFinal}
              </div>
              <div className="text-xs text-[#4C6358] mt-0.5">XP</div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRetry}
              className="min-h-[44px] w-full sm:w-auto px-5 py-2.5 bg-[#DDF5E8] hover:bg-[#c8edd9] text-[#176B4D] text-sm font-semibold rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.quiz.tryAgain}</span>
            </button>
            <button
              type="button"
              onClick={onExit}
              className="min-h-[44px] w-full sm:w-auto px-6 py-2.5 bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
            >
              {t.quiz.backToDashboard}
            </button>
          </div>
        </motion.div>

        {/* Review All Explanations */}
        <section className="space-y-3">
          <h2 className="text-lg font-bold text-[#10241C]">{t.quiz.reviewAnswers}</h2>
          <div className="bg-white rounded-2xl border border-[#176B4D]/12 divide-y divide-[#176B4D]/10">
            {questions.map((q, idx) => {
              const userAns = answers[idx];
              const isCorrect = userAns === q.correctIndex;
              return (
                <div key={q.id} className="p-5 space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[#4C6358]">
                      {idx + 1}. {q.olympiadTopic[lang]}
                    </span>
                    <span
                      className={`font-bold inline-flex items-center gap-1 ${
                        isCorrect ? 'text-[#176B4D]' : 'text-red-700'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {t.quiz.correct}
                        </>
                      ) : (
                        <>
                          <XCircle className="w-3.5 h-3.5" />
                          {t.quiz.incorrect}
                        </>
                      )}
                    </span>
                  </div>
                  <p className="text-sm font-bold text-[#10241C]">{q.prompt[lang]}</p>
                  <p className="text-xs text-[#176B4D] font-medium">
                    {q.options[q.correctIndex][lang]}
                  </p>
                  <p className="text-xs text-[#4C6358] leading-relaxed">{q.explanation[lang]}</p>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-8">
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={onExit}
          aria-label={t.quiz.exitQuiz}
          className="min-h-[44px] min-w-[44px] rounded-xl bg-white border border-[#176B4D]/12 flex items-center justify-center text-[#4C6358] hover:text-[#10241C] cursor-pointer shrink-0"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex-1 space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#4C6358] tabular-nums">
            <span className="font-semibold text-[#10241C] truncate">{title}</span>
            <span className="shrink-0">
              {t.quiz.questionOf} {currentIdx + 1}/{questions.length}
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

      <div className="bg-white rounded-3xl border border-[#176B4D]/12 p-5 sm:p-8 space-y-6">
        <div className="space-y-2">
          <div className="text-xs font-semibold text-[#176B4D]">
            {currentQuestion.olympiadTopic[lang]}
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-[#10241C] leading-snug">
            {currentQuestion.prompt[lang]}
          </h2>
        </div>

        <div className="space-y-2.5">
          {currentQuestion.options.map((opt, idx) => {
            const isSelected = selectedIdx === idx;
            const isCorrectOpt = idx === currentQuestion.correctIndex;

            let optionClasses =
              'bg-[#F7F8F3] border-[#176B4D]/12 text-[#10241C] hover:border-[#176B4D]/40';
            if (!isSubmitted && isSelected) {
              optionClasses = 'bg-[#DDF5E8] border-[#176B4D] text-[#10241C]';
            } else if (isSubmitted && isCorrectOpt) {
              optionClasses = 'bg-[#DDF5E8] border-[#176B4D] text-[#10241C]';
            } else if (isSubmitted && isSelected && !isCorrectOpt) {
              optionClasses = 'bg-red-50 border-red-600 text-red-900';
            }

            return (
              <button
                key={idx}
                type="button"
                disabled={isSubmitted}
                onClick={() => setSelectedIdx(idx)}
                className={`w-full min-h-[52px] text-start p-4 rounded-2xl border text-sm font-medium transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${optionClasses}`}
              >
                <span className="leading-relaxed">{opt[lang]}</span>
                {isSubmitted && isCorrectOpt && (
                  <CheckCircle2 className="w-5 h-5 text-[#176B4D] shrink-0" />
                )}
                {isSubmitted && isSelected && !isCorrectOpt && (
                  <XCircle className="w-5 h-5 text-red-700 shrink-0" />
                )}
              </button>
            );
          })}
        </div>

        {isSubmitted && (
          <div
            className={`rounded-2xl p-4 space-y-1.5 border ${
              selectedIdx === currentQuestion.correctIndex
                ? 'bg-[#DDF5E8]/60 border-[#176B4D]/25'
                : 'bg-red-50/70 border-red-200'
            }`}
          >
            <div className="text-xs font-bold text-[#176B4D]">
              {selectedIdx === currentQuestion.correctIndex
                ? t.quiz.correct
                : t.quiz.incorrect}
            </div>
            <p className="text-sm text-[#10241C] leading-relaxed">
              {currentQuestion.explanation[lang]}
            </p>
          </div>
        )}

        <div className="flex justify-end pt-2">
          {!isSubmitted ? (
            <button
              type="button"
              disabled={selectedIdx === null}
              onClick={handleSubmitOption}
              className="min-h-[48px] w-full sm:w-auto px-6 py-3 bg-[#176B4D] hover:bg-[#12563D] disabled:opacity-45 text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:cursor-not-allowed"
            >
              {t.quiz.submitAnswer}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNext}
              className="min-h-[48px] w-full sm:w-auto px-6 py-3 bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold rounded-xl transition-colors cursor-pointer"
            >
              {currentIdx + 1 === questions.length ? t.quiz.finishQuiz : t.quiz.nextQuestion}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
