import './AboutUs.css';
import { NavBar } from '../NavBar/NavBar';
import { Footer } from '../Footer/Footer';
import foton from '../../assets/img/imhHeroe.jpg';
import { useNavigate } from 'react-router-dom';
import { Reveal } from '../../shared/motion/Reveal.jsx';
import {
  FaHeart, FaUsers, FaArrowRight, FaMapMarkerAlt, FaClock, FaComments
} from 'react-icons/fa';

const FEATURES = [
  { icon: <FaMapMarkerAlt />, title: 'Ubicación cercana', desc: 'Un mapa que te muestra los voluntariados más cercanos a ti, en tiempo real.' },
  { icon: <FaClock />, title: 'Voluntariados de un día', desc: 'Oportunidades cortas que se ajustan al tiempo que sí tienes disponible.' },
  { icon: <FaUsers />, title: 'Diversidad de causas', desc: 'Educación, salud, ambiente y comunidad: elige la causa que te mueve.' },
  { icon: <FaComments />, title: 'Chat directo', desc: 'Habla directamente con los organizadores, sin intermediarios.' },
];

export const AboutUs = () => {
  const navigate = useNavigate();
  const goVolunteers = () => navigate('/VoluntersView');

  return (
    <div className="about">
      <NavBar />

      {/* ===== Hero ===== */}
      <section className="about__hero">
        <img className="about__hero-img" src={foton} alt="" />
        <div className="about__hero-scrim" />
        <div className="hr-container about__hero-inner">
          <p className="hr-eyebrow about__hero-kicker"><FaHeart /> Nuestra historia</p>
          <h1 className="about__hero-title">Encuentra tu causa.<br />Dona tu tiempo.</h1>
          <p className="about__hero-sub">
            Creemos que ayudar no debería ser complicado. Por eso construimos HeartReach.
          </p>
        </div>
      </section>

      {/* ===== Misión / origen ===== */}
      <section className="about__mission">
        <div className="hr-container about__mission-grid">
          <Reveal className="about__mission-lead">
            <p className="hr-eyebrow">La pregunta que lo empezó todo</p>
            <p className="about__bigq">
              “¿Por qué la gente no hace<br /><span>voluntariados?</span>”
            </p>
          </Reveal>
          <Reveal className="about__mission-body" delay={120}>
            <p>
              Al intentar responder esa pregunta encontramos siempre las mismas barreras:
              <strong> falta de tiempo</strong>, poco interés en los temas disponibles, o el clásico
              <strong> “no puedo ir muy lejos”</strong>.
            </p>
            <p>
              Así nació HeartReach: una app que derriba esas barreras con un mapa que muestra los
              voluntariados más cercanos, oportunidades de un solo día, variedad de causas y un canal
              de comunicación directo con quienes organizan. Ayudar, por fin, al alcance de tu mano.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ===== Diferenciadores (bento) ===== */}
      <section className="about__why">
        <div className="hr-container">
          <Reveal className="about__why-head">
            <h2 className="about__why-title">¿Por qué HeartReach?</h2>
            <p className="about__why-sub">Cuatro decisiones de diseño que cambian cómo se hace voluntariado.</p>
          </Reveal>
          <div className="about__why-grid">
            {FEATURES.map((f, i) => (
              <Reveal as="article" className={`about__feat about__feat--${i + 1}`} key={f.title} delay={i * 80}>
                <span className="about__feat-icon">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
                <span className="about__feat-index">{String(i + 1).padStart(2, '0')}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="about__cta">
        <div className="hr-container">
          <Reveal className="about__cta-inner">
            <h2>¿List@ para hacer la diferencia?</h2>
            <p>Explora los voluntariados disponibles y encuentra el tuyo hoy.</p>
            <button className="hr-btn hr-btn--accent" onClick={goVolunteers}>
              Ver voluntariados <FaArrowRight />
            </button>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
};
