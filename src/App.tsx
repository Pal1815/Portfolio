import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, FileDown, Github, Linkedin, Mail, Volume2, VolumeX } from 'lucide-react';
import CircuitNeuralCanvas, { type PageRoute } from './components/CircuitNeuralCanvas';
import CustomCursor from './components/CustomCursor';
import GyroWorld3D, { type RouteCommand } from './components/GyroWorld3D';
import Navbar from './components/Navbar';
import { PORTFOLIO_IDENTITY } from './data/portfolio';
import AboutPage from './pages/AboutPage';
import AchievementsPage from './pages/AchievementsPage';
import ProjectsPage from './pages/ProjectsPage';
import ResumePage from './pages/ResumePage';
import { GYRO_ROUTES, type GyroRouteId } from './three/createGyroWorld';
import { soundFx } from './utils/soundFx';

const SPECIALIZATIONS = ['Software Development', 'AI / ML', 'Embedded Systems'] as const;

function parseHashRoute(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  if (hash === 'about' || hash === 'projects' || hash === 'achievements' || hash === 'resume') {
    return hash;
  }
  return 'home';
}

export default function App() {
  const routeCommandRef = useRef<RouteCommand | null>(null);

  const [activePage, setActivePage] = useState<PageRoute>(parseHashRoute);
  const [highQuality, setHighQuality] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [revealedRoutes, setRevealedRoutes] = useState(0);
  const [lockedRoute, setLockedRoute] = useState<GyroRouteId | null>(null);
  const [hoveredRoute, setHoveredRoute] = useState<GyroRouteId | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  const navigateTo = useCallback((page: PageRoute) => {
    setHoveredRoute(null);
    setLockedRoute(null);
    setActivePage(page);
    const nextHash = page === 'home' ? '#/' : `#/${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setHoveredRoute(null);
      setLockedRoute(null);
      setActivePage(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onHashChange);
    };
  }, []);

  const routeToStation = useCallback(
    (id: GyroRouteId) => {
      if (webglUnavailable) {
        navigateTo(id);
        return;
      }
      routeCommandRef.current = { targetRoute: id, openOnLock: true };
    },
    [webglUnavailable, navigateTo]
  );

  const toggleSound = () => {
    const next = !soundEnabled;
    soundFx.enabled = next;
    setSoundEnabled(next);
    if (next) soundFx.playSelect();
  };

  return (
    <MotionConfig reducedMotion="user">
      <div
        className="relative min-h-screen flex flex-col"
        style={{ backgroundColor: 'var(--color-bg)', color: 'var(--color-text)' }}
      >
        <CustomCursor />

        {activePage === 'home' ? (
          <div className="relative w-full min-h-screen overflow-x-hidden flex flex-col justify-between">
            {!webglUnavailable && (
              <GyroWorld3D
                highQuality={highQuality}
                lockedRoute={lockedRoute}
                hoveredRoute={hoveredRoute}
                routeCommandRef={routeCommandRef}
                onRevealStageChange={setRevealedRoutes}
                onHoverRouteChange={setHoveredRoute}
                onLockRoute={setLockedRoute}
                onOpenRoute={(id) => navigateTo(id)}
                onWebGLUnavailable={() => setWebglUnavailable(true)}
              />
            )}

            {/* Smooth Left-to-Right Readability Gradient Over 3D Scene */}
            <div
              aria-hidden="true"
              className="fixed inset-0 pointer-events-none z-10"
              style={{
                background:
                  'linear-gradient(90deg, rgba(7,11,20,0.96) 0%, rgba(7,11,20,0.84) 48%, rgba(7,11,20,0.18) 100%)',
              }}
            />

            {/* Top Minimal Bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-10 lg:px-14 pt-4 sm:pt-5"
            >
              <span
                className="font-mono-tabular text-[11px] uppercase tracking-[0.22em]"
                style={{ color: 'var(--color-secondary)' }}
              >
                Nirma University · B.E. ECE
              </span>

              <a
                href={`mailto:${PORTFOLIO_IDENTITY.email}`}
                className="link-underline font-mono-tabular text-[11px] uppercase tracking-wider font-semibold"
                style={{ color: 'var(--color-primary)' }}
              >
                {PORTFOLIO_IDENTITY.availability}
              </a>
            </motion.div>

            {/* Centerpiece Foreground: Recruiter-Focused Hero & 4 Navigation Routes */}
            <div className="relative z-20 flex-1 flex items-center px-5 sm:px-10 lg:px-14 py-4 pointer-events-none">
              <div className="w-full max-w-xl pointer-events-auto">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.85, ease: [0.16, 1, 0.3, 1] }}
                >
                  <h1
                    className="font-display text-4xl sm:text-5xl lg:text-[4.15rem] font-bold tracking-tight leading-[0.95] uppercase"
                    style={{ color: 'var(--color-text)' }}
                  >
                    {PORTFOLIO_IDENTITY.fullName}
                  </h1>

                  <p
                    className="mt-2.5 text-sm sm:text-base lg:text-[17px] font-semibold tracking-tight"
                    style={{ color: 'var(--color-primary)' }}
                  >
                    {PORTFOLIO_IDENTITY.headline}
                  </p>

                  <p
                    className="mt-2 text-xs sm:text-sm leading-relaxed max-w-lg"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    Third-year Electronics &amp; Communication Engineering student at Nirma
                    University, developing end-to-end software applications, AI-powered solutions,
                    and embedded systems.
                  </p>

                  {/* Three Specialization Labels */}
                  <div className="mt-3.5 flex flex-wrap items-center gap-2">
                    {SPECIALIZATIONS.map((spec) => (
                      <span
                        key={spec}
                        className="px-2.5 py-1 rounded-md border font-mono-tabular text-[11px] tracking-wide"
                        style={{
                          backgroundColor: 'rgba(14, 21, 37, 0.78)',
                          borderColor: 'rgba(56, 189, 248, 0.25)',
                          color: 'var(--color-text)',
                        }}
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  {/* Two Prominent Call-to-Action Buttons */}
                  <div className="mt-4 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => routeToStation('projects')}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
                      style={{
                        backgroundColor: 'var(--color-primary)',
                        color: 'var(--color-on-primary)',
                      }}
                    >
                      <span>Explore My Work</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <a
                      href={PORTFOLIO_IDENTITY.resumeUrl}
                      download="Pal_Dhruv_Resume.pdf"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs sm:text-sm font-semibold cursor-pointer transition-colors duration-200 hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                      style={{
                        backgroundColor: 'rgba(14, 21, 37, 0.8)',
                        borderColor: 'var(--color-border)',
                        color: 'var(--color-text)',
                      }}
                    >
                      <FileDown className="w-4 h-4" style={{ color: 'var(--color-secondary)' }} />
                      <span>Download Resume</span>
                    </a>

                    <div className="flex items-center gap-3.5 pl-1">
                      <a
                        href={PORTFOLIO_IDENTITY.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Open LinkedIn profile (${PORTFOLIO_IDENTITY.linkedinDisplay})`}
                        aria-label="Open Pal Dhruv's LinkedIn profile"
                        className="link-underline inline-flex items-center gap-1.5 text-xs font-mono-tabular cursor-pointer transition-colors hover:text-[var(--color-primary)]"
                        style={{ color: 'var(--color-secondary)' }}
                      >
                        <Linkedin className="w-3.5 h-3.5" />
                        <span>LinkedIn</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>

                      <a
                        href={PORTFOLIO_IDENTITY.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        title={`Open GitHub profile (${PORTFOLIO_IDENTITY.githubDisplay})`}
                        aria-label="Open Pal Dhruv's GitHub profile"
                        className="link-underline inline-flex items-center gap-1.5 text-xs font-mono-tabular cursor-pointer transition-colors hover:text-[var(--color-primary)]"
                        style={{ color: 'var(--color-secondary)' }}
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>GitHub</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </motion.div>

                {/* Exactly 4 Homepage Navigation Options (01–04) */}
                <nav
                  aria-label="Primary Portfolio Routes"
                  className="mt-5 sm:mt-6 space-y-0.5 max-w-lg"
                >
                  {GYRO_ROUTES.map((route, idx) => {
                    const isVisible = webglUnavailable || revealedRoutes > idx;
                    const isHot = hoveredRoute === route.id || lockedRoute === route.id;
                    return (
                      <motion.button
                        key={route.id}
                        type="button"
                        initial={false}
                        animate={{
                          opacity: isVisible ? 1 : 0,
                          x: isVisible ? 0 : -16,
                        }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        onMouseEnter={() => {
                          soundFx.playHover();
                          setHoveredRoute(route.id);
                        }}
                        onMouseLeave={() => setHoveredRoute(null)}
                        onClick={() => routeToStation(route.id)}
                        style={{
                          borderColor: isHot
                            ? 'var(--color-primary)'
                            : 'rgba(148, 163, 184, 0.16)',
                          pointerEvents: isVisible ? 'auto' : 'none',
                        }}
                        className="group w-full flex items-center justify-between gap-4 py-2 sm:py-2.5 border-b text-left cursor-pointer transition-colors"
                      >
                        <div className="flex items-baseline gap-3.5 min-w-0">
                          <span
                            className="font-mono-tabular text-xs font-semibold shrink-0 transition-colors"
                            style={{
                              color: isHot ? 'var(--color-primary)' : 'var(--color-secondary)',
                            }}
                          >
                            {route.indexLabel}
                          </span>
                          <div className="min-w-0">
                            <span
                              className="block font-display text-base sm:text-[17px] font-semibold tracking-tight transition-transform duration-200 group-hover:translate-x-1"
                              style={{
                                color: isHot ? 'var(--color-primary)' : 'var(--color-text)',
                              }}
                            >
                              {route.label}
                            </span>
                            <span
                              className="block font-mono-tabular text-[11px] truncate"
                              style={{ color: 'var(--color-text-muted)' }}
                            >
                              {route.subtitle}
                            </span>
                          </div>
                        </div>

                        <ArrowUpRight
                          className="w-4 h-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          style={{
                            color: isHot ? 'var(--color-primary)' : 'var(--color-text-muted)',
                          }}
                        />
                      </motion.button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Bottom Footer Row (Visual Toggles & Clickable Profile Links) */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1.5 }}
              className="relative z-30 pointer-events-auto flex flex-wrap items-center justify-between gap-4 px-5 sm:px-10 lg:px-14 pb-4 sm:pb-5 pt-2 text-[11px] font-mono-tabular uppercase tracking-wider"
              style={{ color: 'var(--color-text-muted)' }}
            >
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => setHighQuality((q) => !q)}
                  className="inline-flex items-center gap-2 cursor-pointer hover:text-[var(--color-text)] transition-colors"
                >
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-[2px] border"
                    style={{
                      borderColor: highQuality ? 'var(--color-primary)' : 'var(--color-text-subtle)',
                      backgroundColor: highQuality ? 'var(--color-primary)' : 'transparent',
                    }}
                  />
                  <span>HQ 3D</span>
                </button>

                <button
                  type="button"
                  onClick={toggleSound}
                  className="inline-flex items-center gap-1.5 cursor-pointer hover:text-[var(--color-text)] transition-colors"
                >
                  {soundEnabled ? (
                    <Volume2 className="w-3.5 h-3.5" style={{ color: 'var(--color-primary)' }} />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5" />
                  )}
                  <span>Sound</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={PORTFOLIO_IDENTITY.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={PORTFOLIO_IDENTITY.linkedinDisplay}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border cursor-pointer transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                  style={{
                    backgroundColor: 'rgba(14, 21, 37, 0.72)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  <Linkedin className="w-3.5 h-3.5" style={{ color: 'var(--color-secondary)' }} />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={PORTFOLIO_IDENTITY.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={PORTFOLIO_IDENTITY.githubDisplay}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border cursor-pointer transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                  style={{
                    backgroundColor: 'rgba(14, 21, 37, 0.72)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  <Github className="w-3.5 h-3.5" style={{ color: 'var(--color-secondary)' }} />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <a
                  href={`mailto:${PORTFOLIO_IDENTITY.email}`}
                  title={PORTFOLIO_IDENTITY.email}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border cursor-pointer transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                  style={{
                    backgroundColor: 'rgba(14, 21, 37, 0.72)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  <Mail className="w-3.5 h-3.5" style={{ color: 'var(--color-primary)' }} />
                  <span>Email</span>
                </a>
              </div>
            </motion.div>
          </div>
        ) : (
          <>
            <CircuitNeuralCanvas activePage={activePage} />
            <Navbar activePage={activePage} onNavigate={navigateTo} />

            <main className="relative z-20 flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePage}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                >
                  {activePage === 'about' && <AboutPage onNavigate={navigateTo} />}
                  {activePage === 'projects' && <ProjectsPage onNavigate={navigateTo} />}
                  {activePage === 'achievements' && <AchievementsPage onNavigate={navigateTo} />}
                  {activePage === 'resume' && <ResumePage onNavigate={navigateTo} />}
                </motion.div>
              </AnimatePresence>
            </main>

            <footer
              className="relative z-20 border-t py-7 px-6 print:hidden"
              style={{
                borderColor: 'var(--color-border)',
                backgroundColor: 'var(--color-surface-glass)',
              }}
            >
              <div
                className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <p>
                  {PORTFOLIO_IDENTITY.fullName} · {PORTFOLIO_IDENTITY.location}
                </p>
                <div className="flex flex-wrap items-center justify-center gap-5">
                  <button
                    type="button"
                    onClick={() => navigateTo('home')}
                    className="link-underline cursor-pointer"
                  >
                    Home
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('about')}
                    className="link-underline cursor-pointer"
                  >
                    About Me
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('projects')}
                    className="link-underline cursor-pointer"
                  >
                    Featured Projects
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('achievements')}
                    className="link-underline cursor-pointer"
                  >
                    Achievements
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('resume')}
                    className="link-underline cursor-pointer"
                  >
                    View My Resume
                  </button>
                </div>
              </div>
            </footer>
          </>
        )}
      </div>
    </MotionConfig>
  );
}
