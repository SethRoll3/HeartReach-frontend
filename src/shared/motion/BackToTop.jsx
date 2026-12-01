import { useEffect, useState } from 'react';
import { FaArrowUp } from 'react-icons/fa';
import { getLenis } from './SmoothScroll.jsx';
import './BackToTop.css';

/** Botón "volver arriba": aparece tras ~700px. Usa Lenis si está disponible. */
export const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = (y) => setVisible(y > 700);
    const lenis = getLenis();
    if (lenis) {
      const handler = ({ scroll }) => onScroll(scroll);
      lenis.on('scroll', handler);
      return () => lenis.off('scroll', handler);
    }
    const win = () => onScroll(window.scrollY);
    window.addEventListener('scroll', win, { passive: true });
    return () => window.removeEventListener('scroll', win);
  }, []);

  const toTop = () => {
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(0, { duration: 0.9 });
    else window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      className={`back-to-top ${visible ? 'is-visible' : ''}`}
      onClick={toTop}
      aria-label="Volver arriba"
      tabIndex={visible ? 0 : -1}
    >
      <FaArrowUp />
    </button>
  );
};
