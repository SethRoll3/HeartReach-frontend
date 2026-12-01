import { useEffect, useState } from 'react';
import { getLenis } from './SmoothScroll.jsx';
import './ScrollProgress.css';

/** Barra de progreso de scroll (coral) fija arriba. */
export const ScrollProgress = () => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const compute = (scroll) => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, scroll / max)) : 0);
    };
    const lenis = getLenis();
    if (lenis) {
      const onScroll = ({ scroll }) => compute(scroll);
      lenis.on('scroll', onScroll);
      return () => lenis.off('scroll', onScroll);
    }
    const onWin = () => compute(window.scrollY);
    window.addEventListener('scroll', onWin, { passive: true });
    onWin();
    return () => window.removeEventListener('scroll', onWin);
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <div className="scroll-progress__bar" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
};
