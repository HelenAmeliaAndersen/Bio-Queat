import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';
import { Language } from '../types/bioquest';

interface OfflineIndicatorProps {
  lang: Language;
}

export function OfflineIndicator({ lang }: OfflineIndicatorProps) {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-20 md:bottom-5 start-4 z-50 flex items-center gap-2 rounded-xl bg-[#10241C] text-white px-3.5 py-2 text-xs font-semibold shadow-lg border border-white/10"
    >
      <WifiOff className="w-4 h-4 text-[#DDF5E8] shrink-0" />
      <span>
        {lang === 'fa'
          ? 'حالت آفلاین — داده‌های ذخیره‌شده فعال هستند'
          : 'Offline Mode — Cached lessons active'}
      </span>
    </div>
  );
}
