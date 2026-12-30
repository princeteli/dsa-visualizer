import React from 'react';
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Text } from "@react-three/drei";

function Bar({ x, height, color, label }) {
  return (
    <group position={[x, 0, 0]}>
      <mesh position={[0, height / 2, 0]}>
        <boxGeometry args={[0.75, height, 0.75]} />
        <meshStandardMaterial color={color} roughness={0.55} metalness={0.05} />
      </mesh>
      <Text position={[0, height + 0.5, 0]} fontSize={0.5} color="#F8FAFC" font={undefined}>
        {label}
      </Text>
    </group>
  );
}

export default function ArrayView3D({ step }) {
  if (!step || !step.array) return null;

  const { array, comparing = [], sorted = [], found = null } = step;
  const max = Math.max(...array.map((n) => Math.abs(n)), 1);

  const getColor = (idx) => {
    if (found === idx) return "#A855F7";
    if (comparing.includes(idx)) return "#F97316";
    if (sorted.includes(idx)) return "#22C55E";
    return "#3B82F6";
  };

  return (
    <div className="relative h-80 w-full rounded-lg overflow-hidden bg-[#070B14]/85 border border-blue-500/35">
      {/* 3D Interaction Tip */}
      <div className="absolute top-2.5 right-2.5 z-10 px-2.5 py-1 rounded-[5px] bg-slate-950/85 border border-blue-500/30 text-xs text-slate-300 pointer-events-none">
        <span>Drag to rotate · Scroll to zoom</span>
      </div>

      <Canvas camera={{ position: [0, 5, 12], fov: 45 }}>
        <color attach="background" args={["#070B14"]} />
        <ambientLight intensity={0.9} />
        <directionalLight position={[10, 15, 10]} intensity={1.2} />
        <pointLight position={[-10, -5, -10]} intensity={0.5} />

        {/* Floor Grid/Plane */}
        <gridHelper args={[20, 20, "#3B82F6", "#1E293B"]} position={[0, 0, 0]} />

        {array.map((val, idx) => (
          <Bar
            key={idx}
            x={(idx - (array.length - 1) / 2) * 1.25}
            height={(Math.abs(val) / max) * 4.5 + 0.2}
            color={getColor(idx)}
            label={String(val)}
          />
        ))}
        <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
      </Canvas>
    </div>
  );
}