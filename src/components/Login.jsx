import React, { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../shared/hooks/useAuth';
import {
  FaUser, FaLock, FaEnvelope, FaPhone, FaIdCard, FaArrowRight,
  FaHeart, FaHandHoldingHeart, FaMapMarkerAlt
} from 'react-icons/fa';
import '../Pages/AuthPage.css';

// Fotografía curada (CDN Unsplash, hotlink estable) — comunidad / voluntariado
const IMG_LOGIN =
  'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=1200&q=80&auto=format&fit=crop';
const IMG_SIGNUP =
  'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=1200&q=80&auto=format&fit=crop';

export const Login = () => {
  const [isSignUp, setIsSignUp] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState('left');
  const navigate = useNavigate();
  const { login, register } = useAuth();
  const formRef = useRef(null);

  const [formData, setFormData] = useState({
    identifier: '', password: '', name: '', surname: '',
    dpi: '', username: '', email: '', phone: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const success = await login(formData.identifier, formData.password);
    if (success) navigate('/home');
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const success = await register(
      formData.name, formData.surname, formData.dpi, formData.username,
      formData.password, formData.email, formData.phone
    );
    if (success) navigate('/home');
  };

  const toggleAuth = (toSignUp) => {
    if (toSignUp === isSignUp) return;
    setDirection(toSignUp ? 'left' : 'right');
    setIsAnimating(true);
    setTimeout(() => {
      setIsSignUp(toSignUp);
      setIsAnimating(false);
    }, 280);
  };

  return (
    <div className="auth">
      {/* ---- Panel del formulario ---- */}
      <section className="auth__panel">
        <div className="auth__form-wrap">
          <button className="auth__brand" onClick={() => navigate('/home')}>
            <span className="auth__brand-mark"><FaHeart /></span>
            <span className="auth__brand-name">Heart<span>Reach</span></span>
          </button>

          <div className={`auth__slide ${isAnimating ? `auth__slide--exit-${direction}` : 'auth__slide--enter'}`}>
            {!isSignUp ? (
              <div className="auth__content" key="login" ref={formRef}>
                <p className="hr-eyebrow auth__kicker">Bienvenido de vuelta</p>
                <h1 className="auth__title">Tu tiempo<br />cambia historias.</h1>
                <p className="auth__lede">Ingresa para encontrar voluntariados de un día cerca de ti.</p>

                <form className="auth__form" onSubmit={handleLogin}>
                  <label className="auth__field">
                    <span className="auth__label">Usuario o correo</span>
                    <span className="auth__input">
                      <FaUser className="auth__input-icon" />
                      <input
                        type="text" name="identifier" placeholder="tu usuario o email"
                        value={formData.identifier} onChange={handleChange} required
                      />
                    </span>
                  </label>

                  <label className="auth__field">
                    <span className="auth__label">Contraseña</span>
                    <span className="auth__input">
                      <FaLock className="auth__input-icon" />
                      <input
                        type="password" name="password" placeholder="••••••••"
                        value={formData.password} onChange={handleChange} required
                      />
                    </span>
                  </label>

                  <button type="submit" className="auth__submit">
                    Iniciar sesión <FaArrowRight />
                  </button>
                </form>

                <p className="auth__switch">
                  ¿No tienes una cuenta? <a onClick={() => toggleAuth(true)}>Regístrate gratis</a>
                </p>
              </div>
            ) : (
              <div className="auth__content" key="register">
                <p className="hr-eyebrow auth__kicker">Únete a la comunidad</p>
                <h1 className="auth__title">Crea tu cuenta.</h1>
                <p className="auth__lede">Empieza a donar tu tiempo a causas que importan.</p>

                <form className="auth__form auth__form--signup" onSubmit={handleRegister}>
                  <div className="auth__row">
                    <label className="auth__field">
                      <span className="auth__label">Nombre</span>
                      <span className="auth__input">
                        <FaUser className="auth__input-icon" />
                        <input type="text" name="name" placeholder="Nombre"
                          value={formData.name} onChange={handleChange} required />
                      </span>
                    </label>
                    <label className="auth__field">
                      <span className="auth__label">Apellido</span>
                      <span className="auth__input">
                        <FaUser className="auth__input-icon" />
                        <input type="text" name="surname" placeholder="Apellido"
                          value={formData.surname} onChange={handleChange} required />
                      </span>
                    </label>
                  </div>

                  <label className="auth__field">
                    <span className="auth__label">Usuario</span>
                    <span className="auth__input">
                      <FaUser className="auth__input-icon" />
                      <input type="text" name="username" placeholder="Usuario"
                        value={formData.username} onChange={handleChange} required />
                    </span>
                  </label>

                  <label className="auth__field">
                    <span className="auth__label">Correo</span>
                    <span className="auth__input">
                      <FaEnvelope className="auth__input-icon" />
                      <input type="email" name="email" placeholder="tu@email.com"
                        value={formData.email} onChange={handleChange} required />
                    </span>
                  </label>

                  <div className="auth__row">
                    <label className="auth__field">
                      <span className="auth__label">DPI</span>
                      <span className="auth__input">
                        <FaIdCard className="auth__input-icon" />
                        <input type="text" name="dpi" placeholder="DPI"
                          value={formData.dpi} onChange={handleChange} required />
                      </span>
                    </label>
                    <label className="auth__field">
                      <span className="auth__label">Teléfono</span>
                      <span className="auth__input">
                        <FaPhone className="auth__input-icon" />
                        <input type="text" name="phone" placeholder="+502 ..."
                          value={formData.phone} onChange={handleChange} required />
                      </span>
                    </label>
                  </div>

                  <label className="auth__field">
                    <span className="auth__label">Contraseña</span>
                    <span className="auth__input">
                      <FaLock className="auth__input-icon" />
                      <input type="password" name="password" placeholder="••••••••"
                        value={formData.password} onChange={handleChange} required />
                    </span>
                  </label>

                  <button type="submit" className="auth__submit">
                    Crear cuenta <FaArrowRight />
                  </button>
                </form>

                <p className="auth__switch">
                  ¿Ya tienes una cuenta? <a onClick={() => toggleAuth(false)}>Inicia sesión</a>
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ---- Panel visual ---- */}
      <aside className="auth__visual">
        <div className="auth__photos">
          <img src={IMG_LOGIN} alt="" className={`auth__photo ${!isSignUp ? 'is-active' : ''}`} loading="eager" />
          <img src={IMG_SIGNUP} alt="" className={`auth__photo ${isSignUp ? 'is-active' : ''}`} loading="eager" />
        </div>
        <div className="auth__scrim" />

        <div className="auth__visual-top">
          <span className="auth__badge"><FaMapMarkerAlt /> Guatemala</span>
        </div>

        <div className="auth__visual-bottom">
          <blockquote className="auth__quote">
            “Dediqué un sábado y terminé encontrando a mi gente. HeartReach hace que ayudar sea fácil.”
            <cite><FaHandHoldingHeart /> María R. · Voluntaria desde 2024</cite>
          </blockquote>
          <div className="auth__stats">
            <div className="auth__stat"><strong>500+</strong><span>voluntarios</span></div>
            <div className="auth__stat"><strong>1.2k</strong><span>proyectos</span></div>
            <div className="auth__stat"><strong>50+</strong><span>organizaciones</span></div>
          </div>
        </div>
      </aside>
    </div>
  );
};
