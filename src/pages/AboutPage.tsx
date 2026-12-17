import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import type { PageRoute } from '../components/CircuitNeuralCanvas';
import {
  ABOUT_PARAGRAPHS,
  EDUCATION,
  PORTFOLIO_IDENTITY,
  SKILL_GROUPS,
} from '../data/portfolio';

interface AboutPageProps {
  onNavigate: (page: PageRoute) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  const [selectedSkillGroup, setSelectedSkillGroup] = useState<string>('all');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const timelineRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 85%', 'end 65%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const visibleGroups =
    selectedSkillGroup === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.id === selectedSkillGroup);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_IDENTITY.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_IDENTITY.email}`;
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 pt-28 pb-24 space-y-16">
      {/* Top Breadcrumb Navigation */}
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
          onClick={() => onNavigate('projects')}
          className="inline-flex items-center gap-2 text-sm font-semibold link-underline cursor-pointer"
          style={{ color: 'var(--color-primary)' }}
        >
          <span>Next: Featured Projects</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

      {/* 01. Professional Profile */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7"
        >
          <p className="text-xs font-mono-tabular uppercase tracking-wider mb-2" style={{ color: 'var(--color-secondary)' }}>
            01. About Me · Professional Profile
          </p>
          <h1
            className="font-display text-3xl sm:text-5xl font-bold tracking-tight mb-6"
            style={{ color: 'var(--color-text)' }}
          >
            Professional Profile
          </h1>
          <div className="space-y-4">
            {ABOUT_PARAGRAPHS.map((para, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed"
                style={{ color: 'var(--color-text-muted)' }}
              >
                {para}
              </p>
            ))}
          </div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 rounded-2xl border p-6 sm:p-7 space-y-5"
          style={{
            backgroundColor: 'var(--color-surface-glass)',
            borderColor: 'var(--color-border)',
          }}
        >
          <h2 className="font-display text-lg font-semibold" style={{ color: 'var(--color-text)' }}>
            Contact &amp; Links
          </h2>
          <dl className="space-y-4 text-sm">
            <div className="flex items-start gap-3">
              <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--color-primary)' }} />
              <div>
                <dt className="text-xs font-mono-tabular" style={{ color: 'var(--color-text-subtle)' }}>
                  Location
                </dt>
                <dd>{PORTFOLIO_IDENTITY.location}</dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--color-primary)' }} />
              <div className="flex-1">
                <dt className="text-xs font-mono-tabular" style={{ color: 'var(--color-text-subtle)' }}>
                  Email
                </dt>
                <dd className="flex items-center justify-between gap-2 flex-wrap">
                  <a href={`mailto:${PORTFOLIO_IDENTITY.email}`} className="link-underline">
                    {PORTFOLIO_IDENTITY.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 text-xs px-2 py-1 rounded-md border cursor-pointer"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-secondary)',
                    }}
                  >
                    {copiedEmail ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                    <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
                  </button>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--color-primary)' }} />
              <div>
                <dt className="text-xs font-mono-tabular" style={{ color: 'var(--color-text-subtle)' }}>
                  Phone
                </dt>
                <dd className="font-mono-tabular">{PORTFOLIO_IDENTITY.phone}</dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Github className="w-4 h-4 mt-0.5 shrink-0" style={{ color: 'var(--color-secondary)' }} />
              <div>
                <dt className="text-xs font-mono-tabular" style={{ color: 'var(--color-text-subtle)' }}>
                  Profiles
                </dt>
                <dd className="flex flex-wrap items-center gap-3 mt-1">
                  <a
                    href={PORTFOLIO_IDENTITY.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline gap-1"
                    style={{ color: 'var(--color-secondary)' }}
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>{PORTFOLIO_IDENTITY.githubDisplay}</span>
                  </a>
                  <a
                    href={PORTFOLIO_IDENTITY.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline gap-1"
                    style={{ color: 'var(--color-secondary)' }}
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>{PORTFOLIO_IDENTITY.linkedinDisplay}</span>
                  </a>
                </dd>
              </div>
            </div>
          </dl>
        </motion.aside>
      </section>

      {/* 02. Technical Expertise */}
      <section className="pt-10 border-t" style={{ borderColor: 'var(--color-border)' }}>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-xs font-mono-tabular uppercase tracking-wider mb-2" style={{ color: 'var(--color-primary)' }}>
              Subsection 02
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              Technical Expertise
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter skills"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl border self-start lg:self-auto"
            style={{
              backgroundColor: 'var(--color-surface-glass)',
              borderColor: 'var(--color-border)',
            }}
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedSkillGroup === 'all'}
              onClick={() => setSelectedSkillGroup('all')}
              className="px-3 py-1.5 text-xs font-medium rounded-lg cursor-pointer whitespace-nowrap shrink-0"
              style={{
                backgroundColor: selectedSkillGroup === 'all' ? 'var(--color-primary)' : 'transparent',
                color: selectedSkillGroup === 'all' ? 'var(--color-on-primary)' : 'var(--color-text-muted)',
              }}
            >
              All
            </button>
            {SKILL_GROUPS.map((g) => {
              const active = selectedSkillGroup === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedSkillGroup(g.id)}
                  className="px-3 py-1.5 text-xs font-medium rounded-lg cursor-pointer whitespace-nowrap shrink-0"
                  style={{
                    backgroundColor: active ? 'var(--color-primary)' : 'transparent',
                    color: active ? 'var(--color-on-primary)' : 'var(--color-text-muted)',
                  }}
                >
                  {g.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleGroups.map((group, gIdx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: gIdx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl border p-6"
              style={{
                backgroundColor: 'var(--color-surface-glass)',
                borderColor: 'var(--color-border)',
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-base font-semibold">{group.label}</h3>
                <span className="text-xs font-mono-tabular" style={{ color: 'var(--color-text-subtle)' }}>
                  {group.items.length}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <motion.span
                    key={skill}
                    whileHover={{ y: -2, scale: 1.04 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex items-center px-3 py-1.5 rounded-lg border text-xs font-medium cursor-default"
                    style={{
                      backgroundColor: 'var(--color-bg)',
                      borderColor: 'var(--color-border)',
                      color: 'var(--color-text)',
                    }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 03. Education */}
      <section className="pt-10 border-t" style={{ borderColor: 'var(--color-border)' }}>
        <p className="text-xs font-mono-tabular uppercase tracking-wider mb-2" style={{ color: 'var(--color-secondary)' }}>
          Subsection 03
        </p>
        <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight mb-8">
          Education
        </h2>

        <div ref={timelineRef} className="relative pl-8 space-y-6 max-w-3xl">
          <div
            aria-hidden="true"
            className="absolute left-[11px] top-2 bottom-2 w-[2px]"
            style={{ backgroundColor: 'var(--color-border)' }}
          />
          <motion.div
            aria-hidden="true"
            className="absolute left-[11px] top-2 bottom-2 w-[2px] origin-top"
            style={{ scaleY: lineScaleY, background: 'var(--gradient-accent)' }}
          />

          {EDUCATION.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="relative rounded-2xl border p-6"
              style={{
                backgroundColor: 'var(--color-surface-glass)',
                borderColor: 'var(--color-border)',
              }}
            >
              <span
                aria-hidden="true"
                className="absolute -left-[29px] top-7 w-4 h-4 rounded-full border-2"
                style={{
                  backgroundColor: 'var(--color-bg)',
                  borderColor: idx === 0 ? 'var(--color-primary)' : 'var(--color-secondary)',
                }}
              />
              <div
                className="flex flex-wrap items-center gap-2 text-xs font-mono-tabular mb-2"
                style={{ color: 'var(--color-text-muted)' }}
              >
                <GraduationCap className="w-3.5 h-3.5" style={{ color: 'var(--color-primary)' }} />
                <span>{item.period}</span>
                <span aria-hidden="true">·</span>
                <span style={{ color: 'var(--color-accent)' }}>{item.score}</span>
              </div>
              <h3 className="font-display text-lg font-semibold">{item.institution}</h3>
              <p className="text-sm mt-0.5" style={{ color: 'var(--color-text-muted)' }}>
                {item.degree}
              </p>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
