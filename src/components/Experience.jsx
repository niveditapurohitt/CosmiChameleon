import { Canvas } from '@react-three/fiber';
import { Suspense } from 'react';
import { Environment, Stars, Float, ContactShadows } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import Chameleon from './Chameleon';
import CosmicEnvironment from './CosmicEnvironment';

const Experience = () => {
  return (
    <Canvas
      shadows
      camera={{ position: [0, 2, 12], fov: 35 }}
      style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100vh' }}
    >
      <Suspense fallback={null}>
        <color attach="background" args={['#050505']} />
        <ambientLight intensity={2} />
        <pointLight position={[10, 10, 10]} intensity={1.5} />
        <pointLight position={[-10, -10, -10]} color="#9d00ff" intensity={1} />
        
        <CosmicEnvironment />
        
        <Chameleon />
        
        <Stars 
          radius={50} 
          depth={50} 
          count={2000} 
          factor={4} 
          saturation={0} 
          fade 
          speed={1} 
        />
        
        <EffectComposer>
          <Bloom 
            luminanceThreshold={0.5} 
            mipmapBlur 
            intensity={1.5} 
          />
        </EffectComposer>
      </Suspense>
    </Canvas>
  );
};

export default Experience;
