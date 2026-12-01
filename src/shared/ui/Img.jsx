import { useState, useRef, useEffect } from 'react';
import './Img.css';

/**
 * Imagen con blur-up: muestra un fondo tenue + desenfoque hasta que carga,
 * luego hace fade-in. Evita CLS si se pasa aspectRatio. loading lazy + async decode.
 */
export const Img = ({ src, alt = '', className = '', aspectRatio, eager = false, ...rest }) => {
  const [loaded, setLoaded] = useState(false);
  const ref = useRef(null);

  // Si la imagen ya está en caché, marcarla como cargada de inmediato.
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setLoaded(true);
  }, [src]);

  const style = aspectRatio ? { aspectRatio } : undefined;

  return (
    <span className={`hr-img ${loaded ? 'is-loaded' : ''} ${className}`} style={style}>
      <img
        ref={ref}
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        {...rest}
      />
    </span>
  );
};
