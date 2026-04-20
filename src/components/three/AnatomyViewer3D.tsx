import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { OrbitControls, Html, Float } from "@react-three/drei";
import { useRef, useMemo, useState, useEffect, Suspense } from "react";
import * as THREE from "three";

/* ─── Types ─── */
interface OrganMarker {
  id: string;
  label: string;
  latinName: string;
  position: [number, number, number];
  color: string;
  glowHex: string;
}

const ORGAN_MARKERS: OrganMarker[] = [
  { id: "head",    label: "Otak",      latinName: "Cerebrum", position: [0, 2.15, 0.32],    color: "#8b5cf6", glowHex: "#8b5cf6" },
  { id: "lungs",   label: "Paru-paru", latinName: "Pulmo",    position: [-0.28, 1.25, 0.32], color: "#06b6d4", glowHex: "#06b6d4" },
  { id: "heart",   label: "Jantung",   latinName: "Cor",      position: [0.12, 1.15, 0.38],  color: "#f43f5e", glowHex: "#f43f5e" },
  { id: "stomach", label: "Lambung",   latinName: "Gaster",   position: [0.15, 0.65, 0.35],  color: "#f59e0b", glowHex: "#f59e0b" },
];

/* ─── Organ Marker 3D ─── */
function OrganDot({
  marker,
  isActive,
  onClick,
}: {
  marker: OrganMarker;
  isActive: boolean;
  onClick: () => void;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      const s = isActive ? 1 + Math.sin(t * 4) * 0.3 : 1 + Math.sin(t * 1.5) * 0.1;
      meshRef.current.scale.setScalar(s);
    }
    if (glowRef.current) {
      const s = isActive ? 1.8 + Math.sin(t * 2) * 0.5 : 1.2;
      glowRef.current.scale.setScalar(s);
      (glowRef.current.material as THREE.MeshBasicMaterial).opacity = isActive
        ? 0.25 + Math.sin(t * 3) * 0.1
        : 0.08;
    }
  });

  return (
    <group position={marker.position}>
      {/* Outer glow sphere */}
      <mesh ref={glowRef}>
        <sphereGeometry args={[0.08, 16, 16]} />
        <meshBasicMaterial color={marker.color} transparent opacity={0.15} />
      </mesh>
      {/* Clickable core */}
      <mesh ref={meshRef} onClick={onClick} onPointerOver={(e) => { e.stopPropagation(); document.body.style.cursor = "pointer"; }} onPointerOut={() => { document.body.style.cursor = "auto"; }}>
        <sphereGeometry args={[0.045, 16, 16]} />
        <meshStandardMaterial
          color={marker.color}
          emissive={marker.color}
          emissiveIntensity={isActive ? 2.5 : 0.8}
        />
      </mesh>
      {/* Ring around active */}
      {isActive && (
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.08, 0.1, 32]} />
          <meshBasicMaterial color={marker.color} transparent opacity={0.5} side={THREE.DoubleSide} />
        </mesh>
      )}
      {/* Label */}
      <Html
        position={[0.15, 0.08, 0]}
        distanceFactor={4}
        style={{ pointerEvents: "none", userSelect: "none" }}
      >
        <div
          style={{
            background: isActive ? "rgba(0,0,0,0.85)" : "rgba(0,0,0,0.5)",
            border: isActive ? `1px solid ${marker.color}` : "1px solid rgba(255,255,255,0.1)",
            borderRadius: 8,
            padding: "3px 8px",
            whiteSpace: "nowrap",
            fontSize: 11,
            fontFamily: "'Inter', sans-serif",
            color: isActive ? marker.color : "rgba(255,255,255,0.7)",
            fontWeight: isActive ? 600 : 400,
            boxShadow: isActive ? `0 0 12px ${marker.color}44` : "none",
            backdropFilter: "blur(8px)",
            transition: "all 0.3s ease",
          }}
        >
          {marker.label}
          <span style={{ marginLeft: 4, fontSize: 9, color: "rgba(255,255,255,0.4)", fontStyle: "italic" }}>
            {marker.latinName}
          </span>
        </div>
      </Html>
    </group>
  );
}

/* ─── Anatomy Body ─── */
function AnatomyBody({ texturePath, activeOrgan, onOrganClick }: {
  texturePath: string;
  activeOrgan: string;
  onOrganClick: (id: string) => void;
}) {
  const texture = useLoader(THREE.TextureLoader, texturePath);
  const groupRef = useRef<THREE.Group>(null);

  // Create a curved plane geometry to wrap the anatomy image
  const geometry = useMemo(() => {
    // Create a cylinder segment (open, front-facing arc)
    const arcAngle = Math.PI * 0.65; // how much curve
    const segments = 48;
    const radius = 1.1;
    const height = 4.5;

    const geo = new THREE.CylinderGeometry(
      radius, // radiusTop
      radius * 0.92, // radiusBottom (slight taper for body shape)
      height, // height
      segments, // radialSegments
      1, // heightSegments
      true, // openEnded
      -arcAngle / 2 + Math.PI, // thetaStart - centered on front
      arcAngle // thetaLength
    );

    return geo;
  }, []);

  // Create a flat back plane
  const backGeo = useMemo(() => {
    return new THREE.PlaneGeometry(1.6, 4.5, 1, 1);
  }, []);

  useEffect(() => {
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.needsUpdate = true;
  }, [texture]);

  return (
    <group ref={groupRef} position={[0, -0.1, 0]}>
      {/* Front curved surface with anatomy texture */}
      <mesh geometry={geometry}>
        <meshStandardMaterial
          map={texture}
          side={THREE.DoubleSide}
          transparent
          opacity={0.95}
          roughness={0.7}
          metalness={0.05}
        />
      </mesh>

      {/* Back surface - dark silhouette */}
      <mesh geometry={backGeo} position={[0, 0, -1.05]} rotation={[0, Math.PI, 0]}>
        <meshStandardMaterial
          color="#0d1520"
          roughness={0.9}
          metalness={0.1}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Subtle wireframe overlay for sci-fi effect */}
      <mesh geometry={geometry}>
        <meshBasicMaterial
          color="#38bdf8"
          wireframe
          transparent
          opacity={0.03}
        />
      </mesh>

      {/* Organ markers */}
      {ORGAN_MARKERS.map((m) => (
        <OrganDot key={m.id} marker={m} isActive={activeOrgan === m.id} onClick={() => onOrganClick(m.id)} />
      ))}

      {/* Base platform glow */}
      <mesh position={[0, -2.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.5, 1.8, 64]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.06} side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[0, -2.35, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.5, 1.55, 64]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.15} side={THREE.DoubleSide} />
      </mesh>

      {/* Aura sphere */}
      <mesh>
        <sphereGeometry args={[2.8, 32, 32]} />
        <meshBasicMaterial color="#38bdf8" transparent opacity={0.015} />
      </mesh>
    </group>
  );
}

