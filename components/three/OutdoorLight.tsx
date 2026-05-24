/*
 * Outdoor lighting — sun (directional) + sky (hemisphere) + ambient fill.
 *
 * Pairs with SkyDome. Sun direction matches the sky's sun position so
 * shadows fall correctly. Light color shifts warm→cool slightly across
 * the scroll as the morning advances.
 *
 * For interior scenes (4-7), this stays mounted but at reduced intensity
 * — the interior lighting takes over via a separate InteriorLight (Phase 4).
 * Cross-fade is implicit: as the camera moves indoors, the building
 * geometry occludes most of the sun's contribution naturally.
 */
'use client';

import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScene } from '@/components/three/SceneController';
import { useQualityProfile } from '@/components/three/AdaptiveQuality';

export function OutdoorLight() {
  const profile = useQualityProfile();
  const sunRef = useRef<THREE.DirectionalLight>(null);
  const hemiRef = useRef<THREE.HemisphereLight>(null);
  const sceneRef = useScene();

  useFrame(() => {
    const p = sceneRef.current.progress;

    // Sun rises slightly + warms-to-cools across the scroll
    if (sunRef.current) {
      const elevation = 6 + p * 32;
      const azimuth = 110 + p * 8;
      const phi = THREE.MathUtils.degToRad(90 - elevation);
      const theta = THREE.MathUtils.degToRad(azimuth);
      const r = 30;
      sunRef.current.position.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );

      // Color: amber dawn → softer warm white by mid-morning
      const warmth = 1 - p * 0.5; // 1 at dawn, 0.5 at end
      sunRef.current.color.setHSL(0.08, 0.6, 0.55 + 0.1 * (1 - warmth));

      // Intensity: lift slightly as morning advances; drop sharply once
      // camera enters interior (Scene 4+) so the outdoor sun doesn't
      // overpower interior lighting
      const indoors = p > 0.42 ? Math.min(1, (p - 0.42) / 0.08) : 0;
      const baseIntensity = 1.4 + p * 0.4;
      sunRef.current.intensity = baseIntensity * (1 - indoors * 0.75);
    }

    if (hemiRef.current) {
      const indoors = p > 0.42 ? Math.min(1, (p - 0.42) / 0.08) : 0;
      hemiRef.current.intensity = 0.6 * (1 - indoors * 0.6);
    }
  });

  return (
    <>
      <ambientLight color={'#3a2a1c'} intensity={0.35} />
      <hemisphereLight
        ref={hemiRef}
        color={'#FFD49A'}
        groundColor={'#2A1F15'}
        intensity={0.6}
      />
      <directionalLight
        ref={sunRef}
        color={'#FFC080'}
        intensity={1.5}
        position={[16, 14, -10]}
        castShadow={profile.shadows}
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={1}
        shadow-camera-far={80}
        shadow-camera-left={-25}
        shadow-camera-right={25}
        shadow-camera-top={25}
        shadow-camera-bottom={-25}
        shadow-bias={-0.0005}
      />
    </>
  );
}
