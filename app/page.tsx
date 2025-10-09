import Link from 'next/link';

import AnimatedCounter from '@/app/components/AnimatedCounter';
import BetaSignupForm from '@/app/components/BetaSignupForm';
import { getLatestExams, getPlatformStats } from '@/lib/exams';

const featureHighlights = [
  {
    title: 'Buscador inteligente',
    description: 'Filtra por asignatura, universidad, año y nivel para encontrar justo el examen que necesitas.',
  },
  {
    title: 'Colecciones compartidas',
    description: 'Organiza exámenes por bloques temáticos y compártelos con tu clase en segundos.',
  },
  {
    title: 'Soluciones paso a paso',
    description: 'Añade resoluciones y rúbricas para que otros estudiantes aprendan de tu metodología.',
  },
  {
    title: 'Alertas personalizadas',
    description: 'Recibe avisos cuando haya nuevas pruebas de tus asignaturas favoritas o se actualicen las oficiales.',
  },
];

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const currentYear = new Date().getFullYear();
  const [latestExams, stats] = await Promise.all([getLatestExams(6), getPlatformStats()]);

  return (
    <>
      <header className="site-header">
        <div className="container">
          <Link href="#inicio" className="brand">
            <span className="brand-mark" aria-hidden="true">
              ✶
            </span>
            Ebaux
          </Link>
          <nav className="main-nav" aria-label="Principal">
            <Link href="#examenes">Últimos exámenes</Link>
            <Link href="#funcionalidades">Funcionalidades</Link>
            <Link href="#beta">Beta privada</Link>
          </nav>
          <div className="cta-group">
            <Link className="btn btn-outline" href="/login">
              Iniciar sesión
            </Link>
            <Link className="btn btn-primary" href="/register">
              Regístrate
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="container hero-content">
            <div className="hero-copy">
              <p className="floating-chip">Beta privada · {currentYear}</p>
              <h1>EbauX, tu plataforma de preparación para la EBAU</h1>
              <p className="lead">
                Conecta con una biblioteca viva de exámenes resueltos, recursos curados por docentes y herramientas que se
                adaptan a tu ritmo de estudio.
              </p>
              <div className="cta-group">
                <Link className="btn btn-primary" href="/register">
                  Empieza gratis
                </Link>
                <Link className="btn btn-outline" href="#examenes">
                  Ver últimos exámenes
                </Link>
              </div>
              <ul className="hero-stats" aria-label="Cifras destacadas de Ebaux">
                <li>
                  <AnimatedCounter value={stats.exams || 0} suffix="+" />
                  Exámenes subidos
                </li>
                <li>
                  <span>+6k</span>
                  Usuarios aprendiendo juntos
                </li>
                <li>
                  <span>24/7</span>
                  Comunidad moderada
                </li>
              </ul>
            </div>
            <div className="hero-card" role="presentation">
              <h2>¿Qué podrás hacer?</h2>
              <ul className="hero-card-list">
                <li>Accede a miles de exámenes resueltos clasificados por asignatura.</li>
                <li>Sube exámenes y ayuda a otros subiendo tus soluciones.</li>
                <li>Crea tu lista de exámenes favoritos.</li>
                <li>Exámenes personalizados para tu clase.</li>
              </ul>
              <div className="hero-card-foot">
                <Link className="btn btn-outline" href="/beta">
                  Solicita acceso a la beta
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="examenes">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Vista general</p>
              <h2>Últimos exámenes subidos por la comunidad</h2>
              <p>
                Explora las incorporaciones recientes. Para ver el detalle de cada examen inicia sesión o crea tu cuenta y
                desbloquea todo el contenido.
              </p>
            </div>
            <div className="exams-grid">
              {latestExams.map((exam) => (
                <article key={exam.id} className="exam-card">
                  <header className="exam-header">
                    <span className="exam-subject">{exam.subject}</span>
                    <span className="exam-year">{exam.year}</span>
                  </header>
                  <div className="exam-rating" aria-label={`Valoración ${exam.difficulty} de 5`}>
                    {Array.from({ length: 5 }).map((_, index) => (
                      <span key={index} className={index < exam.difficulty ? 'filled' : ''}>
                        ★
                      </span>
                    ))}
                  </div>
                  <div className="exam-meta">
                    <span className={`status ${exam.resolved ? 'resolved' : 'pending'}`}>
                      {exam.resolved ? 'Resuelto' : 'Sin resolver'}
                    </span>
                    <span className="exam-user">Por {exam.uploadedBy}</span>
                  </div>
                  <button className="btn btn-disabled" type="button" disabled>
                    Ver examen · Inicia sesión
                  </button>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="funcionalidades">
          <div className="container">
            <div className="section-heading center">
              <p className="eyebrow">Funciones destacadas</p>
              <h2>Todo lo que necesitas para preparar la Selectividad</h2>
              <p>
                Desde planificación personalizada hasta colaboración con tu profesorado: Ebaux evoluciona contigo para que
                cada convocatoria sea una oportunidad de aprender.
              </p>
            </div>
            <div className="feature-grid">
              {featureHighlights.map((feature) => (
                <article key={feature.title} className="feature-card">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section highlight" id="beta">
          <div className="container callout">
            <div>
              <h2>Apúntate a la beta privada</h2>
              <p>
                Sé de las primeras personas en probar las integraciones con Azure para subir exámenes y soluciones. Recibirás
                invitaciones progresivas a medida que ampliemos la capacidad del entorno.
              </p>
            </div>
            <div className="beta-form-wrapper">
              <BetaSignupForm />
              <div className="beta-links">
                <Link href="/login">Ya tengo cuenta</Link>
                <Link href="/register">Crear cuenta</Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <p>&copy; {currentYear} Ebaux. Un proyecto de PNNKamek.</p>
          <nav aria-label="Secundario">
            <Link href="#examenes">Últimos exámenes</Link>
            <Link href="#funcionalidades">Características</Link>
            <Link href="#beta">Beta privada</Link>
          </nav>
        </div>
      </footer>
    </>
  );
}