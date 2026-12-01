import { useState, useRef, useId } from 'react';
import './Tooltip.css';

// Estado compartido: tras abrir el primero, los siguientes son instantáneos
// durante una ventana corta (como Radix/Kowalski).
let lastShownAt = 0;
const GROUP_WINDOW = 800;
const DELAY = 350;

/**
 * Tooltip ligero para botones icon-only. Origin-aware (escala desde el trigger).
 * placement: 'top' | 'bottom'
 */
export const Tooltip = ({ label, children, placement = 'top' }) => {
  const [open, setOpen] = useState(false);
  const [instant, setInstant] = useState(false);
  const timer = useRef(null);
  const id = useId();

  const show = () => {
    const now = Date.now();
    const quick = now - lastShownAt < GROUP_WINDOW;
    setInstant(quick);
    if (quick) {
      setOpen(true);
      lastShownAt = now;
    } else {
      timer.current = setTimeout(() => {
        setOpen(true);
        lastShownAt = Date.now();
      }, DELAY);
    }
  };
  const hide = () => {
    clearTimeout(timer.current);
    setOpen(false);
  };

  return (
    <span className="tt" onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}>
      {children}
      <span
        role="tooltip"
        id={id}
        className={`tt__bubble tt__bubble--${placement} ${open ? 'is-open' : ''} ${instant ? 'is-instant' : ''}`}
      >
        {label}
      </span>
    </span>
  );
};
