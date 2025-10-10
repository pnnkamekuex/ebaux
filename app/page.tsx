import Link from 'next/link';

import AnimatedCounter from '@/app/components/AnimatedCounter';
import BetaSignupForm from '@/app/components/BetaSignupForm';
import { getExamStats, getLatestExams } from '@/lib/exams';
import { getUserStats } from '@/lib/users';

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
  {
    title: 'Modo simulacro',
    description: 'Genera exámenes personalizados con tiempo y formato real para practicar como en la EBAU oficial.',
  },
  {
    title: 'Progreso y estadísticas',
    description: 'Visualiza tu evolución por asignatura, detecta tus puntos débiles y mejora con análisis automáticos.',
  },
];


export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const currentYear = new Date().getFullYear();
  const [stats, latestExams, userStats] = await Promise.all([getExamStats(), getLatestExams(), getUserStats()]);
  const totalExams = stats.totalExams;
  const totalUsers = userStats.totalUsers;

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
                  <AnimatedCounter value={totalExams} />
                  Exámenes disponibles
                </li>
                <li>
                  <AnimatedCounter value={totalUsers} />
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
              <p className="eyebrow">Últimos exámenes</p>
              <h2>Recién añadidos a la biblioteca</h2>
              <p>
                Explora las incorporaciones más recientes. Para ver el detalle de cada examen inicia sesión o crea tu
                cuenta y desbloquea todo el contenido
              </p>
            </div>
              {latestExams.length > 0 ? (
              <div className="exams-grid" role="list">
                {latestExams.map((exam) => (
                  <article key={exam.id} className="exam-card" role="listitem">
                    <div className="exam-card-header">
                      <h3 className="exam-subject">{exam.subject}</h3>
                      <span className="exam-difficulty">{exam.difficulty}</span>
                    </div>
                    <dl className="exam-meta">
                      <div className="exam-meta-item">
                        <dt>Universidad</dt>
                        <dd>{exam.university}</dd>
                      </div>
                      <div className="exam-meta-item">
                        <dt>Año</dt>
                        <dd>{exam.year}</dd>
                      </div>
                    </dl>
                    <div className="exam-card-footer">
                      <div className="exam-user">
                        <span className="exam-user-label">Subido por</span>
                        <span className="exam-user-name">{exam.userName}</span>
                      </div>
                      <button className="btn btn-disabled" type="button" disabled>
                        Inicia sesión para ver
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="section-empty">
                <p>Aún no hay exámenes registrados. ¡Sé la primera persona en compartir uno con la comunidad!</p>
              </div>
            )}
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