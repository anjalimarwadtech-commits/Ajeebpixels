import { useEffect, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';

interface PreviewModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function PreviewModal({
  open,
  onClose,
  title,
  children,
}: PreviewModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[9999] overflow-y-auto overscroll-contain bg-[#100B2B]/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div className="flex min-h-full w-full items-center justify-center p-4 sm:p-8">
        <div
          className="ap-modal-pop relative w-full max-w-[600px] overflow-hidden rounded-[32px] border-2 border-[#E9DDFF] bg-white shadow-[0_28px_72px_rgba(16,11,43,0.45)]"
          onClick={(event) => event.stopPropagation()}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="absolute top-4 right-4 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border-2 border-[#55E8FF]/60 bg-[#100B2B]/85 text-white transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#55E8FF]"
          >
            <X className="h-5 w-5" />
          </button>
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}
