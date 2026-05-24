/*
 * Scene 5 — Inside the Sanctuary
 *
 * Camera walks down the center aisle in the Canvas. Photo billboards live
 * on the implied walls. The HTML carries the four Core Values, each
 * positioned with custom line-icons.
 *
 * Tier-aware: low-tier visitors see the same content + an HTML photo grid
 * (since the 3D billboards aren't available without a Canvas).
 */
'use client';

import Image from 'next/image';
import { useQualityTier } from '@/hooks/useQualityTier';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import {
  TeachTheWordIcon,
  CareForEachOtherIcon,
  WorshipTheLordIcon,
  ShareTheGospelIcon,
} from '@/components/ui/CoreValueIcon';

const CORE_VALUES = [
  { label: 'Teach the Word', Icon: TeachTheWordIcon, line: 'Verse by verse. Book by book. Trusting the text more than the cleverness around it.' },
  { label: 'Care for each other', Icon: CareForEachOtherIcon, line: 'Meals after surgery. Grief somebody else carries with you. A second chair pulled up without asking.' },
  { label: 'Worship the Lord', Icon: WorshipTheLordIcon, line: 'Old hymns. New songs. Voices that have been singing them for sixty years next to voices learning the chorus.' },
  { label: 'Share the Gospel', Icon: ShareTheGospelIcon, line: 'On four continents and on the next street over. The Great Commission isn’t outsourced.' },
];

interface SanctuaryProps {
  sanctuaryPhotos: Array<{ src: string }>;
}

export function Sanctuary({ sanctuaryPhotos }: SanctuaryProps) {
  const tier = useQualityTier();
  const prefersReduced = useReducedMotion();
  const showHtmlPhotos = tier === 'low' || prefersReduced;

  return (
    <section
      data-scene="sanctuary"
      aria-label="Inside the sanctuary"
      className="
        relative min-h-screen
        px-[var(--gutter)]
        py-[var(--section-gap)]
      "
    >
      {/* Soft bone field on the left where the value list lives */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, var(--bone) 0%, var(--bone) 35%, transparent 70%, transparent 100%)',
        }}
      />

      <div className="relative max-w-[var(--page-max)] mx-auto w-full grid md:grid-cols-12 gap-12 items-start">
        <div className="md:col-span-7">
          <p className="caption text-ink/55 mb-6">What we keep coming back to</p>
          <h2 className="display text-display-xl text-ink leading-[1.02] mb-12">
            Four convictions<br />that order this room.
          </h2>

          <ol className="space-y-9">
            {CORE_VALUES.map((v, i) => (
              <li key={v.label} className="grid grid-cols-[3rem_1fr] gap-6 items-start">
                <div className="flex flex-col items-center pt-1">
                  <span className="display text-display-md text-gilt leading-none">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <v.Icon className="text-gilt w-10 h-10 mt-3" />
                </div>
                <div>
                  <p className="display text-2xl text-ink leading-tight mb-2">{v.label}</p>
                  <p className="text-sm text-ink/75 leading-relaxed">{v.line}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Low-tier fallback gallery */}
        {showHtmlPhotos && sanctuaryPhotos.length > 0 && (
          <aside className="md:col-span-5 grid grid-cols-2 gap-3">
            {sanctuaryPhotos.slice(0, 4).map((p) => (
              <figure key={p.src} className="relative aspect-[4/5] bg-bone-warm overflow-hidden">
                <Image
                  src={p.src}
                  alt="Grace Bible Church sanctuary"
                  fill
                  className="object-cover"
                  sizes="(min-width: 768px) 22vw, 50vw"
                />
                <div
                  className="absolute inset-0 mix-blend-overlay"
                  style={{ background: 'rgba(200, 150, 74, 0.10)' }}
                />
              </figure>
            ))}
          </aside>
        )}
      </div>
    </section>
  );
}
