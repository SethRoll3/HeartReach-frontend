import { useEffect, useState } from 'react';
import '../components/Organization/OrganizationView.css';
import ImgDefault from '../assets/img/imhHeroe.jpg';
import { useNavigate } from 'react-router-dom';
import { useVolunteer } from '../shared/hooks/useVolunteer.jsx';
import { NavBar } from '../components/NavBar/NavBar.jsx';
import { Footer } from '../components/Footer/Footer.jsx';
import { SkeletonCardGrid } from '../shared/ui/Skeleton.jsx';
import { Img } from '../shared/ui/Img.jsx';
import { FaHandHoldingHeart, FaRegClock, FaArrowRight, FaHeart } from 'react-icons/fa';

export const VoluntersView = () => {
  const [loading, setLoading] = useState(true);
  const { volunteers, isLoading } = useVolunteer();
  const navigate = useNavigate();

  const goInfo = (id) => navigate(`/infoVoluntering/${id}`);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 650);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="org-view">
      <NavBar />

      <header className="org-view__hero">
        <div className="org-view__hero-bg" aria-hidden="true" />
        <div className="hr-container org-view__hero-content">
          <p className="hr-eyebrow"><FaHandHoldingHeart /> Voluntariados</p>
          <h1 className="org-view__title">Escoge tu próximo voluntariado</h1>
          <p className="org-view__subtitle">
            Oportunidades de un día para donar tu tiempo a causas que importan.
          </p>
        </div>
      </header>

      <div className="hr-container">
        {loading ? (
          <SkeletonCardGrid count={6} />
        ) : (
        <>
        <div className="org-view__grid">
          {!isLoading && volunteers.map((v, index) => (
            <article key={v._id || index} className="ocard" onClick={() => goInfo(v._id)}>
              <div className="ocard__media">
                <Img src={v?.imageVol || ImgDefault} alt={v?.title || 'Voluntariado'} />
                <span className="ocard__chip"><FaHeart /> Voluntariado</span>
              </div>
              <div className="ocard__body">
                <h3 className="ocard__name">{v?.title || 'Título no disponible'}</h3>
                <p className="ocard__desc">{v?.description || 'Descripción no disponible'}</p>
                <div className="ocard__meta">
                  <span><FaRegClock /> {v?.timeStart || '—'} – {v?.timeEnd || '—'}</span>
                </div>
                <span className="ocard__btn">Ver detalles <FaArrowRight /></span>
              </div>
            </article>
          ))}
        </div>

        {!isLoading && volunteers.length === 0 && (
          <div className="org-view__empty">
            <FaRegClock className="org-view__empty-icon" />
            <h3>Aún no hay voluntariados</h3>
            <p>Vuelve pronto: nuevas oportunidades se publican constantemente.</p>
          </div>
        )}
        </>
        )}
      </div>

      <Footer />
    </div>
  );
};
