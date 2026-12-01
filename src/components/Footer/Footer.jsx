import React from 'react';
import { useNavigate } from 'react-router-dom';
import { FaHeart, FaTwitter, FaLinkedinIn, FaGithub, FaEnvelope, FaMapMarkerAlt, FaPhone } from 'react-icons/fa';
import './Footer.css';

export const Footer = () => {
    const navigate = useNavigate();

    const socialLinks = [
        { icon: <FaTwitter />, href: 'https://twitter.com', label: 'Twitter' },
        { icon: <FaLinkedinIn />, href: 'https://linkedin.com', label: 'LinkedIn' },
        { icon: <FaGithub />, href: 'https://github.com/Gauvago-LosGauchitos/HeartReach-frontend', label: 'GitHub' },
        { icon: <FaEnvelope />, href: 'mailto:heartreach@gmail.com', label: 'Email' },
    ];

    const navLinks = [
        { label: 'Inicio', href: '/home' },
        { label: 'Voluntariados', href: '/VoluntersView' },
        { label: 'Organizaciones', href: '/organizations' },
        { label: 'Quienes Somos', href: '/AboutUs' },
        { label: 'Contacto', href: '/AboutUs' },
    ];

    return (
        <footer className="footer">
            <div className="footer__inner">
                <div className="footer__top">
                    <div className="footer__brand">
                        <div className="footer__logo">
                            <FaHeart className="footer__logo-icon" />
                        </div>
                        <span className="footer__brand-name">HeartReach</span>
                        <p className="footer__brand-desc">
                            Conectamos voluntarios con organizaciones que transforman comunidades.
                            Tu puedes hacer la diferencia.
                        </p>
                    </div>

                    <div className="footer__links-section">
                        <h4 className="footer__heading">Navegacion</h4>
                        <div className="footer__nav-links">
                            {navLinks.map((link, i) => (
                                <a
                                    key={i}
                                    onClick={() => navigate(link.href)}
                                    className="footer__link"
                                >
                                    {link.label}
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="footer__links-section">
                        <h4 className="footer__heading">Contacto</h4>
                        <div className="footer__contact">
                            <p><FaMapMarkerAlt className="footer__contact-icon" /> Guatemala</p>
                            <p><FaPhone className="footer__contact-icon" /> +502 35764538</p>
                            <p><FaEnvelope className="footer__contact-icon" /> heartreach@gmail.com</p>
                        </div>
                    </div>
                </div>

                <div className="footer__divider"></div>

                <div className="footer__bottom">
                    <p className="footer__copyright">
                        &copy; {new Date().getFullYear()} HeartReach. Todos los derechos reservados.
                    </p>

                    <div className="footer__social">
                        {socialLinks.map((link, i) => (
                            <a
                                key={i}
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="footer__social-link"
                                aria-label={link.label}
                            >
                                {link.icon}
                            </a>
                        ))}
                    </div>
                </div>
            </div>

            <div className="footer__bg-text">HEARTREACH</div>
        </footer>
    );
};
