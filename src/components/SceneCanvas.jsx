import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, OrbitControls, Stars } from "@react-three/drei";

function AnimatedShape() {
  const meshRef = useRef(null);

  useFrame((state) => {
    if (!meshRef.current) {
      return;
    }

    meshRef.current.rotation.x = state.clock.elapsedTime * 0.28;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.4;

    const camera = state.camera;
    camera.position.x = Math.sin(state.clock.elapsedTime * 0.25) * 0.55;
    camera.position.y = Math.cos(state.clock.elapsedTime * 0.18) * 0.2;
    camera.lookAt(0, 0, 0);
  });

  return (
    <Float speed={2.4} rotationIntensity={1.4} floatIntensity={1.8}>
      <mesh ref={meshRef} castShadow receiveShadow>
        <icosahedronGeometry args={[1.45, 1]} />
        <meshStandardMaterial
          color="#60a5fa"
          metalness={0.45}
          roughness={0.18}
          emissive="#1d4ed8"
          emissiveIntensity={0.35}
        />
      </mesh>
    </Float>
  );
}

function SceneCanvas() {
  return (
    <div className="hero-glow h-[420px] w-full overflow-hidden rounded-[2rem] border border-white/10 bg-slate-950/50 md:h-[520px]">
      <Canvas
        shadows
        camera={{ position: [0, 0.2, 4.8], fov: 48 }}
        dpr={[1, 1.5]}
      >
        <Suspense fallback={null}>
          <color attach="background" args={["#020617"]} />
          <fog attach="fog" args={["#020617", 5, 12]} />
          <ambientLight intensity={0.7} />
          <directionalLight
            position={[3, 4, 4]}
            intensity={1.6}
            castShadow
            shadow-mapSize-width={1024}
            shadow-mapSize-height={1024}
          />
          <pointLight position={[-3, -2, -2]} intensity={1.2} color="#38bdf8" />
          <AnimatedShape />
          <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]} position={[0, -2.2, 0]}>
            <circleGeometry args={[6, 64]} />
            <shadowMaterial opacity={0.28} />
          </mesh>
          <Stars radius={70} depth={30} count={2500} factor={4} saturation={0} fade speed={0.8} />
          <OrbitControls
            enableZoom={false}
            autoRotate
            autoRotateSpeed={0.5}
            maxPolarAngle={Math.PI / 1.8}
            minPolarAngle={Math.PI / 2.4}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default SceneCanvas;
