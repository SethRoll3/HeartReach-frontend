import { useNavigate } from 'react-router-dom';
import { NavBar } from '../NavBar/NavBar';
import { Footer } from '../Footer/Footer.jsx';
import { FaArrowLeft, FaHandHoldingHeart } from 'react-icons/fa';
import './NotFound.css';

export const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="nf">
      <NavBar />
      <main className="nf__main">
        <div className="hr-container nf__inner">
          <p className="hr-eyebrow nf__kicker"><FaHandHoldingHeart /> Página no encontrada</p>
          <p className="nf__code" aria-hidden="true">4<span>0</span>4</p>
          <h1 className="nf__title">Esta ruta se perdió de camino</h1>
          <p className="nf__text">
            La página que buscas no existe o cambió de lugar. Pero hay mucho bien
            por hacer — vuelve y encuentra tu próximo voluntariado.
          </p>
          <div className="nf__cta">
            <button className="hr-btn hr-btn--primary" onClick={() => navigate('/home')}>
              <FaArrowLeft /> Volver al inicio
            </button>
            <button className="hr-btn hr-btn--ghost" onClick={() => navigate('/VoluntersView')}>
              Ver voluntariados
            </button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};
