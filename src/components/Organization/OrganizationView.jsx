import { useEffect, useState } from 'react';
import './OrganizationView.css';
import ImgDefault from '../../assets/img/logo.png';
import volDefault from '../../assets/img/imgAuth.png';
import { useNavigate } from 'react-router-dom';
import { useOrganization } from '../../shared/hooks/useOrganization.jsx';
import { NavBar } from '../NavBar/NavBar';
import { SkeletonCardGrid } from '../../shared/ui/Skeleton.jsx';
import { Img } from '../../shared/ui/Img.jsx';
import { Footer } from '../Footer/Footer.jsx';
import { FaBuilding, FaMapMarkerAlt, FaPhone, FaArrowRight } from 'react-icons/fa';

export const OrganizationView = () => {
  const [loading, setLoading] = useState(true);
  const { org, isLoading } = useOrganization();
  const navigate = useNavigate();

  const handlerInfoOrg = (id) => {
    navigate(`/infoOrganization/${id}`);
  };

  let organizations = [];
  if (org && org.organizations) {
    organizations = Array.isArray(org.organizations) ? org.organizations : [org.organizations];
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
        <div className="org-view">
          <NavBar />

          <header className="org-view__hero">
            <div className="org-view__hero-bg" aria-hidden="true"></div>
            <div className="hr-container org-view__hero-content">
              <p className="hr-eyebrow"><FaBuilding /> Organizaciones</p>
              <h1 className="org-view__title">Conoce a quienes mueven el cambio</h1>
              <p className="org-view__subtitle">Explora las organizaciones que están transformando comunidades en Guatemala.</p>
            </div>
          </header>

          <div className="hr-container">
            {loading ? (
              <SkeletonCardGrid count={6} />
            ) : (
            <>
            <div className="org-view__grid">
              {!isLoading && organizations.map((orgItem, index) => (
                <article key={index} className="ocard" onClick={() => handlerInfoOrg(orgItem._id)}>
                  <div className="ocard__media">
                    <Img
                      src={orgItem?.images && orgItem.images.length > 0 ? orgItem.images : volDefault}
                      alt={orgItem?.name || 'Organización'}
                    />
                    <span className="ocard__chip"><FaBuilding /> Organización</span>
                  </div>
                  <div className="ocard__body">
                    <h3 className="ocard__name">{orgItem?.name || 'Nombre no disponible'}</h3>
                    <div className="ocard__meta">
                      <span><FaMapMarkerAlt /> {orgItem?.address || 'Dirección no disponible'}</span>
                      <span><FaPhone /> {orgItem?.phone || 'Teléfono no disponible'}</span>
                    </div>
                    <span className="ocard__btn">Ver detalles <FaArrowRight /></span>
                  </div>
                </article>
              ))}
            </div>

            {organizations.length === 0 && (
              <div className="org-view__empty">
                <FaBuilding className="org-view__empty-icon" />
                <h3>No hay organizaciones disponibles</h3>
                <p>En este momento no hay organizaciones registradas.</p>
              </div>
            )}
            </>
            )}
          </div>

          <Footer />
        </div>
  );
};
