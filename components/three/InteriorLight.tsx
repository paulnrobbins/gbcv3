/*
 * Interior lighting — modern recessed LED grid + warm window light.
 *
 * Per the actual GBC sanctuary video: bright modern LED pot lights in a
 * regular grid across the white ceiling, supplemented by natural daylight
 * through arched windows on the side walls. NOT dim/candlelit — this is
 * a contemporary worship space.
 *
 * We render this as one bright overhead area light + a softer hemisphere
 * fill + accent pools at the front stage area. Procedural — no shadow
 * casting from individual pot lights (would be too expensive). Visual cue
 * for the LED grid is the geometry of the ceiling itself (see ChurchInterior).
 *
 * Auto-activates when camera enters the building (progress > 0.42), fading
 * up while OutdoorLight fades down. The crossover is invisible to the user
 * because the building geometry naturally occludes outdoor light at this
 * scroll position.
 */
'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScene } from '@/components/three/SceneController';

export function InteriorLight() {
  const overheadRef = useRef<THREE.RectAreaLight>(null);
  const hemiRef = useRef<THREE.HemisphereLight>(null);
  const stageSpotRef = useRef<THREE.SpotLight>(null);
  const windowFillRef = useRef<THREE.DirectionalLight>(null);
  const sceneRef = useScene();

  useFrame(() => {
    const p = sceneRef.current.progress;
    // Indoor presence 0..1 — ramps up from progress 0.32 (entering lobby) to 0.50
    const indoors = Math.max(0, Math.min(1, (p - 0.32) / 0.18));

    if (overheadRef.current) {
      overheadRef.current.intensity = indoors * 5.0;
    }
    if (hemiRef.current) {
      hemiRef.current.intensity = indoors * 0.55;
    }
    if (stageSpotRef.current) {
      // Stage lighting strongest in Scene 5 (peak progress 0.62)
      const stageFocus = Math.max(0, 1 - Math.abs(p - 0.62) / 0.2);
      stageSpotRef.current.intensity = indoors * (1.4 + stageFocus * 1.6);
    }
    if (windowFillRef.current) {
      // Warm window light from the side — peaks in mid-sanctuary scenes
      windowFillRef.current.intensity = indoors * 0.85;
    }
  });

  // Sanctuary interior is centered at z=-8 with floor at y=0 and ceiling ~y=8.
  // Lobby is at z=0.
  return (
    <>
      {/* Overhead — large rectangular area light simulating the recessed LED grid */}
      <rectAreaLight
        ref={overheadRef}
        position={[0, 7.7, -7]}
        rotation={[-Math.PI / 2, 0, 0]}
        width={10}
        height={12}
        color={'#FFF4DE'}
        intensity={0}
      />

      {/* Soft hemisphere fill — slight warm-cool tint for ambient */}
      <hemisphereLight
        ref={hemiRef}
        color={'#FFF1D6'}
        groundColor={'#3A2A1C'}
        intensity={0}
        position={[0, 5, -7]}
      />

      {/* Stage spotlight — washes the platform/lectern/cross at the front */}
      <spotLight
        ref={stageSpotRef}
        position={[0, 7, -10]}
        target-position={[0, 1.5, -13]}
        angle={0.55}
        penumbra={0.9}
        distance={18}
        color={'#FFE8C2'}
        intensity={0}
        castShadow={false}
      />

      {/* Window fill — warm side-light implying sunlight through arched windows.
          Two of them, one from each side (east + west window banks). */}
      <directionalLight
        ref={windowFillRef}
        position={[-8, 4, -8]}
        color={'#FFD8A0'}
        intensity={0}
      />
    </>
  );
}
