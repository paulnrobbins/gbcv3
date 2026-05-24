/*
 * Church interior — lobby + sanctuary inner walls/floor/ceiling + arched
 * windows + acoustic absorber panels + chairs + pulpit + interior doors.
 *
 * Sits INSIDE the exterior box from ChurchExterior. All inner walls are
 * inset by ~0.1 units from the outer walls to avoid z-fighting.
 *
 * Coordinate frame (matches ChurchExterior + CameraRig):
 *   • Lobby interior: z = -2 to +2, walls at x = ±3
 *   • Sanctuary interior: z = -15 to -2, walls at x = ±5.9
 *   • Sanctuary floor at y = 0, ceiling at y = 7.9
 *
 * Cream walls + light wood floor + white acoustic-tile ceiling, matching
 * the actual GBC sanctuary video.
 */
'use client';

import * as THREE from 'three';
import { useMemo } from 'react';
import { Chairs } from '@/components/three/Chairs';
import { Pulpit } from '@/components/three/Pulpit';
import { SanctuaryInteriorDoors } from '@/components/three/SanctuaryInteriorDoors';

const WALL_CREAM = '#D9CFB8';        // warm cream interior walls
const CEILING_WHITE = '#F4ECDC';     // warm-white acoustic tile
const FLOOR_WOOD = '#A87858';        // warm tan wood floor (matches video)
const FLOOR_CARPET = '#8A6B4A';      // back-row carpet (lobby + behind chairs)
const TRIM_DARK = '#3A2818';
const WINDOW_GLOW = '#FFE5B0';
const PANEL_SLAT = '#8A7050';        // wood slat acoustic panels

const LOBBY_Z_FRONT = 2;      // facing the portico (visitor's first step in)
const LOBBY_Z_BACK = -2;      // facing the sanctuary doors
const SANCTUARY_Z_FRONT = -2; // sanctuary doors
const SANCTUARY_Z_BACK = -15; // back of sanctuary (behind cross)
const INTERIOR_W_HALF = 5.9;  // sanctuary interior half-width (exterior box is 12 wide)
const LOBBY_W_HALF = 3.0;     // lobby is narrower than sanctuary
const CEILING_Y = 7.9;
const FLOOR_Y = 0;
const WALL_THICKNESS = 0.1;

