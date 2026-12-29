 "use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function GridPoints() {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const values: number[] = [];
    for (let x = -22; x <= 22; x += 1.4) {
      for (let z = -18; z <= 18; z += 1.4) values.push(x, -2.2 + Math.sin(x * .18) * .22, z);
    }
    return new Float32Array(values);
  }, []);
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = Math.sin(clock.elapsedTime * .08) * .08;
      ref.current.position.y = Math.sin(clock.elapsedTime * .25) * .08;
    }
  });
  return <Points ref={ref} positions={positions} stride={3} frustumCulled>
    <PointMaterial transparent color="#35d6ad" size={0.035} sizeAttenuation depthWrite={false} opacity={0.5} />
  </Points>;
}

export default function DigitalBackdrop() {
  return <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-70">
    <Canvas
      dpr={[1, 1.35]}
      camera={{ position: [0, 5, 13], fov: 55 }}
      gl={{ antialias: false, alpha: true, powerPreference: "low-power" }}
      onCreated={({ gl }) => { gl.setClearColor("#061512", 0); }}
    >
      <GridPoints />
    </Canvas>
  </div>;
}
