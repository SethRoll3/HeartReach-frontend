import './Skeleton.css';

/**
 * Bloque skeleton con shimmer. Respeta prefers-reduced-motion vía CSS.
 * variant: 'block' | 'text' | 'circle' | 'pill'
 */
export const Skeleton = ({ variant = 'block', w, h, radius, className = '', style = {} }) => {
  const s = { ...style };
  if (w) s.width = typeof w === 'number' ? `${w}px` : w;
  if (h) s.height = typeof h === 'number' ? `${h}px` : h;
  if (radius) s.borderRadius = typeof radius === 'number' ? `${radius}px` : radius;
  return <span className={`sk sk--${variant} ${className}`} style={s} aria-hidden="true" />;
};

/* ---- Tarjeta tipo ocard/vcard (listados) ---- */
export const SkeletonCard = () => (
  <div className="sk-card" aria-hidden="true">
    <Skeleton variant="block" className="sk-card__media" />
    <div className="sk-card__body">
      <Skeleton variant="text" w="70%" h={18} />
      <Skeleton variant="text" w="100%" h={12} />
      <Skeleton variant="text" w="85%" h={12} />
      <Skeleton variant="text" w="40%" h={14} style={{ marginTop: 8 }} />
    </div>
  </div>
);

export const SkeletonCardGrid = ({ count = 6 }) => (
  <div className="sk-grid">
    {Array.from({ length: count }).map((_, i) => <SkeletonCard key={i} />)}
  </div>
);

/* ---- Fila de usuario (AdminPanel) ---- */
export const SkeletonUserRow = () => (
  <div className="sk-user" aria-hidden="true">
    <Skeleton variant="circle" w={56} h={56} />
    <div className="sk-user__info">
      <Skeleton variant="text" w="45%" h={18} />
      <Skeleton variant="text" w="80%" h={12} />
      <Skeleton variant="text" w="65%" h={12} />
    </div>
  </div>
);

/* ---- Contacto de chat ---- */
export const SkeletonContact = () => (
  <div className="sk-contact" aria-hidden="true">
    <Skeleton variant="circle" w={46} h={46} />
    <div className="sk-contact__info">
      <Skeleton variant="text" w="60%" h={14} />
      <Skeleton variant="text" w="40%" h={10} />
    </div>
  </div>
);
