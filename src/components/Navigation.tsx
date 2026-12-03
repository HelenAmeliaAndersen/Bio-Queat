import { BookOpen, Compass, Trophy, User } from 'lucide-react';
import { Language, TabId } from '../types/bioquest';
import { TRANSLATIONS } from '../data/translations';

interface NavigationProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onLaunchDailyQuiz: () => void;
  lang: Language;
  onToggleLanguage: () => void;
}

export function TopNav({
  activeTab,
  onSelectTab,
  onLaunchDailyQuiz,
  lang,
  onToggleLanguage,
}: NavigationProps) {
  const t = TRANSLATIONS[lang];

  const navItems: { id: TabId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'courses', label: t.nav.courses },
    { id: 'leaderboard', label: t.nav.leaderboard },
    { id: 'profile', label: t.nav.profile },
  ];

  return (
    <>
      {/* Desktop Top Bar: strictly 3 zones separated by gap-8 */}
      <header className="hidden md:block bg-white border-b border-[#176B4D]/12">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="text-xl font-bold tracking-tight text-[#176B4D] font-display whitespace-nowrap shrink-0 cursor-pointer"
          >
            {t.appName}
          </button>

          <nav className="flex items-center gap-7 text-sm font-medium" aria-label="Primary">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    isActive
                      ? 'text-[#176B4D] border-[#176B4D]'
                      : 'text-[#4C6358] border-transparent hover:text-[#10241C]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="shrink-0">
            <button
              type="button"
              onClick={onLaunchDailyQuiz}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#176B4D] hover:bg-[#12563D] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.nav.dailyQuiz}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Compact Header (non-sticky so fixed bottom nav remains well below 15% mobile viewport height) */}
      <header className="md:hidden bg-white border-b border-[#176B4D]/12">
        <div className="px-4 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="text-lg font-bold tracking-tight text-[#176B4D] font-display whitespace-nowrap shrink-0"
          >
            {t.appName}
          </button>

          <button
            type="button"
            onClick={onToggleLanguage}
            className="min-h-[44px] px-3 text-xs font-semibold text-[#176B4D] bg-[#DDF5E8] rounded-xl whitespace-nowrap shrink-0"
          >
            {lang === 'en' ? 'فارسی' : 'English'}
          </button>
        </div>
      </header>
    </>
  );
}

export function MobileBottomNav({
  activeTab,
  onSelectTab,
  lang,
}: Pick<NavigationProps, 'activeTab' | 'onSelectTab' | 'lang'>) {
  const t = TRANSLATIONS[lang];

  const items: { id: TabId; label: string; Icon: typeof Compass }[] = [
    { id: 'home', label: t.nav.home, Icon: Compass },
    { id: 'courses', label: t.nav.courses, Icon: BookOpen },
    { id: 'leaderboard', label: t.nav.leaderboard, Icon: Trophy },
    { id: 'profile', label: t.nav.profile, Icon: User },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#176B4D]/12 pb-safe"
    >
      <div className="grid grid-cols-4 h-16">
        {items.map(({ id, label, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onSelectTab(id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                isActive ? 'text-[#176B4D]' : 'text-[#4C6358] hover:text-[#10241C]'
              }`}
            >
              <Icon className="w-5 h-5" strokeWidth={isActive ? 2.4 : 1.8} />
              <span className="text-[11px] font-medium leading-none truncate max-w-[76px]">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
