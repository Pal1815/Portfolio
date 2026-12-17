import { motion } from 'motion/react';
import { ArrowLeft, ArrowUpRight, ExternalLink, FileDown, Printer } from 'lucide-react';
import type { PageRoute } from '../components/CircuitNeuralCanvas';
import {
  ABOUT_PARAGRAPHS,
  ACHIEVEMENTS,
  EDUCATION,
  PORTFOLIO_IDENTITY,
  PROJECTS,
  SKILL_GROUPS,
} from '../data/portfolio';

interface ResumePageProps {
  onNavigate: (page: PageRoute) => void;
}

export default function ResumePage({ onNavigate }: ResumePageProps) {
  return (
    <div className="max-w-4xl mx-auto px-6 pt-28 pb-24">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8 print:hidden">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 text-sm font-medium link-underline cursor-pointer"
          style={{ color: 'var(--color-text-muted)' }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to 3D Hub</span>
        </button>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border text-xs sm:text-sm font-medium cursor-pointer whitespace-nowrap shrink-0"
            style={{
              backgroundColor: 'var(--color-surface-glass)',
              borderColor: 'var(--color-border)',
              color: 'var(--color-text)',
            }}
          >
            <Printer className="w-4 h-4" style={{ color: 'var(--color-secondary)' }} />
            <span>Print View</span>
          </button>

          <a
            href={PORTFOLIO_IDENTITY.resumeUrl}
            download="Pal_Dhruv_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
            style={{
              backgroundColor: 'var(--color-primary)',
              color: 'var(--color-on-primary)',
            }}
          >
            <FileDown className="w-4 h-4" />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Full Structured Resume Sheet */}
      <motion.article
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-2xl border p-7 sm:p-10 space-y-8"
        style={{
          backgroundColor: 'var(--color-surface)',
          borderColor: 'var(--color-border)',
        }}
      >
        {/* Header */}
        <header className="pb-6 border-b text-center sm:text-left" style={{ borderColor: 'var(--color-border)' }}>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-2">
            {PORTFOLIO_IDENTITY.fullName}
          </h1>
          <p className="text-xs sm:text-sm font-mono-tabular flex flex-wrap items-center justify-center sm:justify-start gap-x-3 gap-y-1" style={{ color: 'var(--color-text-muted)' }}>
            <a href={`mailto:${PORTFOLIO_IDENTITY.email}`} className="link-underline" style={{ color: 'var(--color-secondary)' }}>
              {PORTFOLIO_IDENTITY.email}
            </a>
            <span aria-hidden="true">·</span>
            <span>{PORTFOLIO_IDENTITY.phone}</span>
            <span aria-hidden="true">·</span>
            <span>{PORTFOLIO_IDENTITY.location}</span>
            <span aria-hidden="true">·</span>
            <a href={PORTFOLIO_IDENTITY.linkedinUrl} target="_blank" rel="noopener noreferrer" className="link-underline">
              {PORTFOLIO_IDENTITY.linkedinDisplay}
            </a>
            <span aria-hidden="true">·</span>
            <a href={PORTFOLIO_IDENTITY.githubUrl} target="_blank" rel="noopener noreferrer" className="link-underline">
              {PORTFOLIO_IDENTITY.githubDisplay}
            </a>
          </p>
        </header>

        {/* Profile */}
        <section>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--color-primary)' }}>
            Profile
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
            {ABOUT_PARAGRAPHS.join(' ')}
          </p>
        </section>

        {/* Technical Skills */}
        <section className="pt-6 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--color-primary)' }}>
            Technical Skills
          </h2>
          <div className="space-y-2 text-sm">
            {SKILL_GROUPS.map((grp) => (
              <p key={grp.id} className="leading-relaxed">
                <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                  {grp.label}:{' '}
                </span>
                <span style={{ color: 'var(--color-text-muted)' }}>{grp.items.join(', ')}</span>
              </p>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="pt-6 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--color-primary)' }}>
            Education
          </h2>
          <div className="space-y-2.5 text-sm">
            {EDUCATION.map((edu) => (
              <div key={edu.id} className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                <div>
                  <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                    {edu.degree}
                  </span>{' '}
                  <span style={{ color: 'var(--color-text-muted)' }}>· {edu.institution}</span>
                </div>
                <div className="text-xs font-mono-tabular shrink-0" style={{ color: 'var(--color-secondary)' }}>
                  {edu.period} · {edu.score}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="pt-6 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider mb-4" style={{ color: 'var(--color-primary)' }}>
            Projects
          </h2>
          <div className="space-y-6">
            {PROJECTS.map((proj) => (
              <div key={proj.id} className="space-y-2">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-base font-bold" style={{ color: 'var(--color-text)' }}>
                    {proj.title}
                  </h3>
                  {proj.linkUrl && (
                    <a
                      href={proj.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-mono-tabular link-underline"
                      style={{ color: 'var(--color-secondary)' }}
                    >
                      <span>{proj.linkLabel}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
                <p className="text-xs font-mono-tabular" style={{ color: 'var(--color-text-subtle)' }}>
                  Tech: {proj.tech.join(', ')}
                </p>
                <ul className="space-y-1.5 text-sm" style={{ color: 'var(--color-text-muted)' }}>
                  <li className="pl-4 relative">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-[0.55em] w-1.5 h-1.5 rounded-full"
                      style={{ backgroundColor: 'var(--color-primary)' }}
                    />
                    {proj.summary}
                  </li>
                  {proj.highlights.map((h, i) => (
                    <li key={i} className="pl-4 relative">
                      <span
                        aria-hidden="true"
                        className="absolute left-0 top-[0.55em] w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: 'var(--color-primary)' }}
                      />
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section className="pt-6 border-t" style={{ borderColor: 'var(--color-border)' }}>
          <h2 className="font-display text-sm font-bold uppercase tracking-wider mb-3" style={{ color: 'var(--color-primary)' }}>
            Achievements
          </h2>
          <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            {ACHIEVEMENTS.map((ach) => (
              <li key={ach.id} className="pl-4 relative">
                <span
                  aria-hidden="true"
                  className="absolute left-0 top-[0.55em] w-1.5 h-1.5 rounded-full"
                  style={{ backgroundColor: 'var(--color-accent)' }}
                />
                <span className="font-semibold" style={{ color: 'var(--color-text)' }}>
                  {ach.title} ({ach.meta}):{' '}
                </span>
                {ach.description}
              </li>
            ))}
          </ul>
        </section>

        {/* Bottom CTA */}
        <div className="pt-6 border-t flex items-center justify-between gap-4 print:hidden" style={{ borderColor: 'var(--color-border)' }}>
          <span className="text-xs font-mono-tabular" style={{ color: 'var(--color-text-subtle)' }}>
            Source: Attached Resume PDF
          </span>
          <a
            href={PORTFOLIO_IDENTITY.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-semibold link-underline"
            style={{ color: 'var(--color-primary)' }}
          >
            <span>Download / View PDF File</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </motion.article>
    </div>
  );
}
