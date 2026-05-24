/*
 * GBC sanctuary chairs — stackable interlocking church chairs.
 *
 * Per the actual sanctuary video: slate-blue cloth back + seat, silver/grey
 * metal frame, back-pocket on each chair. Arranged in straight rows with a
 * central aisle, facing the platform at the front.
 *
 * Geometry per chair (4 separate meshes, instanced together):
 *   • Seat cushion — blue cloth box
 *   • Back cushion — blue cloth box (taller, thinner)
 *   • Frame — 4 silver legs + horizontal supports (rendered as one mesh)
 *   • Back-pocket band — darker cloth strip across the back
 *
 * Each chair component is its own InstancedMesh with matching matrices
 * — N chairs = 4 draw calls total, regardless of N.
 *
 * Layout: 8 rows deep × 9 chairs wide on each side of a central aisle.
 * (72 chairs per side, 144 total.) Configurable via props.
 */
'use client';

import * as THREE from 'three';
import { useMemo, useRef, useEffect } from 'react';

const CHAIR_CLOTH = '#5B6B85';      // slate-blue cloth (from video)
const CHAIR_CLOTH_DEEP = '#3A4A65'; // darker slate for the back-pocket band
const CHAIR_FRAME = '#B8B5AE';      // brushed silver / light grey metal

interface ChairsProps {
  /** Center position of the entire chair block */
  position?: [number, number, number];
  /** Number of rows (front to back) */
  rows?: number;
  /** Number of chairs per side (left or right of aisle) */
  chairsPerSide?: number;
  /** Distance between rows (front-back) */
  rowSpacing?: number;
  /** Distance between chairs in a row */
  chairSpacing?: number;
  /** Width of the central aisle */
  aisleWidth?: number;
}

const CHAIR_W = 0.52;
const CHAIR_D = 0.55;
const SEAT_H = 0.48;    // seat surface height
const BACK_H = 0.96;    // top of backrest height

