/*
 * v3 Scene Controller — Cross the Threshold.
 *
 * Same ref-based pub/sub pattern as v2. Only the scene boundary thresholds
 * change — v3's 7 scenes correspond to walk-path waypoints rather than Bible
 * page-turns.
 *
 * Scene boundaries in normalized progress space:
 *   0.00 → 0.14   Scene 1 — Approach (parking lot)
 *   0.14 → 0.28   Scene 2 — Portico (walk to doors, doors open)
 *   0.28 → 0.42   Scene 3 — Welcome (inside lobby)
 *   0.42 → 0.56   Scene 4 — Sanctuary Doors (scripture at threshold)
 *   0.56 → 0.70   Scene 5 — Sanctuary (inside, walking the aisle)
 *   0.70 → 0.84   Scene 6 — Outward (180° turn, back doors open, missions globe)
 *   0.84 → 1.00   Scene 7 — Invitation (return to pulpit, close)
 *
 * Bug Audit Failure Mode #13: ScrollTrigger plugin already registered at module
 * top in lib/gsap.ts. This component only creates ScrollTrigger instances.
 */
'use client';

import { createContext, useContext, useEffect, useRef, type ReactNode, type MutableRefObject } from 'react';
import { gsap, ScrollTrigger } from '@/lib/gsap';

export interface SceneState {
  progress: number;       // 0..1 across the whole homepage scroll
  activeSceneIndex: number; // 0..6 — which of the 7 named scenes is "current"
  mouseX: number;         // -1..1 — normalized cursor x (parallax)
  mouseY: number;         // -1..1 — normalized cursor y
}

const initialState: SceneState = {
  progress: 0,
  activeSceneIndex: 0,
  mouseX: 0,
  mouseY: 0,
};

const SceneCtx = createContext<MutableRefObject<SceneState> | null>(null);

// v3 walk-path scene boundaries
export const SCENE_BOUNDS = [0.14, 0.28, 0.42, 0.56, 0.70, 0.84, 1.0];

// Named scenes for downstream code (per-scene foley triggers, etc.)
export const SCENE_NAMES = [
  'approach',
  'portico',
  'welcome',
  'sanctuary-doors',
  'sanctuary',
  'outward',
  'invitation',
] as const;
export type SceneName = (typeof SCENE_NAMES)[number];

function activeIndexFor(p: number): number {
  for (let i = 0; i < SCENE_BOUNDS.length; i++) {
    if (p < SCENE_BOUNDS[i]) return i;
  }
  return SCENE_BOUNDS.length - 1;
}

interface SceneControllerProps {
  children: ReactNode;
  triggerSelector?: string;
}

export function SceneController({ children, triggerSelector = 'main' }: SceneControllerProps) {
  const stateRef = useRef<SceneState>({ ...initialState });

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      const trigger = document.querySelector(triggerSelector) as HTMLElement | null;
      if (!trigger) return;

      const st = ScrollTrigger.create({
        trigger,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
        onUpdate: (self) => {
          const p = self.progress;
          stateRef.current.progress = p;
          stateRef.current.activeSceneIndex = activeIndexFor(p);
        },
      });

      const onMouse = (e: MouseEvent) => {
        const nx = (e.clientX / window.innerWidth) * 2 - 1;
        const ny = (e.clientY / window.innerHeight) * 2 - 1;
        stateRef.current.mouseX += (nx - stateRef.current.mouseX) * 0.25;
        stateRef.current.mouseY += (ny - stateRef.current.mouseY) * 0.25;
      };
      window.addEventListener('mousemove', onMouse, { passive: true });

      return () => {
        window.removeEventListener('mousemove', onMouse);
        st.kill();
      };
    });

    return () => {
      cancelAnimationFrame(raf);
      ScrollTrigger.getAll().forEach((t) => {
        if (t.vars.trigger instanceof Element && t.vars.trigger.matches(triggerSelector)) {
          t.kill();
        }
      });
    };
  }, [triggerSelector]);

  return <SceneCtx.Provider value={stateRef}>{children}</SceneCtx.Provider>;
}

export function useScene(): MutableRefObject<SceneState> {
  const ref = useContext(SceneCtx);
  if (!ref) {
    const local: MutableRefObject<SceneState> = { current: { ...initialState } };
    return local;
  }
  return ref;
}

// Touch GSAP so it doesn't get tree-shaken
void gsap;
