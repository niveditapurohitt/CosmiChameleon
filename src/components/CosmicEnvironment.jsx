import { Float, Box, Sphere } from '@react-three/drei';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';

const Branch = ({ position, rotation, scale = [0.1, 0.3, 5, 5] }) => {
  return (
    <Float speed={1} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh position={position} rotation={rotation}>
        <cylinderGeometry args={scale} />
        <meshPhysicalMaterial 
          color="#1a0a2a" 
          emissive="#2a004a" 
          emissiveIntensity={0.5} 
          roughness={0.1} 
          metalness={1.0}
          clearcoat={1}
        />
      </mesh>
    </Float>
  );
};

const CosmicEnvironment = () => {
  const particlesRef = useRef();
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (particlesRef.current) {
      particlesRef.current.rotation.y = t * 0.05;
      particlesRef.current.position.y = Math.sin(t * 0.5) * 0.2;
    }
  });

  return (
    <group>
      {/* Branches */}
      <Branch position={[3, 0, 2]} rotation={[0, 0, 0.2]} />
      <Branch position={[-3, 3, -1]} rotation={[0, 0.5, -0.3]} />
      <Branch position={[2, -4, 0]} rotation={[0, -0.2, 0.1]} />
      <Branch position={[-4, -2, 2]} rotation={[0.4, 0, 0.5]} />
      
      {/* Floating Particles */}
      <group ref={particlesRef}>
        {Array.from({ length: 15 }).map((_, i) => (
          <Sphere 
            key={i} 
            args={[0.05, 8, 8]} 
            position={[
              (Math.random() - 0.5) * 20,
              (Math.random() - 0.5) * 15,
              (Math.random() - 0.5) * 10
            ]}
          >
            <meshBasicMaterial 
              color={i % 2 === 0 ? "#00d4ff" : "#9d00ff"} 
              transparent 
              opacity={0.6} 
            />
          </Sphere>
        ))}
      </group>
      
      {/* Background Volumetric Beam (Slightly stylized) */}
      <group position={[10, 5, -10]}>
        <spotLight 
          position={[0, 0, 0]} 
          angle={0.5} 
          penumbra={1} 
          intensity={5} 
          color="#9d00ff"
        />
      </group>
    </group>
  );
};

export default CosmicEnvironment;
