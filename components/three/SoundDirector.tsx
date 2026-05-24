/*
 * v3 SoundDirector — Cross the Threshold scene sound layer.
 *
 * Polls the scene state ref every frame and triggers position-appropriate
 * audio as the visitor walks through the church:
 *
 *   Scene 1 → 2  (parking lot → portico):    door-opening foley
 *   Scene 2 → 3  (portico → lobby):           footsteps shift to indoor + door close
 *   Scene 3 → 4  (lobby → sanctuary doors):  distant singing ambient enters
 *   Scene 4 → 5  (entering sanctuary):       interior door + organ pedal sustained
 *   Scene 5 → 6  (turning toward back):      whoosh + back doors open
 *   Scene 6 → 7  (return to pulpit):         organ resolve + ambient fade
 *
 * All audio is opt-in (AudioProvider default-muted). Missing files fail
 * silently per AudioProvider's Howler load handlers — the page works
 * whether audio assets are present or not.
 */
'use client';

import { useEffect, useRef } from 'react';
import { useScene } from '@/components/three/SceneController';
import { useAudio } from '@/components/providers/AudioProvider';
import type { SoundKey } from '@/lib/audio';

// Per-scene sound to trigger on the transition INTO that scene index
const SCENE_ENTRY_FOLEY: (SoundKey | null)[] = [
  null,              // Scene 0 (Approach) — already in outdoor ambient at load
  'foley.pageTurn1', // Scene 1 → 2 (Portico) — repurpose page-turn sound as door-opening foley until real one drops
  'foley.pageTurn2', // Scene 2 → 3 (Welcome / lobby entry)
  'foley.pageTurn3', // Scene 3 → 4 (Sanctuary doors)
  'foley.pageTurn1', // Scene 4 → 5 (entering sanctuary)
  'foley.pageTurn2', // Scene 5 → 6 (180° back doors)
  null,              // Scene 6 → 7 (return — just ambient resolve, no foley)
];

const ORGAN_PEDAL_PROGRESS = 0.42;   // organ enters as camera reaches sanctuary doors
const ORGAN_RESOLVE_PROGRESS = 0.72; // organ resolves as camera turns toward globe

export function SoundDirector() {
  const sceneRef = useScene();
  const { playOneShot, muted } = useAudio();
  const lastSceneIdx = useRef<number>(-1);
  const organStartedRef = useRef(false);
  const organResolvedRef = useRef(false);

  useEffect(() => {
    let raf = 0;

    const tick = () => {
      const { progress, activeSceneIndex } = sceneRef.current;

      // Scene-index transition → matching foley
      if (activeSceneIndex !== lastSceneIdx.current) {
        if (lastSceneIdx.current !== -1 && !muted) {
          const sound = SCENE_ENTRY_FOLEY[activeSceneIndex];
          if (sound) playOneShot(sound);
        }
        lastSceneIdx.current = activeSceneIndex;
      }

      // Organ pedal enters as visitor reaches sanctuary doors
      if (!organStartedRef.current && progress >= ORGAN_PEDAL_PROGRESS) {
        organStartedRef.current = true;
        playOneShot('organ.pedal');
      }
      // Organ resolves up as visitor turns toward back doors (Scene 6)
      if (!organResolvedRef.current && progress >= ORGAN_RESOLVE_PROGRESS) {
        organResolvedRef.current = true;
        playOneShot('organ.pedalResolve');
      }
      // Reset triggers when user scrolls back to start
      if (progress < 0.05) {
        organStartedRef.current = false;
        organResolvedRef.current = false;
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [sceneRef, playOneShot, muted]);

  return null;
}
