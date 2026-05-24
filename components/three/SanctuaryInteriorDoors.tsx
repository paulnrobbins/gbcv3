/*
 * Interior sanctuary doors — between lobby (z = +1) and sanctuary
 * interior (z = -2). Wooden double doors that swing INTO the sanctuary
 * as the visitor enters Scene 5 (progress ~0.55).
 *
 * Same mechanics as the portico Doors component but with different open
 * range, color (lighter wood matching the lectern), and position.
 */
'use client';

import * as THREE from 'three';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScene } from '@/components/three/SceneController';

interface SanctuaryInteriorDoorsProps {
  position?: [number, number, number];
  width?: number;
  height?: number;
  openRange?: [number, number];
  maxAngle?: number;
}

const DOOR_WOOD = '#6A4A30';
const DOOR_TRIM = '#A88460';

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function SanctuaryInteriorDoors({
  position = [0, 1.5, -2],
  width = 2.2,
  height = 3.0,
  openRange = [0.50, 0.58],
  maxAngle = Math.PI * 0.5,
}: SanctuaryInteriorDoorsProps) {
  const leftHingeRef = useRef<THREE.Group>(null);
  const rightHingeRef = useRef<THREE.Group>(null);
  const sceneRef = useScene();

  const halfW = width / 2;

  const woodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: DOOR_WOOD, roughness: 0.65, metalness: 0.06 }),
    []
  );
  const trimMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: DOOR_TRIM, roughness: 0.5, metalness: 0.2 }),
    []
  );

  useFrame(() => {
    const p = sceneRef.current.progress;
    const t = smoothstep(openRange[0], openRange[1], p);
    if (leftHingeRef.current) leftHingeRef.current.rotation.y = -t * maxAngle;
    if (rightHingeRef.current) rightHingeRef.current.rotation.y = t * maxAngle;
  });

  return (
    <group position={position}>
      {/* Left panel — pivot at outer-left edge */}
      <group ref={leftHingeRef} position={[-halfW, 0, 0]}>
        <mesh position={[halfW / 2, 0, 0]} material={woodMat} castShadow receiveShadow>
          <boxGeometry args={[halfW, height, 0.06]} />
        </mesh>
        {/* Glass-pane window in the door's upper half */}
        <mesh position={[halfW / 2, height * 0.18, 0.035]}>
          <boxGeometry args={[halfW * 0.6, height * 0.42, 0.005]} />
          <meshStandardMaterial
            color={'#FFE5B8'}
            transparent
            opacity={0.55}
            roughness={0.2}
            metalness={0.05}
            emissive={'#3A2A1C'}
            emissiveIntensity={0.18}
          />
        </mesh>
        {/* Trim handle */}
        <mesh position={[halfW - 0.1, 0, 0.05]} material={trimMat} castShadow>
          <boxGeometry args={[0.04, 0.5, 0.04]} />
        </mesh>
      </group>

      {/* Right panel */}
      <group ref={rightHingeRef} position={[halfW, 0, 0]}>
        <mesh position={[-halfW / 2, 0, 0]} material={woodMat} castShadow receiveShadow>
          <boxGeometry args={[halfW, height, 0.06]} />
        </mesh>
        <mesh position={[-halfW / 2, height * 0.18, 0.035]}>
          <boxGeometry args={[halfW * 0.6, height * 0.42, 0.005]} />
          <meshStandardMaterial
            color={'#FFE5B8'}
            transparent
            opacity={0.55}
            roughness={0.2}
            metalness={0.05}
            emissive={'#3A2A1C'}
            emissiveIntensity={0.18}
          />
        </mesh>
        <mesh position={[-halfW + 0.1, 0, 0.05]} material={trimMat} castShadow>
          <boxGeometry args={[0.04, 0.5, 0.04]} />
        </mesh>
      </group>
    </group>
  );
}
