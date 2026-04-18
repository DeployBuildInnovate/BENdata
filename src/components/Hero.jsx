import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';

// NeuralDisc component with noisy circle points and smooth rotation
function NeuralDisc({ radius = 3, segments = 32, color = '#0f9d58', rotationSpeed = 0.0015, position = [0, 0, 0] }) {
  const groupRef = useRef();

  // Generate noisy circle points once
  const points = useMemo(() => {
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

  // Rotate group each frame
  useFrame(() => {
    if (groupRef.current) {
      groupRef.current.rotation.z += rotationSpeed;
    }
  });

  return (
    <group ref={groupRef} position={position}>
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

// GradientWord component to apply the color gradient letter by letter
function GradientWord({ word }) {
  const baseHue = 140; // green-ish hue
  const baseSaturation = 60; // %
  const baseLightness = 45; // %

  const letters = word.split('');

  return (
    <span style={{ display: 'inline-block' }}>
      {letters.map((char, i) => {
        const lightness = Math.min(baseLightness + i * 3, 85);
        const color = `hsl(${baseHue}, ${baseSaturation}%, ${lightness}%)`;
        return (
          <span
            key={i}
            style={{
              color,
              display: 'inline-block',
              transition: 'color 0.3s ease',
              fontWeight: '900',
            }}
          >
            {char}
          </span>
        );
      })}
    </span>
  );
}

export default function Hero() {
  const words = ['Generative AI', 'Sovereign AI', 'Enterprise AI', 'ThirdSector AI'];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex(i => (i + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      style={{
        position: 'relative',
        textAlign: 'center',
        padding: '6rem 2rem',
        color: 'white',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Discs background container */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '100%',
          height: '100%',
          transform: 'translate(-50%, -50%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      >
        <Canvas camera={{ position: [0, 0, 15], fov: 75 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} />
          <NeuralDisc radius={4} color="#0f9d58" rotationSpeed={0.0015} position={[-4, 2, 0]} />
          <NeuralDisc radius={6} color="#1a73e8" rotationSpeed={-0.001} position={[5, -1, 0]} />
          <NeuralDisc radius={8} color="#0f9d58" rotationSpeed={0.0007} position={[-3, -3, 0]} />
          <NeuralDisc radius={9} color="#1a73e8" rotationSpeed={-0.0009} position={[4, 3, 0]} />
        </Canvas>
      </div>

      {/* Foreground text with gradient word */}
      <h1
        style={{
          fontSize: '5rem',
          color: 'white',
          fontWeight: '700',
          lineHeight: 1.1,
          position: 'relative',
          zIndex: 1,
        }}
      >
        Drive <GradientWord word={words[index]} />
      </h1>
      <h2
        style={{
          fontSize: '4rem',
          color: 'white',
          fontWeight: '700',
          marginTop: '0.2rem',
          lineHeight: 1.2,
          position: 'relative',
          zIndex: 1,
        }}
      >
        With Your Insights
      </h2>

      <p
        style={{
          maxWidth: 600,
          margin: '1rem auto',
          color: 'white',
          opacity: 0.75,
          fontSize: '1.1rem',
          lineHeight: 1.5,
          position: 'relative',
          zIndex: 1,
        }}
      >
Build the best AI solutions with the best data. The B-EN GenAI Platform, powered by the B-EN Data Tokamak, transforms  your enterprise data and unlocks its hidden strategic value—driving insight and innovation.
      </p>

      <div style={{ marginTop: '2rem', position: 'relative', zIndex: 1 }}>
        <button
          style={{
            padding: '12px 24px',
            backgroundColor: 'white',
            color: 'black',
            border: 'none',
            borderRadius: 6,
            fontWeight: 'bold',
            marginRight: 12,
            cursor: 'pointer',
          }}
          aria-label="Book a Demo"
        >
          Book a Demo →
        </button>
        <button
          style={{
            padding: '12px 24px',
            backgroundColor: 'transparent',
            color: 'white',
            border: '2px solid white',
            borderRadius: 6,
            fontWeight: 'bold',
            cursor: 'pointer',
          }}
          aria-label="Build AI"
        >
          Build AI →
        </button>
      </div>
    </section>
  );
}