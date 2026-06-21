import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'framer-motion';

function Hotspot({
  position,
  active,
  onClick,
}: {
  position: THREE.Vector3;
  active: boolean;
  onClick: () => void;
}) {
  const [hovered, setHovered] = React.useState(false);
  const ringRef = useRef<THREE.Mesh>(null);

  // Pulse effect animation
  useFrame(({ clock }) => {
    if (ringRef.current) {
      const elapsed = clock.getElapsedTime();
      const scale = 1 + Math.sin(elapsed * 4) * 0.15;
      ringRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <group position={position}>
      {/* Pulsing ring */}
      <mesh
        ref={ringRef}
        rotation={[Math.PI / 2, 0, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
      >
        <ringGeometry args={[0.07, 0.11, 32]} />
        <meshBasicMaterial
          color={active ? '#06b6d4' : hovered ? '#38bdf8' : '#0ea5e9'}
          transparent
          opacity={active ? 0.95 : hovered ? 0.8 : 0.45}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Solid center dot */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHovered(false);
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[active ? 0.045 : 0.03, 16, 16]} />
        <meshBasicMaterial
          color={active ? '#22d3ee' : hovered ? '#e0f2fe' : '#ffffff'}
          transparent
          opacity={0.9}
        />
      </mesh>
    </group>
  );
}

function Earth({
  onClick,
  selectedRegion,
}: {
  onClick: (region: string) => void;
  selectedRegion: string | null;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);

  // Load the maps served from public directory
  const [colorMap, normalMap, specularMap] = useTexture([
    '/ocean-visionary-flux-31/earth-day.jpg',
    '/ocean-visionary-flux-31/earth-normal.jpg',
    '/ocean-visionary-flux-31/earth-specular.jpg',
  ]);

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.0003;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += 0.00045; // Clouds rotate slightly faster
    }
  });

  // Convert lat/long to 3D Cartesian coordinates (R = 2)
  const convertLatLngToVector3 = (lat: number, lon: number, radius: number) => {
    const phi = (90 - lat) * (Math.PI / 180);
    const theta = (lon + 180) * (Math.PI / 180);

    const x = -(radius * Math.sin(phi) * Math.sin(theta));
    const y = radius * Math.cos(phi);
    const z = radius * Math.sin(phi) * Math.cos(theta);

    return new THREE.Vector3(x, y, z);
  };

  const hotspots = useMemo(
    () => [
      { id: 'arabian-sea', name: 'Arabian Sea', lat: 15, lon: 65 },
      { id: 'indian-ocean', name: 'Indian Ocean', lat: -10, lon: 80 },
      { id: 'pacific-ocean', name: 'Pacific Ocean', lat: 10, lon: -160 },
      { id: 'atlantic-ocean', name: 'Atlantic Ocean', lat: 15, lon: -30 },
    ],
    []
  );

  return (
    <group>
      {/* Earth core body */}
      <Sphere ref={meshRef} args={[2, 64, 64]}>
        <meshStandardMaterial
          map={colorMap}
          normalMap={normalMap}
          normalScale={new THREE.Vector2(0.85, 0.85)}
          roughnessMap={specularMap}
          roughness={0.45}
          metalness={0.15}
        />
      </Sphere>

      {/* Cloud layer */}
      <Sphere ref={cloudsRef} args={[2.02, 64, 64]}>
        <meshStandardMaterial
          color="#ffffff"
          transparent
          opacity={0.12}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </Sphere>

      {/* Atmosphere glow effect */}
      <Sphere args={[2.08, 64, 64]}>
        <meshBasicMaterial
          color="#1a8cff"
          transparent
          opacity={0.06}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </Sphere>
      <Sphere args={[2.18, 64, 64]}>
        <meshBasicMaterial
          color="#0ea5e9"
          transparent
          opacity={0.02}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
        />
      </Sphere>

      {/* Hotspots */}
      {hotspots.map((spot) => {
        const pos = convertLatLngToVector3(spot.lat, spot.lon, 2.035);
        return (
          <Hotspot
            key={spot.id}
            position={pos}
            active={selectedRegion === spot.id}
            onClick={() => onClick(spot.id)}
          />
        );
      })}
    </group>
  );
}

function GlobeLoader() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/60 backdrop-blur-md z-10">
      <div className="relative w-16 h-16 mb-4">
        <div className="absolute inset-0 border border-primary/20 rounded-full animate-ping" />
        <div className="absolute inset-2 border-2 border-primary/60 border-t-transparent rounded-full animate-spin" />
        <div className="absolute inset-4 border border-primary/10 rounded-full" />
      </div>
      <p className="eyebrow animate-pulse">Loading global maps...</p>
    </div>
  );
}

interface EarthCanvasProps {
  onRegionSelect: (region: string) => void;
  selectedRegion: string | null;
  className?: string;
}

export default function EarthCanvas({
  onRegionSelect,
  selectedRegion,
  className,
}: EarthCanvasProps) {
  return (
    <motion.div
      className={`relative w-full h-full ${className}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, ease: 'easeOut' }}
    >
      <Suspense fallback={<GlobeLoader />}>
        <Canvas
          camera={{ position: [0, 0, 6], fov: 45 }}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance',
          }}
        >
          <ambientLight intensity={0.4} color="#ffffff" />
          <directionalLight position={[5, 3, 5]} intensity={1.6} color="#ffffff" />
          <pointLight position={[-5, -3, -5]} intensity={0.5} color="#0ea5e9" />

          <OrbitControls
            enableZoom={true}
            enablePan={false}
            enableRotate={true}
            minDistance={3.5}
            maxDistance={9}
            autoRotate={false}
            rotateSpeed={0.55}
            zoomSpeed={0.7}
          />

          <Earth onClick={onRegionSelect} selectedRegion={selectedRegion} />
        </Canvas>
      </Suspense>

      {/* Vignette overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 70% at 50% 45%, transparent 35%, hsl(222 24% 4% / 0.6) 100%)',
        }}
      />
    </motion.div>
  );
}