export function Chairs({
  position = [0, 0, -8],
  rows = 8,
  chairsPerSide = 9,
  rowSpacing = 0.78,
  chairSpacing = 0.54,
  aisleWidth = 1.8,
}: ChairsProps) {
  const seatRef = useRef<THREE.InstancedMesh>(null);
  const backRef = useRef<THREE.InstancedMesh>(null);
  const frameRef = useRef<THREE.InstancedMesh>(null);
  const pocketRef = useRef<THREE.InstancedMesh>(null);

  // Compute chair positions on creation
  const positions = useMemo(() => {
    const out: Array<[number, number, number]> = [];
    const halfAisle = aisleWidth / 2;

    for (let r = 0; r < rows; r++) {
      const z = (r - rows / 2 + 0.5) * rowSpacing;
      // Left side (chairs to the left of aisle)
      for (let c = 0; c < chairsPerSide; c++) {
        const x = -(halfAisle + (chairsPerSide - 1 - c) * chairSpacing + chairSpacing / 2);
        out.push([x, 0, z]);
      }
      // Right side
      for (let c = 0; c < chairsPerSide; c++) {
        const x = halfAisle + c * chairSpacing + chairSpacing / 2;
        out.push([x, 0, z]);
      }
    }
    return out;
  }, [rows, chairsPerSide, rowSpacing, chairSpacing, aisleWidth]);

  const count = positions.length;

  // Chair component geometries — kept simple, instanced
  const seatGeo = useMemo(() => new THREE.BoxGeometry(CHAIR_W, 0.08, CHAIR_D - 0.05), []);
  const backGeo = useMemo(() => new THREE.BoxGeometry(CHAIR_W - 0.05, BACK_H - SEAT_H - 0.05, 0.07), []);
  const pocketGeo = useMemo(() => new THREE.BoxGeometry(CHAIR_W * 0.65, 0.18, 0.04), []);

  // Frame: composed of 4 vertical legs as a single merged mesh (cheap)
  const frameGeo = useMemo(() => {
    const legW = 0.035;
    const legH = SEAT_H;
    const offsetX = CHAIR_W / 2 - 0.06;
    const offsetZ = CHAIR_D / 2 - 0.08;

    // Use BufferGeometryUtils-equivalent manual merge
    const geos: THREE.BufferGeometry[] = [];
    const positions: Array<[number, number]> = [
      [-offsetX, -offsetZ],
      [ offsetX, -offsetZ],
      [-offsetX,  offsetZ],
      [ offsetX,  offsetZ],
    ];
    positions.forEach(([x, z]) => {
      const leg = new THREE.BoxGeometry(legW, legH, legW);
      leg.translate(x, legH / 2, z);
      geos.push(leg);
    });
    // Horizontal cross-brace at the back, between back legs
    const back = new THREE.BoxGeometry(CHAIR_W - 0.1, 0.03, 0.03);
    back.translate(0, SEAT_H * 0.6, offsetZ);
    geos.push(back);
    // Side rails
    const sideL = new THREE.BoxGeometry(0.03, 0.03, CHAIR_D - 0.16);
    sideL.translate(-offsetX, SEAT_H * 0.6, 0);
    geos.push(sideL);
    const sideR = new THREE.BoxGeometry(0.03, 0.03, CHAIR_D - 0.16);
    sideR.translate(offsetX, SEAT_H * 0.6, 0);
    geos.push(sideR);

    // Merge — naive concatenation works because all geos share the same attribute layout
    return mergeBoxGeometries(geos);
  }, []);

  // Materials
  const clothMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: CHAIR_CLOTH, roughness: 0.95, metalness: 0 }),
    []
  );
  const pocketMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: CHAIR_CLOTH_DEEP, roughness: 0.95, metalness: 0 }),
    []
  );
  const frameMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: CHAIR_FRAME, roughness: 0.45, metalness: 0.55 }),
    []
  );

  // Populate instance matrices — done in useEffect so the InstancedMesh refs
  // are guaranteed mounted
  useEffect(() => {
    const dummy = new THREE.Object3D();
    positions.forEach((p, i) => {
      // Seat
      dummy.position.set(p[0], SEAT_H, p[2]);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      seatRef.current?.setMatrixAt(i, dummy.matrix);

      // Back (slightly tilted back, sits behind the seat)
      dummy.position.set(p[0], SEAT_H + (BACK_H - SEAT_H) / 2 + 0.02, p[2] + CHAIR_D / 2 - 0.04);
      dummy.rotation.set(-0.08, 0, 0); // 5° recline
      dummy.updateMatrix();
      backRef.current?.setMatrixAt(i, dummy.matrix);

      // Frame
      dummy.position.set(p[0], 0, p[2]);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      frameRef.current?.setMatrixAt(i, dummy.matrix);

      // Pocket (on the back of the back-rest, visible from behind)
      dummy.position.set(p[0], SEAT_H + 0.30, p[2] + CHAIR_D / 2 + 0.02);
      dummy.rotation.set(0, 0, 0);
      dummy.updateMatrix();
      pocketRef.current?.setMatrixAt(i, dummy.matrix);
    });

    if (seatRef.current) seatRef.current.instanceMatrix.needsUpdate = true;
    if (backRef.current) backRef.current.instanceMatrix.needsUpdate = true;
    if (frameRef.current) frameRef.current.instanceMatrix.needsUpdate = true;
    if (pocketRef.current) pocketRef.current.instanceMatrix.needsUpdate = true;
  }, [positions]);

  return (
    <group position={position}>
      <instancedMesh ref={seatRef} args={[seatGeo, clothMat, count]} castShadow receiveShadow />
      <instancedMesh ref={backRef} args={[backGeo, clothMat, count]} castShadow receiveShadow />
      <instancedMesh ref={frameRef} args={[frameGeo, frameMat, count]} castShadow />
      <instancedMesh ref={pocketRef} args={[pocketGeo, pocketMat, count]} />
    </group>
  );
}

/**
 * Naive geometry merge — concatenates positions/normals/indices/uvs of multiple
 * BufferGeometries into one. Works for BoxGeometry inputs (matching attributes).
 * Avoids the BufferGeometryUtils dependency.
 */
function mergeBoxGeometries(geos: THREE.BufferGeometry[]): THREE.BufferGeometry {
  let totalPositions = 0;
  let totalIndices = 0;
  geos.forEach((g) => {
    totalPositions += (g.attributes.position?.array as Float32Array).length;
    totalIndices += g.index ? (g.index.array as Uint16Array).length : 0;
  });

  const positions = new Float32Array(totalPositions);
  const normals = new Float32Array(totalPositions);
  const indices = totalIndices > 0 ? new Uint32Array(totalIndices) : null;

  let pOff = 0;
  let iOff = 0;
  let vBase = 0;

  geos.forEach((g) => {
    const pos = g.attributes.position?.array as Float32Array;
    const norm = g.attributes.normal?.array as Float32Array;
    positions.set(pos, pOff);
    normals.set(norm, pOff);

    if (indices && g.index) {
      const idx = g.index.array as Uint16Array | Uint32Array;
      for (let k = 0; k < idx.length; k++) {
        indices[iOff + k] = idx[k] + vBase;
      }
      iOff += idx.length;
    }
    vBase += pos.length / 3;
    pOff += pos.length;
  });

  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  if (indices) merged.setIndex(new THREE.BufferAttribute(indices, 1));
  return merged;
}
