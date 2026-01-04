import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef, Suspense } from "react";
import { TextureLoader } from "three";
import * as THREE from "three";
import logoImage from "@/assets/logo.png";

const LogoPlane = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useLoader(TextureLoader, logoImage);

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[4, 1, 0.1]} />
      <meshStandardMaterial 
        map={texture} 
        transparent 
        side={THREE.DoubleSide}
        metalness={0.2}
        roughness={0.2}
        color="#ffffff"
        emissive="#ffffff"
        emissiveIntensity={0.8}
      />
    </mesh>
  );
};

const SpinningLogo = () => {
  return (
    <div className="w-full h-64 md:h-80">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={2} />
        <directionalLight position={[5, 5, 5]} intensity={1.5} />
        <directionalLight position={[-5, -5, 5]} intensity={0.8} />
        <pointLight position={[0, 0, 3]} intensity={1} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          rotateSpeed={1.5}
          dampingFactor={0.05}
          minPolarAngle={0}
          maxPolarAngle={Math.PI}
          enableDamping
          autoRotate={false}
        />
        <Suspense fallback={null}>
          <LogoPlane />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default SpinningLogo;
