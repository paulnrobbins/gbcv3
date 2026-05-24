/*
 * The white columned portico — entrance to the sanctuary addition.
 *
 * Per the reference photo: white walls, pitched roof matching the rest of
 * the building, two large square columns flanking the front, double doors
 * recessed at the back. Functions as a covered drop-off.
 *
 * Geometry:
 *   • 2 thick rectangular columns at the front corners
 *   • A pitched roof (triangular prism) spanning between them and the wall
 *   • A back wall behind, with a recessed double-door opening
 *
 * Doors component is mounted SEPARATELY (animated via scroll) so its
 * lifecycle is independent of the static portico structure.
 */
'use client';

import * as THREE from 'three';
import { useMemo } from 'react';

interface PorticoProps {
  /** Center of the portico's footprint (under the roof, at ground level) */
  position?: [number, number, number];
  /** Width of the portico (door-perpendicular span) */
  width?: number;
  /** Depth of the portico (door-parallel span — how far out from the wall) */
  depth?: number;
  /** Height of the columns (ground to roof base) */
  height?: number;
}

const WHITE_PAINT = '#F4ECDC';        // cream-white walls/columns
const ROOF_SHINGLE = '#7A5840';       // matches dome roof
const TRIM_COLOR = '#A89072';

export function Portico({
  position = [0, 0, 4],
  width = 6,
  depth = 4,
  height = 4.6,
}: PorticoProps) {
  const colMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: WHITE_PAINT, roughness: 0.85, metalness: 0 }),
    []
  );
  const roofMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: ROOF_SHINGLE, roughness: 0.8, metalness: 0.04 }),
    []
  );
  const wallMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: WHITE_PAINT, roughness: 0.88, metalness: 0 }),
    []
  );
  const trimMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: TRIM_COLOR, roughness: 0.85, metalness: 0 }),
    []
  );

  // Pitched roof — a triangular prism rotated to sit on top
  // We build it as a custom BufferGeometry for the simple wedge shape
  const pitchedRoofGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const halfW = width * 0.55;
    const halfD = depth * 0.55;
    const rh = 1.4; // roof rise
    // 6 vertices forming a triangular prism
    const verts = new Float32Array([
      // bottom rectangle (lying flat)
      -halfW, 0, -halfD,
       halfW, 0, -halfD,
       halfW, 0,  halfD,
      -halfW, 0,  halfD,
      // ridge (running parallel to width)
      -halfW, rh, 0,
       halfW, rh, 0,
    ]);
    const indices = [
      // front pitched face
      0, 1, 5,  0, 5, 4,
      // back pitched face
      2, 3, 4,  2, 4, 5,
      // gable triangles (sides)
      0, 4, 3,
      1, 2, 5,
      // bottom (unseen)
      0, 3, 2,  0, 2, 1,
    ];
    g.setAttribute('position', new THREE.BufferAttribute(verts, 3));
    g.setIndex(indices);
    g.computeVertexNormals();
    return g;
  }, [width, depth]);

  // Column dimensions (square pillars matching photo)
  const colW = 0.7;
  const colXOffset = width / 2 - colW * 0.7;

  return (
    <group position={position}>
      {/* Left column */}
      <mesh
        position={[-colXOffset, height / 2, depth / 2 - colW * 0.5]}
        material={colMat}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[colW, height, colW]} />
      </mesh>

      {/* Right column */}
      <mesh
        position={[colXOffset, height / 2, depth / 2 - colW * 0.5]}
        material={colMat}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[colW, height, colW]} />
      </mesh>

      {/* Architrave / horizontal beam connecting the columns */}
      <mesh
        position={[0, height - 0.25, depth / 2 - colW * 0.5]}
        material={colMat}
        castShadow
      >
        <boxGeometry args={[width, 0.5, colW * 0.6]} />
      </mesh>

      {/* Side beams — connect columns to the back wall under the roof */}
      <mesh
        position={[-colXOffset, height - 0.25, 0]}
        material={colMat}
        castShadow
      >
        <boxGeometry args={[colW * 0.6, 0.5, depth - colW]} />
      </mesh>
      <mesh
        position={[colXOffset, height - 0.25, 0]}
        material={colMat}
        castShadow
      >
        <boxGeometry args={[colW * 0.6, 0.5, depth - colW]} />
      </mesh>

      {/* Pitched roof on top */}
      <mesh
        geometry={pitchedRoofGeo}
        material={roofMat}
        position={[0, height, 0]}
        castShadow
      />

      {/* Back wall — the actual building face behind the portico, with
          door opening cut out. We approximate the opening with two side
          panels + a header rather than CSG subtraction (cheap, looks fine). */}
      {(() => {
        const wallW = width;
        const wallH = height + 0.2;
        const doorW = 2.4;
        const doorH = 3.0;
        const sidePanelW = (wallW - doorW) / 2;
        const headerH = wallH - doorH;
        const zBack = -depth / 2;
        return (
          <group position={[0, wallH / 2, zBack]}>
            {/* Left panel */}
            <mesh
              position={[-(doorW / 2 + sidePanelW / 2), 0, 0]}
              material={wallMat}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[sidePanelW, wallH, 0.3]} />
            </mesh>
            {/* Right panel */}
            <mesh
              position={[doorW / 2 + sidePanelW / 2, 0, 0]}
              material={wallMat}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[sidePanelW, wallH, 0.3]} />
            </mesh>
            {/* Header above door */}
            <mesh
              position={[0, doorH / 2 + headerH / 2 - wallH / 2 + wallH, 0]}
              material={wallMat}
              castShadow
              receiveShadow
            >
              <boxGeometry args={[doorW, headerH, 0.3]} />
            </mesh>
            {/* Door trim frame */}
            <mesh position={[0, -wallH / 2 + doorH / 2, 0.15]} material={trimMat}>
              <boxGeometry args={[doorW + 0.15, doorH + 0.1, 0.05]} />
            </mesh>
          </group>
        );
      })()}
    </group>
  );
}
