/*
 * v3 Master 3D Canvas — "Cross the Threshold" world.
 *
 * Phase 4 fully assembled:
 *   • Sky + outdoor light + church exterior (dome + portico + sanctuary box)
 *   • Animated portico doors + parking lot + tree line
 *   • Church interior (cream walls + light wood floor + acoustic-tile ceiling +
 *     arched windows + slat panels + chairs + pulpit + cross + interior doors)
 *   • Interior lighting that fades up as camera enters the building
 *   • Camera walk path through 7 scenes
 *   • Scripture text (Scene 4 — appears at the sanctuary threshold)
 *   • Photo billboards (lobby walls Scene 3 + sanctuary walls Scene 5)
 *   • Missions globe (Scene 6 — visible through the implied "back doors")
 *   • Event ribbons (Scene 7 — hanging from the pulpit edge)
 *
 * Every scene element wrapped in its own WorldErrorBoundary so a single
 * failure can't blank the world.
 */
'use client';

import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { TONE_MAPPING, OUTPUT_COLOR_SPACE, TONE_MAPPING_EXPOSURE } from '@/lib/three';
import { useQualityProfile } from '@/components/three/AdaptiveQuality';
import { useQualityTier } from '@/hooks/useQualityTier';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { WorldErrorBoundary } from '@/components/ui/WorldErrorBoundary';

import { CameraRig } from '@/components/three/CameraRig';
import { PostFX } from '@/components/three/PostFX';
import { SkyDome } from '@/components/three/SkyDome';
import { OutdoorLight } from '@/components/three/OutdoorLight';
import { InteriorLight } from '@/components/three/InteriorLight';
import { ChurchExterior } from '@/components/three/ChurchExterior';
import { ChurchInterior } from '@/components/three/ChurchInterior';
import { Doors } from '@/components/three/Doors';
import { ParkingLot } from '@/components/three/ParkingLot';
import { TreeLine } from '@/components/three/TreeLine';
import { ScriptureType } from '@/components/three/ScriptureType';
import { PhotoBillboard } from '@/components/three/PhotoBillboard';
import { GlobeMap } from '@/components/three/GlobeMap';
import { BookmarkRibbonField } from '@/components/three/BookmarkRibbon';
import type { CalendarEvent } from '@/types';
import type { MissionaryWithCoords } from '@/lib/missionaries';

export interface BuildingWorldProps {
  scriptureText: string;
  scriptureRef: string;
  events: CalendarEvent[];
  missionaries: MissionaryWithCoords[];
  lobbyPhotos: Array<{ src: string }>;
  sanctuaryPhotos: Array<{ src: string }>;
}

