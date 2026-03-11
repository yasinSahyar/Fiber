import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Environment } from "@react-three/drei";
import { useRef, useState } from "react";
import * as THREE from "three";

function Antenna() {
  const ref = useRef<THREE.Group>(null);

  useFrame(() => {
    if (ref.current) {
      ref.current.rotation.y += 0.05;
    }
  });

  return (
    <group ref={ref} position={[0, 1.5, 0]}>
      <mesh castShadow>
        <cylinderGeometry args={[0.05, 0.05, 2, 32]} />
        <meshStandardMaterial color="silver" />
      </mesh>

      <mesh position={[0.4, 0.8, 0]} castShadow>
        <boxGeometry args={[0.4, 0.2, 0.2]} />
        <meshStandardMaterial color="orange" />
      </mesh>
    </group>
  );
}

function PanelButton({ position }: { position: [number, number, number] }) {
  const [active, setActive] = useState(false);

  return (
    <mesh
      position={[
        position[0],
        active ? position[1] - 0.05 : position[1],
        position[2]
      ]}
      onClick={() => setActive(!active)}
      castShadow
    >
      <boxGeometry args={[0.5, 0.2, 0.5]} />
      <meshStandardMaterial color={active ? "lime" : "red"} />
    </mesh>
  );
}

function ControlPanel() {
  return (
    <>
      <mesh receiveShadow position={[0, 0, 0]} rotation={[-0.3, 0, 0]}>
        <boxGeometry args={[4, 0.4, 2]} />
        <meshStandardMaterial color="#555" />
      </mesh>

      <PanelButton position={[-1, 0.3, 0]} />
      <PanelButton position={[0, 0.3, 0]} />
      <PanelButton position={[1, 0.3, 0]} />

      <Antenna />
    </>
  );
}

function Floor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 0]} receiveShadow>
      <planeGeometry args={[20, 20]} />
      <shadowMaterial opacity={0.3} />
    </mesh>
  );
}

export default function App() {
  return (
    <Canvas shadows camera={{ position: [4, 3, 6], fov: 60 }}>
      <ambientLight intensity={0.4} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={1}
        castShadow
      />

      <Environment preset="city" />

      <OrbitControls />

      <ControlPanel />

      <Floor />
    </Canvas>
  );
}
