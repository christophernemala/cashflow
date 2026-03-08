'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';
import * as THREE from 'three';

function Globe() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
  });
  
  return (
    <Sphere ref={meshRef} args={[2, 64, 64]}>
      <meshStandardMaterial
        color="#0B1220"
        metalness={0.3}
        roughness={0.7}
        wireframe
        transparent
        opacity={0.3}
      />
    </Sphere>
  );
}

function TradeArc({ start, end, color }: any) {
  const points = [];
  const steps = 30;
  
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = THREE.MathUtils.lerp(start.x, end.x, t);
    const y = THREE.MathUtils.lerp(start.y, end.y, t);
    const z = THREE.MathUtils.lerp(start.z, end.z, t) + Math.sin(t * Math.PI) * 0.5;
    points.push(new THREE.Vector3(x, y, z));
  }
  
  const curve = new THREE.CatmullRomCurve3(points);
  const geometry = new THREE.TubeGeometry(curve, 50, 0.01, 8, false);
  
  return (
    <mesh geometry={geometry}>
      <meshBasicMaterial color={color} transparent opacity={0.6} />
    </mesh>
  );
}

function TradeMarker({ position, label, color }: any) {
  return (
    <group position={position}>
      <Sphere args={[0.05, 16, 16]}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1}
        />
      </Sphere>
    </group>
  );
}

function Scene() {
  const locations = [
    { pos: [1.5, 0.5, 0], label: 'UAE', color: '#D4AF37' },
    { pos: [1.2, 0.3, -1], label: 'India', color: '#22C55E' },
    { pos: [-0.5, 1.5, 1], label: 'Europe', color: '#2F5D8A' },
    { pos: [1.8, -0.2, 0.5], label: 'China', color: '#D4AF37' },
  ];
  
  const trades = [
    { start: { x: 1.5, y: 0.5, z: 0 }, end: { x: 1.2, y: 0.3, z: -1 }, color: '#22C55E' },
    { start: { x: 1.5, y: 0.5, z: 0 }, end: { x: -0.5, y: 1.5, z: 1 }, color: '#2F5D8A' },
    { start: { x: 1.5, y: 0.5, z: 0 }, end: { x: 1.8, y: -0.2, z: 0.5 }, color: '#D4AF37' },
  ];
  
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#D4AF37" />
      
      <Globe />
      
      {locations.map((loc, i) => (
        <TradeMarker key={i} position={loc.pos} label={loc.label} color={loc.color} />
      ))}
      
      {trades.map((trade, i) => (
        <TradeArc key={i} {...trade} />
      ))}
    </>
  );
}

export default function GlobalTradeGlobe() {
  return (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 60 }}>
        <Scene />
      </Canvas>
    </div>
  );
}
