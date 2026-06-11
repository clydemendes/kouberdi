import { Canvas, useLoader } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useRef, Suspense } from "react";
import { TextureLoader } from "three";
import * as THREE from "three";
import logoImage from "@/assets/logo.png";

const LogoPlane = () => {
  const meshRef = useRef<THREE.Mesh>(null);
  const texture = useLoader(TextureLoader, logoImage);

  // Crisp, correctly-colored texture for the wordmark faces.
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  return (
    <mesh ref={meshRef}>
      <boxGeometry args={[4, 1, 0.15]} />
      {/* Side edges (px, nx, py, ny): solid dark so the wordmark doesn't smear across them */}
      <meshStandardMaterial attach="material-0" color="#111111" metalness={0.6} roughness={0.4} />
      <meshStandardMaterial attach="material-1" color="#111111" metalness={0.6} roughness={0.4} />
      <meshStandardMaterial attach="material-2" color="#111111" metalness={0.6} roughness={0.4} />
      <meshStandardMaterial attach="material-3" color="#111111" metalness={0.6} roughness={0.4} />
      {/* Front face (pz) — texture's alpha masks the wordmark; emissive lights the
          (otherwise black) letters so they read as white on the dark background. */}
      <meshStandardMaterial
        attach="material-4"
        map={texture}
        transparent
        alphaTest={0.5}
        color="#000000"
        emissive="#ffffff"
        emissiveIntensity={1}
        roughness={0.4}
      />
      {/* Back face (nz) */}
      <meshStandardMaterial
        attach="material-5"
        map={texture}
        transparent
        alphaTest={0.5}
        color="#000000"
        emissive="#ffffff"
        emissiveIntensity={1}
        roughness={0.4}
      />
    </mesh>
  );
};

const SpinningLogo = () => {
  return (
    <div className="w-full h-64 md:h-80">
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 5, 5]} intensity={1.2} />
        <directionalLight position={[-5, -5, 5]} intensity={0.5} />
        <pointLight position={[0, 0, 3]} intensity={0.6} />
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
