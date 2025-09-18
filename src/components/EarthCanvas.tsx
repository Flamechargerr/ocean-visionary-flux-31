import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Sphere, useTexture, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

// Earth component with realistic textures and effects
function Earth({ onClick, hoveredRegion }: { onClick: (region: string) => void, hoveredRegion: string | null }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  
  // Load high-quality Earth textures
  const [colorMap, normalMap, specularMap] = useTexture([
    '/earth-day.jpg', // We'll generate this
    '/earth-normal.jpg', // We'll generate this  
    '/earth-specular.jpg' // We'll generate this
  ]);

  useFrame((state) => {
    if (meshRef.current) {
      // Slow rotation for cinematic effect
      meshRef.current.rotation.y += 0.002;
      
      // Subtle breathing effect
      const scale = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.01;
      meshRef.current.scale.setScalar(scale);
    }
  });

  const handleClick = (event: any) => {
    event.stopPropagation();
    // Calculate clicked region based on intersection point
    const point = event.point;
    if (point) {
      // Convert world position to ocean regions (simplified)
      const x = point.x;
      const z = point.z;
      
      if (x > 0 && z > 0) {
        onClick('arabian-sea');
      } else if (x < 0 && z > 0) {
        onClick('indian-ocean');
      } else {
        onClick('pacific-ocean');
      }
    } else {
      onClick('pacific-ocean');
    }
  };

  return (
    <group>
      <Sphere 
        ref={meshRef}
        args={[2, 64, 64]} 
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <meshPhysicalMaterial
          map={colorMap}
          normalMap={normalMap}
          roughnessMap={specularMap}
          roughness={0.8}
          metalness={0.1}
          clearcoat={0.05}
          clearcoatRoughness={0.1}
          transparent
          opacity={hovered ? 0.9 : 1.0}
        />
      </Sphere>
      
      {/* Ocean glow effect */}
      <Sphere args={[2.02, 32, 32]}>
        <meshBasicMaterial
          color="#0066ff"
          transparent
          opacity={hoveredRegion ? 0.1 : 0.05}
          side={THREE.BackSide}
        />
      </Sphere>
      
      {/* Atmosphere glow */}
      <Sphere args={[2.1, 32, 32]}>
        <meshBasicMaterial
          color="#87ceeb"
          transparent
          opacity={0.03}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  );
}

// Particles for space environment
function SpaceParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  
  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y += 0.0002;
      particlesRef.current.rotation.x += 0.0001;
    }
  });

  return (
    <>
      <Stars
        ref={particlesRef}
        radius={100}
        depth={50}
        count={5000}
        factor={4}
        saturation={0}
        fade
        speed={0.5}
      />
    </>
  );
}

// Camera controller for cinematic movements
function CameraController({ targetRegion }: { targetRegion: string | null }) {
  const { camera } = useThree();
  
  useEffect(() => {
    if (targetRegion) {
      // Animate camera to focus on selected region
      camera.position.set(0, 0, 8);
    }
  }, [targetRegion, camera]);
  
  return null;
}

interface EarthCanvasProps {
  onRegionSelect: (region: string) => void;
  selectedRegion: string | null;
  className?: string;
}

export default function EarthCanvas({ onRegionSelect, selectedRegion, className }: EarthCanvasProps) {
  const [hoveredRegion, setHoveredRegion] = useState<string | null>(null);

  return (
    <motion.div 
      className={`relative w-full h-full ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 2, ease: "easeOut" }}
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ 
          antialias: true, 
          alpha: true,
          powerPreference: "high-performance"
        }}
      >
        {/* Lighting setup for realistic Earth */}
        <ambientLight intensity={0.2} color="#ffffff" />
        <directionalLight
          position={[5, 3, 5]}
          intensity={1.5}
          color="#ffffff"
          castShadow
        />
        <pointLight position={[-5, -3, -5]} intensity={0.3} color="#4488ff" />
        <pointLight position={[0, 0, 10]} intensity={0.2} color="#ff6b6b" />
        
        {/* Controls for interaction */}
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          enableRotate={true}
          minDistance={4}
          maxDistance={12}
          autoRotate={false}
          rotateSpeed={0.5}
          zoomSpeed={0.8}
        />
        
        {/* Main Earth */}
        <Earth 
          onClick={onRegionSelect} 
          hoveredRegion={hoveredRegion}
        />
        
        {/* Space environment */}
        <SpaceParticles />
        
        {/* Camera animations */}
        <CameraController targetRegion={selectedRegion} />
      </Canvas>
      
      {/* Particle overlay for extra atmosphere */}
      <div className="absolute inset-0 particle-field pointer-events-none opacity-30" />
      
      {/* Gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-depth pointer-events-none" />
    </motion.div>
  );
}