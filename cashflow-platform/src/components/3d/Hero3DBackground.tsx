'use client';

import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, Box, Torus } from '@react-three/drei';
import * as THREE from 'three';

function FloatingCube({ position, scale, speed }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.005 * speed;
      meshRef.current.rotation.y += 0.005 * speed;
      meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * speed) * 0.3;
    }
  });
  
  return (
    <Float speed={speed} rotationIntensity={0.5} floatIntensity={0.5}>
      <Box ref={meshRef} position={position} scale={scale} castShadow>
        <meshStandardMaterial 
          color="#2F5D8A" 
          metalness={0.9} 
          roughness={0.2}
          emissive="#C97432"
          emissiveIntensity={0.2}
        />
      </Box>
    </Float>
  );
}

function FloatingSphere({ position, scale, speed }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.position.x = position[0] + Math.sin(state.clock.elapsedTime * speed) * 0.5;
      meshRef.current.position.z = position[2] + Math.cos(state.clock.elapsedTime * speed) * 0.5;
    }
  });
  
  return (
    <Float speed={speed} rotationIntensity={0.3} floatIntensity={0.3}>
      <Sphere ref={meshRef} position={position} scale={scale} castShadow>
        <meshStandardMaterial 
          color="#D4AF37" 
          metalness={0.95} 
          roughness={0.1}
          emissive="#D4AF37"
          emissiveIntensity={0.3}
        />
      </Sphere>
    </Float>
  );
}

function FloatingTorus({ position, scale, speed }: any) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x += 0.01 * speed;
      meshRef.current.rotation.z += 0.005 * speed;
    }
  });
  
  return (
    <Float speed={speed} rotationIntensity={0.4} floatIntensity={0.4}>
      <Torus ref={meshRef} position={position} scale={scale} args={[1, 0.3, 16, 32]} castShadow>
        <meshStandardMaterial 
          color="#C97432" 
          metalness={0.9} 
          roughness={0.2}
          emissive="#C97432"
          emissiveIntensity={0.4}
        />
      </Torus>
    </Float>
  );
}

function Particles() {
  const particlesRef = useRef<THREE.Points>(null);
  const particleCount = 100;
  
  const particles = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount * 3; i++) {
    particles[i] = (Math.random() - 0.5) * 20;
  }
  
  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });
  
  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={particleCount}
          array={particles}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#D4AF37" transparent opacity={0.6} />
    </points>
  );
}

function Scene3D() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#D4AF37" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#2F5D8A" />
      <spotLight position={[0, 10, 0]} intensity={0.8} color="#C97432" angle={0.3} penumbra={1} />
      
      <FloatingCube position={[-3, 2, -2]} scale={[0.8, 0.8, 0.8]} speed={0.8} />
      <FloatingCube position={[4, -1, -3]} scale={[0.6, 0.6, 0.6]} speed={1.2} />
      <FloatingCube position={[-2, -2, -4]} scale={[0.5, 0.5, 0.5]} speed={1} />
      
      <FloatingSphere position={[3, 1, -2]} scale={[0.6, 0.6, 0.6]} speed={0.6} />
      <FloatingSphere position={[-4, 0, -3]} scale={[0.4, 0.4, 0.4]} speed={0.9} />
      
      <FloatingTorus position={[0, 0, -5]} scale={[0.8, 0.8, 0.8]} speed={0.7} />
      <FloatingTorus position={[2, -1, -4]} scale={[0.5, 0.5, 0.5]} speed={1.1} />
      
      <Particles />
    </>
  );
}

export default function Hero3DBackground() {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
        <Scene3D />
      </Canvas>
    </div>
  );
}
