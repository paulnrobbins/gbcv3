/*
 * Scene 3 — Welcome (inside the lobby)
 *
 * Visitor is inside. Lobby photos float on the implied walls in the Canvas
 * as PhotoBillboards. This HTML section carries the lobby caption + a
 * Send-a-connection-card CTA + (for low-tier visitors) the same photos
 * as an HTML gallery fallback.
 */
'use client';

import Image from 'next/image';
import { useQualityTier } from '@/hooks/useQualityTier';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { Button } from '@/components/ui/Button';

interface WelcomeProps {
  lobbyPhotos: Array<{ src: string }>;
}

export function Welcome({ lobbyPhotos }: WelcomeProps) {
  const tier = useQualityTier();
  const prefersReduced = useReducedMotion();
  const showHtmlPhotos = tier === 'low' || prefersReduced;

  return (
    <section
      data-scene="welcome"
      aria-label="Welcome to the lobby"
      className="
        relative min-h-screen
        px-[var(--gutter)]
        py-[var(--section-gap)]
      "
    >
      {/* Bone field on the left where the text lives */}
      <div
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to right, var(--bone) 0%, var(--bone) 38%, transparent 75%, transparent 100%)',
        }}
      />

      <div className="relative max-w-[var(--page-max)] mx-auto w-full grid md:grid-cols-12 gap-10 items-center">
        <div className="md:col-span-7">
          <p className="caption text-ink/55 mb-6">Inside</p>
          <h2 className="display text-display-xl text-ink leading-[1.02]">
            Coffee in the lobby,<br />conversation in the hall.
          </h2>
          <p className="mt-8 text-body-lg text-ink/80 max-w-xl leading-relaxed">
            Doors open at nine. The welcome desk is on the right as you come in,
            and one of the greeters will hand you a bulletin. Nursery check-in is
            down the hall on the left. If you brought kids — they&rsquo;ll be looked
            after by people who know what they&rsquo;re doing.
          </p>
          <div className="mt-8">
            <Button href="/visit" variant="gilt">
              What to expect first Sunday
            </Button>
          </div>
        </div>

        {/* Low-tier fallback gallery — only renders when 3D billboards aren't
            available. Photos pulled from the curated archive. */}
        {showHtmlPhotos && lobbyPhotos.length > 0 && (
          <div className="md:col-span-5 grid grid-cols-2 gap-3">
            {lobbyPhotos.slice(0, 4).map((p) => (
              <figure key={p.src} className="relative aspect-[4/5] bg-bone-warm overflow-hidden">
                <Image
                  src={p.src}
                  alt="Grace Bible Church lobby"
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
          </div>
        )}
      </div>
    </section>
  );
}