export function ChurchInterior() {
  const wallMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: WALL_CREAM, roughness: 0.92, metalness: 0 }),
    []
  );
  const ceilingMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: CEILING_WHITE, roughness: 0.95, metalness: 0 }),
    []
  );
  const floorWoodMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: FLOOR_WOOD, roughness: 0.7, metalness: 0.05 }),
    []
  );
  const floorCarpetMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: FLOOR_CARPET, roughness: 0.95, metalness: 0 }),
    []
  );
  const windowMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: WINDOW_GLOW,
        emissive: '#FFD49A',
        emissiveIntensity: 0.32,
        roughness: 0.25,
        metalness: 0.1,
      }),
    []
  );
  const windowTrimMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: TRIM_DARK, roughness: 0.7, metalness: 0.15 }),
    []
  );
  const slatMat = useMemo(
    () => new THREE.MeshStandardMaterial({ color: PANEL_SLAT, roughness: 0.85, metalness: 0.05 }),
    []
  );

  // Sanctuary side wall — with three arched window cutouts + acoustic slat panels
  const sideWallGeo = useMemo(
    () => new THREE.BoxGeometry(WALL_THICKNESS, CEILING_Y, SANCTUARY_Z_FRONT - SANCTUARY_Z_BACK),
    []
  );

  return (
    <group>
      {/* === LOBBY === */}
      {/* Lobby floor (carpet) */}
      <mesh
        position={[0, FLOOR_Y + 0.01, (LOBBY_Z_FRONT + LOBBY_Z_BACK) / 2]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={floorCarpetMat}
        receiveShadow
      >
        <planeGeometry args={[LOBBY_W_HALF * 2, LOBBY_Z_FRONT - LOBBY_Z_BACK]} />
      </mesh>
      {/* Lobby left wall */}
      <mesh
        position={[-LOBBY_W_HALF, CEILING_Y / 2, (LOBBY_Z_FRONT + LOBBY_Z_BACK) / 2]}
        material={wallMat}
        receiveShadow
      >
        <boxGeometry args={[WALL_THICKNESS, CEILING_Y, LOBBY_Z_FRONT - LOBBY_Z_BACK]} />
      </mesh>
      {/* Lobby right wall */}
      <mesh
        position={[LOBBY_W_HALF, CEILING_Y / 2, (LOBBY_Z_FRONT + LOBBY_Z_BACK) / 2]}
        material={wallMat}
        receiveShadow
      >
        <boxGeometry args={[WALL_THICKNESS, CEILING_Y, LOBBY_Z_FRONT - LOBBY_Z_BACK]} />
      </mesh>
      {/* Lobby ceiling */}
      <mesh
        position={[0, CEILING_Y - 0.05, (LOBBY_Z_FRONT + LOBBY_Z_BACK) / 2]}
        rotation={[Math.PI / 2, 0, 0]}
        material={ceilingMat}
      >
        <planeGeometry args={[LOBBY_W_HALF * 2, LOBBY_Z_FRONT - LOBBY_Z_BACK]} />
      </mesh>

      {/* === SANCTUARY === */}
      {/* Sanctuary floor (wood) */}
      <mesh
        position={[0, FLOOR_Y + 0.01, (SANCTUARY_Z_FRONT + SANCTUARY_Z_BACK) / 2]}
        rotation={[-Math.PI / 2, 0, 0]}
        material={floorWoodMat}
        receiveShadow
      >
        <planeGeometry args={[INTERIOR_W_HALF * 2, SANCTUARY_Z_FRONT - SANCTUARY_Z_BACK]} />
      </mesh>

      {/* Sanctuary ceiling (warm-white acoustic tile) — bright above */}
      <mesh
        position={[0, CEILING_Y - 0.05, (SANCTUARY_Z_FRONT + SANCTUARY_Z_BACK) / 2]}
        rotation={[Math.PI / 2, 0, 0]}
        material={ceilingMat}
        receiveShadow
      >
        <planeGeometry args={[INTERIOR_W_HALF * 2, SANCTUARY_Z_FRONT - SANCTUARY_Z_BACK]} />
      </mesh>

      {/* Sanctuary left wall — solid cream */}
      <mesh
        position={[-INTERIOR_W_HALF, CEILING_Y / 2, (SANCTUARY_Z_FRONT + SANCTUARY_Z_BACK) / 2]}
        material={wallMat}
        geometry={sideWallGeo}
        receiveShadow
      />

      {/* Sanctuary right wall */}
      <mesh
        position={[INTERIOR_W_HALF, CEILING_Y / 2, (SANCTUARY_Z_FRONT + SANCTUARY_Z_BACK) / 2]}
        material={wallMat}
        geometry={sideWallGeo}
        receiveShadow
      />

      {/* Sanctuary back wall (behind the cross) — at z = SANCTUARY_Z_BACK */}
      <mesh
        position={[0, CEILING_Y / 2, SANCTUARY_Z_BACK + WALL_THICKNESS / 2]}
        material={wallMat}
        receiveShadow
      >
        <boxGeometry args={[INTERIOR_W_HALF * 2, CEILING_Y, WALL_THICKNESS]} />
      </mesh>

      {/* Arched windows along the side walls — 3 per side */}
      <ArchedWindowRow side="left" windowMat={windowMat} windowTrimMat={windowTrimMat} />
      <ArchedWindowRow side="right" windowMat={windowMat} windowTrimMat={windowTrimMat} />

      {/* Acoustic slat panels between windows — narrow vertical wood strips on side walls */}
      <AcousticPanels slatMat={slatMat} />

      {/* === FURNITURE === */}
      {/* Chairs — fill most of the sanctuary, leaving the front platform area clear */}
      <Chairs
        position={[0, 0, -8]}
        rows={8}
        chairsPerSide={9}
        rowSpacing={0.85}
        chairSpacing={0.56}
        aisleWidth={1.8}
      />

      {/* Pulpit + platform + cross at the front */}
      <Pulpit position={[0, 0, -13.5]} />

      {/* Interior doors at the sanctuary front (between lobby and sanctuary) */}
      <SanctuaryInteriorDoors position={[0, 1.5, -2]} />
    </group>
  );
}

