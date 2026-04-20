import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useRef } from "react";
import * as THREE from "three";

function GlassLimb({
  position,
  rotation,
  args,
  color = "#7dd3fc",
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  args: [number, number, number, number];
  color?: string;
}) {
  return (
    <mesh position={position} rotation={rotation}>
      <capsuleGeometry args={args} />
      <meshPhysicalMaterial
        color={color}
        transparent
        opacity={0.28}
        transmission={0.9}
        thickness={0.8}
        roughness={0.08}
        clearcoat={1}
        clearcoatRoughness={0.1}
        ior={1.4}
      />
    </mesh>
  );
}

function Joint({ position, size = 0.12 }: { position: [number, number, number]; size?: number }) {
  return (
    <mesh position={position}>
      <sphereGeometry args={[size, 24, 24]} />
      <meshPhysicalMaterial
        color="#7dd3fc"
        transparent
        opacity={0.35}
        transmission={0.85}
        roughness={0.05}
        clearcoat={1}
      />
    </mesh>
  );
}

function HumanBody({ activeOrgan }: { activeOrgan: string }) {
  const group = useRef<THREE.Group>(null);
  const heartRef = useRef<THREE.Mesh>(null);
  const lungsLRef = useRef<THREE.Mesh>(null);
  const lungsRRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (group.current) group.current.rotation.y = t * 0.25;

    if (heartRef.current) {
      const s = activeOrgan === "heart" ? 1 + Math.sin(t * 4) * 0.18 : 1 + Math.sin(t * 2) * 0.05;
      heartRef.current.scale.setScalar(s);
    }
    if (lungsLRef.current && lungsRRef.current) {
      const s = activeOrgan === "lungs" ? 1 + Math.sin(t * 1.6) * 0.15 : 1;
      lungsLRef.current.scale.setScalar(s);
      lungsRRef.current.scale.setScalar(s);
    }
  });

  const organColor = (organ: string) => (activeOrgan === organ ? "#f472b6" : "#60a5fa");
  const organEmissive = (organ: string) => (activeOrgan === organ ? 0.9 : 0.4);

  return (
    <group ref={group} position={[0, -0.2, 0]}>
      {/* HEAD */}
      <mesh position={[0, 2.05, 0]}>
        <sphereGeometry args={[0.32, 48, 48]} />
        <meshPhysicalMaterial
          color={organColor("head")}
          transparent
          opacity={0.32}
          transmission={0.9}
          thickness={0.6}
          roughness={0.05}
          clearcoat={1}
          emissive={organColor("head")}
          emissiveIntensity={activeOrgan === "head" ? 0.4 : 0.1}
        />
      </mesh>
      {/* Jaw hint */}
      <mesh position={[0, 1.82, 0.05]}>
        <sphereGeometry args={[0.18, 24, 24]} />
        <meshPhysicalMaterial color="#7dd3fc" transparent opacity={0.22} transmission={0.9} roughness={0.1} />
      </mesh>
      {/* Neck */}
      <GlassLimb position={[0, 1.62, 0]} args={[0.11, 0.18, 12, 24]} />

      {/* TORSO — chest */}
      <mesh position={[0, 1.15, 0]} scale={[1.05, 1, 0.7]}>
        <sphereGeometry args={[0.5, 48, 48]} />
        <meshPhysicalMaterial
          color="#7dd3fc"
          transparent
          opacity={0.26}
          transmission={0.92}
          thickness={1.2}
          roughness={0.06}
          clearcoat={1}
          ior={1.4}
        />
      </mesh>
      {/* Waist (narrower) */}
      <mesh position={[0, 0.62, 0]} scale={[0.9, 0.6, 0.65]}>
        <sphereGeometry args={[0.45, 32, 32]} />
        <meshPhysicalMaterial
          color="#7dd3fc"
          transparent
          opacity={0.24}
          transmission={0.92}
          thickness={1}
          roughness={0.06}
          clearcoat={1}
        />
      </mesh>
      {/* Pelvis */}
      <mesh position={[0, 0.18, 0]} scale={[1, 0.7, 0.75]}>
        <sphereGeometry args={[0.42, 32, 32]} />
        <meshPhysicalMaterial
          color="#7dd3fc"
          transparent
          opacity={0.26}
          transmission={0.9}
          thickness={1}
          roughness={0.07}
          clearcoat={1}
        />
      </mesh>

      {/* INTERNAL ORGANS */}
      {/* Heart */}
      <mesh ref={heartRef} position={[-0.12, 1.2, 0.18]}>
        <sphereGeometry args={[0.11, 24, 24]} />
        <meshStandardMaterial
          color={organColor("heart")}
          emissive={organColor("heart")}
          emissiveIntensity={organEmissive("heart")}
        />
      </mesh>
      {/* Lungs */}
      <mesh ref={lungsLRef} position={[-0.22, 1.25, 0.05]}>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial
          color={organColor("lungs")}
          emissive={organColor("lungs")}
          emissiveIntensity={organEmissive("lungs")}
          transparent
          opacity={0.75}
        />
      </mesh>
      <mesh ref={lungsRRef} position={[0.22, 1.25, 0.05]}>
        <sphereGeometry args={[0.16, 24, 24]} />
        <meshStandardMaterial
          color={organColor("lungs")}
          emissive={organColor("lungs")}
          emissiveIntensity={organEmissive("lungs")}
          transparent
          opacity={0.75}
        />
      </mesh>
      {/* Stomach */}
      <mesh position={[0.06, 0.7, 0.18]}>
        <sphereGeometry args={[0.14, 24, 24]} />
        <meshStandardMaterial
          color={organColor("stomach")}
          emissive={organColor("stomach")}
          emissiveIntensity={organEmissive("stomach")}
        />
      </mesh>

      {/* SHOULDERS */}
      <Joint position={[-0.55, 1.4, 0]} size={0.14} />
      <Joint position={[0.55, 1.4, 0]} size={0.14} />

      {/* LEFT ARM */}
      <GlassLimb position={[-0.7, 1.05, 0]} rotation={[0, 0, 0.18]} args={[0.1, 0.55, 12, 24]} />
      <Joint position={[-0.78, 0.7, 0]} size={0.1} />
      <GlassLimb position={[-0.82, 0.35, 0]} rotation={[0, 0, 0.1]} args={[0.085, 0.5, 12, 24]} />
      {/* Left hand */}
      <mesh position={[-0.85, 0.02, 0]}>
        <sphereGeometry args={[0.1, 20, 20]} />
        <meshPhysicalMaterial color="#7dd3fc" transparent opacity={0.35} transmission={0.9} roughness={0.1} />
      </mesh>

      {/* RIGHT ARM */}
      <GlassLimb position={[0.7, 1.05, 0]} rotation={[0, 0, -0.18]} args={[0.1, 0.55, 12, 24]} />
      <Joint position={[0.78, 0.7, 0]} size={0.1} />
      <GlassLimb position={[0.82, 0.35, 0]} rotation={[0, 0, -0.1]} args={[0.085, 0.5, 12, 24]} />
      {/* Right hand */}
      <mesh position={[0.85, 0.02, 0]}>
        <sphereGeometry args={[0.1, 20, 20]} />
        <meshPhysicalMaterial color="#7dd3fc" transparent opacity={0.35} transmission={0.9} roughness={0.1} />
      </mesh>

      {/* HIPS */}
      <Joint position={[-0.22, -0.1, 0]} size={0.13} />
      <Joint position={[0.22, -0.1, 0]} size={0.13} />

      {/* LEFT LEG */}
      <GlassLimb position={[-0.22, -0.55, 0]} args={[0.13, 0.65, 12, 24]} />
      <Joint position={[-0.22, -1.0, 0]} size={0.11} />
      <GlassLimb position={[-0.22, -1.45, 0]} args={[0.11, 0.6, 12, 24]} />
      {/* Left foot */}
      <mesh position={[-0.22, -1.85, 0.08]} scale={[1, 0.5, 1.6]}>
        <sphereGeometry args={[0.13, 20, 20]} />
        <meshPhysicalMaterial color="#7dd3fc" transparent opacity={0.35} transmission={0.9} roughness={0.1} />
      </mesh>

      {/* RIGHT LEG */}
      <GlassLimb position={[0.22, -0.55, 0]} args={[0.13, 0.65, 12, 24]} />
      <Joint position={[0.22, -1.0, 0]} size={0.11} />
      <GlassLimb position={[0.22, -1.45, 0]} args={[0.11, 0.6, 12, 24]} />
      {/* Right foot */}
      <mesh position={[0.22, -1.85, 0.08]} scale={[1, 0.5, 1.6]}>
        <sphereGeometry args={[0.13, 20, 20]} />
        <meshPhysicalMaterial color="#7dd3fc" transparent opacity={0.35} transmission={0.9} roughness={0.1} />
      </mesh>

      {/* AURA */}
      <mesh>
        <sphereGeometry args={[2.4, 32, 32]} />
        <meshBasicMaterial color="#7dd3fc" transparent opacity={0.04} />
      </mesh>
    </group>
  );
}

export function HealthTwin({
  activeOrgan = "",
  className,
}: {
  activeOrgan?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <Canvas camera={{ position: [0, 0.2, 6], fov: 40 }} dpr={[1, 2]} gl={{ alpha: true, antialias: true }}>
        <ambientLight intensity={0.55} />
        <pointLight position={[3, 4, 5]} intensity={1.6} color="#7dd3fc" />
        <pointLight position={[-4, 2, -2]} intensity={1.1} color="#c4b5fd" />
        <pointLight position={[0, -3, 3]} intensity={0.7} color="#60a5fa" />
        <Float speed={1.1} rotationIntensity={0.08} floatIntensity={0.4}>
          <HumanBody activeOrgan={activeOrgan} />
        </Float>
      </Canvas>
    </div>
  );
}
