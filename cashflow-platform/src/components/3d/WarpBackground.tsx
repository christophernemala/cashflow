'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

// Liquid metal warp background
function WarpMesh() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(20, 20, 64, 64);
    const positions = geo.attributes.position;
    
    for (let i = 0; i < positions.count; i++) {
      const x = positions.getX(i);
      const y = positions.getY(i);
      const wave = Math.sin(x * 0.5) * Math.cos(y * 0.5) * 0.3;
      positions.setZ(i, wave);
    }
    
    geo.computeVertexNormals();
    return geo;
  }, []);
  
  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime;
      const positions = meshRef.current.geometry.attributes.position;
      
      for (let i = 0; i < positions.count; i++) {
        const x = positions.getX(i);
        const y = positions.getY(i);
        const wave1 = Math.sin(x * 0.3 + time * 0.5) * Math.cos(y * 0.3 + time * 0.3);
        const wave2 = Math.sin(x * 0.5 - time * 0.3) * Math.cos(y * 0.5 - time * 0.2);
        positions.setZ(i, (wave1 + wave2) * 0.4);
      }
      
      positions.needsUpdate = true;
      meshRef.current.geometry.computeVertexNormals();
      meshRef.current.rotation.z = time * 0.05;
    }
  });
  
  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, 0, -5]}>
      <meshStandardMaterial
        color="#9CA3AF"
        metalness={0.95}
        roughness={0.1}
        emissive="#D4AF37"
        emissiveIntensity={0.1}
        wireframe={false}
      />
    </mesh>
  );
}

export default function WarpBackground() {
  return (
    <div className="absolute inset-0 w-full h-full opacity-30">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#D4AF37" />
        <pointLight position={[-10, -5, 5]} intensity={0.5} color="#9CA3AF" />
        <WarpMesh />
      </Canvas>
    </div>
  );
}
