import React, { useState, useEffect } from 'react';
import './SoliOrganization.css';
import { NavBar } from '../NavBar/NavBar.jsx';
import { Footer } from '../Footer/Footer';
import useSoliOrganization from '../../shared/hooks/useSoliOrganization.jsx';
import { Spinner } from '../../assets/spinner/spinner';
import { useNavigate } from 'react-router-dom';
import { FaCheckCircle, FaBuilding, FaInfoCircle, FaMapMarkerAlt, FaPhone, FaImage, FaArrowRight, FaHome } from 'react-icons/fa';

export const SoliOrganization = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);

    const {
        formData,
        errors,
        isSubmitting,
        submitSuccess,
        handleSubmit,
        handleChange,
        handleImagesChange
    } = useSoliOrganization();

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 600);
        return () => clearTimeout(timer);
    }, []);

    const handleHome = () => navigate('/home');

    const fields = [
        { name: 'organizationName', icon: <FaBuilding />, placeholder: 'Nombre de la organización', type: 'text' },
        { name: 'description', icon: <FaInfoCircle />, placeholder: 'Descripción', type: 'text' },
        { name: 'address', icon: <FaMapMarkerAlt />, placeholder: 'Dirección', type: 'text' },
        { name: 'phone', icon: <FaPhone />, placeholder: 'Teléfono', type: 'text' },
    ];

    return (
        <div className="soli-org">
            {loading ? (
                <Spinner />
            ) : (
                <>
                    <NavBar />
                    <div className="soli-org__wrapper">
                        <div className="soli-org__card">
                            {submitSuccess ? (
                                <div className="soli-org__success">
                                    <div className="soli-org__success-icon">
                                        <FaCheckCircle />
                                    </div>
                                    <h2>¡Solicitud Enviada!</h2>
                                    <p>Tu solicitud fue registrada con éxito. Será revisada por un administrador.</p>
                                    <button className="soli-org__home-btn" onClick={handleHome}>
                                        <FaHome /> Regresar al Home
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <div className="soli-org__header">
                                        <FaBuilding className="soli-org__header-icon" />
                                        <div>
                                            <h1>Registra Tu Organización</h1>
                                            <p>Completa los datos para solicitar tu registro</p>
                                        </div>
                                    </div>

                                    <div className="soli-org__progress">
                                        <div className="soli-org__progress-step soli-org__progress-step--active">
                                            <span>1</span> Datos básicos
                                        </div>
                                        <div className="soli-org__progress-step soli-org__progress-step--active">
                                            <span>2</span> Contacto
                                        </div>
                                        <div className="soli-org__progress-step">
                                            <span>3</span> Imagen
                                        </div>
                                    </div>

                                    <form className="soli-org__form" onSubmit={handleSubmit} encType="multipart/form-data">
                                        {fields.map((field) => (
                                            <div key={field.name} className="soli-org__field">
                                                <label htmlFor={field.name}>
                                                    {field.icon} {field.placeholder}
                                                </label>
                                                <input
                                                    type={field.type}
                                                    id={field.name}
                                                    name={field.name}
                                                    placeholder={field.placeholder}
                                                    value={formData[field.name]}
                                                    onChange={handleChange}
                                                />
                                                {errors[field.name] && (
                                                    <span className="soli-org__error">{errors[field.name]}</span>
                                                )}
                                            </div>
                                        ))}

                                        <div className="soli-org__field">
                                            <label htmlFor="file">
                                                <FaImage /> Imagen de la organización
                                            </label>
                                            <label className="soli-org__upload" htmlFor="file-input">
                                                <FaImage className="soli-org__upload-icon" />
                                                <span>Click to upload image</span>
                                                <input
                                                    type="file"
                                                    id="file-input"
                                                    name="file"
                                                    accept="image/*"
                                                    onChange={handleImagesChange}
                                                />
                                            </label>
                                        </div>

                                        {errors.apiError && (
                                            <span className="soli-org__error">{errors.apiError}</span>
                                        )}

                                        <button
                                            type="submit"
                                            className="soli-org__submit"
                                            disabled={isSubmitting}
                                        >
                                            {isSubmitting ? (
                                                'Registrando...'
                                            ) : (
                                                <>
                                                    Registrar <FaArrowRight />
                                                </>
                                            )}
                                        </button>
                                    </form>
                                </>
                            )}
                        </div>
                    </div>
                    <Footer />
                </>
            )}
        </div>
    );
};
