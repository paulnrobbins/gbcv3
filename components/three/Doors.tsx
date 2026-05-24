/*
 * Double doors with scroll-driven open animation.
 *
 * Two hinged panels that swing INWARD as Scene 2 (Portico) progress
 * advances. Open range: progress 0.18 → 0.26 (the back half of Scene 2,
 * just before the visitor "enters" the lobby in Scene 3).
 *
 * Each door is a thin BoxGeometry with its pivot on the outer edge.
 * Open angle: 0 (closed) → ~90° (fully open, lying parallel to the wall).
 *
 * Material: warm wood-tone with subtle gilt trim. Door handles are tiny
 * BoxGeometry inserts so the panels read as doors rather than slabs.
 *
 * Reads scene progress via useScene every frame — no React re-renders.
 */
'use client';

import * as THREE from 'three';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScene } from '@/components/three/SceneController';

interface DoorsProps {
  /** Center position of the closed door pair (the gap between the two panels) */
  position?: [number, number, number];
  /** Total width of both doors combined */
  width?: number;
  /** Door height */
  height?: number;
  /** Scroll range over which doors transition from closed (start) → open (end) */
  openRange?: [number, number];
  /** Max open angle in radians (Math.PI / 2 = 90°) */
  maxAngle?: number;
}

const DOOR_WOOD = '#5A3E26';     // dark stained oak
const DOOR_TRIM = '#C8964A';     // gilt accent
const HANDLE = '#8A7050';

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function Doors({
  position = [0, 1.5, 2],
  width = 2.4,
  height = 3.0,
  openRange = [0.18, 0.26],
  maxAngle = Math.PI * 0.55,
}: DoorsProps) {
  const leftHingeRef = useRef<THREE.Group>(null);
  const rightHingeRef = useRef<THREE.Group>(null);
  const sceneRef = useScene();

  const halfW = width / 2;

  const woodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: DOOR_WOOD, roughness: 0.7, metalness: 0.05 }),
    []
  );
  const trimMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: DOOR_TRIM,
        roughness: 0.3,
        metalness: 0.8,
        emissive: '#3A2810',
        emissiveIntensity: 0.1,
      }),
    []
  );
  const handleMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: HANDLE, roughness: 0.4, metalness: 0.6 }),
    []
  );

  useFrame(() => {
    const p = sceneRef.current.progress;
    const t = smoothstep(openRange[0], openRange[1], p);
    // Left door swings in (rotates negative around Y at its right edge / hinge on the left)
    if (leftHingeRef.current) {
      leftHingeRef.current.rotation.y = -t * maxAngle;
    }
    // Right door mirrors
    if (rightHingeRef.current) {
      rightHingeRef.current.rotation.y = t * maxAngle;
    }
  });

  return (
    <group position={position}>
      {/* Left door — hinge group at the outer-left edge */}
      <group ref={leftHingeRef} position={[-halfW, 0, 0]}>
        <DoorPanel width={halfW} height={height} woodMat={woodMat} trimMat={trimMat} handleMat={handleMat} handleSide="right" />
      </group>

      {/* Right door — hinge group at the outer-right edge */}
      <group ref={rightHingeRef} position={[halfW, 0, 0]}>
        <DoorPanel width={halfW} height={height} woodMat={woodMat} trimMat={trimMat} handleMat={handleMat} handleSide="left" />
      </group>
    </group>
  );
}

interface DoorPanelProps {
  width: number;
  height: number;
  woodMat: THREE.Material;
  trimMat: THREE.Material;
  handleMat: THREE.Material;
  /** Which side of the panel the handle sits on (toward the door's free edge) */
  handleSide: 'left' | 'right';
}

function DoorPanel({ width, height, woodMat, trimMat, handleMat, handleSide }: DoorPanelProps) {
  // The hinge group's origin is at the OUTER edge; the panel extends inward.
  // For the left door, the panel extends to +X (into the gap).
  // For the right door (mirrored), we re-use the same logic — the parent group
  // sits at +halfW, panel extends to -X. To avoid two variants, we lay out
  // the panel mirrored based on handleSide.
  const dir = handleSide === 'right' ? 1 : -1;
  const panelX = (width / 2) * dir;
  const handleX = (width - 0.1) * dir;

  return (
    <group>
      {/* Panel */}
      <mesh position={[panelX, 0, 0]} material={woodMat} castShadow receiveShadow>
        <boxGeometry args={[width, height, 0.08]} />
      </mesh>

      {/* Vertical gilt trim line down the door */}
      <mesh position={[panelX - dir * width * 0.35, 0, 0.045]} material={trimMat}>
        <boxGeometry args={[0.02, height * 0.86, 0.005]} />
      </mesh>

      {/* Handle */}
      <mesh position={[handleX, 0, 0.06]} material={handleMat} castShadow>
        <boxGeometry args={[0.04, 0.6, 0.05]} />
      </mesh>
    </group>
  );
}
