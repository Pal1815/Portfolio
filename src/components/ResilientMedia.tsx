import { useState } from 'react';
import { Film, ImageOff, Maximize2 } from 'lucide-react';
import type { ProjectMediaItem } from '../data/projects';

interface ResilientMediaProps {
  item: ProjectMediaItem;
  onZoomImage?: (item: ProjectMediaItem) => void;
}

function isUnpopulatedSrc(src: string): boolean {
  const trimmed = src.trim();
  return !trimmed || trimmed.startsWith('REPLACE_WITH_');
}

export default function ResilientMedia({ item, onZoomImage }: ResilientMediaProps) {
  const [failed, setFailed] = useState(false);
  const missing = isUnpopulatedSrc(item.src) || failed;
  const isPortraitMobile = item.aspect === 'portrait-mobile';

  // Hide optional screenshots gracefully if the file has not been added yet
  if (missing && item.optional) {
    return null;
  }

  return (
    <figure
      className="rounded-xl border p-4 space-y-3"
      style={{
        backgroundColor: 'rgba(7, 11, 20, 0.72)',
        borderColor: 'var(--color-border)',
      }}
    >
      <div className="flex items-center justify-between gap-2">
        <figcaption className="text-xs font-semibold" style={{ color: 'var(--color-text)' }}>
          {item.title}
        </figcaption>
        <span
          className="font-mono-tabular text-[11px] uppercase tracking-wider"
          style={{ color: 'var(--color-secondary)' }}
        >
          {item.type === 'video' ? 'Demo Video' : 'Screenshot'}
        </span>
      </div>

      {missing ? (
        <div
          className={
            isPortraitMobile
              ? 'mx-auto w-full max-w-[260px] aspect-[9/16] rounded-[1.75rem] border border-dashed flex flex-col items-center justify-center p-5 text-center gap-2.5'
              : 'w-full aspect-video rounded-lg border border-dashed flex flex-col items-center justify-center p-6 text-center gap-2.5'
          }
          style={{
            backgroundColor: 'rgba(14, 21, 37, 0.55)',
            borderColor: 'rgba(148, 163, 184, 0.25)',
          }}
        >
          {item.type === 'video' ? (
            <Film className="w-6 h-6" style={{ color: 'var(--color-primary)' }} />
          ) : (
            <ImageOff className="w-6 h-6" style={{ color: 'var(--color-secondary)' }} />
          )}
          <p className="text-xs font-medium" style={{ color: 'var(--color-text)' }}>
            Media asset not yet added
          </p>
          <p
            className="font-mono-tabular text-[11px] break-all max-w-xs"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Place file at <span style={{ color: 'var(--color-primary)' }}>public{item.src}</span>
          </p>
        </div>
      ) : isPortraitMobile ? (
        <div className="flex justify-center py-2">
          <div
            className="w-full max-w-[280px] aspect-[9/19] rounded-[2rem] border-4 p-1.5 shadow-2xl overflow-hidden flex items-center justify-center"
            style={{
              backgroundColor: '#04070d',
              borderColor: 'rgba(148, 163, 184, 0.3)',
            }}
          >
            {item.type === 'video' ? (
              <video
                src={item.src}
                controls
                playsInline
                preload="metadata"
                onError={() => setFailed(true)}
                className="w-full h-full object-contain rounded-[1.5rem] bg-black"
              />
            ) : (
              <button
                type="button"
                onClick={() => onZoomImage?.(item)}
                className="w-full h-full cursor-zoom-in block"
                aria-label={`Expand ${item.title}`}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  onError={() => setFailed(true)}
                  className="w-full h-full object-contain rounded-[1.5rem]"
                />
              </button>
            )}
          </div>
        </div>
      ) : (
        <div
          className={`relative w-full rounded-lg overflow-hidden border bg-black/40 flex items-center justify-center ${
            item.type === 'video' ? 'aspect-video' : ''
          }`}
          style={{ borderColor: 'var(--color-border)' }}
        >
          {item.type === 'video' ? (
            <video
              src={item.src}
              controls
              playsInline
              preload="metadata"
              onError={() => setFailed(true)}
              className="w-full h-full object-contain"
            />
          ) : (
            <>
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                onError={() => setFailed(true)}
                className="w-full max-h-[540px] object-contain"
              />
              {onZoomImage && (
                <button
                  type="button"
                  onClick={() => onZoomImage(item)}
                  aria-label={`Zoom ${item.title}`}
                  className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-[11px] font-mono-tabular cursor-pointer transition-colors hover:border-[var(--color-primary)]"
                  style={{
                    backgroundColor: 'rgba(7, 11, 20, 0.88)',
                    borderColor: 'var(--color-border)',
                    color: 'var(--color-text)',
                  }}
                >
                  <Maximize2 className="w-3 h-3" style={{ color: 'var(--color-primary)' }} />
                  <span>Expand</span>
                </button>
              )}
            </>
          )}
        </div>
      )}

      <p className="text-xs leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
        {item.caption}
      </p>
    </figure>
  );
}
