import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const glowRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReducedMotion) return;

    const glow = glowRef.current;
    const ring = ringRef.current;
    if (!glow || !ring) return;

    let mouseX = -200;
    let mouseY = -200;
    let ringX = -200;
    let ringY = -200;
    let visible = false;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!visible) {
        visible = true;
        glow.style.opacity = '1';
        ring.style.opacity = '1';
      }
      glow.style.transform = `translate3d(${mouseX - 140}px, ${mouseY - 140}px, 0)`;

      const target = e.target as HTMLElement | null;
      const isInteractive = Boolean(target?.closest('a, button, [role="button"], input, textarea'));
      ring.style.borderColor = isInteractive ? 'var(--color-primary)' : 'var(--color-secondary)';
      ring.style.scale = isInteractive ? '1.35' : '1';
    };

    const onLeave = () => {
      visible = false;
      glow.style.opacity = '0';
      ring.style.opacity = '0';
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.22;
      ringY += (mouseY - ringY) * 0.22;
      ring.style.transform = `translate3d(${ringX - 12}px, ${ringY - 12}px, 0)`;
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={glowRef}
        aria-hidden="true"
        className="hidden md:block fixed top-0 left-0 w-[280px] h-[280px] rounded-full pointer-events-none z-10 opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(circle, var(--color-primary-soft) 0%, transparent 70%)',
        }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="hidden md:block fixed top-0 left-0 w-6 h-6 rounded-full border pointer-events-none z-50 opacity-0 transition-[opacity,scale,border-color] duration-200"
        style={{
          borderColor: 'var(--color-secondary)',
        }}
      />
    </>
  );
}
