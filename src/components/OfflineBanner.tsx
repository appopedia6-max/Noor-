import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../hooks/useOnlineStatus';

export const OfflineBanner: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      className="border-b border-[#9A7D43]/25 bg-[#F4EFE4] px-4 py-2 text-center text-xs font-medium text-[#5E4A22] dark:border-[#CFAF6E]/25 dark:bg-[#211C13] dark:text-[#E5C98B]"
    >
      <span className="inline-flex items-center gap-2">
        <WifiOff className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
        <span>You are offline — showing saved Surahs, Hadith, History, Duas, and Durood.</span>
      </span>
    </div>
  );
};
