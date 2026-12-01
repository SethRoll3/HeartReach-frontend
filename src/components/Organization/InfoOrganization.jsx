import React, { useEffect, useState } from 'react';
import './InfoOrganization.css';
import { StarRating, StarRatingSee } from './starRating.jsx';
import { useOrganization } from '../../shared/hooks/useOrganization';
import { useParams, useNavigate } from 'react-router-dom';
import { Spinner } from '../../assets/spinner/spinner.jsx';
import { NavBar } from '../NavBar/NavBar.jsx';
import { Footer } from '../Footer/Footer.jsx';
import { registerOrganizationReview, getRevew } from '../../services/api.js';
import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaStar,
  FaCalendarAlt,
  FaUsers,
  FaEdit,
  FaBuilding,
  FaPaperPlane
} from 'react-icons/fa';

export const InfoOrganization = () => {
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const { getOrgsId, selectedOrg, isLoading, fetchVolunteering, volunteering } = useOrganization();
  const [review, setReview] = useState('');
  const [rating, setRating] = useState(0);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [reviews, setReviews] = useState([]);
  const [activeTab, setActiveTab] = useState('info');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      await getOrgsId(id);
      await fetchVolunteering(id);
      await fetchReviews();
      setLoading(false);
    };
    fetchData();
  }, [id]);

  const fetchReviews = async () => {
    try {
      const reviewsData = await getRevew();
      setReviews(reviewsData);
    } catch (err) {
      console.error('Error fetching reviews:', err);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    try {
      const reviewData = {
        review,
        rating,
        organizationR: selectedOrg._id
      };
      const response = await registerOrganizationReview(reviewData);
      setMessage(response.message);
      setError('');
      setReview('');
      setRating(0);
      await fetchReviews();
    } catch (err) {
      setError('Ocurrió un error al registrar la review.');
      setMessage('');
    }
  };

  const handleRatingChange = (newRating) => setRating(newRating);
  const handleEditOrg = () => navigate('/EditOrganization');

  return (
    <div className="info-org">
      {loading ? (
        <Spinner />
      ) : (
        <>
          <NavBar />

          <section className="info-org__hero">
            <div className="info-org__hero-overlay"></div>
            <div className="info-org__hero-content">
              <div className="info-org__hero-badge">
                <FaBuilding /> Organización
              </div>
              <h1 className="info-org__hero-title">{selectedOrg.name}</h1>
              <p className="info-org__hero-desc">{selectedOrg.description}</p>
              <button className="info-org__edit-btn" onClick={handleEditOrg}>
                <FaEdit /> Editar Organización
              </button>
            </div>
          </section>

          <section className="info-org__info-cards">
            <div className="info-org__card">
              <div className="info-org__card-icon">
                <FaBuilding />
              </div>
              <div className="info-org__card-content">
                <h3>Rol</h3>
                <p>{selectedOrg.role}</p>
              </div>
            </div>
            <div className="info-org__card">
              <div className="info-org__card-icon">
                <FaMapMarkerAlt />
              </div>
              <div className="info-org__card-content">
                <h3>Ubicación</h3>
                <p>{selectedOrg.address}</p>
              </div>
            </div>
            <div className="info-org__card">
              <div className="info-org__card-icon">
                <FaPhone />
              </div>
              <div className="info-org__card-content">
                <h3>Teléfono</h3>
                <p>{selectedOrg.phone}</p>
              </div>
            </div>
          </section>

          <section className="info-org__tabs-section">
            <div className="info-org__tabs">
              <button
                className={`info-org__tab ${activeTab === 'info' ? 'info-org__tab--active' : ''}`}
                onClick={() => setActiveTab('info')}
              >
                <FaBuilding /> Información
              </button>
              <button
                className={`info-org__tab ${activeTab === 'volunteering' ? 'info-org__tab--active' : ''}`}
                onClick={() => setActiveTab('volunteering')}
              >
                <FaUsers /> Voluntariados
              </button>
              <button
                className={`info-org__tab ${activeTab === 'reviews' ? 'info-org__tab--active' : ''}`}
                onClick={() => setActiveTab('reviews')}
              >
                <FaStar /> Reviews
              </button>
            </div>

            <div className="info-org__tab-content">
              {activeTab === 'info' && (
                <div className="info-org__info-panel">
                  <div className="info-org__info-row">
                    <div className="info-org__info-item">
                      <FaBuilding className="info-org__info-icon" />
                      <div>
                        <span className="info-org__info-label">Nombre</span>
                        <span className="info-org__info-value">{selectedOrg.name}</span>
                      </div>
                    </div>
                    <div className="info-org__info-item">
                      <FaMapMarkerAlt className="info-org__info-icon" />
                      <div>
                        <span className="info-org__info-label">Dirección</span>
                        <span className="info-org__info-value">{selectedOrg.address}</span>
                      </div>
                    </div>
                    <div className="info-org__info-item">
                      <FaPhone className="info-org__info-icon" />
                      <div>
                        <span className="info-org__info-label">Teléfono</span>
                        <span className="info-org__info-value">{selectedOrg.phone}</span>
                      </div>
                    </div>
                    <div className="info-org__info-item">
                      <FaEnvelope className="info-org__info-icon" />
                      <div>
                        <span className="info-org__info-label">Email</span>
                        <span className="info-org__info-value">{selectedOrg.email || 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'volunteering' && (
                <div className="info-org__vol-grid">
                  {volunteering.length > 0 ? (
                    volunteering.map((vol, index) => (
                      <div key={index} className="info-org__vol-card">
                        <div className="info-org__vol-image">
                          <FaUsers />
                        </div>
                        <div className="info-org__vol-body">
                          <h4 className="info-org__vol-title">{vol.title}</h4>
                          <p className="info-org__vol-desc">{vol.description}</p>
                          <button className="info-org__vol-btn">
                            Ver más <span>→</span>
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="info-org__empty">
                      <FaUsers className="info-org__empty-icon" />
                      <p>No hay voluntariados disponibles.</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'reviews' && (
                <div className="info-org__reviews-panel">
                  <div className="info-org__review-form-card">
                    <h3>
                      <FaStar /> Agregar Review
                    </h3>
                    <form onSubmit={handleSubmitReview}>
                      <textarea
                        className="info-org__review-textarea"
                        value={review}
                        onChange={(e) => setReview(e.target.value)}
                        placeholder="Escribe tu review..."
                        required
                      />
                      <StarRating
                        count={5}
                        size={24}
                        value={rating}
                        activeColor="#e85d42"
                        inactiveColor="#d8d8d8"
                        onChange={handleRatingChange}
                      />
                      <button type="submit" className="info-org__review-submit">
                        <FaPaperPlane /> Enviar Review
                      </button>
                    </form>
                    {message && <p className="info-org__review-msg info-org__review-msg--success">{message}</p>}
                    {error && <p className="info-org__review-msg info-org__review-msg--error">{error}</p>}
                  </div>

                  <div className="info-org__reviews-list">
                    <h3>
                      <FaStar /> Reviews
                    </h3>
                    {reviews.length > 0 ? (
                      reviews.map((rev, index) => (
                        <div key={index} className="info-org__review-card">
                          <div className="info-org__review-header">
                            <div className="info-org__review-avatar">
                              <FaUsers />
                            </div>
                            <div className="info-org__review-meta">
                              <strong>{rev.username}</strong>
                              <span className="info-org__review-org">{rev.organizationName}</span>
                            </div>
                          </div>
                          <p className="info-org__review-text">{rev.review}</p>
                          <div className="info-org__review-rating">
                            <StarRatingSee
                              count={5}
                              size={18}
                              value={rev.rating}
                              activeColor="#FFB300"
                              inactiveColor="var(--text-muted)"
                            />
                          </div>
                        </div>
                      ))
                    ) : (
                      <div className="info-org__empty">
                        <FaStar className="info-org__empty-icon" />
                        <p>No hay reviews aún.</p>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          </section>
        </>
      )}
      <Footer />
    </div>
  );
};