export function BuildingWorld({
  scriptureText,
  scriptureRef,
  events,
  missionaries,
  lobbyPhotos,
  sanctuaryPhotos,
}: BuildingWorldProps) {
  const profile = useQualityProfile();
  const tier = useQualityTier();
  const prefersReduced = useReducedMotion();

  if (prefersReduced || tier === 'low') {
    if (process.env.NODE_ENV === 'development') {
      // eslint-disable-next-line no-console
      console.info('[BuildingWorld] suppressed', { tier, prefersReduced });
    }
    return null;
  }

  if (process.env.NODE_ENV === 'development') {
    // eslint-disable-next-line no-console
    console.info('[BuildingWorld] rendering Phase 4 — full interior + exterior', {
      tier,
      dpr: profile.dpr,
      shadows: profile.shadows,
    });
  }

  return (
    <WorldErrorBoundary
      fallback={null}
      onError={(err) => {
        if (process.env.NODE_ENV === 'development') {
          // eslint-disable-next-line no-console
          console.error('[BuildingWorld] outer boundary caught', err);
        }
      }}
    >
      <div
        aria-hidden
        className="fixed inset-0 pointer-events-none"
        style={{ zIndex: 'var(--z-canvas, 0)' }}
      >
        <Canvas
          dpr={profile.dpr}
          shadows={profile.shadows}
          camera={{ position: [0, 1.7, 20], fov: 50, near: 0.1, far: 200 }}
          gl={{
            toneMapping: TONE_MAPPING,
            toneMappingExposure: TONE_MAPPING_EXPOSURE,
            outputColorSpace: OUTPUT_COLOR_SPACE,
            antialias: profile.postFX,
            powerPreference: 'high-performance',
          }}
          onCreated={() => {
            if (process.env.NODE_ENV === 'development') {
              // eslint-disable-next-line no-console
              console.info('[BuildingWorld] canvas created');
            }
          }}
        >
          {/* Camera */}
          <WorldErrorBoundary fallback={null}>
            <CameraRig />
          </WorldErrorBoundary>

          {/* Sky + outdoor lighting */}
          <WorldErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <SkyDome />
            </Suspense>
          </WorldErrorBoundary>
          <WorldErrorBoundary fallback={null}>
            <OutdoorLight />
          </WorldErrorBoundary>

          {/* Interior lighting (fades up as camera enters the building) */}
          <WorldErrorBoundary fallback={null}>
            <InteriorLight />
          </WorldErrorBoundary>

          {/* Exterior geometry */}
          <WorldErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <ChurchExterior />
            </Suspense>
          </WorldErrorBoundary>

          {/* Interior geometry (cream walls + chairs + pulpit + cross + ...) */}
          <WorldErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <ChurchInterior />
            </Suspense>
          </WorldErrorBoundary>

          {/* Animated portico doors (Scene 2) */}
          <WorldErrorBoundary fallback={null}>
            <Doors position={[0, 1.5, 2]} width={2.4} height={3.0} />
          </WorldErrorBoundary>

          {/* Ground + trees */}
          <WorldErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <ParkingLot />
            </Suspense>
          </WorldErrorBoundary>
          <WorldErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <TreeLine />
            </Suspense>
          </WorldErrorBoundary>

          {/* Scene 4 — scripture text rises at the sanctuary doors threshold */}
          <WorldErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <ScriptureType
                text={scriptureText}
                reference={scriptureRef}
                position={[0, 2.6, -5.5]}
                visibleRange={[0.42, 0.58]}
                gildRange={[0.44, 0.54]}
              />
            </Suspense>
          </WorldErrorBoundary>

          {/* Scene 3 — lobby photo billboards on the implied lobby walls */}
          {lobbyPhotos[0] && (
            <WorldErrorBoundary fallback={null}>
              <Suspense fallback={null}>
                <PhotoBillboard
                  src={lobbyPhotos[0].src}
                  position={[-2.85, 2.0, 0]}
                  size={[1.4, 1.6]}
                  tilt={Math.PI / 2}
                  visibleRange={[0.28, 0.44]}
                  seed={1.1}
                />
              </Suspense>
            </WorldErrorBoundary>
          )}
          {lobbyPhotos[1] && (
            <WorldErrorBoundary fallback={null}>
              <Suspense fallback={null}>
                <PhotoBillboard
                  src={lobbyPhotos[1].src}
                  position={[2.85, 2.0, 0]}
                  size={[1.4, 1.6]}
                  tilt={-Math.PI / 2}
                  visibleRange={[0.28, 0.44]}
                  seed={2.3}
                />
              </Suspense>
            </WorldErrorBoundary>
          )}

          {/* Scene 5 — sanctuary photo billboards on the side walls */}
          {sanctuaryPhotos[0] && (
            <WorldErrorBoundary fallback={null}>
              <Suspense fallback={null}>
                <PhotoBillboard
                  src={sanctuaryPhotos[0].src}
                  position={[-5.7, 3.2, -6]}
                  size={[1.4, 1.7]}
                  tilt={Math.PI / 2}
                  visibleRange={[0.56, 0.74]}
                  seed={3.1}
                />
              </Suspense>
            </WorldErrorBoundary>
          )}
          {sanctuaryPhotos[1] && (
            <WorldErrorBoundary fallback={null}>
              <Suspense fallback={null}>
                <PhotoBillboard
                  src={sanctuaryPhotos[1].src}
                  position={[5.7, 3.2, -6]}
                  size={[1.4, 1.7]}
                  tilt={-Math.PI / 2}
                  visibleRange={[0.56, 0.74]}
                  seed={4.3}
                />
              </Suspense>
            </WorldErrorBoundary>
          )}
          {sanctuaryPhotos[2] && (
            <WorldErrorBoundary fallback={null}>
              <Suspense fallback={null}>
                <PhotoBillboard
                  src={sanctuaryPhotos[2].src}
                  position={[-5.7, 3.2, -10]}
                  size={[1.4, 1.7]}
                  tilt={Math.PI / 2}
                  visibleRange={[0.58, 0.76]}
                  seed={5.5}
                />
              </Suspense>
            </WorldErrorBoundary>
          )}
          {sanctuaryPhotos[3] && (
            <WorldErrorBoundary fallback={null}>
              <Suspense fallback={null}>
                <PhotoBillboard
                  src={sanctuaryPhotos[3].src}
                  position={[5.7, 3.2, -10]}
                  size={[1.4, 1.7]}
                  tilt={-Math.PI / 2}
                  visibleRange={[0.58, 0.76]}
                  seed={6.7}
                />
              </Suspense>
            </WorldErrorBoundary>
          )}

          {/* Scene 6 — missions globe visible after 180° turn */}
          <WorldErrorBoundary fallback={null}>
            <Suspense fallback={null}>
              <GlobeMap missionaries={missionaries} />
            </Suspense>
          </WorldErrorBoundary>

          {/* Scene 7 — event ribbons hanging from the pulpit */}
          <WorldErrorBoundary fallback={null}>
            <BookmarkRibbonField events={events} />
          </WorldErrorBoundary>

          {/* Post-FX last */}
          <WorldErrorBoundary fallback={null}>
            <PostFX />
          </WorldErrorBoundary>
        </Canvas>
      </div>
    </WorldErrorBoundary>
  );
}
