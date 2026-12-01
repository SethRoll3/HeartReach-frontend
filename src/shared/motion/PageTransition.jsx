import { motion, useReducedMotion } from 'framer-motion';

/**
 * Envuelve el contenido de cada ruta con una entrada cohesiva (fade + leve subida).
 * Respeta prefers-reduced-motion (sin movimiento).
 */
export const PageTransition = ({ children }) => {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
};
