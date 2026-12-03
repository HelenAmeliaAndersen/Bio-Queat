import { useState } from 'react';
import { Award, Dna, Flame, Leaf, Lock, Microscope, RotateCcw, Trophy } from 'lucide-react';
import { ACHIEVEMENTS } from '../data/leaderboard';
import { TRANSLATIONS } from '../data/translations';
import { AchievementDefinition, Language, UserProgress } from '../types/bioquest';
import { PWAInstallButton } from './PWAInstallButton';

interface ProfileViewProps {
  progress: UserProgress;
  level: number;
  accuracy: number;
  onUpdateName: (name: string) => void;
  onSelectLanguage: (lang: Language) => void;
  onResetProgress: () => void;
}

function getAchievementIcon(iconKey: AchievementDefinition['iconKey']) {
  switch (iconKey) {
    case 'microscope':
      return Microscope;
    case 'dna':
      return Dna;
    case 'flame':
      return Flame;
    case 'trophy':
      return Trophy;
    case 'leaf':
      return Leaf;
    case 'award':
      return Award;
  }
}

export function ProfileView({
  progress,
  level,
  accuracy,
  onUpdateName,
  onSelectLanguage,
  onResetProgress,
}: ProfileViewProps) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [draftName, setDraftName] = useState(progress.learnerName);
  const [confirmReset, setConfirmReset] = useState(false);

  const lang = progress.language;
  const t = TRANSLATIONS[lang];

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (draftName.trim()) {
      onUpdateName(draftName.trim());
    }
    setIsEditingName(false);
  };

  const initials = progress.learnerName
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');

  return (
    <div className="space-y-8">
      <div className="space-y-1.5">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#10241C] tracking-tight">
          {t.profile.title}
        </h1>
        <p className="text-sm sm:text-base text-[#4C6358]">{t.profile.subtitle}</p>
      </div>

      {/* Identity + Language Switcher Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div className="lg:col-span-7 bg-white rounded-2xl border border-[#176B4D]/12 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#176B4D] text-white font-display font-bold text-xl flex items-center justify-center shrink-0">
              {initials || 'BQ'}
            </div>

            {isEditingName ? (
              <form onSubmit={handleSaveName} className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={draftName}
                  onChange={(e) => setDraftName(e.target.value)}
                  maxLength={32}
                  aria-label={t.profile.editName}
                  className="px-3 py-2 text-sm rounded-xl border border-[#176B4D]/30 bg-[#F7F8F3] text-[#10241C] focus:outline-none focus:ring-2 focus:ring-[#176B4D]"
                />
                <button
                  type="submit"
                  className="min-h-[40px] px-3.5 py-1.5 text-xs font-semibold bg-[#176B4D] text-white rounded-xl cursor-pointer"
                >
                  {t.profile.saveName}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDraftName(progress.learnerName);
                    setIsEditingName(false);
                  }}
                  className="min-h-[40px] px-3 py-1.5 text-xs font-semibold text-[#4C6358] hover:text-[#10241C] cursor-pointer"
                >
                  {t.profile.cancel}
                </button>
              </form>
            ) : (
              <div>
                <h2 className="text-xl font-bold text-[#10241C]">{progress.learnerName}</h2>
                <p className="text-xs text-[#4C6358] mt-0.5">
                  {t.home.level} {level} · {progress.olympiadTrack}
                </p>
              </div>
            )}
          </div>

          {!isEditingName && (
            <button
              type="button"
              onClick={() => {
                setDraftName(progress.learnerName);
                setIsEditingName(true);
              }}
              className="min-h-[44px] px-4 py-2 text-xs font-semibold text-[#176B4D] bg-[#DDF5E8] hover:bg-[#c8edd9] rounded-xl transition-colors self-start sm:self-center cursor-pointer whitespace-nowrap"
            >
              {t.profile.editName}
            </button>
          )}
        </div>

        {/* Language & RTL Toggle */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-[#176B4D]/12 p-5 sm:p-6 flex flex-col justify-between gap-3">
          <div className="text-sm font-bold text-[#10241C]">{t.profile.languageLabel}</div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onSelectLanguage('en')}
              className={`min-h-[44px] px-3 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                lang === 'en'
                  ? 'bg-[#176B4D] text-white border-[#176B4D]'
                  : 'bg-[#F7F8F3] text-[#10241C] border-[#176B4D]/12 hover:border-[#176B4D]/35'
              }`}
            >
              {t.profile.englishOption}
            </button>
            <button
              type="button"
              onClick={() => onSelectLanguage('fa')}
              className={`min-h-[44px] px-3 py-2 text-xs font-semibold rounded-xl border transition-colors cursor-pointer ${
                lang === 'fa'
                  ? 'bg-[#176B4D] text-white border-[#176B4D]'
                  : 'bg-[#F7F8F3] text-[#10241C] border-[#176B4D]/12 hover:border-[#176B4D]/35'
              }`}
            >
              {t.profile.persianOption}
            </button>
          </div>
          <PWAInstallButton lang={lang} variant="card" />
        </div>
      </section>

      {/* Learning Statistics */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-[#10241C]">{t.profile.statsTitle}</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <div className="bg-white rounded-2xl border border-[#176B4D]/12 p-4 sm:p-5">
            <div className="text-xs text-[#4C6358]">{t.profile.totalXp}</div>
            <div className="text-2xl font-bold text-[#176B4D] font-mono-tabular mt-1">
              {progress.xp}
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-[#176B4D]/12 p-4 sm:p-5">
            <div className="text-xs text-[#4C6358]">{t.profile.lessonsDone}</div>
            <div className="text-2xl font-bold text-[#10241C] font-mono-tabular mt-1">
              {progress.completedLessonIds.length}
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-[#176B4D]/12 p-4 sm:p-5">
            <div className="text-xs text-[#4C6358]">{t.profile.quizAccuracy}</div>
            <div className="text-2xl font-bold text-[#10241C] font-mono-tabular mt-1">
              {accuracy}%
            </div>
          </div>
          <div className="bg-white rounded-2xl border border-[#176B4D]/12 p-4 sm:p-5">
            <div className="text-xs text-[#4C6358]">{t.profile.bestStreak}</div>
            <div className="text-2xl font-bold text-[#10241C] font-mono-tabular mt-1">
              {progress.bestStreak} {t.home.daysUnit}
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="space-y-3">
        <h2 className="text-lg font-bold text-[#10241C]">{t.profile.achievementsTitle}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {ACHIEVEMENTS.map((ach) => {
            const unlocked = ach.isUnlocked(progress);
            const Icon = getAchievementIcon(ach.iconKey);
            return (
              <div
                key={ach.id}
                className={`rounded-2xl border p-4 sm:p-5 flex items-start gap-4 transition-colors ${
                  unlocked
                    ? 'bg-white border-[#176B4D]/25'
                    : 'bg-[#F7F8F3] border-[#176B4D]/10 opacity-80'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${
                    unlocked ? 'bg-[#DDF5E8] text-[#176B4D]' : 'bg-white text-[#4C6358]'
                  }`}
                >
                  {unlocked ? <Icon className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="text-xs font-semibold text-[#176B4D]">
                    {unlocked ? t.profile.unlockedLabel : t.profile.lockedLabel} · +{ach.xpBonus} XP
                  </div>
                  <h3 className="text-sm font-bold text-[#10241C]">{ach.title[lang]}</h3>
                  <p className="text-xs text-[#4C6358] leading-relaxed">{ach.description[lang]}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Reset Local Progress (inline confirmation, never window.confirm) */}
      <section className="bg-white rounded-2xl border border-[#176B4D]/12 p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="text-base font-bold text-[#10241C]">{t.profile.resetTitle}</h2>
          <p className="text-xs text-[#4C6358]">{t.profile.resetDesc}</p>
        </div>

        {confirmReset ? (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="min-h-[44px] px-4 py-2 text-xs font-semibold bg-red-700 hover:bg-red-800 text-white rounded-xl transition-colors cursor-pointer"
            >
              {t.profile.resetConfirm}
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="min-h-[44px] px-4 py-2 text-xs font-semibold bg-[#F7F8F3] text-[#10241C] rounded-xl cursor-pointer"
            >
              {t.profile.resetCancel}
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="min-h-[44px] px-4 py-2 text-xs font-semibold text-red-700 bg-red-50 hover:bg-red-100 rounded-xl inline-flex items-center gap-2 transition-colors self-start sm:self-center shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.profile.resetBtn}</span>
          </button>
        )}
      </section>
    </div>
  );
}
