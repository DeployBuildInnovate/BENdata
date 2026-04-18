import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

function NeuralDisc({ radius = 3, segments = 32, color = '#0f9d58', rotationSpeed = 0.0015 }) {
  const groupRef = useRef();

  const points = React.useMemo(() => {
    const pts = [];
    for (let i = 0; i <= segments; i++) {
      const angle = (i / segments) * Math.PI * 2;
      const noise = (Math.random() - 0.5) * 0.2;
      pts.push(new THREE.Vector3(
        Math.cos(angle) * (radius + noise),
        Math.sin(angle) * (radius + noise),
        noise * 2
      ));
    }
    return pts;
  }, [radius, segments]);

  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.z += rotationSpeed;
    }
  });

  return (
    <group ref={groupRef}>
      <Line
        points={points}
        color={color}
        lineWidth={1}
        transparent
        opacity={0.4}
        dashed={false}
      />
      {points.map((point, idx) => (
        <mesh key={idx} position={point}>
          <sphereGeometry args={[0.05, 8, 8]} />
          <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.7} />
        </mesh>
      ))}
    </group>
  );
}

export default function BackgroundCanvas() {
  return (
    <Canvas
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 0,
      }}
      camera={{ position: [0, 0, 15], fov: 75 }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} />
      <NeuralDisc radius={4} color="#0f9d58" rotationSpeed={0.0015} />
      <NeuralDisc radius={6} color="#1a73e8" rotationSpeed={-0.001} />
      <NeuralDisc radius={8} color="#0f9d58" rotationSpeed={0.0007} />
      <NeuralDisc radius={9} color="#1a73e8" rotationSpeed={-0.0009} />
    </Canvas>
  );
}