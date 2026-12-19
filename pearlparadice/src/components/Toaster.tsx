import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { removeToast } from '@/store/uiSlice';
import { RootState } from '@/store';
import type { Toast as ToastData } from '@/types';

const TYPE_STYLES: Record<ToastData['type'], string> = {
  success: 'bg-emerald-500',
  error: 'bg-red-500',
  info: 'bg-sky-500',
  warning: 'bg-amber-500',
};

interface ToastItemProps {
  toast: ToastData;
  index: number;
}

const ToastItem: React.FC<ToastItemProps> = ({ toast, index }) => {
  const dispatch = useDispatch();

  useEffect(() => {
    const timer = window.setTimeout(
      () => dispatch(removeToast(index)),
      toast.duration ?? 5000
    );
    return () => window.clearTimeout(timer);
  }, [dispatch, index, toast.duration]);

  return (
    <div
      role="status"
      className="pointer-events-auto flex items-start gap-4 bg-zinc-950 text-white border border-zinc-800 shadow-2xl px-5 py-4 w-full max-w-sm"
      style={{ animation: 'slideInRight 0.3s ease-out' }}
    >
      <span
        className={`mt-1 block h-2.5 w-2.5 shrink-0 rounded-full ${TYPE_STYLES[toast.type]}`}
        aria-hidden="true"
      />
      <div>
        <p className="text-xs font-semibold tracking-wide">{toast.title}</p>
        <p className="text-xs text-zinc-400 leading-relaxed mt-1 mb-0">
          {toast.message}
        </p>
      </div>
      <button
        onClick={() => dispatch(removeToast(index))}
        aria-label="Dismiss notification"
        className="ml-auto shrink-0 text-zinc-500 hover:text-white transition-colors"
      >
        <iconify-icon icon="solar:close-square-linear" className="text-lg" />
      </button>
    </div>
  );
};

const Toaster: React.FC = () => {
  const toasts = useSelector((state: RootState) => state.ui.toasts);

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-24 right-4 sm:bottom-24 sm:right-6 z-[6000] flex flex-col gap-3 pointer-events-none max-w-[calc(100vw-2rem)]">
      {toasts.map((toast, index) => (
        <ToastItem key={`${toast.title}-${index}`} toast={toast} index={index} />
      ))}
    </div>
  );
};

export default Toaster;
