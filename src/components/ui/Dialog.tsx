import { Check, X } from "lucide-react";
import { useEffect, useId, useRef } from "react";
import "./Dialog.css";

interface DialogProps {
  open: boolean;
  title: string;
  message: string;
  onClose: () => void;
}

export function Dialog({ open, title, message, onClose }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const messageId = useId();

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
      className="app-dialog"
      aria-labelledby={titleId}
      aria-describedby={messageId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        className="app-dialog-close"
        type="button"
        aria-label="Cerrar diálogo"
        onClick={onClose}
      >
        <X size={18} />
      </button>
      <div className="app-dialog-icon" aria-hidden="true">
        <Check size={22} />
      </div>
      <h2 id={titleId}>{title}</h2>
      <p id={messageId}>{message}</p>
      <button
        className="app-dialog-confirm"
        type="button"
        onClick={onClose}
        autoFocus
      >
        Entendido
      </button>
    </dialog>
  );
}