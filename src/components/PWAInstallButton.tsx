import { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';
import { Language } from '../types/bioquest';

interface PWAInstallButtonProps {
  lang: Language;
  variant?: 'compact' | 'card';
}

export function PWAInstallButton({ lang, variant = 'compact' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
          variant === 'card'
            ? 'w-full px-4 py-2.5 text-sm bg-[#176B4D] hover:bg-[#12563D] text-white'
            : 'px-3.5 py-2 text-xs bg-[#DDF5E8] hover:bg-[#c8edd9] text-[#176B4D]'
        }`}
      >
        <Download className="w-4 h-4 shrink-0" />
        <span>{lang === 'fa' ? 'نصب اپلیکیشن' : 'Install App'}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
            variant === 'card'
              ? 'w-full px-4 py-2.5 text-sm bg-[#DDF5E8] hover:bg-[#c8edd9] text-[#176B4D]'
              : 'px-3.5 py-2 text-xs bg-[#DDF5E8] hover:bg-[#c8edd9] text-[#176B4D]'
          }`}
        >
          <Share className="w-4 h-4 shrink-0" />
          <span>{lang === 'fa' ? 'نصب در آیفون' : 'Install on iOS'}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
          >
            <div className="w-full max-w-sm rounded-3xl bg-white border border-[#176B4D]/15 p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between gap-3">
                <h3 id="ios-install-title" className="text-lg font-bold text-[#10241C]">
                  {lang === 'fa' ? 'نصب BioQuest در آیفون و آیپد' : 'Install BioQuest on iPhone / iPad'}
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label={lang === 'fa' ? 'بستن' : 'Close'}
                  className="min-h-[40px] min-w-[40px] rounded-xl flex items-center justify-center text-[#4C6358] hover:bg-[#F7F8F3] cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <ol className="space-y-2 text-sm text-[#4C6358] leading-relaxed list-decimal list-inside">
                <li>
                  {lang === 'fa'
                    ? 'در نوار پایین مرورگر سافاری دکمه اشتراک‌گذاری (Share) را بزنید.'
                    : 'Tap the Share button in the Safari toolbar.'}
                </li>
                <li>
                  {lang === 'fa'
                    ? 'به پایین بکشید و گزینه Add to Home Screen را انتخاب کنید.'
                    : 'Scroll down and tap Add to Home Screen.'}
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="min-h-[44px] w-full rounded-xl bg-[#176B4D] hover:bg-[#12563D] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                {lang === 'fa' ? 'متوجه شدم' : 'Got it'}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
