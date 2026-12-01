import React, { useEffect, useState, useRef } from 'react';
import './HomePage.css';
import imgVoluDefault from '../../assets/img/imhHeroe.jpg';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, FreeMode, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import Carrusel1 from '../../assets/img/carrusel1.jpg';
import Carrusel2 from '../../assets/img/carrusel2.jpg';
import Carrusel3 from '../../assets/img/carrusel3.jpg';
import Carrusel4 from '../../assets/img/carrusel4.jpg';
import Carrusel5 from '../../assets/img/carrusel5.jpg';
import Carrusel6 from '../../assets/img/carrusel6.jpg';
import Carrusel7 from '../../assets/img/carrusel7.jpg';
import { NavBar } from '../NavBar/NavBar';
import { Footer } from '../Footer/Footer';
import { MapComponent } from '../../assets/mapContent';
import { Spinner } from '../../assets/spinner/spinner';
import { Reveal } from '../../shared/motion/Reveal.jsx';
import { MagneticButton } from '../../shared/motion/MagneticButton.jsx';
import { Img } from '../../shared/ui/Img.jsx';
import { SkeletonCard } from '../../shared/ui/Skeleton.jsx';
import { useVolunteer } from '../../shared/hooks/useVolunteer.jsx';
import { useNavigate } from 'react-router-dom';
import {
    FaArrowRight, FaShieldAlt, FaBookMedical, FaHeartbeat, FaUsers,
    FaCalendarAlt, FaQuoteLeft, FaPlus, FaMapMarkerAlt, FaHandHoldingHeart, FaRegClock
} from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const HERO_IMAGES = {
    a: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=700&q=80&auto=format&fit=crop',
    b: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=600&q=80&auto=format&fit=crop',
    c: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?w=600&q=80&auto=format&fit=crop',
};

