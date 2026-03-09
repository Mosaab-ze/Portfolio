'use client';

import { useRef, useMemo, useEffect, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';

function ParticleField() {
  const ref = useRef<any>(null);
  const { mouse } = useThree();
  
  const sphere = useMemo(() => {
    // Generate random positions manually
    const positions = new Float32Array(300 * 3);
    for (let i = 0; i < positions.length; i += 3) {
      const x = (Math.random() - 0.5) * 3;
      const y = (Math.random() - 0.5) * 3;
      const z = (Math.random() - 0.5) * 3;
      const radius = Math.hypot(x, y, z);
      
      positions[i] = (x / radius) * (0.5 + Math.random());
      positions[i + 1] = (y / radius) * (0.5 + Math.random());
      positions[i + 2] = (z / radius) * (0.5 + Math.random());
    }
    return positions;
  }, []);

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.x -= 0.001;
      ref.current.rotation.y -= 0.002;

      // Parallax effect
      ref.current.position.x = mouse.x * 0.3;
      ref.current.position.y = mouse.y * 0.3;
    }
  });

  return (
    <group rotation={[0, 0, 0]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#00d4ff"
          size={0.02}
          sizeAttenuation={true}
          depthWrite={false}
          opacity={0.6}
          fog={false}
        />
      </Points>
    </group>
  );
}

export default function ParticlesScene() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-dark-900 via-dark-800 to-dark-900" />
    );
  }

  return (
    <Canvas
      camera={{ position: [0, 0, 1] }}
      className="!absolute inset-0"
      style={{ background: 'transparent' }}
      gl={{ antialias: true, alpha: true }}
    >
      <ParticleField />
    </Canvas>
  );
}
