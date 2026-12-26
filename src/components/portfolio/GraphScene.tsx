import { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { Color, type Group, type Mesh } from "three";
import { graphEdges, graphNodes, MAX_SCENE_FPS } from "./scene-policy";

function Network({ onReady }: { onReady: () => void }) {
  const group = useRef<Group>(null);
  const pulses = useRef<(Mesh | null)[]>([]);
  const signaled = useRef(false);
  const { invalidate } = useThree();
  const [colors, setColors] = useState([new Color(), new Color(), new Color()]);
  useEffect(() => {
    const css = getComputedStyle(document.documentElement);
    // Convert semantic CSS colors through the browser; Three does not parse OKLCH.
    const probe = document.createElement("canvas").getContext("2d");
    if (probe)
      setColors(
        ["--primary", "--graph-secondary", "--graph-tertiary"].map((token) => {
          probe.fillStyle = css.getPropertyValue(token).trim();
          probe.fillRect(0, 0, 1, 1);
          const pixel = probe.getImageData(0, 0, 1, 1).data;
          return new Color().setRGB(
            (pixel[0] ?? 0) / 255,
            (pixel[1] ?? 0) / 255,
            (pixel[2] ?? 0) / 255,
            "srgb",
          );
        }),
      );
    const interval = window.setInterval(() => invalidate(), 1000 / MAX_SCENE_FPS);
    return () => window.clearInterval(interval);
  }, [invalidate, onReady]);
  useFrame(({ clock }) => {
    if (!signaled.current) {
      signaled.current = true;
      onReady();
    }
    if (group.current) group.current.rotation.z = Math.sin(clock.elapsedTime * 0.12) * 0.025;
    graphEdges.forEach(([start, end], index) => {
      const a = graphNodes[start];
      const b = graphNodes[end];
      const pulse = pulses.current[index];
      if (!a || !b || !pulse) return;
      const t = (clock.elapsedTime * 0.09 + index * 0.13) % 1;
      pulse.position.set(
        a[0] + (b[0] - a[0]) * t,
        a[1] + (b[1] - a[1]) * t,
        a[2] + (b[2] - a[2]) * t,
      );
    });
  });
  return (
    <group ref={group}>
      {graphEdges.map(([a, b], i) => {
        const start = graphNodes[a];
        const end = graphNodes[b];
        return start && end ? (
          <Line
            key={i}
            points={[start, end]}
            color={colors[1] ?? colors[0] ?? new Color()}
            transparent
            opacity={0.2}
            lineWidth={1}
          />
        ) : null;
      })}
      {graphNodes.map((position, i) => (
        <mesh key={i} position={position}>
          <icosahedronGeometry args={[i === 9 ? 0.12 : 0.045, 0]} />
          <meshBasicMaterial color={colors[i % 3] ?? colors[0] ?? new Color()} />
        </mesh>
      ))}
      {graphEdges.map((_, i) => (
        <mesh
          key={`pulse-${i}`}
          ref={(mesh) => {
            pulses.current[i] = mesh;
          }}
        >
          <sphereGeometry args={[0.025, 6, 4]} />
          <meshBasicMaterial color={colors[0] ?? new Color()} transparent opacity={0.65} />
        </mesh>
      ))}
    </group>
  );
}
export default function GraphScene({ onReady }: { onReady: () => void }) {
  return (
    <Canvas
      frameloop="demand"
      flat
      dpr={1}
      camera={{ position: [0, 0, 8], fov: 43 }}
      gl={{ antialias: false, alpha: true }}
    >
      <Network onReady={onReady} />
    </Canvas>
  );
}
