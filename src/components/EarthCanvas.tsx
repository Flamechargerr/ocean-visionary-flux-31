import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

function Earth({ onClick }: { onClick: (region: string) => void }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = React.useState(false);

  // Create a procedural ocean-like texture using canvas
  const oceanTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d')!;

    // Deep ocean gradient background
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#0a1a3a');
    gradient.addColorStop(0.5, '#0d2b4a');
    gradient.addColorStop(1, '#0a1a3a');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add subtle continent-like shapes (very abstract)
    ctx.fillStyle = '#0f3d5c';
    for (let i = 0; i < 40; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const w = Math.random() * 80 + 20;
      const h = Math.random() * 50 + 10;
      ctx.beginPath();
      ctx.ellipse(x, y, w, h, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Add grid lines for scientific feel
    ctx.strokeStyle = 'rgba(100, 180, 255, 0.08)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 36; i++) {
      const x = (i / 36) * canvas.width;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let i = 0; i <= 18; i++) {
      const y = (i / 18) * canvas.height;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    return texture;
  }, []);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.0005;
    }
  });

  const handleClick = (event: any) => {
    event.stopPropagation();
    const point = event.point;
    if (point) {
      const { x, z } = point;
      if (x > 0 && z > 0) {
        onClick('arabian-sea');
      } else if (x < 0 && z > 0) {
        onClick('indian-ocean');
      } else if (x > 0 && z < 0) {
        onClick('pacific-ocean');
      } else {
        onClick('atlantic-ocean');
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
        <meshStandardMaterial
          map={oceanTexture}
          roughness={0.7}
          metalness={0.1}
          transparent
          opacity={hovered ? 0.92 : 1}
        />
      </Sphere>

      {/* Atmosphere haze */}
      <Sphere args={[2.08, 32, 32]}>
        <meshBasicMaterial
          color="#1a4a6a"
          transparent
          opacity={0.04}
          side={THREE.BackSide}
        />
      </Sphere>
    </group>
  );
}

interface EarthCanvasProps {
  onRegionSelect: (region: string) => void;
  selectedRegion: string | null;
  className?: string;
}

export default function EarthCanvas({ onRegionSelect, className }: EarthCanvasProps) {
  return (
    <motion.div
      className={`relative w-full h-full ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, ease: 'easeOut' }}
    >
      <Canvas
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: 'high-performance',
        }}
      >
        <ambientLight intensity={0.4} color="#ffffff" />
        <directionalLight
          position={[5, 3, 5]}
          intensity={1.2}
          color="#ffffff"
        />
        <pointLight position={[-5, -3, -5]} intensity={0.2} color="#4488ff" />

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

        <Earth onClick={onRegionSelect} />
      </Canvas>

      {/* Subtle vignette for depth */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 50%, rgba(5, 10, 20, 0.6) 100%)',
        }}
      />
    </motion.div>
  );
}
