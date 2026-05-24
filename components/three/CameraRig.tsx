/*
 * v3 Camera Rig — the cinematographer for "Cross the Threshold".
 *
 * The spine of the v3 experience is a continuous CAMERA WALK PATH through
 * the church. ScrollTrigger publishes a 0..1 progress value; this rig reads
 * it and positions the camera along a Catmull-Rom curve that threads through
 * 7 architectural waypoints.
 *
 * Spatial layout (right-handed, Y-up):
 *   • Building geometry sits with its front facing +Z (the parking lot side)
 *   • Camera enters from far +Z (parking lot) and walks toward -Z (sanctuary)
 *   • Eye-height = 1.7 (average human standing height in meters)
 *   • Portico opening at z ≈ +4, lobby z ≈ 0, sanctuary doors z ≈ -3,
 *     pulpit z ≈ -12
 *
 * Three layered motions:
 *   1. Walk-path: position + lookAt interpolated along the Catmull-Rom curve
 *   2. Walking bob: small sinusoidal vertical oscillation while the visitor
 *      is "moving" (only active during transitions between scene anchors)
 *   3. Mouse parallax: subtle camera offset based on cursor x/y
 *
 * Bug Audit: Pure math at module top is safe — THREE.Vector3 constructors
 * do not touch DOM/window.
 */
'use client';

import * as THREE from 'three';
import { useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { useScene } from '@/components/three/SceneController';

interface Waypoint {
  /** Scene boundary progress threshold this waypoint aligns with */
  p: number;
  /** Camera position at this waypoint */
  pos: [number, number, number];
  /** What the camera is looking at */
  look: [number, number, number];
  /** True if camera is "walking" between this waypoint and the next (adds bob) */
  walking?: boolean;
}

// 7 waypoints + 1 anchor for the dawn-fall-in entrance + 1 for the final settle
const WAYPOINTS: Waypoint[] = [
  // Load entrance — high drone shot above the building
  { p: 0.0,  pos: [0, 14, 28], look: [0, 3, 0],   walking: false },
  // Scene 1 anchor — Approach: standing in parking lot
  { p: 0.10, pos: [0, 1.7, 20], look: [0, 4, 0],  walking: true },
  // Scene 2 anchor — Portico: just outside the doors
  { p: 0.24, pos: [0, 1.7, 6],  look: [0, 2.2, 0], walking: true },
  // Scene 3 anchor — Welcome: inside the lobby
  { p: 0.38, pos: [0, 1.7, 1],  look: [0, 1.7, -4], walking: true },
  // Scene 4 anchor — Sanctuary Doors: standing in front of them
  { p: 0.50, pos: [0, 1.7, -3], look: [0, 1.7, -7], walking: false },
  // Scene 5 anchor — inside the sanctuary, walking the aisle
  { p: 0.62, pos: [0, 1.7, -8], look: [0, 1.7, -14], walking: true },
  // Scene 5b — settled at the pulpit, facing forward
  { p: 0.70, pos: [0, 1.7, -12], look: [0, 1.7, -18], walking: false },
  // Scene 6 anchor — Outward: 180° turn at the pulpit, facing the back doors
  { p: 0.78, pos: [0, 1.7, -12], look: [0, 1.7, 0], walking: false },
  // Scene 7 anchor — return: face forward again, slightly lifted
  { p: 0.92, pos: [0, 1.8, -12], look: [0, 1.7, -18], walking: false },
  // Final settle — slightly lift and pull back as lights dim
  { p: 1.0,  pos: [0, 1.9, -10], look: [0, 1.7, -16], walking: false },
];

function smoothstep(t: number) {
  const x = Math.max(0, Math.min(1, t));
  return x * x * (3 - 2 * x);
}

// Find the two waypoints bracketing the given progress + interpolation t in [0..1]
function bracket(p: number): { a: Waypoint; b: Waypoint; t: number } {
  for (let i = 0; i < WAYPOINTS.length - 1; i++) {
    const a = WAYPOINTS[i];
    const b = WAYPOINTS[i + 1];
    if (p >= a.p && p <= b.p) {
      const span = b.p - a.p || 1;
      return { a, b, t: (p - a.p) / span };
    }
  }
  // Out of range: clamp to ends
  if (p < WAYPOINTS[0].p) {
    return { a: WAYPOINTS[0], b: WAYPOINTS[0], t: 0 };
  }
  const last = WAYPOINTS[WAYPOINTS.length - 1];
  return { a: last, b: last, t: 0 };
}

// Pre-built Catmull-Rom curves for position and lookAt — smoother than
// per-segment linear interpolation across the 10-waypoint sequence
const positionCurve = new THREE.CatmullRomCurve3(
  WAYPOINTS.map((w) => new THREE.Vector3(w.pos[0], w.pos[1], w.pos[2])),
  false,
  'catmullrom',
  0.5
);
const lookAtCurve = new THREE.CatmullRomCurve3(
  WAYPOINTS.map((w) => new THREE.Vector3(w.look[0], w.look[1], w.look[2])),
  false,
  'catmullrom',
  0.5
);

// Reusable temp objects — never allocate per frame
const _pos = new THREE.Vector3();
const _look = new THREE.Vector3();

export function CameraRig() {
  const { camera } = useThree();
  const sceneRef = useScene();
  const startTime = useRef(performance.now());

  useFrame((_, dt) => {
    const { progress, mouseX, mouseY } = sceneRef.current;

    // 1. Sample the curves at the eased progress
    const eased = smoothstep(progress);
    positionCurve.getPoint(eased, _pos);
    lookAtCurve.getPoint(eased, _look);

    // 2. Walking bob — small sinusoidal vertical oscillation when between
    // a "walking: true" waypoint and the next. Only applies while moving.
    const { a } = bracket(progress);
    const t = (performance.now() - startTime.current) / 1000;
    let bob = 0;
    if (a.walking) {
      // Speed = 2.4 Hz (slightly slower than a real walk so the camera feels
      // measured, not anxious). Amplitude = 2cm.
      bob = Math.sin(t * 2.4 * Math.PI) * 0.022;
    } else {
      // Standing still — micro-breath only
      bob = Math.sin(t * 0.18) * 0.012;
    }

    // 3. Mouse parallax — subtle horizontal + vertical lookAt shift
    const parallaxX = mouseX * 0.18;
    const parallaxY = -mouseY * 0.10;

    // Compose target position
    const targetX = _pos.x + parallaxX * 0.2;
    const targetY = _pos.y + bob + parallaxY * 0.2;
    const targetZ = _pos.z;

    // Framerate-independent smoothing toward target
    const smooth = 1 - Math.pow(0.001, dt);
    camera.position.x += (targetX - camera.position.x) * smooth;
    camera.position.y += (targetY - camera.position.y) * smooth;
    camera.position.z += (targetZ - camera.position.z) * smooth;

    // LookAt — apply parallax shift too
    _look.x += parallaxX * 0.5;
    _look.y += parallaxY * 0.5;
    camera.lookAt(_look);
  });

  return null;
}