const CATEGORIES = [
    { icon: <FaShieldAlt />, title: 'Protección', text: 'Defensa animal y ambiental para un planeta más justo.', img: 'https://images.unsplash.com/photo-1497674663405-c5ef6f9e1d44?w=600&q=80&auto=format&fit=crop' },
    { icon: <FaBookMedical />, title: 'Educación', text: 'Oportunidades de aprendizaje para cada comunidad.', img: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=600&q=80&auto=format&fit=crop' },
    { icon: <FaHeartbeat />, title: 'Salud', text: 'Acceso a servicios para quienes más lo necesitan.', img: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?w=600&q=80&auto=format&fit=crop' },
    { icon: <FaUsers />, title: 'Comunidad', text: 'Fortalecemos el tejido social y el desarrollo local.', img: 'https://images.unsplash.com/photo-1593113598332-cd288d649433?w=600&q=80&auto=format&fit=crop' },
];

const TESTIMONIALS = [
    { text: 'Fue una experiencia increíble. Ayudé a mi comunidad y conocí a personas que hoy son mi gente.', name: 'María García', role: 'Voluntaria' },
    { text: 'El voluntariado me hizo crecer y entender mejor las necesidades de los demás.', name: 'Carlos López', role: 'Voluntario' },
    { text: 'Lo recomiendo totalmente. Es gratificante, fácil de empezar y muy enriquecedor.', name: 'Ana Martínez', role: 'Voluntaria' },
];

const HOWTO = [
    { icon: <FaMapMarkerAlt />, title: 'Encuéntralo en el mapa', text: 'Activa tu ubicación y descubre voluntariados reales cerca de ti, ordenados por cercanía.' },
    { icon: <FaHandHoldingHeart />, title: 'Únete con un clic', text: 'Revisa fecha, cupo y lugar. Si te late, te asignas al instante — sin trámites largos.' },
    { icon: <FaCalendarAlt />, title: 'Ayuda un día', text: 'Te presentas, donas tu tiempo y vuelves a casa habiendo dejado huella. Así de simple.' },
];

const MARQUEE = [Carrusel1, Carrusel2, Carrusel3, Carrusel4, Carrusel5, Carrusel6, Carrusel7];

export const HomePage = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const { volunteers, isLoading } = useVolunteer();
    const rootRef = useRef(null);
    const howtoRef = useRef(null);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 600);
        return () => clearTimeout(timer);
    }, []);

    // ---- Motion: parallax del hero + count-up de impacto ----
    useEffect(() => {
        if (loading) return;
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) return;

        const ctx = gsap.context(() => {
            // Parallax de las fotos del hero al hacer scroll
            gsap.utils.toArray('[data-parallax]').forEach((el) => {
                const speed = parseFloat(el.getAttribute('data-parallax'));
                gsap.to(el, {
                    yPercent: speed,
                    ease: 'none',
                    scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
                });
            });

            // "Cómo funciona": pin de la sección + cross-fade entre paneles
            const panels = gsap.utils.toArray('.howto__panel');
            if (panels.length && howtoRef.current) {
                gsap.set(panels, { autoAlpha: 0, y: 30 });
                gsap.set(panels[0], { autoAlpha: 1, y: 0 });
                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: howtoRef.current,
                        start: 'top top',
                        end: () => `+=${panels.length * 60}%`,
                        pin: true,
                        scrub: 0.6,
                    },
                });
                panels.forEach((p, i) => {
                    if (i === 0) return;
                    tl.to(panels[i - 1], { autoAlpha: 0, y: -30, duration: 0.4 }, '+=0.3')
                      .to(p, { autoAlpha: 1, y: 0, duration: 0.4 }, '<');
                });
            }

            // Count-up de las cifras de impacto
            gsap.utils.toArray('.impact__num').forEach((el) => {
                const end = parseFloat(el.getAttribute('data-count'));
                const suffix = el.getAttribute('data-suffix') || '';
                const obj = { v: 0 };
                gsap.to(obj, {
                    v: end,
                    duration: 1.6,
                    ease: 'power2.out',
                    scrollTrigger: { trigger: el, start: 'top 85%', once: true },
                    onUpdate: () => {
                        el.textContent = Math.round(obj.v).toLocaleString('es') + suffix;
                    },
                });
            });
        }, rootRef);

        return () => ctx.revert();
    }, [loading]);

    // Parallax suave del hero con el mouse
    const onHeroMouse = (e) => {
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        if (reduce) return;
        const r = e.currentTarget.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        e.currentTarget.querySelectorAll('[data-tilt]').forEach((el) => {
            const d = parseFloat(el.getAttribute('data-tilt'));
            el.style.transform = `translate3d(${x * d}px, ${y * d}px, 0)`;
        });
    };

    const upcoming = [...volunteers]
        .sort((a, b) => new Date(a.date) - new Date(b.date))
        .slice(0, 8);

    const goVolunteers = () => navigate('/VoluntersView');
    const goOrganizations = () => navigate('/organizations');
    const goSoli = () => navigate('/SoliOrganization');
    const goVolu = (id) => navigate(`/infoVoluntering/${id}`);

    if (loading) return <Spinner />;

    return (
        <div className="home" ref={rootRef}>
            <NavBar />

            {/* ===== HERO ===== */}
            <section className="hero" onMouseMove={onHeroMouse}>
                <div className="hero__inner hr-container hr-container--wide">
                    <div className="hero__copy">
                        <p className="hr-eyebrow hero__eyebrow"><FaMapMarkerAlt /> Voluntariado en Guatemala</p>
                        <h1 className="hero__title">
                            Dona un día.<br />
                            <span className="hero__title-accent">Cambia una vida.</span>
                        </h1>
                        <p className="hero__lede">
                            HeartReach conecta a personas como tú con voluntariados de un día cerca
                            de ti. Sin compromisos largos: solo el tiempo que quieras dar.
                        </p>
                        <div className="hero__cta">
                            <MagneticButton className="hr-btn hr-btn--primary" onClick={goVolunteers}>
                                Explorar voluntariados <FaArrowRight />
                            </MagneticButton>
                            <button className="hr-btn hr-btn--ghost" onClick={goOrganizations}>
                                Conocer organizaciones
                            </button>
                        </div>
                        <div className="hero__proof">
                            <div className="hero__avatars">
                                <img src={HERO_IMAGES.a} alt="" />
                                <img src={HERO_IMAGES.b} alt="" />
                                <img src={HERO_IMAGES.c} alt="" />
                            </div>
                            <span><strong>+500</strong> voluntarios ya están ayudando</span>
                        </div>
                    </div>

                    <div className="hero__visual">
                        <div className="hero__photo hero__photo--main" data-tilt="14">
                            <img src={HERO_IMAGES.a} alt="Voluntarios trabajando juntos" loading="eager" />
                        </div>
                        <div className="hero__photo hero__photo--top" data-tilt="-22">
                            <img src={HERO_IMAGES.b} alt="Comunidad" loading="eager" />
                        </div>
                        <div className="hero__photo hero__photo--bottom" data-tilt="26">
                            <img src={HERO_IMAGES.c} alt="Apoyo social" loading="lazy" />
                        </div>
                        <div className="hero__chip hero__chip--heart" data-tilt="-30">
                            <span className="hero__chip-ico"><FaHandHoldingHeart /></span>
                            <div><strong>1,200+</strong><span>proyectos cumplidos</span></div>
                        </div>
                        <div className="hero__chip hero__chip--near" data-tilt="34">
                            <span className="hero__pin"></span>
                            3 voluntariados cerca de ti
                        </div>
                    </div>
                </div>
                <div className="hero__grid-bg" aria-hidden="true" />
            </section>

            {/* ===== PRÓXIMOS VOLUNTARIADOS (Swiper) ===== */}
            <section className="section">
                <div className="hr-container">
                    <Reveal className="section__head">
                        <div>
                            <p className="hr-eyebrow">Próximamente</p>
                            <h2 className="section__title">Voluntariados que empiezan pronto</h2>
                        </div>
                        <button className="section__link" onClick={goVolunteers}>
                            Ver todos <FaArrowRight />
                        </button>
                    </Reveal>
                </div>

                {isLoading ? (
                    <div className="hr-container">
                        <div className="sk-grid" style={{ paddingBottom: 0 }}>
                            {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
                        </div>
                    </div>
                ) : upcoming.length > 0 ? (
                    <Swiper
                        className="vol-swiper"
                        modules={[Pagination]}
                        spaceBetween={20}
                        slidesPerView={1.1}
                        pagination={{ clickable: true }}
                        breakpoints={{
                            640: { slidesPerView: 2.1 },
                            900: { slidesPerView: 3 },
                            1200: { slidesPerView: 4 },
                        }}
                    >
                        {upcoming.map((v) => (
                            <SwiperSlide key={v.id}>
                                <article className="vcard" onClick={() => goVolu(v.id)}>
                                    <div className="vcard__media">
                                        <Img src={v.imageVol || imgVoluDefault} alt={v.title} />
                                        <span className="vcard__date">
                                            <FaCalendarAlt />
                                            {v.date ? new Date(v.date).toLocaleDateString('es', { day: 'numeric', month: 'short' }) : 'Por definir'}
                                        </span>
                                    </div>
                                    <div className="vcard__body">
                                        <h3 className="vcard__title">{v.title}</h3>
                                        <p className="vcard__desc">{v.description?.substring(0, 84)}…</p>
                                        <span className="vcard__cta">Ver detalles <FaArrowRight /></span>
                                    </div>
                                </article>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                ) : (
                    <div className="hr-container">
                        <div className="empty">
                            <FaRegClock className="empty__icon" />
                            <p>Aún no hay voluntariados programados. Vuelve pronto.</p>
                        </div>
                    </div>
                )}
            </section>

            {/* ===== MAPA (centerpiece) ===== */}
            <section className="section map-block">
                <div className="hr-container hr-container--wide">
                    <div className="map-block__grid">
                        <Reveal className="map-block__copy">
                            <p className="hr-eyebrow"><FaMapMarkerAlt /> Cerca de ti</p>
                            <h2 className="section__title">Encuentra voluntariados a un paso de casa</h2>
                            <p className="map-block__text">
                                Activamos tu ubicación para mostrarte oportunidades reales en tu zona.
                                Filtra, descubre y únete al que más te mueva — todo desde el mapa.
                            </p>
                            <ul className="map-block__list">
                                <li><span></span> Oportunidades a menos de 50 km</li>
                                <li><span></span> Detalle de fecha, cupo y lugar</li>
                                <li><span></span> Únete con un solo clic</li>
                            </ul>
                            <button className="hr-btn hr-btn--accent" onClick={goVolunteers}>
                                Ver el mapa completo <FaArrowRight />
                            </button>
                        </Reveal>
                        <Reveal className="map-block__map" delay={120} data-lenis-prevent>
                            <MapComponent volunteers={volunteers} />
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* ===== CÓMO FUNCIONA (scroll-pinning) ===== */}
            <section className="howto" ref={howtoRef}>
                <div className="hr-container">
                    <Reveal className="section__head section__head--center">
                        <p className="hr-eyebrow">Cómo funciona</p>
                        <h2 className="section__title">Ayudar toma tres pasos</h2>
                    </Reveal>
                </div>
                <div className="howto__track">
                    {HOWTO.map((step, i) => (
                        <div className="howto__panel" key={i}>
                            <div className="hr-container howto__inner">
                                <div className="howto__num">{String(i + 1).padStart(2, '0')}</div>
                                <div className="howto__body">
                                    <span className="howto__icon">{step.icon}</span>
                                    <h3 className="howto__title">{step.title}</h3>
                                    <p className="howto__text">{step.text}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ===== IMPACTO (banda oscura) ===== */}
            <section className="impact">
                <div className="hr-container">
                    <Reveal className="impact__head">
                        <p className="hr-eyebrow impact__eyebrow">Nuestro impacto</p>
                        <h2 className="impact__title">Lo que logramos juntos</h2>
                    </Reveal>
                    <div className="impact__grid">
                        <div className="impact__stat">
                            <span className="impact__num" data-count="500" data-suffix="+">0</span>
                            <span className="impact__label">Voluntarios activos</span>
                        </div>
                        <div className="impact__stat">
                            <span className="impact__num" data-count="1200" data-suffix="+">0</span>
                            <span className="impact__label">Proyectos realizados</span>
                        </div>
                        <div className="impact__stat">
                            <span className="impact__num" data-count="50" data-suffix="+">0</span>
                            <span className="impact__label">Organizaciones aliadas</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* ===== TESTIMONIOS ===== */}
            <section className="section">
                <div className="hr-container">
                    <Reveal className="section__head section__head--center">
                        <p className="hr-eyebrow">Testimonios</p>
                        <h2 className="section__title">Voces de la comunidad</h2>
                    </Reveal>
                    <div className="tgrid">
                        {TESTIMONIALS.map((t, i) => (
                            <Reveal as="figure" className="tcard" key={i} delay={i * 90}>
                                <FaQuoteLeft className="tcard__mark" />
                                <blockquote className="tcard__text">{t.text}</blockquote>
                                <figcaption className="tcard__author">
                                    <span className="tcard__avatar">{t.name.charAt(0)}</span>
                                    <span>
                                        <strong>{t.name}</strong>
                                        <em>{t.role}</em>
                                    </span>
                                </figcaption>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CATEGORÍAS / ORGANIZACIONES (bento) ===== */}
            <section className="section">
                <div className="hr-container">
                    <Reveal className="section__head">
                        <div>
                            <p className="hr-eyebrow">Nuestra red</p>
                            <h2 className="section__title">Causas que transforman vidas</h2>
                        </div>
                        <button className="section__link" onClick={goOrganizations}>
                            Todas las organizaciones <FaArrowRight />
                        </button>
                    </Reveal>
                    <div className="bento">
                        {CATEGORIES.map((c, i) => (
                            <Reveal as="article" className={`bento__cell bento__cell--${i + 1}`} key={c.title} delay={i * 80}>
                                <Img className="bento__img" src={c.img} alt="" />
                                <span className="bento__icon">{c.icon}</span>
                                <div className="bento__text">
                                    <h3>{c.title}</h3>
                                    <p>{c.text}</p>
                                </div>
                            </Reveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* ===== CTA registrar organización ===== */}
            <section className="ctaband">
                <div className="hr-container">
                    <Reveal className="ctaband__inner">
                        <div className="ctaband__copy">
                            <h2>¿Diriges una organización?</h2>
                            <p>Publica tus voluntariados y llega a cientos de personas listas para ayudar.</p>
                        </div>
                        <button className="hr-btn hr-btn--accent ctaband__btn" onClick={goSoli}>
                            <FaPlus /> Registra tu organización
                        </button>
                    </Reveal>
                </div>
            </section>

            {/* ===== Marquee de cierre ===== */}
            <div className="marquee">
                <Swiper
                    modules={[Autoplay, FreeMode]}
                    slidesPerView="auto"
                    spaceBetween={16}
                    loop
                    freeMode
                    speed={5000}
                    allowTouchMove={false}
                    autoplay={{ delay: 0, disableOnInteraction: false }}
                >
                    {[...MARQUEE, ...MARQUEE].map((src, i) => (
                        <SwiperSlide key={i} className="marquee__slide">
                            <img src={src} alt="" loading="lazy" />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            <Footer />
        </div>
    );
};
