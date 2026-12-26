import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { Icon } from './Icon';

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

export function Modal({ open, title, onClose, children }: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      aria-labelledby="modal-title"
      className="fixed inset-0 m-auto max-h-[85dvh] w-[min(92vw,28rem)] overflow-auto rounded-2xl border border-[#e2d8bd] bg-white p-6 text-ink shadow-2xl backdrop:bg-[#101b18]/70"
    >
      {open && (
        <div>
          <div className="mb-3 flex items-center justify-between gap-3">
            <h2 id="modal-title" className="text-xl font-semibold">
              {title}
            </h2>
            <button
              type="button"
              aria-label="Đóng hộp thoại"
              className="grid size-11 shrink-0 place-items-center rounded-md hover:bg-[#f3ede0]"
              onClick={onClose}
            >
              <Icon name="close" />
            </button>
          </div>
          {children}
        </div>
      )}
    </dialog>
  );
}