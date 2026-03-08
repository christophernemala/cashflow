'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Cylinder, Sphere, Torus } from '@react-three/drei';
import * as THREE from 'three';

// Central steel coil product
function SteelCoil() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.005;
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
    }
  });
  
  return (
    <group ref={meshRef}>
      <Cylinder args={[1, 1, 0.3, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#9CA3AF"
          metalness={1}
          roughness={0.05}
          emissive="#D4AF37"
          emissiveIntensity={0.2}
        />
      </Cylinder>
      <Torus args={[1.05, 0.03, 16, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial
          color="#D4AF37"
          metalness={0.9}
          roughness={0.1}
          emissive="#D4AF37"
          emissiveIntensity={0.5}
        />
      </Torus>
    </group>
  );
}

// Orbiting supply chain nodes
function OrbitNode({ radius, angle, label, color }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime;
      const x = Math.cos(time * 0.3 + angle) * radius;
      const z = Math.sin(time * 0.3 + angle) * radius;
      meshRef.current.position.set(x, 0, z);
      
      // Pulsing effect
      const scale = 1 + Math.sin(time * 2 + angle) * 0.1;
      meshRef.current.scale.setScalar(scale);
    }
  });
  
  return (
    <Sphere ref={meshRef} args={[0.15, 16, 16]}>
      <meshStandardMaterial
        color={color}
        metalness={0.8}
        roughness={0.2}
        emissive={color}
        emissiveIntensity={0.6}
      />
    </Sphere>
  );
}

// Orbit rings
function OrbitRing({ radius, color }: any) {
  return (
    <Torus args={[radius, 0.01, 16, 64]} rotation={[Math.PI / 2, 0, 0]}>
      <meshBasicMaterial color={color} transparent opacity={0.2} />
    </Torus>
  );
}

function Scene() {
  const nodes = [
    { radius: 2, angle: 0, label: 'Suppliers', color: '#22C55E' },
    { radius: 2, angle: Math.PI / 2, label: 'Factory', color: '#D4AF37' },
    { radius: 2, angle: Math.PI, label: 'Warehouse', color: '#2F5D8A' },
    { radius: 2, angle: (3 * Math.PI) / 2, label: 'Clients', color: '#22C55E' },
    { radius: 3, angle: Math.PI / 4, label: 'Bank', color: '#D4AF37' },
    { radius: 3, angle: (3 * Math.PI) / 4, label: 'Receivables', color: '#22C55E' },
    { radius: 3, angle: (5 * Math.PI) / 4, label: 'Payables', color: '#EF4444' },
    { radius: 3, angle: (7 * Math.PI) / 4, label: 'Operations', color: '#2F5D8A' },
  ];
  
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#D4AF37" />
      <pointLight position={[-5, -5, 5]} intensity={0.8} color="#9CA3AF" />
      <spotLight position={[0, 10, 0]} intensity={1} angle={0.5} penumbra={1} color="#D4AF37" />
      
      {/* Central steel coil */}
      <SteelCoil />
      
      {/* Orbit rings */}
      <OrbitRing radius={2} color="#9CA3AF" />
      <OrbitRing radius={3} color="#D4AF37" />
      
      {/* Orbiting nodes */}
      {nodes.map((node, i) => (
        <OrbitNode key={i} {...node} />
      ))}
    </>
  );
}

export default function OrbitingSupplyChain() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas camera={{ position: [0, 4, 6], fov: 60 }}>
        <Scene />
      </Canvas>
    </div>
  );
}
