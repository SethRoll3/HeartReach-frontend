import { useEffect, useRef, useState } from 'react';

/**
 * Revela contenido al entrar en viewport. El contenido es visible por defecto
 * (no se oculta vía clase que pueda fallar en renders headless): solo añade
 * la transición de entrada cuando el observer está disponible y hay motion.
 */
export const Reveal = ({
  as: Tag = 'div',
  children,
  delay = 0,
  y = 18,
  className = '',
  once = true,
  amount = 0.2,
  ...rest
}) => {
  const ref = useRef(null);
  const [armed, setArmed] = useState(false); // se oculta solo si vamos a animar
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || typeof IntersectionObserver === 'undefined') return;
    setArmed(true);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setShown(true);
            if (once) io.unobserve(e.target);
          } else if (!once) {
            setShown(false);
          }
        });
      },
      { threshold: amount, rootMargin: '0px 0px -8% 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [once, amount]);

  const style = armed
    ? {
        opacity: shown ? 1 : 0,
        transform: shown ? 'none' : `translateY(${y}px)`,
        transition: `opacity 0.7s var(--ease-emph) ${delay}ms, transform 0.7s var(--ease-emph) ${delay}ms`,
        willChange: 'opacity, transform',
      }
    : undefined;

  return (
    <Tag ref={ref} className={className} style={style} {...rest}>
      {children}
    </Tag>
  );
};
