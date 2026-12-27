import type { ToastItem, ToastType } from '../types/index';

const TYPE_CLASSES: Record<ToastType, string> = {
  info: 'border-[rgba(0,212,255,0.5)] bg-[#0A162B] text-[#E8F3FF]',
  success: 'border-[rgba(0,240,168,0.55)] bg-[#071E1C] text-[#D8FFF1]',
  warn: 'border-[rgba(255,184,46,0.55)] bg-[#211A0A] text-[#FFF0CC]',
  error: 'border-[rgba(255,59,107,0.55)] bg-[#240B16] text-[#FFD6E0]'
};

interface ToastContainerProps {
  toasts: ToastItem[];
}

export default function ToastContainer({ toasts }: ToastContainerProps) {
  return (
    <div
      id="toast-root"
      className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none max-w-sm"
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          className={`pointer-events-auto px-4 py-2.5 rounded-lg border text-xs font-medium shadow-xl animate-in ${
            TYPE_CLASSES[t.type] || TYPE_CLASSES.info
          }`}
        >
          {t.message}
        </div>
      ))}
    </div>
  );
}
