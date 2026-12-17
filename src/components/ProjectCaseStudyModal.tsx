import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  Github,
  Layers,
  X,
} from 'lucide-react';
import type { ProjectCaseStudy, ProjectMediaItem } from '../data/projects';
import ResilientMedia from './ResilientMedia';

interface ProjectCaseStudyModalProps {
  project: ProjectCaseStudy;
  onClose: () => void;
  onSelectProject: (direction: 'prev' | 'next') => void;
}

function isValidHref(url: string | null | undefined): url is string {
  if (!url) return false;
  const trimmed = url.trim();
  return trimmed.length > 0 && !trimmed.startsWith('REPLACE_WITH_');
}

export default function ProjectCaseStudyModal({
  project,
  onClose,
  onSelectProject,
}: ProjectCaseStudyModalProps) {
  const [zoomedImage, setZoomedImage] = useState<ProjectMediaItem | null>(null);

  useEffect(() => {
    setZoomedImage(null);
  }, [project.id]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (zoomedImage) {
          setZoomedImage(null);
        } else {
          onClose();
        }
      } else if (e.key === 'ArrowLeft' && !zoomedImage) {
        onSelectProject('prev');
      } else if (e.key === 'ArrowRight' && !zoomedImage) {
        onSelectProject('next');
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [onClose, onSelectProject, zoomedImage]);

  const hasLive = isValidHref(project.links.liveUrl);
  const hasGithub = isValidHref(project.links.githubUrl);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/80"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 12, scale: 0.98 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-4xl max-h-[90vh] rounded-2xl border flex flex-col overflow-hidden shadow-2xl"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border-hover)',
        }}
      >
        {/* Sticky Top Header */}
        <header
          className="px-5 sm:px-7 py-4 border-b flex items-start justify-between gap-4 shrink-0"
          style={{
            backgroundColor: 'rgba(7, 11, 20, 0.94)',
            borderColor: 'var(--color-border)',
          }}
        >
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
              <span
                className="px-2 py-0.5 rounded border font-mono-tabular text-[11px] uppercase tracking-wider"
                style={{
                  backgroundColor: 'var(--color-secondary-soft)',
                  borderColor: 'rgba(56, 189, 248, 0.3)',
                  color: 'var(--color-secondary)',
                }}
              >
                {project.category}
              </span>
              <span className="text-xs font-mono-tabular" style={{ color: 'var(--color-text-muted)' }}>
                {project.context}
              </span>
            </div>
            <h2
              id="case-study-title"
              className="font-display text-xl sm:text-2xl font-bold leading-snug"
              style={{ color: 'var(--color-text)' }}
            >
              {project.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="p-2 rounded-lg border cursor-pointer shrink-0 transition-colors hover:border-[var(--color-primary)]"
            style={{
              backgroundColor: 'var(--color-bg)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text-muted)',
            }}
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        {/* Scrollable Body */}
        <div className="overflow-y-auto px-5 sm:px-7 py-6 space-y-7 flex-1">
          {/* Action Links Bar */}
          {(hasLive || hasGithub) && (
            <div className="flex flex-wrap items-center gap-3">
              {hasLive && (
                <a
                  href={project.links.liveUrl!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-transform hover:-translate-y-0.5"
                  style={{
                    backgroundColor: 'var(--color-primary)',
                    color: 'var(--color-on-primary)',
                  }}
                >
                  <span>{project.links.liveLabel || 'Open Live Demo'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}

              {hasGithub && (
                <a
                  href={project.links.githubUrl!}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-xs sm:text-sm font-semibold transition-colors hover:border-[var(--color-secondary)]"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  <Github className="w-4 h-4" style={{ color: 'var(--color-secondary)' }} />
                  <span>{project.links.githubLabel || 'View GitHub Repo'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}

          {/* Overview */}
          <section className="space-y-2">
            <h3
              className="font-mono-tabular text-xs uppercase tracking-wider font-semibold"
              style={{ color: 'var(--color-primary)' }}
            >
              Overview
            </h3>
            <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              {project.overview}
            </p>
          </section>

          {/* Scope / Validation Limitations Notice (when applicable) */}
          {project.scopeNote && (
            <div
              className="rounded-xl border p-4 flex items-start gap-3"
              style={{
                backgroundColor: 'var(--color-primary-soft)',
                borderColor: 'rgba(245, 158, 11, 0.35)',
              }}
            >
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--color-primary)' }} />
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--color-text)' }}>
                {project.scopeNote}
              </p>
            </div>
          )}

          {/* Architecture & Outcomes Split */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <section
              className="rounded-xl border p-5 space-y-3"
              style={{
                backgroundColor: 'rgba(7, 11, 20, 0.6)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="flex items-center gap-2">
                <Layers className="w-4 h-4" style={{ color: 'var(--color-secondary)' }} />
                <h3 className="font-display text-sm font-semibold uppercase tracking-wide">
                  Architecture &amp; Workflow
                </h3>
              </div>
              <ul className="space-y-2.5">
                {project.architectureNotes.map((note, idx) => (
                  <li
                    key={idx}
                    className="text-xs sm:text-sm leading-relaxed pl-3.5 relative"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[0.55em] w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: 'var(--color-secondary)' }}
                    />
                    {note}
                  </li>
                ))}
              </ul>
            </section>

            <section
              className="rounded-xl border p-5 space-y-3"
              style={{
                backgroundColor: 'rgba(7, 11, 20, 0.6)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--color-primary)' }} />
                <h3 className="font-display text-sm font-semibold uppercase tracking-wide">
                  Verified Outcomes
                </h3>
              </div>
              <ul className="space-y-2.5">
                {project.verifiedOutcomes.map((outcome, idx) => (
                  <li
                    key={idx}
                    className="text-xs sm:text-sm leading-relaxed pl-3.5 relative"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[0.55em] w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: 'var(--color-primary)' }}
                    />
                    {outcome}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Tech Stack */}
          <section className="space-y-2.5">
            <div className="flex items-center gap-2">
              <Cpu className="w-4 h-4" style={{ color: 'var(--color-secondary)' }} />
              <h3
                className="font-mono-tabular text-xs uppercase tracking-wider font-semibold"
                style={{ color: 'var(--color-secondary)' }}
              >
                Technical Stack
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="px-2.5 py-1 rounded-md border font-mono-tabular text-xs"
                  style={{
                    backgroundColor: 'var(--color-bg)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  {t}
                </span>
              ))}
            </div>
          </section>

          {/* Media & Demo Gallery */}
          <section className="space-y-3">
            <h3
              className="font-mono-tabular text-xs uppercase tracking-wider font-semibold"
              style={{ color: 'var(--color-primary)' }}
            >
              Media &amp; Walkthroughs
            </h3>
            <div className="grid grid-cols-1 gap-4">
              {project.media.map((item) => (
                <ResilientMedia key={item.id} item={item} onZoomImage={setZoomedImage} />
              ))}
            </div>
          </section>
        </div>

        {/* Footer Case Study Stepper */}
        <footer
          className="px-5 sm:px-7 py-3.5 border-t flex items-center justify-between gap-4 shrink-0"
          style={{
            backgroundColor: 'rgba(7, 11, 20, 0.94)',
            borderColor: 'var(--color-border)',
          }}
        >
          <button
            type="button"
            onClick={() => onSelectProject('prev')}
            className="inline-flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-wider cursor-pointer hover:text-[var(--color-primary)] transition-colors"
            style={{ color: 'var(--color-text-muted)' }}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous Project</span>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject('next')}
            className="inline-flex items-center gap-2 text-xs font-mono-tabular uppercase tracking-wider cursor-pointer hover:text-[var(--color-primary)] transition-colors"
            style={{ color: 'var(--color-primary)' }}
          >
            <span>Next Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </footer>
      </motion.div>

      {/* Optional Lightbox Zoom Overlay for Loaded Images */}
      {zoomedImage && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomedImage(null)}
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4 sm:p-8 cursor-zoom-out"
        >
          <img
            src={zoomedImage.src}
            alt={zoomedImage.title}
            className="max-w-full max-h-full object-contain rounded-xl border"
            style={{ borderColor: 'var(--color-border)' }}
          />
        </div>
      )}
    </div>
  );
}
