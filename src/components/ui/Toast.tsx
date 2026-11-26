import { useEffect } from 'react';
import { useUiStore } from '@/store/uiStore';
import { CheckIcon, CloseIcon } from './Icons';

const DURATION_MS = 3000;

export function Toast() {
  const toast = useUiStore((s) => s.toast);
  const dismiss = useUiStore((s) => s.dismissToast);

  useEffect(() => {
    if (!toast) return;
    const id = window.setTimeout(dismiss, DURATION_MS);
    return () => window.clearTimeout(id);
  }, [toast, dismiss]);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4"
      role="status"
      aria-live="polite"
    >
      {toast && (
        <div
          key={toast.id}
          className="pointer-events-auto flex animate-toast-in items-center gap-3 rounded-lg bg-ink px-4 py-3 text-base font-medium text-white shadow-lg"
        >
          <span
            className={`flex h-5 w-5 items-center justify-center rounded-full ${
              toast.tone === 'success' ? 'bg-emerald-500' : 'bg-red-500'
            }`}
          >
            {toast.tone === 'success' ? <CheckIcon size={12} /> : <CloseIcon size={12} />}
          </span>
          {toast.message}
        </div>
      )}
    </div>
  );
}
