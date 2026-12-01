import React, { useState } from 'react';
import './Solicitudes.css';
import { SkeletonCardGrid } from '../../shared/ui/Skeleton.jsx';
import { ConfirmDialog } from '../../shared/ui/ConfirmDialog.jsx';
import { NavBar } from '../NavBar/NavBar';
import { Footer } from '../Footer/Footer';
import { useSoli } from '../../shared/hooks/useSoli';
import defaultImage from '../../assets/img/default.png';
import {
  FaCheck,
  FaTimes,
  FaBuilding,
  FaUser,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaClipboardCheck
} from 'react-icons/fa';

export const Solicitudes = () => {
  const { solicitudes, loading, error, aceptarSolicitud, denegarSolicitud } = useSoli();
  const [denyTarget, setDenyTarget] = useState(null);

  const confirmDeny = () => {
    if (denyTarget) denegarSolicitud(denyTarget);
    setDenyTarget(null);
  };

  return (
    <div className="soli">
        <div className="soli__body">
          <NavBar />
          <div className="soli__container">
            <div className="soli__header">
              <div className="soli__header-text">
                <FaClipboardCheck className="soli__header-icon" />
                <div>
                  <h1>Solicitudes</h1>
                  <p>Gestiona las solicitudes pendientes de revisión</p>
                </div>
              </div>
              {solicitudes.length > 0 && (
                <span className="soli__pending-badge">
                  {solicitudes.length} pendiente{solicitudes.length !== 1 && 's'}
                </span>
              )}
            </div>

            {loading ? (
              <SkeletonCardGrid count={4} />
            ) : solicitudes.length === 0 ? (
              <div className="soli__empty">
                <div className="soli__empty-icon">
                  <FaClipboardCheck />
                </div>
                <h2>No hay solicitudes pendientes</h2>
                <p>¡Todo está al día!</p>
              </div>
            ) : (
              <div className="soli__grid">
                {solicitudes.map((solicitud) => {
                  const imageSrc =
                    solicitud.images && solicitud.images.length > 0
                      ? solicitud.images[0]
                      : defaultImage;

                  return (
                    <div className="soli__card" key={solicitud.name}>
                      <div className="soli__card-image">
                        <img src={imageSrc} alt={solicitud.name} />
                      </div>
                      <div className="soli__card-body">
                        <h3 className="soli__card-title">{solicitud.name}</h3>
                        <div className="soli__card-details">
                          <span>
                            <FaUser /> {solicitud.owner?.name}
                          </span>
                          <span>
                            <FaPhone /> {solicitud.phone}
                          </span>
                          <span>
                            <FaMapMarkerAlt /> {solicitud.address}
                          </span>
                        </div>
                        <p className="soli__card-desc">{solicitud.description}</p>
                        <div className="soli__card-actions">
                          <button
                            className="soli__btn soli__btn--accept"
                            onClick={() =>
                              aceptarSolicitud(solicitud.name).then((response) => {
                                if (response) console.log('Solicitud aceptada', response);
                              }).catch((err) => console.error('Error al aceptar', err))
                            }
                          >
                            <FaCheck /> Aceptar
                          </button>
                          <button
                            className="soli__btn soli__btn--deny"
                            onClick={() => setDenyTarget(solicitud.name)}
                          >
                            <FaTimes /> Denegar
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          <Footer />
        </div>
      <ConfirmDialog
        open={!!denyTarget}
        title="¿Denegar solicitud?"
        message={denyTarget ? `Se rechazará la solicitud de "${denyTarget}". Esta acción no se puede deshacer.` : ''}
        confirmText="Denegar"
        cancelText="Cancelar"
        tone="danger"
        onConfirm={confirmDeny}
        onCancel={() => setDenyTarget(null)}
      />
    </div>
  );
};
