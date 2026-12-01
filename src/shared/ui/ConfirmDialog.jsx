import { useEffect, useRef } from 'react';
import { FaExclamationTriangle } from 'react-icons/fa';
import './ConfirmDialog.css';

/**
 * Diálogo de confirmación centrado. Cierra con ESC o backdrop.
 * tone: 'danger' | 'brand'
 */
export const ConfirmDialog = ({
  open,
  title,
  message,
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  tone = 'danger',
  onConfirm,
  onCancel,
}) => {
  const confirmRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onCancel?.();
      if (e.key === 'Enter') onConfirm?.();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    const t = requestAnimationFrame(() => confirmRef.current?.focus());
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      cancelAnimationFrame(t);
    };
  }, [open, onCancel, onConfirm]);

  if (!open) return null;

  return (
    <div className="cdlg" role="dialog" aria-modal="true" aria-labelledby="cdlg-title">
      <div className="cdlg__scrim" onClick={onCancel} />
      <div className="cdlg__panel">
        <div className={`cdlg__icon cdlg__icon--${tone}`}>
          <FaExclamationTriangle />
        </div>
        <h2 id="cdlg-title" className="cdlg__title">{title}</h2>
        {message && <p className="cdlg__msg">{message}</p>}
        <div className="cdlg__actions">
          <button className="cdlg__btn cdlg__btn--cancel" onClick={onCancel}>{cancelText}</button>
          <button
            ref={confirmRef}
            className={`cdlg__btn cdlg__btn--${tone}`}
            onClick={onConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};
