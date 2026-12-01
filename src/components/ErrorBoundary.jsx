import React from 'react';
import { FaExclamationTriangle, FaRedo } from 'react-icons/fa';

/**
 * Captura errores de render para no mostrar pantalla en blanco.
 * Fallback branded con opción de recargar.
 */
export class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error('ErrorBoundary:', error, info);
  }

  handleReload = () => {
    this.setState({ hasError: false });
    window.location.assign('/home');
  };

  render() {
    if (!this.state.hasError) return this.props.children;
    return (
      <div className="eb">
        <div className="eb__panel">
          <span className="eb__icon"><FaExclamationTriangle /></span>
          <h1 className="eb__title">Algo se salió de su curso</h1>
          <p className="eb__text">
            Tuvimos un problema inesperado al mostrar esta página. Puedes recargar
            e intentar de nuevo — tu información está a salvo.
          </p>
          <button className="eb__btn" onClick={this.handleReload}>
            <FaRedo /> Recargar
          </button>
        </div>
        <style>{`
          .eb { min-height: 100dvh; display: grid; place-items: center; padding: 1.5rem;
            background: radial-gradient(70% 60% at 50% 0%, var(--brand-tint, #eef6f2) 0%, transparent 60%), var(--bg, #fafafa); }
          .eb__panel { text-align: center; max-width: 460px; background: var(--surface, #fff);
            border: 1px solid var(--border, #e6e6e6); border-radius: var(--r-lg, 16px);
            box-shadow: var(--sh-lg, 0 12px 32px rgba(0,0,0,.1)); padding: clamp(2rem, 5vw, 3rem); }
          .eb__icon { display: grid; place-items: center; width: 64px; height: 64px; margin: 0 auto 1.25rem;
            border-radius: 50%; background: var(--danger-tint, #fdecec); color: var(--danger, #c0392b); font-size: 1.6rem; }
          .eb__title { font-family: var(--font-display, sans-serif); font-size: 1.6rem; letter-spacing: -0.02em; margin-bottom: 0.6rem; color: var(--text, #1a1a1a); }
          .eb__text { color: var(--text-soft, #555); line-height: 1.55; margin-bottom: 1.75rem; }
          .eb__btn { display: inline-flex; align-items: center; gap: 0.55rem; padding: 0.85rem 1.6rem;
            background: var(--brand, #1f4d3f); color: #fff; font-weight: 600; border: none; border-radius: 999px; cursor: pointer; }
        `}</style>
      </div>
    );
  }
}