interface ArchedWindowRowProps {
  side: 'left' | 'right';
  windowMat: THREE.Material;
  windowTrimMat: THREE.Material;
}

function ArchedWindowRow({ side, windowMat, windowTrimMat }: ArchedWindowRowProps) {
  // 3 windows per side, evenly spaced along the sanctuary depth
  const sideX = side === 'left' ? -INTERIOR_W_HALF + 0.06 : INTERIOR_W_HALF - 0.06;
  const positions = [-12, -8, -4]; // window center z-positions
  const winW = 0.9;
  const winH = 2.2;
  const winY = 3.4;

  return (
    <>
      {positions.map((z, i) => (
        <group key={`${side}-${i}`} position={[sideX, winY, z]}>
          {/* Window pane — rectangular bottom + arched top */}
          <mesh
            material={windowMat}
            rotation={side === 'left' ? [0, Math.PI / 2, 0] : [0, -Math.PI / 2, 0]}
          >
            <planeGeometry args={[winW, winH]} />
          </mesh>
          {/* Arched top half-circle */}
          <mesh
            position={[0, winH / 2 + 0.15, 0]}
            material={windowMat}
            rotation={side === 'left' ? [0, Math.PI / 2, 0] : [0, -Math.PI / 2, 0]}
          >
            <circleGeometry args={[winW / 2, 16, 0, Math.PI]} />
          </mesh>
          {/* Cross mullions */}
          <mesh
            position={side === 'left' ? [0.03, 0, 0] : [-0.03, 0, 0]}
            material={windowTrimMat}
            rotation={side === 'left' ? [0, Math.PI / 2, 0] : [0, -Math.PI / 2, 0]}
          >
            <planeGeometry args={[0.04, winH]} />
          </mesh>
          <mesh
            position={side === 'left' ? [0.03, 0, 0] : [-0.03, 0, 0]}
            material={windowTrimMat}
            rotation={side === 'left' ? [0, Math.PI / 2, 0] : [0, -Math.PI / 2, 0]}
          >
            <planeGeometry args={[winW, 0.04]} />
          </mesh>
        </group>
      ))}
    </>
  );
}

function AcousticPanels({ slatMat }: { slatMat: THREE.Material }) {
  // Vertical slat panels between the arched windows — 6 panels per side
  const positions = [-13.5, -10, -6, -2.5]; // z positions of panel groups
  const sideX = INTERIOR_W_HALF - 0.05;
  const panelHeight = 1.8;
  const panelY = 5.5;
  const slatCount = 8;
  const slatW = 0.05;
  const slatSpacing = 0.12;
  const panelWidth = slatCount * slatSpacing;

  return (
    <>
      {(['left', 'right'] as const).map((side) =>
        positions.map((z, i) => (
          <group
            key={`${side}-panel-${i}`}
            position={[side === 'left' ? -sideX : sideX, panelY, z]}
          >
            {Array.from({ length: slatCount }).map((_, s) => (
              <mesh
                key={s}
                position={[0, 0, -panelWidth / 2 + s * slatSpacing]}
                material={slatMat}
                rotation={side === 'left' ? [0, Math.PI / 2, 0] : [0, -Math.PI / 2, 0]}
              >
                <boxGeometry args={[slatW, panelHeight, 0.03]} />
              </mesh>
            ))}
          </group>
        ))
      )}
    </>
  );
}
