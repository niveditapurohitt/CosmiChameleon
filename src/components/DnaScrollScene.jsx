import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import { Box3, Vector3 } from 'three';
import DnaContentCards from './DnaContentCards';

const scrollSpinSpeed = 0.002;
const clamp01 = (value) => Math.min(1, Math.max(0, value));
const easeOutCubic = (value) => 1 - Math.pow(1 - value, 3);

const DnaModel = ({ progressRef, orbitSpinRef }) => {
  const { scene } = useGLTF('/pixxodna-axis-texture-white.glb');
  const dnaRef = useRef();
  const modelRef = useRef();
  const centeredScene = useMemo(() => {
    const clonedScene = scene.clone(true);
    clonedScene.updateMatrixWorld(true);

    const box = new Box3().setFromObject(clonedScene);
    const center = new Vector3();
    box.getCenter(center);

    clonedScene.position.sub(center);
    return clonedScene;
  }, [scene]);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      if (!dnaRef.current) return;

      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;
      lastScrollY = currentScrollY;

      if (delta !== 0) {
        dnaRef.current.rotation.y += delta * scrollSpinSpeed;
      }

      if (orbitSpinRef) {
        orbitSpinRef.current = dnaRef.current.rotation.y;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useFrame(() => {
    if (!modelRef.current) return;

    const progress = clamp01(progressRef?.current ?? 0);
    const reveal = easeOutCubic(progress);
    const scale = 12 + progress * 0.55;

    modelRef.current.scale.setScalar(scale);
    modelRef.current.position.y = (1 - reveal) * 0.22;
    modelRef.current.position.z = -reveal * 0.1;
    modelRef.current.rotation.x = reveal * 0.04;
    modelRef.current.rotation.z = -0.06;

    if (orbitSpinRef) {
      orbitSpinRef.current = dnaRef.current?.rotation.y ?? orbitSpinRef.current;
    }

  });

  return (
    <group ref={modelRef} scale={12} position={[0, 0, 0]}>
      <group rotation={[0, 0, Math.PI / 2]}>
        <group ref={dnaRef}>
          <primitive object={centeredScene} />
        </group>
      </group>
    </group>
  );
};

const DnaScrollScene = ({ progressRef, dnaCards = [] }) => {
  const shellRef = useRef(null);
  const orbitSpinRef = useRef(0);

  useEffect(() => {
    let rafId = 0;

    const updateShell = () => {
      const shell = shellRef.current;
      const progress = clamp01(progressRef?.current ?? 0);
      const reveal = clamp01((progress - 0.02) / 0.3);

      if (shell) {
        shell.style.opacity = String(0.12 + reveal * 0.88);
        shell.style.transform = `translate3d(${(1 - reveal) * 12}px, ${(1 - reveal) * 10}px, 0) scale(${0.985 + reveal * 0.015})`;
      }

      rafId = window.requestAnimationFrame(updateShell);
    };

    updateShell();

    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, [progressRef]);

  return (
    <div ref={shellRef} className="dna-scene-shell">
      <div className="dna-scene-glow" />
      <Canvas
        className="dna-canvas"
        orthographic
        camera={{ position: [0, 0, 10], zoom: 70, near: 0.1, far: 100 }}
        dpr={[1, 1.1]}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
          toneMappingExposure: 1.2,
        }}
      >
        <ambientLight intensity={1.1} />
        <directionalLight position={[6, 8, 8]} intensity={2.2} color="#dffcff" />
        <pointLight position={[-4, -2, 5]} intensity={2.2} color="#00d4ff" />
        <pointLight position={[5, 2, -4]} intensity={1.9} color="#9d00ff" />
        <pointLight position={[0, 0, 8]} intensity={1.3} color="#ffffff" />
        <DnaModel progressRef={progressRef} orbitSpinRef={orbitSpinRef} />
      </Canvas>
      <DnaContentCards
        cards={dnaCards}
        progressRef={progressRef}
        orbitSpinRef={orbitSpinRef}
        layer="front"
      />
    </div>
  );
};

useGLTF.preload('/pixxodna-axis-texture-white.glb');

export default DnaScrollScene;
