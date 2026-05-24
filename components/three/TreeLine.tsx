/*
 * Tree line — low-poly tree silhouettes behind and beside the church.
 *
 * Instanced cone-shaped pines + spherical deciduous shapes scattered along
 * a curve behind the building, with subtle wind sway via vertex shader.
 *
 * Per the brief's "implied + atmospheric, never CAD-clarity" rule: trees
 * are intentionally low-detail silhouettes — they read as "Tennessee
 * tree line" not "render of individual oaks". The Hipster low-poly look
 * fits the painterly clay-rendering aesthetic the brief references.
 *
 * Skipped on 'low' tier (handled by parent gating).
 */
'use client';

import * as THREE from 'three';
import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useQualityProfile } from '@/components/three/AdaptiveQuality';

const TREE_GREEN_DARK = '#3A4A2A';
const TREE_GREEN_MID = '#56683E';
const TREE_TRUNK = '#3A2A1C';

interface TreePosition {
  x: number;
  z: number;
  scale: number;
  type: 'pine' | 'deciduous';
  seed: number;
}

const TREE_VERT = /* glsl */ `
  uniform float uTime;
  attribute float aSeed;
  varying vec3 vNormal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec3 p = position;
    // Subtle wind sway — only affects upper portion of tree (y > 0)
    float swayAmount = max(0.0, position.y) * 0.06;
    p.x += sin(uTime * 0.6 + aSeed * 8.0) * swayAmount;
    p.z += cos(uTime * 0.4 + aSeed * 5.0) * swayAmount * 0.6;
    gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(p, 1.0);
  }
`;

const TREE_FRAG = /* glsl */ `
  uniform vec3 uColorBase;
  uniform vec3 uColorHighlight;
  varying vec3 vNormal;
  void main() {
    // Simple lambertian wrap with warm sky tint on top
    vec3 light = normalize(vec3(0.3, 1.0, 0.5));
    float lambert = max(0.0, dot(vNormal, light));
    vec3 col = mix(uColorBase, uColorHighlight, lambert);
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function TreeLine() {
  const profile = useQualityProfile();

  // Tree positions distributed along an arc behind the building, plus a
  // few flanking the parking lot
  const trees = useMemo<TreePosition[]>(() => {
    const arr: TreePosition[] = [];
    // Back tree line (behind sanctuary, z = -20 to -28)
    for (let i = 0; i < 18; i++) {
      const x = -28 + i * 3.2 + (Math.random() - 0.5) * 1.4;
      const z = -22 - Math.random() * 6;
      arr.push({
        x,
        z,
        scale: 0.8 + Math.random() * 0.7,
        type: i % 3 === 0 ? 'deciduous' : 'pine',
        seed: Math.random(),
      });
    }
    // Side trees flanking the parking lot
    for (let i = 0; i < 8; i++) {
      arr.push({
        x: -22 - Math.random() * 3,
        z: 4 + i * 3 + (Math.random() - 0.5) * 1.5,
        scale: 0.7 + Math.random() * 0.5,
        type: i % 2 === 0 ? 'pine' : 'deciduous',
        seed: Math.random(),
      });
      arr.push({
        x: 22 + Math.random() * 3,
        z: 4 + i * 3 + (Math.random() - 0.5) * 1.5,
        scale: 0.7 + Math.random() * 0.5,
        type: i % 2 === 0 ? 'pine' : 'deciduous',
        seed: Math.random(),
      });
    }
    return arr;
  }, []);

  if (!profile.postFX && !profile.dustMotes) {
    // Medium / low tier — render fewer trees (just the back line)
    return <TreeInstances trees={trees.slice(0, 12)} />;
  }
  return <TreeInstances trees={trees} />;
}

function TreeInstances({ trees }: { trees: TreePosition[] }) {
  return (
    <>
      <PineInstances trees={trees.filter((t) => t.type === 'pine')} />
      <DeciduousInstances trees={trees.filter((t) => t.type === 'deciduous')} />
      <TrunkInstances trees={trees} />
    </>
  );
}

function PineInstances({ trees }: { trees: TreePosition[] }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const geometry = useMemo(() => new THREE.ConeGeometry(1.2, 4.5, 6, 1), []);

  const seeds = useMemo(() => {
    const arr = new Float32Array(trees.length);
    trees.forEach((t, i) => { arr[i] = t.seed; });
    return arr;
  }, [trees]);

  useMemo(() => {
    if (!ref.current) return;
    const dummy = new THREE.Object3D();
    trees.forEach((t, i) => {
      dummy.position.set(t.x, 2.25 * t.scale, t.z);
      dummy.scale.setScalar(t.scale);
      dummy.updateMatrix();
      ref.current?.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));
  }, [trees, seeds]);

  useFrame((state) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  if (trees.length === 0) return null;

  return (
    <instancedMesh ref={ref} args={[geometry, undefined, trees.length]} castShadow>
      <shaderMaterial
        ref={matRef}
        vertexShader={TREE_VERT}
        fragmentShader={TREE_FRAG}
        uniforms={{
          uTime: { value: 0 },
          uColorBase: { value: new THREE.Color(TREE_GREEN_DARK) },
          uColorHighlight: { value: new THREE.Color(TREE_GREEN_MID) },
        }}
      />
    </instancedMesh>
  );
}

function DeciduousInstances({ trees }: { trees: TreePosition[] }) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);

  const geometry = useMemo(() => new THREE.SphereGeometry(1.6, 8, 6), []);

  const seeds = useMemo(() => {
    const arr = new Float32Array(trees.length);
    trees.forEach((t, i) => { arr[i] = t.seed; });
    return arr;
  }, [trees]);

  useMemo(() => {
    if (!ref.current) return;
    const dummy = new THREE.Object3D();
    trees.forEach((t, i) => {
      dummy.position.set(t.x, 2.8 * t.scale, t.z);
      dummy.scale.setScalar(t.scale);
      dummy.updateMatrix();
      ref.current?.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
    ref.current.geometry.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));
  }, [trees, seeds]);

  useFrame((state) => {
    if (matRef.current) {
      matRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  if (trees.length === 0) return null;

  return (
    <instancedMesh ref={ref} args={[geometry, undefined, trees.length]} castShadow>
      <shaderMaterial
        ref={matRef}
        vertexShader={TREE_VERT}
        fragmentShader={TREE_FRAG}
        uniforms={{
          uTime: { value: 0 },
          uColorBase: { value: new THREE.Color('#4A5A38') },
          uColorHighlight: { value: new THREE.Color('#6E7A4C') },
        }}
      />
    </instancedMesh>
  );
}

function TrunkInstances({ trees }: { trees: TreePosition[] }) {
  const ref = useRef<THREE.InstancedMesh>(null);

  const geometry = useMemo(() => new THREE.CylinderGeometry(0.18, 0.25, 1.4, 6), []);
  const material = useMemo(
    () => new THREE.MeshStandardMaterial({ color: TREE_TRUNK, roughness: 0.95, metalness: 0 }),
    []
  );

  useMemo(() => {
    if (!ref.current) return;
    const dummy = new THREE.Object3D();
    trees.forEach((t, i) => {
      dummy.position.set(t.x, 0.7 * t.scale, t.z);
      dummy.scale.setScalar(t.scale);
      dummy.updateMatrix();
      ref.current?.setMatrixAt(i, dummy.matrix);
    });
    ref.current.instanceMatrix.needsUpdate = true;
  }, [trees]);

  if (trees.length === 0) return null;
  return <instancedMesh ref={ref} args={[geometry, material, trees.length]} castShadow />;
}