/* ─── Scan Effect ─── */
function ScanLine({ active }: { active: boolean }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [pos, setPos] = useState(2.5);

  useFrame((_, delta) => {
    if (!active || !meshRef.current) return;
    setPos((p) => {
      const next = p - delta * 2;
      if (next < -2.5) return 2.5;
      return next;
    });
    meshRef.current.position.y = pos;
  });

  if (!active) return null;

  return (
    <mesh ref={meshRef} position={[0, pos, 0.5]}>
      <planeGeometry args={[4, 0.02]} />
      <meshBasicMaterial color="#38bdf8" transparent opacity={0.8} />
    </mesh>
  );
}

/* ─── Grid Floor ─── */
function GridFloor() {
  return (
    <group position={[0, -2.4, 0]} rotation={[-Math.PI / 2, 0, 0]}>
      <gridHelper args={[10, 30, "#1e3a5f", "#0f1f33"]} rotation={[Math.PI / 2, 0, 0]} />
    </group>
  );
}

/* ─── Particles ─── */
function FloatingParticles() {
  const pointsRef = useRef<THREE.Points>(null);
  const count = 200;

  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 8;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 6;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (!pointsRef.current) return;
    pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          array={positions}
          count={count}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.015} color="#38bdf8" transparent opacity={0.3} sizeAttenuation />
    </points>
  );
}

/* ─── Loading Fallback ─── */
function LoadingFallback() {
  return (
    <Html center>
      <div style={{
        color: "#38bdf8",
        fontSize: 14,
        fontFamily: "'Inter', sans-serif",
        textAlign: "center",
        padding: 20,
      }}>
        <div style={{
          width: 40,
          height: 40,
          border: "2px solid #1e3a5f",
          borderTop: "2px solid #38bdf8",
          borderRadius: "50%",
          animation: "spin 1s linear infinite",
          margin: "0 auto 12px",
        }} />
        Loading Anatomy Engine...
        <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      </div>
    </Html>
  );
}

/* ─── Main Export ─── */
export function AnatomyViewer3D({
  viewMode,
  activeOrgan,
  onOrganClick,
  scanActive,
  className,
}: {
  viewMode: "muscular" | "organs";
  activeOrgan: string;
  onOrganClick: (id: string) => void;
  scanActive: boolean;
  className?: string;
}) {
  const texturePath = viewMode === "muscular" ? "/images/anatomy-front.png" : "/images/anatomy-organs.png";

  return (
    <div className={className} style={{ touchAction: "none" }}>
      <Canvas
        camera={{ position: [0, 0.3, 4.5], fov: 45 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true, toneMapping: THREE.ACESFilmicToneMapping, toneMappingExposure: 1.2 }}
        style={{ background: "linear-gradient(180deg, #060b18 0%, #0a1628 50%, #050d1a 100%)" }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.4} />
        <directionalLight position={[3, 5, 4]} intensity={1.2} color="#e0f0ff" />
        <pointLight position={[-3, 2, 3]} intensity={0.8} color="#38bdf8" distance={12} />
        <pointLight position={[3, -1, 2]} intensity={0.5} color="#8b5cf6" distance={10} />
        <pointLight position={[0, -2, 4]} intensity={0.3} color="#06b6d4" distance={8} />

        {/* Fog */}
        <fog attach="fog" args={["#060b18", 6, 16]} />

        {/* Interactive Controls */}
        <OrbitControls
          enablePan={true}
          enableZoom={true}
          enableRotate={true}
          minDistance={2.5}
          maxDistance={8}
          minPolarAngle={Math.PI * 0.15}
          maxPolarAngle={Math.PI * 0.85}
          autoRotate
          autoRotateSpeed={0.8}
          dampingFactor={0.08}
          enableDamping
        />

        <Suspense fallback={<LoadingFallback />}>
          <Float speed={0.5} rotationIntensity={0.02} floatIntensity={0.15}>
            <AnatomyBody
              texturePath={texturePath}
              activeOrgan={activeOrgan}
              onOrganClick={onOrganClick}
            />
          </Float>
        </Suspense>

        <ScanLine active={scanActive} />
        <FloatingParticles />
        <GridFloor />
      </Canvas>
    </div>
  );
}
