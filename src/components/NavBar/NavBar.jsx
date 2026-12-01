import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../../assets/img/logo.png';
import toast from 'react-hot-toast';
import userDefault from '../../assets/img/userDefault.png';
import { getUser } from '../../services/api';
import { getLoggedUser } from '../../utils/auth.js';
import { ConfirmDialog } from '../../shared/ui/ConfirmDialog.jsx';
import {
    FaSearch, FaChevronDown, FaUser, FaClipboardCheck, FaCog, FaSignOutAlt,
    FaHome, FaInfoCircle, FaBars, FaTimes, FaBuilding, FaHandHoldingHeart
} from 'react-icons/fa';
import './NavBar.css';

export const NavBar = () => {
    const [dropdownVisible, setDropdownVisible] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [searchFocused, setSearchFocused] = useState(false);
    const [query, setQuery] = useState('');
    const [confirmLogout, setConfirmLogout] = useState(false);
    const navigate = useNavigate();
    const userU = getLoggedUser();
    const dropdownRef = useRef(null);
    const [user, setUser] = useState({
        name: '', surname: '', email: '', phone: '',
        dpi: '', username: '', habilities: '', imageProfile: '',
    });

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 24);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setDropdownVisible(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        // bloquea el scroll del body cuando el menú móvil está abierto
        document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
        return () => { document.body.style.overflow = ''; };
    }, [mobileMenuOpen]);

    const go = (path) => { navigate(path); setMobileMenuOpen(false); setDropdownVisible(false); };
    const handleHome = () => go('/home');
    const handleSolicitudes = () => go('/Solicitudes');
    const handleAdminPanel = () => go('/AdminPanel');
    const handleAbout = () => go('/AboutUs');
    const handleProfileClick = () => go('/userEditProfile');
    const handleVolunteers = () => go('/VoluntersView');
    const handleOrganizations = () => go('/organizations');

    const onSearchSubmit = (e) => {
        e.preventDefault();
        handleVolunteers();
    };

    const logOut = () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('userLogued');
        navigate('/login');
    };
    const askLogout = () => { setConfirmLogout(true); setDropdownVisible(false); setMobileMenuOpen(false); };

    const toggleDropdown = () => setDropdownVisible((v) => !v);
    const toggleMobileMenu = () => setMobileMenuOpen((v) => !v);

    useEffect(() => {
        const fetchUser = async () => {
            setIsLoading(true);
            try {
                const response = await getUser();
                if (response.error) {
                    toast.error(response?.err?.data?.message || 'Error al obtener el usuario');
                } else {
                    setUser(response.data);
                }
            } catch (error) {
                console.error('Error fetching user:', error);
            }
            setIsLoading(false);
        };
        fetchUser();
    }, []);

    const isAdmin = userU && userU.role === 'ADMIN';

    return (
        <nav className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
            <div className="nav__inner">
                <button className="nav__brand" onClick={handleHome} aria-label="HeartReach — Inicio">
                    <span className="nav__logo">
                        <img src={logo} alt="" />
                    </span>
                    <span className="nav__wordmark">Heart<span>Reach</span></span>
                </button>

                <div className="nav__links">
                    <button onClick={handleHome} className="nav__link">Inicio</button>
                    <button onClick={handleVolunteers} className="nav__link">Voluntariados</button>
                    <button onClick={handleOrganizations} className="nav__link">Organizaciones</button>
                    <button onClick={handleAbout} className="nav__link">Quiénes somos</button>
                </div>

                <div className="nav__right">
                    <form
                        className={`nav__search ${searchFocused ? 'is-focused' : ''}`}
                        onSubmit={onSearchSubmit}
                        role="search"
                    >
                        <FaSearch className="nav__search-icon" />
                        <input
                            className="nav__search-input"
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Buscar voluntariados…"
                            onFocus={() => setSearchFocused(true)}
                            onBlur={() => setSearchFocused(false)}
                            aria-label="Buscar voluntariados"
                        />
                    </form>

                    <div className="nav__user-wrap" ref={dropdownRef}>
                        <button className="nav__user" onClick={toggleDropdown} aria-expanded={dropdownVisible}>
                            <span className="nav__avatar">
                                <img src={user.imageProfile || userDefault} alt="" />
                            </span>
                            <span className="nav__user-name">{user.name || 'Mi cuenta'}</span>
                            <FaChevronDown className={`nav__chevron ${dropdownVisible ? 'is-open' : ''}`} />
                        </button>

                        {dropdownVisible && (
                            <div className="nav__menu" role="menu">
                                <div className="nav__menu-head">
                                    <img src={user.imageProfile || userDefault} alt="" className="nav__menu-avatar" />
                                    <div className="nav__menu-id">
                                        <span className="nav__menu-name">{user.name} {user.surname}</span>
                                        <span className="nav__menu-email">{user.email}</span>
                                    </div>
                                </div>
                                <div className="nav__menu-group">
                                    <button onClick={handleProfileClick} className="nav__menu-item" role="menuitem">
                                        <FaUser className="nav__menu-icon" /><span>Mi perfil</span>
                                    </button>
                                    {isAdmin && (
                                        <>
                                            <button onClick={handleSolicitudes} className="nav__menu-item" role="menuitem">
                                                <FaClipboardCheck className="nav__menu-icon" /><span>Solicitudes</span>
                                            </button>
                                            <button onClick={handleAdminPanel} className="nav__menu-item" role="menuitem">
                                                <FaCog className="nav__menu-icon" /><span>Panel de administración</span>
                                            </button>
                                        </>
                                    )}
                                </div>
                                <div className="nav__menu-group nav__menu-group--last">
                                    <button onClick={askLogout} className="nav__menu-item nav__menu-item--danger" role="menuitem">
                                        <FaSignOutAlt className="nav__menu-icon" /><span>Cerrar sesión</span>
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>

                    <button className="nav__hamburger" onClick={toggleMobileMenu} aria-label="Abrir menú">
                        {mobileMenuOpen ? <FaTimes /> : <FaBars />}
                    </button>
                </div>
            </div>

            {/* ---- Menú móvil ---- */}
            <div className={`nav__mobile ${mobileMenuOpen ? 'is-open' : ''}`} aria-hidden={!mobileMenuOpen}>
                <form className="nav__mobile-search" onSubmit={onSearchSubmit} role="search">
                    <FaSearch className="nav__search-icon" />
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Buscar voluntariados…"
                        aria-label="Buscar voluntariados"
                    />
                </form>
                <button onClick={handleHome} className="nav__mobile-link"><FaHome /> Inicio</button>
                <button onClick={handleVolunteers} className="nav__mobile-link"><FaHandHoldingHeart /> Voluntariados</button>
                <button onClick={handleOrganizations} className="nav__mobile-link"><FaBuilding /> Organizaciones</button>
                <button onClick={handleAbout} className="nav__mobile-link"><FaInfoCircle /> Quiénes somos</button>
                <div className="nav__mobile-divider"></div>
                <button onClick={handleProfileClick} className="nav__mobile-link"><FaUser /> Mi perfil</button>
                {isAdmin && (
                    <>
                        <button onClick={handleSolicitudes} className="nav__mobile-link"><FaClipboardCheck /> Solicitudes</button>
                        <button onClick={handleAdminPanel} className="nav__mobile-link"><FaCog /> Panel admin</button>
                    </>
                )}
                <button onClick={askLogout} className="nav__mobile-link nav__mobile-link--danger"><FaSignOutAlt /> Cerrar sesión</button>
            </div>
            <div
                className={`nav__scrim ${mobileMenuOpen ? 'is-open' : ''}`}
                onClick={() => setMobileMenuOpen(false)}
            />

            <ConfirmDialog
                open={confirmLogout}
                title="¿Cerrar sesión?"
                message="Tendrás que iniciar sesión de nuevo para volver a tu cuenta."
                confirmText="Cerrar sesión"
                cancelText="Cancelar"
                tone="brand"
                onConfirm={logOut}
                onCancel={() => setConfirmLogout(false)}
            />
        </nav>
    );
};
