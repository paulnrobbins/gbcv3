/*
 * Pulpit — raised platform + wooden lectern at the front of the sanctuary.
 *
 * Per the video: a low platform with carpeted steps, a centered wooden
 * lectern (not a heavy boxed pulpit), wooden cross mounted on the back
 * wall above and behind. Worship setup behind (suggested via simple boxes
 * for piano + drum kit so the platform doesn't look empty).
 *
 * The geometry is intentionally simple — the platform reads as "the front
 * of the room" without modeling every microphone stand. Visitors recognize
 * the platform from the photo + video.
 */
'use client';

import * as THREE from 'three';
import { useMemo } from 'react';

const WOOD_DARK = '#4A2E1C';        // walnut-stained wood
const WOOD_MID = '#7A553A';         // medium oak
const CARPET = '#8A6B4A';           // warm tan carpet (from video)
const CROSS_WOOD = '#3A2818';       // darker wood for the wall cross
const STAGE_GREY = '#2C2A28';       // black-tinted stage trim

interface PulpitProps {
  /** Center position of the platform's front edge */
  position?: [number, number, number];
}

export function Pulpit({ position = [0, 0, -13] }: PulpitProps) {
  const woodDarkMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: WOOD_DARK, roughness: 0.55, metalness: 0.08 }),
    []
  );
  const woodMidMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: WOOD_MID, roughness: 0.6, metalness: 0.06 }),
    []
  );
  const carpetMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: CARPET, roughness: 0.95, metalness: 0 }),
    []
  );
  const crossMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: CROSS_WOOD, roughness: 0.4, metalness: 0.12 }),
    []
  );
  const stageTrimMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: STAGE_GREY, roughness: 0.75, metalness: 0.2 }),
    []
  );

  return (
    <group position={position}>
      {/* Two-step platform — back step is wider and taller */}
      {/* Front step (visitor-facing) */}
      <mesh position={[0, 0.12, 0]} material={carpetMat} castShadow receiveShadow>
        <boxGeometry args={[8.5, 0.24, 1.2]} />
      </mesh>
      {/* Back platform (where the worship team stands) */}
      <mesh position={[0, 0.42, -1.4]} material={carpetMat} castShadow receiveShadow>
        <boxGeometry args={[8.5, 0.84, 2.6]} />
      </mesh>
      {/* Stage edge trim — dark band along the front of each step */}
      <mesh position={[0, 0.12, 0.6]} material={stageTrimMat}>
        <boxGeometry args={[8.5, 0.04, 0.04]} />
      </mesh>
      <mesh position={[0, 0.84, -0.1]} material={stageTrimMat}>
        <boxGeometry args={[8.5, 0.04, 0.04]} />
      </mesh>

      {/* Lectern — wooden, centered on the lower platform */}
      <group position={[0, 0.24, 0]}>
        {/* Base */}
        <mesh position={[0, 0.45, 0]} material={woodDarkMat} castShadow>
          <boxGeometry args={[0.6, 0.9, 0.5]} />
        </mesh>
        {/* Slanted top reading surface */}
        <mesh position={[0, 0.95, 0.06]} rotation={[-0.22, 0, 0]} material={woodMidMat} castShadow>
          <boxGeometry args={[0.85, 0.04, 0.55]} />
        </mesh>
        {/* Vertical trim accent */}
        <mesh position={[0, 0.45, 0.26]} material={woodMidMat}>
          <boxGeometry args={[0.4, 0.8, 0.02]} />
        </mesh>
      </group>

      {/* Cross on the back wall, mounted high and centered behind the platform.
          Position relative to the pulpit: back wall is at z = -1 (relative),
          so cross sits at z = -1.05 (just in front of the wall). */}
      <group position={[0, 4.6, -1.05]}>
        {/* Vertical beam */}
        <mesh material={crossMat} castShadow>
          <boxGeometry args={[0.22, 2.6, 0.18]} />
        </mesh>
        {/* Horizontal beam */}
        <mesh position={[0, 0.6, 0]} material={crossMat} castShadow>
          <boxGeometry args={[1.4, 0.22, 0.18]} />
        </mesh>
      </group>

      {/* Worship team props — minimal hints so the platform doesn't read empty */}

      {/* Grand piano — black mass to the right of the platform */}
      <group position={[2.2, 0.84, -1.4]}>
        {/* Body */}
        <mesh position={[0, 0.45, 0]} material={stageTrimMat} castShadow receiveShadow>
          <boxGeometry args={[1.0, 0.6, 1.8]} />
        </mesh>
        {/* Lid (slightly raised) */}
        <mesh position={[0.1, 0.78, -0.2]} rotation={[0, 0, 0.1]} material={stageTrimMat} castShadow>
          <boxGeometry args={[1.05, 0.04, 1.5]} />
        </mesh>
        {/* Legs hint */}
        <mesh position={[-0.4, 0.3, -0.7]} material={stageTrimMat}>
          <boxGeometry args={[0.05, 0.6, 0.05]} />
        </mesh>
        <mesh position={[0.4, 0.3, -0.7]} material={stageTrimMat}>
          <boxGeometry args={[0.05, 0.6, 0.05]} />
        </mesh>
        <mesh position={[0, 0.3, 0.7]} material={stageTrimMat}>
          <boxGeometry args={[0.05, 0.6, 0.05]} />
        </mesh>
      </group>

      {/* Drum kit silhouette — simple boxes behind the platform on the left */}
      <group position={[-2.4, 0.84, -1.8]}>
        {/* Bass drum (large cylinder lying on side) */}
        <mesh position={[0, 0.4, 0]} rotation={[Math.PI / 2, 0, 0]} material={stageTrimMat} castShadow>
          <cylinderGeometry args={[0.4, 0.4, 0.5, 16, 1, false]} />
        </mesh>
        {/* Snare */}
        <mesh position={[0.5, 0.6, 0.2]} rotation={[Math.PI / 2, 0, 0]} material={stageTrimMat}>
          <cylinderGeometry args={[0.18, 0.18, 0.18, 12]} />
        </mesh>
        {/* Cymbal stand hint */}
        <mesh position={[-0.5, 0.9, 0.1]} material={stageTrimMat}>
          <boxGeometry args={[0.04, 1.5, 0.04]} />
        </mesh>
      </group>

      {/* Microphone stand at the lectern */}
      <mesh position={[0, 1.55, 0.06]} material={stageTrimMat}>
        <cylinderGeometry args={[0.015, 0.015, 0.6, 8]} />
      </mesh>
    </group>
  );
}
