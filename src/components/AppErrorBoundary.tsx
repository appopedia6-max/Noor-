import React from 'react';

interface State {
  hasError: boolean;
  message: string;
}

export class AppErrorBoundary extends React.Component<{ children: React.ReactNode }, State> {
  state: State = { hasError: false, message: '' };

  static getDerivedStateFromError(error: Error): State {
    return {
      hasError: true,
      message: error?.message || 'Unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error) {
    // Keep console note without crashing
    console.error('Noor ErrorBoundary caught:', error);
  }

  private handleReset = async () => {
    try {
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
    } catch {
      // ignore cleanup failures
    }
    window.location.href = '/';
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#FAF9F6] px-6 text-center text-[#17211D] dark:bg-[#0D1311] dark:text-[#EAF0EC]">
        <p className="font-wordmark text-5xl font-semibold text-[#1D6A5F] dark:text-[#6CC0B1]">
          Noor
        </p>
        <h1 className="mt-4 text-xl font-semibold">Something interrupted loading</h1>
        <p className="mt-2 max-w-sm text-sm text-[#52625B] dark:text-[#9AA9A2]">
          Tap below to refresh Noor cleanly on your device. Your saved bookmarks stay safe.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="min-h-[44px] rounded-xl bg-[#1D6A5F] px-5 text-sm font-semibold text-white cursor-pointer"
          >
            Reload Noor
          </button>
          <button
            type="button"
            onClick={this.handleReset}
            className="min-h-[44px] rounded-xl border border-[#DCE4DE] px-5 text-sm font-medium text-[#17211D] cursor-pointer dark:border-[#2A3B34] dark:text-[#EAF0EC]"
          >
            Clear Cache &amp; Open
          </button>
        </div>
        {this.state.message && (
          <p className="mt-5 max-w-md text-xs text-[#7A8A83]">{this.state.message}</p>
        )}
      </div>
    );
  }
}
