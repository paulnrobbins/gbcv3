/*
 * Church exterior assembly — dome + connecting wings + sanctuary box + portico.
 *
 * World-space layout (camera walks down +Z to -Z along the sanctuary axis):
 *
 *                   ← parking lot →           camera enters
 *                                                from +Z
 *
 *   (dome)    (connector)      (portico)
 *   x=-12     x=-4             x=0, z=+4
 *               (sanctuary)
 *               x=0, z=-8
 *
 * The visitor's walk path (CameraRig keyframes) is aligned with x=0, so
 * the portico and sanctuary axis are dead-center. The dome and connector
 * are visible peripherally — especially in Scene 1 from the parking lot
 * where the camera is far back and can see the whole building silhouette.
 *
 * Doors are NOT mounted here — they're a separate component (animated)
 * mounted at the portico's door opening in BuildingWorld assembly.
 */
'use client';

import * as THREE from 'three';
import { useMemo } from 'react';
import { Dome } from '@/components/three/Dome';
import { Portico } from '@/components/three/Portico';

const STUCCO_COLOR = '#D6C4A8';   // beige (dome wing exterior)
const WHITE_PAINT = '#F4ECDC';    // cream-white (sanctuary exterior)
const SHINGLE_COLOR = '#7A5840';  // brown shingle

export function ChurchExterior() {
  // Reusable materials
  const wallStuccoMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: STUCCO_COLOR, roughness: 0.92, metalness: 0 }),
    []
  );
  const wallWhiteMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: WHITE_PAINT, roughness: 0.88, metalness: 0 }),
    []
  );
  const roofShingleMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: SHINGLE_COLOR, roughness: 0.78, metalness: 0.04 }),
    []
  );

  return (
    <group>
      {/* Dome wing — on the left of the experience axis */}
      <Dome position={[-12, 0, -2]} radius={6.5} wallHeight={4} roofHeight={4.5} />

      {/* Connector wing — links dome to sanctuary; beige stucco walls + shingle roof */}
      <group position={[-5, 0, -2]}>
        <mesh position={[0, 2, 0]} material={wallStuccoMat} castShadow receiveShadow>
          <boxGeometry args={[6, 4, 6]} />
        </mesh>
        {/* Hipped roof (pyramid frustum) */}
        <mesh position={[0, 4.6, 0]} material={roofShingleMat} castShadow>
          <cylinderGeometry args={[1.6, 4.4, 1.4, 4, 1, false]} />
        </mesh>
      </group>

      {/* Sanctuary box — white walls, vaulted interior (~25-30 ft real ceiling),
          behind the portico. Wider than v2's first cut to match the real
          floor plate (~12 wide × 14 deep). */}
      <group position={[0, 0, -8]}>
        {/* Walls — tall enough for the real vaulted interior */}
        <mesh position={[0, 4.0, 0]} material={wallWhiteMat} castShadow receiveShadow>
          <boxGeometry args={[12, 8.0, 14]} />
        </mesh>
        {/* Hipped shingle roof above sanctuary */}
        <mesh position={[0, 8.85, 0]} material={roofShingleMat} castShadow>
          <cylinderGeometry args={[2.4, 8.6, 1.6, 4, 1, false]} />
        </mesh>
      </group>

      {/* Portico — the white columned entrance, centered on the sanctuary axis */}
      <Portico position={[0, 0, 4]} width={6} depth={4} height={4.6} />

      {/* Small steps in front of the portico */}
      <mesh position={[0, 0.08, 7.8]} material={wallWhiteMat} castShadow>
        <boxGeometry args={[5.6, 0.16, 1.4]} />
      </mesh>
      <mesh position={[0, 0.24, 7.0]} material={wallWhiteMat} castShadow>
        <boxGeometry args={[5.0, 0.16, 1.0]} />
      </mesh>
    </group>
  );
}
