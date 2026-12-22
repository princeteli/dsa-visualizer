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
      <Text position={[0, height + 0.5, 0]} fontSize={0.5} color="#1C1C1A" font={undefined}>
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
    if (found === idx) return "#7C3AED";
    if (comparing.includes(idx)) return "#EA580C";
    if (sorted.includes(idx)) return "#16A34A";
    return "#5C728A";
  };

  return (
    <div className="relative h-80 w-full rounded-[5px] overflow-hidden bg-[#F7F7F5] border border-[#DDDDD8]">
      {/* 3D Interaction Tip */}
      <div className="absolute top-2.5 right-2.5 z-10 px-2.5 py-1 rounded-[4px] bg-[#FFFFFF] border border-[#DDDDD8] text-xs text-[#575752] pointer-events-none">
        <span>Drag to rotate · Scroll to zoom</span>
      </div>

      <Canvas camera={{ position: [0, 5, 12], fov: 45 }}>
        <color attach="background" args={["#F7F7F5"]} />
        <ambientLight intensity={1.1} />
        <directionalLight position={[10, 15, 10]} intensity={1.0} />
        <pointLight position={[-10, -5, -10]} intensity={0.4} />

        {/* Floor Grid/Plane */}
        <gridHelper args={[20, 20, "#CCCCCC", "#E5E5E0"]} position={[0, 0, 0]} />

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