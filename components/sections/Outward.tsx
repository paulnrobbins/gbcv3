/*
 * Scene 6 — Outward
 *
 * Camera turns 180° at the pulpit and the back doors open onto the missions
 * globe. HTML carries the missionary count + Core Value + CTA. The 3D
 * GlobeMap (carried from v2) renders in the Canvas behind, framed by the
 * "open back doors" geometry.
 */
import { Button } from '@/components/ui/Button';

interface OutwardProps {
  missionaryCount: number;
}

export function Outward({ missionaryCount }: OutwardProps) {
  return (
    <section
      data-scene="outward"
      aria-label="Missions sent by Grace Bible Church"
      className="
        relative min-h-screen flex items-center
        px-[var(--gutter)]
        py-[var(--section-gap)]
        text-bone grain-overlay
      "
    >
      <div
        aria-hidden
        className="absolute inset-0"
        style={{ background: 'rgba(26, 20, 16, 0.74)' }}
      />

      <div className="relative max-w-[var(--page-max)] mx-auto w-full grid md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-7">
          <p className="caption text-bone/55 mb-6">Share the Gospel</p>
          <h2 className="display text-display-xl text-bone leading-[1.02]">
            We send people.<br />Here&rsquo;s where they are.
          </h2>
          <p className="mt-8 text-body-lg text-bone/75 max-w-xl leading-relaxed">
            {missionaryCount} families and ministries serve in East Tennessee, across
            the United States, and on four continents — translating Scripture,
            planting churches, training pastors, sitting with people who have never
            heard the name of Jesus.
          </p>
        </div>

        <div className="md:col-span-5 md:pl-8 md:border-l md:border-bone/15 space-y-6">
          <div>
            <p className="caption text-bone/50 mb-3">Sent from Dayton</p>
            <p className="display text-[6rem] md:text-[8rem] leading-none text-gilt">
              {missionaryCount}
            </p>
            <p className="text-sm text-bone/60 mt-2">missionaries on the field</p>
          </div>
          <Button href="/missions" variant="gilt">Pray for our missionaries</Button>
        </div>
      </div>
    </section>
  );
}
