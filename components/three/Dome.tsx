/*
 * The GBC dome — octagonal-base pyramid with a small cupola.
 *
 * Per the reference photo: the GBC dome has 8-sided (octagonal) walls at
 * ground level with hipped/pyramid brown-shingle roof rising to a small
 * square cupola. NOT a true half-sphere.
 *
 * Geometry composed from primitives:
 *   • 8-sided CylinderGeometry for the wall ring (beige stucco)
 *   • 8-sided CylinderGeometry tapering to small top for the roof (brown shingle)
 *   • Small BoxGeometry for the cupola
 *   • Small ring of windows at ground level (BoxGeometry insets)
 *
 * Materials are MeshStandardMaterial with brand-appropriate roughness.
 * No PBR texture maps required — the geometry + color reads as the dome
 * silhouette without photo-real surface detail.
 */
'use client';

import * as THREE from 'three';
import { useMemo } from 'react';

interface DomeProps {
  /** Center position of the dome's footprint */
  position?: [number, number, number];
  /** Radius of the dome (from center to outer wall corner) */
  radius?: number;
  /** Height of the vertical wall section */
  wallHeight?: number;
  /** Height of the roof from wall top to cupola base */
  roofHeight?: number;
}

const STUCCO_COLOR = '#D6C4A8';      // warm beige (matches photo)
const SHINGLE_COLOR = '#7A5840';     // brown shingle (matches photo)
const CUPOLA_COLOR = '#3A2A1C';      // dark brown wood
const WINDOW_TRIM = '#A89072';

export function Dome({
  position = [-10, 0, -2],
  radius = 7,
  wallHeight = 4,
  roofHeight = 5,
}: DomeProps) {
  // 8-sided wall ring
  const wallGeo = useMemo(
    () => new THREE.CylinderGeometry(radius, radius, wallHeight, 8, 1, false),
    [radius, wallHeight]
  );

  // 8-sided tapered roof (pyramid-with-flat-top so the cupola has something to sit on)
  const roofGeo = useMemo(() => {
    const r = new THREE.CylinderGeometry(radius * 0.18, radius * 1.04, roofHeight, 8, 1, false);
    return r;
  }, [radius, roofHeight]);

  // Cupola: small octagonal lantern
  const cupolaWallGeo = useMemo(
    () => new THREE.CylinderGeometry(radius * 0.18, radius * 0.18, 0.7, 8, 1, false),
    [radius]
  );
  const cupolaRoofGeo = useMemo(
    () => new THREE.CylinderGeometry(0.02, radius * 0.22, 0.9, 8, 1, false),
    [radius]
  );

  // Window strip — 4 windows on the front-facing octagon faces
  const windowPositions = useMemo(() => {
    const positions: Array<{ pos: [number, number, number]; rot: number }> = [];
    // Place 3 windows on the front 3 octagonal faces (visible from parking lot side)
    // Octagon face indices facing +Z roughly: 2, 3, 4 (front-right, front, front-left)
    const angles = [Math.PI * 0.25, Math.PI * 0.5, Math.PI * 0.75];
    angles.forEach((angle) => {
      const r = radius * 0.96;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      positions.push({ pos: [x, wallHeight * 0.5, z], rot: angle - Math.PI / 2 });
    });
    return positions;
  }, [radius, wallHeight]);

  const wallMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: STUCCO_COLOR, roughness: 0.92, metalness: 0 }),
    []
  );
  const roofMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: SHINGLE_COLOR, roughness: 0.78, metalness: 0.04 }),
    []
  );
  const cupolaWallMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: '#F4ECDC', roughness: 0.88, metalness: 0 }),
    []
  );
  const cupolaRoofMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: CUPOLA_COLOR, roughness: 0.7, metalness: 0.1 }),
    []
  );
  const windowMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: '#FFE5B0',
        emissive: '#3A2A1C',
        emissiveIntensity: 0.06,
        roughness: 0.4,
        metalness: 0.1,
      }),
    []
  );
  const trimMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: WINDOW_TRIM, roughness: 0.85, metalness: 0 }),
    []
  );

  return (
    <group position={position}>
      {/* Wall ring — rotated 22.5° so a flat face points toward camera, not a corner */}
      <mesh
        geometry={wallGeo}
        material={wallMat}
        position={[0, wallHeight / 2, 0]}
        rotation={[0, Math.PI / 8, 0]}
        castShadow
        receiveShadow
      />

      {/* Roof — sits on top of wall, rotated to align octagonal faces */}
      <mesh
        geometry={roofGeo}
        material={roofMat}
        position={[0, wallHeight + roofHeight / 2, 0]}
        rotation={[0, Math.PI / 8, 0]}
        castShadow
        receiveShadow
      />

      {/* Cupola wall (small octagon at the top) */}
      <mesh
        geometry={cupolaWallGeo}
        material={cupolaWallMat}
        position={[0, wallHeight + roofHeight + 0.35, 0]}
        rotation={[0, Math.PI / 8, 0]}
        castShadow
      />

      {/* Cupola roof (small pointed top) */}
      <mesh
        geometry={cupolaRoofGeo}
        material={cupolaRoofMat}
        position={[0, wallHeight + roofHeight + 0.7 + 0.45, 0]}
        rotation={[0, Math.PI / 8, 0]}
      />

      {/* Windows */}
      {windowPositions.map((w, i) => (
        <group key={i} position={w.pos} rotation={[0, w.rot, 0]}>
          <mesh material={trimMat} position={[0, 0, 0.04]} castShadow>
            <boxGeometry args={[1.4, 1.6, 0.04]} />
          </mesh>
          <mesh material={windowMat} position={[0, 0, 0.07]}>
            <boxGeometry args={[1.2, 1.4, 0.02]} />
          </mesh>
        </group>
      ))}

      {/* Door entrance on the front face (south-facing) */}
      <group position={[0, wallHeight * 0.45, radius * 0.96]}>
        <mesh material={trimMat} castShadow>
          <boxGeometry args={[2.0, wallHeight * 0.85, 0.06]} />
        </mesh>
        <mesh material={cupolaRoofMat} position={[0, 0, 0.04]}>
          <boxGeometry args={[1.8, wallHeight * 0.78, 0.04]} />
        </mesh>
      </group>
    </group>
  );
}
