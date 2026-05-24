/*
 * Parking lot — asphalt ground plane in front of the church + painted
 * parking stripes via a procedural shader.
 *
 * The plane stretches from in front of the portico steps out toward
 * the parking-lot vanishing point at +Z. Stripes repeat across the
 * surface and fade out near the camera-far edge so the lot doesn't
 * look tiled.
 *
 * Custom shader instead of a texture so we don't ship a stripe PNG
 * and zero asset 404 risk.
 */
'use client';

import * as THREE from 'three';
import { useMemo } from 'react';

interface ParkingLotProps {
  /** Center position of the lot */
  position?: [number, number, number];
  /** Lot dimensions [width, depth] */
  size?: [number, number];
}

const ASPHALT_COLOR = '#2A2520';
const STRIPE_COLOR = '#D4C8B5';

const PARKING_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const PARKING_FRAG = /* glsl */ `
  uniform vec3 uAsphalt;
  uniform vec3 uStripe;
  uniform float uStripeWidth;     // 0..1 of one repeat
  uniform float uStripeSpacing;   // 0..1
  uniform float uStripeLength;    // 0..1 of stripe along its length
  uniform vec2 uRepeats;          // how many parking spots across × deep
  varying vec2 vUv;

  void main() {
    // Tile the UV by repeats
    vec2 tiled = vUv * uRepeats;
    vec2 cell = fract(tiled);

    // Stripes are vertical bands at cell.x edges
    float stripeMaskX = step(cell.x, uStripeWidth) + step(1.0 - uStripeWidth, cell.x);
    // Stripes only span the front portion of each cell (toward the building)
    float stripeMaskY = step(cell.y, uStripeLength);
    float stripe = stripeMaskX * stripeMaskY;

    // Fade stripes far from the building (vUv.y near 1.0 = far edge)
    float distanceFade = 1.0 - smoothstep(0.55, 0.98, vUv.y);

    // Slight asphalt color variation (cheap noise)
    float noise = fract(sin(dot(vUv * 23.0, vec2(12.9898, 78.233))) * 43758.5453);
    vec3 asphaltVar = uAsphalt + vec3(noise * 0.03 - 0.015);

    vec3 col = mix(asphaltVar, uStripe, stripe * distanceFade);
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function ParkingLot({
  position = [0, 0.01, 18],
  size = [55, 30],
}: ParkingLotProps) {
  const geometry = useMemo(() => new THREE.PlaneGeometry(size[0], size[1], 1, 1), [size]);

  const material = useMemo(() => {
    return new THREE.ShaderMaterial({
      vertexShader: PARKING_VERT,
      fragmentShader: PARKING_FRAG,
      uniforms: {
        uAsphalt: { value: new THREE.Color(ASPHALT_COLOR) },
        uStripe: { value: new THREE.Color(STRIPE_COLOR) },
        uStripeWidth: { value: 0.03 },
        uStripeSpacing: { value: 0.0 },
        uStripeLength: { value: 0.55 },
        uRepeats: { value: new THREE.Vector2(12, 4) },
      },
    });
  }, []);

  return (
    <mesh
      position={position}
      rotation={[-Math.PI / 2, 0, 0]}
      geometry={geometry}
      material={material}
      receiveShadow
    />
  );
}
