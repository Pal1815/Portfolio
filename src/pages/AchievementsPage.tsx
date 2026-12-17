import { motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Award, Code2, GraduationCap, Trophy } from 'lucide-react';
import type { PageRoute } from '../components/CircuitNeuralCanvas';
import { ACHIEVEMENTS, EDUCATION } from '../data/portfolio';

interface AchievementsPageProps {
  onNavigate: (page: PageRoute) => void;
}

export default function AchievementsPage({ onNavigate }: AchievementsPageProps) {
  return (
    <div className="max-w-6xl mx-auto px-6 pt-28 pb-24 space-y-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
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
          onClick={() => onNavigate('resume')}
          className="inline-flex items-center gap-2 text-sm font-semibold link-underline cursor-pointer"
          style={{ color: 'var(--color-primary)' }}
        >
          <span>Next: View My Resume</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      <div>
        <p className="text-xs font-mono-tabular uppercase tracking-wider mb-2" style={{ color: 'var(--color-accent)' }}>
          03. SIH 2025 Finalist · 450+ DSA Problems · District Chess Winner
        </p>
        <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight">
          Achievements &amp; Recognition
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ACHIEVEMENTS.map((ach, idx) => (
          <motion.article
            key={ach.id}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl border p-6 sm:p-7 flex flex-col justify-between"
            style={{
              backgroundColor: 'var(--color-surface-glass)',
              borderColor: 'var(--color-border)',
            }}
          >
            <div>
              <div
                className="inline-flex items-center gap-2 text-xs font-mono-tabular mb-4"
                style={{
                  color:
                    idx === 0
                      ? 'var(--color-accent)'
                      : idx === 1
                      ? 'var(--color-secondary)'
                      : 'var(--color-primary)',
                }}
              >
                {idx === 0 ? (
                  <Award className="w-4 h-4" />
                ) : idx === 1 ? (
                  <Code2 className="w-4 h-4" />
                ) : (
                  <Trophy className="w-4 h-4" />
                )}
                <span>{ach.meta}</span>
              </div>
              <h2 className="font-display text-xl font-bold mb-3">{ach.title}</h2>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                {ach.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Academic Track Record */}
      <section className="pt-8 border-t" style={{ borderColor: 'var(--color-border)' }}>
        <h2 className="font-display text-2xl font-bold mb-6">Academic Standing</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {EDUCATION.map((edu, idx) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.16 + idx * 0.06 }}
              className="rounded-2xl border p-6"
              style={{
                backgroundColor: 'var(--color-surface-glass)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div
                className="flex items-center gap-2 text-xs font-mono-tabular mb-2"
                style={{ color: 'var(--color-primary)' }}
              >
                <GraduationCap className="w-4 h-4" />
                <span>{edu.period}</span>
              </div>
              <div
                className="font-display font-mono-tabular text-2xl font-bold mb-1"
                style={{ color: 'var(--color-accent)' }}
              >
                {edu.score}
              </div>
              <h3 className="font-display text-base font-semibold">{edu.institution}</h3>
              <p className="text-xs mt-1" style={{ color: 'var(--color-text-muted)' }}>
                {edu.degree}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
