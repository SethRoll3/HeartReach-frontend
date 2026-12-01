import { NavBar } from '../components/NavBar/NavBar.jsx';
import { Footer } from '../components/Footer/Footer.jsx';
import { MapVolu } from '../assets/MapVolu.jsx';
import { useVolunteer } from '../shared/hooks/useVolunteer.jsx';
import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Spinner } from '../assets/spinner/spinner.jsx';
import { ConfirmDialog } from '../shared/ui/ConfirmDialog.jsx';
import { reverseGeocode } from '../services/api.js';
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
  FaUsers,
  FaCheckCircle,
  FaTimes,
  FaSignOutAlt,
  FaArrowRight
} from 'react-icons/fa';
import './InfoVoluntering.css';

export const InfoVoluntering = () => {
  const { selectedVolu, getVolunteer, assignToAVolunteer, isOnA, voluAs, leaveAVolunteer } = useVolunteer();
  const [loading, setLoading] = useState(true);
  const [address, setAddress] = useState('');
  const [confirmLeave, setConfirmLeave] = useState(false);
  const { id } = useParams();

  useEffect(() => {
    isOnA(id);
    const fetchData = async () => {
      await getVolunteer(id);
    };
    fetchData();
  }, [id]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (selectedVolu?.volunteer?.location) {
      const { lat, lng } = selectedVolu.volunteer.location;
      reverseGeocode(lat, lng).then(setAddress);
    }
  }, [selectedVolu?.volunteer?.location]);

  const handleAssign = async () => await assignToAVolunteer(id);
  const handleLeave = async () => { await leaveAVolunteer(id); setConfirmLeave(false); };

  return (
    <div className="vol-info">
      {loading ? (
        <Spinner />
      ) : (
        <>
          <NavBar />
          <div className="vol-info__layout">
            <div className="vol-info__panel">
              {!selectedVolu.volunteer?.timeEnd ? (
                <div className="vol-info__loading-state">
                  <div className="vol-info__spinner-ring"></div>
                  <h2>Cargando Datos</h2>
                  <p>Por favor espera un momento...</p>
                </div>
              ) : (
                <>
                  <div className="vol-info__header">
                    <div className="vol-info__status-badge vol-info__status-badge--active">
                      <FaCheckCircle /> Activo
                    </div>
                    <h1 className="vol-info__title">{selectedVolu.volunteer?.title}</h1>
                    <p className="vol-info__description">{selectedVolu.volunteer?.description}</p>
                  </div>

                  <div className="vol-info__details">
                    <div className="vol-info__detail-card">
                      <div className="vol-info__detail-icon">
                        <FaCalendarAlt />
                      </div>
                      <div className="vol-info__detail-content">
                        <span className="vol-info__detail-label">Fecha</span>
                        <span className="vol-info__detail-value">{selectedVolu.volunteer?.date || 'N/A'}</span>
                      </div>
                    </div>

                    <div className="vol-info__detail-card">
                      <div className="vol-info__detail-icon">
                        <FaClock />
                      </div>
                      <div className="vol-info__detail-content">
                        <span className="vol-info__detail-label">Horario</span>
                        <span className="vol-info__detail-value">
                          {selectedVolu.volunteer?.timeStart} - {selectedVolu.volunteer?.timeEnd}
                        </span>
                      </div>
                    </div>

                    <div className="vol-info__detail-card">
                      <div className="vol-info__detail-icon">
                        <FaUsers />
                      </div>
                      <div className="vol-info__detail-content">
                        <span className="vol-info__detail-label">Cupos</span>
                        <span className="vol-info__detail-value">{selectedVolu.volunteer?.quota || 'N/A'}</span>
                      </div>
                    </div>

                    {address && (
                      <div className="vol-info__detail-card">
                        <div className="vol-info__detail-icon">
                          <FaMapMarkerAlt />
                        </div>
                        <div className="vol-info__detail-content">
                          <span className="vol-info__detail-label">Ubicación</span>
                          <span className="vol-info__detail-value">{address}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="vol-info__action">
                    {voluAs === false ? (
                      <button className="vol-info__assign-btn" onClick={handleAssign}>
                        <span>Asignarme</span>
                        <FaArrowRight className="vol-info__assign-icon" />
                      </button>
                    ) : (
                      <button className="vol-info__leave-btn" onClick={() => setConfirmLeave(true)}>
                        <FaSignOutAlt />
                        <span>Darme de baja</span>
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>

            <div className="vol-info__map">
              <MapVolu />
            </div>
          </div>
          <Footer />
          <ConfirmDialog
            open={confirmLeave}
            title="¿Darte de baja?"
            message="Dejarás este voluntariado y liberarás tu cupo para alguien más."
            confirmText="Sí, darme de baja"
            cancelText="Cancelar"
            tone="danger"
            onConfirm={handleLeave}
            onCancel={() => setConfirmLeave(false)}
          />
        </>
      )}
    </div>
  );
};
