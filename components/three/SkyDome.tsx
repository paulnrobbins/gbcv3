/*
 * Procedural sky — Preetham atmospheric scattering via drei <Sky>.
 *
 * Drei's Sky is procedural, no asset file needed — zero 404 risk
 * (Bug Audit Failure Mode #4 avoided entirely).
 *
 * Sun position advances slightly across the scroll: scene 1 starts at
 * just-after-dawn (sun low, warm orange tint), by the time the visitor
 * reaches the sanctuary (Scene 5) it's mid-morning (sun higher, sky
 * lighter, less orange). Subtle, on purpose — the visitor experiences
 * the morning advancing without noticing the literal sun moving.
 *
 * Sun position is the ONLY motion in the sky; haze, turbidity etc.
 * stay constant so the sky doesn't churn.
 */
'use client';

import { useRef } from 'react';
import { Sky } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScene } from '@/components/three/SceneController';

interface SkyDomeProps {
  /** When true, the sun rises subtly across the scroll. Off in dev to keep things predictable. */
  animate?: boolean;
}

export function SkyDome({ animate = true }: SkyDomeProps) {
  const sceneRef = useScene();
  const sunPosRef = useRef<[number, number, number]>([8, 2, -12]);

  // Sun position math:
  // - elevation 0..1 maps from low (~6°) at scroll start to mid (~38°) at scroll end
  // - azimuth stays roughly southeast (the actual orientation GBC faces, roughly)
  useFrame(() => {
    if (!animate) return;
    const p = sceneRef.current.progress;
    const elevation = 6 + p * 32;           // degrees above horizon
    const azimuth = 110 + p * 8;             // degrees from north (east-southeast)

    const phi = THREE.MathUtils.degToRad(90 - elevation);
    const theta = THREE.MathUtils.degToRad(azimuth);

    const r = 100;
    sunPosRef.current[0] = r * Math.sin(phi) * Math.cos(theta);
    sunPosRef.current[1] = r * Math.cos(phi);
    sunPosRef.current[2] = r * Math.sin(phi) * Math.sin(theta);
  });

  return (
    <Sky
      distance={450000}
      sunPosition={sunPosRef.current}
      // Slightly hazy warm dawn atmosphere
      mieCoefficient={0.005}
      mieDirectionalG={0.7}
      rayleigh={2.6}
      turbidity={5}
      inclination={0.2}
      azimuth={0.32}
    />
  );
}
