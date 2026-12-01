import React, { useEffect, useState } from 'react';
import { LocationPicker } from '../assets/LocationPicker.jsx';
import { useVolunteer } from '../shared/hooks/useVolunteer.jsx';
import { NavBar } from '../components/NavBar/NavBar.jsx';
import { Footer } from '../components/Footer/Footer.jsx';
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaClock,
  FaImage,
  FaPlus,
  FaUsers,
  FaTag,
  FaAlignLeft
} from 'react-icons/fa';
import './Volunteer.css';

export const VolunteerRegistrationForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    typeOfVolunteering: '',
    location: '',
    date: '',
    timeStart: '',
    timeEnd: '',
    quota: '',
    customType: '',
    organization: '665ab7433e4aaf0a6502238f',
    imageVol: null
  });
  const [showCustomType, setShowCustomType] = useState(false);
  const { volunteerTypes, typesVolunteer, registerVolunteers, loading } = useVolunteer();
  const [tiposVolu, setTiposVolu] = useState([]);

  const TypesVolue = () => setTiposVolu(typesVolunteer);

  useEffect(() => {
    TypesVolue();
  }, [TypesVolue]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleTypeChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, typeOfVolunteering: value }));
    setShowCustomType(value === 'Otro');
  };

  const handleLocationChange = (location) => {
    setFormData((prev) => ({ ...prev, location }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setFormData((prev) => ({ ...prev, imageVol: reader.result }));
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    registerVolunteers(formData);
  };

  return (
    <div className="vol-reg">
      <NavBar />
      <div className="vol-reg__wrapper">
        <div className="vol-reg__card">
          <div className="vol-reg__header">
            <FaPlus className="vol-reg__header-icon" />
            <div>
              <h1>Registrar Voluntariado</h1>
              <p>Registra y ayuda a tu comunidad</p>
            </div>
          </div>

          <form className="vol-reg__form" onSubmit={handleSubmit}>
            <div className="vol-reg__section">
              <h3 className="vol-reg__section-title">
                <FaTag /> Información básica
              </h3>
              <div className="vol-reg__grid">
                <div className="vol-reg__field">
                  <label htmlFor="title">
                    <FaTag /> Título
                  </label>
                  <input
                    id="title"
                    type="text"
                    name="title"
                    placeholder="Título del voluntariado"
                    required
                    value={formData.title}
                    onChange={handleChange}
                  />
                </div>
                <div className="vol-reg__field">
                  <label htmlFor="quota">
                    <FaUsers /> Espacios
                  </label>
                  <input
                    id="quota"
                    type="number"
                    name="quota"
                    placeholder="Número de cupos"
                    required
                    value={formData.quota}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div className="vol-reg__section">
              <h3 className="vol-reg__section-title">
                <FaCalendarAlt /> Fecha y horario
              </h3>
              <div className="vol-reg__grid">
                <div className="vol-reg__field">
                  <label htmlFor="date">
                    <FaCalendarAlt /> Fecha
                  </label>
                  <input
                    id="date"
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                  />
                </div>
                <div className="vol-reg__field">
                  <label htmlFor="timeStart">
                    <FaClock /> Hora de inicio
                  </label>
                  <input
                    id="timeStart"
                    type="text"
                    name="timeStart"
                    placeholder="08:00"
                    required
                    value={formData.timeStart}
                    onChange={handleChange}
                  />
                </div>
                <div className="vol-reg__field">
                  <label htmlFor="timeEnd">
                    <FaClock /> Hora de fin
                  </label>
                  <input
                    id="timeEnd"
                    type="text"
                    name="timeEnd"
                    placeholder="12:00"
                    required
                    value={formData.timeEnd}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div className="vol-reg__section">
              <h3 className="vol-reg__section-title">
                <FaTag /> Tipo de voluntariado
              </h3>
              <div className="vol-reg__grid">
                <div className="vol-reg__field">
                  <label htmlFor="typeOfVolunteering">
                    <FaTag /> Tipo
                  </label>
                  <select
                    id="typeOfVolunteering"
                    name="typeOfVolunteering"
                    required
                    value={formData.typeOfVolunteering}
                    onChange={handleTypeChange}
                  >
                    {!loading && Array.isArray(tiposVolu) && tiposVolu.map((types) => (
                      <option key={types._id} value={types.name}>{types.name}</option>
                    ))}
                    <option value="Otro">Otro</option>
                  </select>
                </div>
                {showCustomType && (
                  <div className="vol-reg__field">
                    <label htmlFor="customType">
                      <FaTag /> Especifique tipo
                    </label>
                    <input
                      id="customType"
                      type="text"
                      name="customType"
                      placeholder="Especifique otro tipo"
                      value={formData.customType}
                      onChange={handleChange}
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="vol-reg__section">
              <h3 className="vol-reg__section-title">
                <FaAlignLeft /> Descripción
              </h3>
              <div className="vol-reg__field vol-reg__field--full">
                <label htmlFor="description">
                  <FaAlignLeft /> Descripción
                </label>
                <textarea
                  id="description"
                  name="description"
                  placeholder="Describe el voluntariado..."
                  required
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                />
              </div>
            </div>

            <div className="vol-reg__section">
              <h3 className="vol-reg__section-title">
                <FaImage /> Imagen
              </h3>
              <label className="vol-reg__upload" htmlFor="file-input">
                <FaImage className="vol-reg__upload-icon" />
                <span>Sube una imagen</span>
                <input
                  type="file"
                  name="imageVol"
                  accept="image/*"
                  id="file-input"
                  onChange={handleImageChange}
                />
              </label>
            </div>

            <div className="vol-reg__section">
              <h3 className="vol-reg__section-title">
                <FaMapMarkerAlt /> Ubicación
              </h3>
              <div className="vol-reg__field vol-reg__field--full">
                <LocationPicker setLocation={handleLocationChange} />
              </div>
            </div>

            <button className="vol-reg__submit" type="submit">
              <FaPlus /> Registrar Voluntariado
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};
