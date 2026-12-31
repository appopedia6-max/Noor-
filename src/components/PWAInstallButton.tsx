import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={() => void install()}
        className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-[#1D6A5F]/25 bg-[#1D6A5F]/8 text-[#1D6A5F] transition-colors hover:bg-[#1D6A5F]/14 whitespace-nowrap shrink-0 cursor-pointer dark:border-[#55A99B]/30 dark:bg-[#55A99B]/10 dark:text-[#7AC6B9] dark:hover:bg-[#55A99B]/20 ${
          compact ? 'px-3 py-1.5 text-xs font-medium' : 'px-4 py-2 text-sm font-medium'
        }`}
      >
        <Download className="h-4 w-4" strokeWidth={1.8} />
        <span>Install Noor</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg border border-[#E0E6E2] text-[#17211D] transition-colors hover:bg-[#F0F3F0] whitespace-nowrap shrink-0 cursor-pointer dark:border-[#273430] dark:text-[#EAF0EC] dark:hover:bg-[#1D2724] ${
            compact ? 'px-3 py-1.5 text-xs font-medium' : 'px-4 py-2 text-sm font-medium'
          }`}
        >
          <Download className="h-4 w-4" strokeWidth={1.8} />
          <span>Install App</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
            <div className="w-full max-w-sm rounded-2xl border border-[#E0E6E2] bg-[#FFFFFF] p-6 shadow-xl dark:border-[#273430] dark:bg-[#161E1B]">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-2xl font-semibold text-[#17211D] dark:text-[#EAF0EC]">
                  Install Noor on iOS
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#52625B] hover:bg-[#F0F3F0] dark:text-[#9AA9A2] dark:hover:bg-[#1D2724]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#52625B] dark:text-[#9AA9A2]">
                <li className="flex items-start gap-2.5">
                  <span className="font-semibold text-[#1D6A5F] dark:text-[#55A99B] tabular-nums">1.</span>
                  <span>
                    Tap the <Share className="mx-0.5 inline h-4 w-4 text-[#17211D] dark:text-[#EAF0EC]" /> <strong>Share</strong> button in your Safari toolbar.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-semibold text-[#1D6A5F] dark:text-[#55A99B] tabular-nums">2.</span>
                  <span>Scroll down and select <strong>Add to Home Screen</strong>.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="font-semibold text-[#1D6A5F] dark:text-[#55A99B] tabular-nums">3.</span>
                  <span>Open Noor anytime from your home screen — even offline.</span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 w-full rounded-lg bg-[#1D6A5F] py-2.5 text-sm font-medium text-white hover:bg-[#155249] dark:bg-[#2A7F72]"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
