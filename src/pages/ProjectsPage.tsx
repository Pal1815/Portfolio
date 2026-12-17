import { useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { PageRoute } from '../components/CircuitNeuralCanvas';
import ProjectCaseStudyModal from '../components/ProjectCaseStudyModal';
import {
  FEATURED_PROJECTS,
  PROJECT_CATEGORIES,
  type ProjectCaseStudy,
  type ProjectCategory,
} from '../data/projects';

interface ProjectsPageProps {
  onNavigate: (page: PageRoute) => void;
}

function ScannableProjectCard({
  project,
  index,
  onOpenCaseStudy,
}: {
  project: ProjectCaseStudy;
  index: number;
  onOpenCaseStudy: (project: ProjectCaseStudy) => void;
}) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 5, ry: px * 5, hovered: true });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="tilt-card-wrapper h-full"
    >
      <article
        ref={cardRef}
        onMouseMove={onMove}
        onMouseLeave={() => setTilt({ rx: 0, ry: 0, hovered: false })}
        className="h-full rounded-2xl border p-6 sm:p-7 flex flex-col justify-between gap-6 transition-[transform,border-color,box-shadow] duration-200"
        style={{
          backgroundColor: 'var(--color-surface-glass)',
          borderColor: tilt.hovered ? 'var(--color-border-hover)' : 'var(--color-border)',
          boxShadow: tilt.hovered
            ? '0 22px 46px -18px var(--color-primary-glow)'
            : '0 8px 24px -14px rgba(2, 6, 23, 0.45)',
          transform: tilt.hovered
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-4px)`
            : 'rotateX(0deg) rotateY(0deg) translateY(0px)',
        }}
      >
        <div className="space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span
              className="px-2.5 py-0.5 rounded-md border font-mono-tabular text-[11px] uppercase tracking-wider"
              style={{
                backgroundColor: 'var(--color-secondary-soft)',
                borderColor: 'rgba(56, 189, 248, 0.28)',
                color: 'var(--color-secondary)',
              }}
            >
              {project.category}
            </span>
            <span className="font-mono-tabular text-[11px]" style={{ color: 'var(--color-text-subtle)' }}>
              {project.context}
            </span>
          </div>

          <h2
            className="font-display text-xl sm:text-2xl font-bold leading-snug"
            style={{ color: 'var(--color-text)' }}
          >
            {project.title}
          </h2>

          <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            {project.hook}
          </p>
        </div>

        <div
          className="pt-4 border-t flex items-center justify-between gap-4"
          style={{ borderColor: 'var(--color-border)' }}
        >
          <span className="font-mono-tabular text-[11px]" style={{ color: 'var(--color-text-subtle)' }}>
            {project.tech.slice(0, 3).join(' · ')}
          </span>

          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-transform duration-200 hover:translate-x-0.5"
            style={{ color: 'var(--color-primary)' }}
          >
            <span>View Case Study</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </article>
    </motion.div>
  );
}

export default function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectCaseStudy | null>(null);

  const items =
    filter === 'All'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === filter);

  const stepCaseStudy = (direction: 'prev' | 'next') => {
    if (!activeCaseStudy) return;
    const idx = FEATURED_PROJECTS.findIndex((p) => p.id === activeCaseStudy.id);
    if (idx === -1) return;
    const nextIdx =
      direction === 'next'
        ? (idx + 1) % FEATURED_PROJECTS.length
        : (idx - 1 + FEATURED_PROJECTS.length) % FEATURED_PROJECTS.length;
    setActiveCaseStudy(FEATURED_PROJECTS[nextIdx]);
  };

  return (
    <div className="max-w-6xl mx-auto px-6 pt-28 pb-24">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-sm font-medium link-underline cursor-pointer"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to 3D Hub</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('achievements')}
          className="inline-flex items-center gap-2 text-sm font-semibold link-underline cursor-pointer"
          style={{ color: 'var(--color-primary)' }}
        >
          <span>Next: Achievements &amp; Recognition</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p
            className="text-xs font-mono-tabular uppercase tracking-wider mb-2"
            style={{ color: 'var(--color-primary)' }}
          >
            02. AI/ML · Software Development · FPGA · Embedded Systems
          </p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
            Featured Projects
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects by engineering domain"
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl border self-start lg:self-auto"
          style={{
            backgroundColor: 'var(--color-surface-glass)',
            borderColor: 'var(--color-border)',
          }}
        >
          {PROJECT_CATEGORIES.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab)}
                className="px-3 py-1.5 text-xs font-medium rounded-lg cursor-pointer whitespace-nowrap shrink-0 transition-colors"
                style={{
                  backgroundColor: active ? 'var(--color-primary)' : 'transparent',
                  color: active ? 'var(--color-on-primary)' : 'var(--color-text-muted)',
                }}
              >
                {tab}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {items.map((project, idx) => (
          <ScannableProjectCard
            key={project.id}
            project={project}
            index={idx}
            onOpenCaseStudy={setActiveCaseStudy}
          />
        ))}
      </div>

      <AnimatePresence>
        {activeCaseStudy && (
          <ProjectCaseStudyModal
            project={activeCaseStudy}
            onClose={() => setActiveCaseStudy(null)}
            onSelectProject={stepCaseStudy}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
