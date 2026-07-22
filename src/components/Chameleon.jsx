import { useRef, useEffect, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const RealChameleonModel = () => {
  // This expects 'chameleon.glb' to be in the public folder.
  const { scene } = useGLTF('/chameleon.glb');
  
  useEffect(() => {
    if (scene) {
      scene.traverse((child) => {
        if (child.isMesh) {
          child.material = new THREE.MeshPhysicalMaterial({
            color: '#ffffff',
            emissive: '#000000',
            roughness: 0.2,
            metalness: 0.5,
            iridescence: 1.0,
            iridescenceIOR: 1.3,
            clearcoat: 0.5
          });

          // Injecting the custom Cosmic Chameleon Shader matching the uploaded image!
          child.material.onBeforeCompile = (shader) => {
            shader.vertexShader = shader.vertexShader.replace(
              '#include <common>',
              `#include <common>
               varying vec3 vWorldPos;`
            ).replace(
              '#include <worldpos_vertex>',
              `#include <worldpos_vertex>
               vWorldPos = (modelMatrix * vec4(position, 1.0)).xyz;`
            );
            
            shader.fragmentShader = shader.fragmentShader.replace(
              '#include <common>',
              `#include <common>
               varying vec3 vWorldPos;
               float random(vec2 st) {
                   return fract(sin(dot(st.xy, vec2(12.9898,78.233))) * 43758.5453123);
               }`
            ).replace(
              '#include <color_fragment>',
              `#include <color_fragment>
               // Cosmic Gradient: Purple bottom (#7b00ff) to Neon Green top (#00ff88)
               vec3 colorBottom = vec3(0.48, 0.0, 1.0); 
               vec3 colorTop = vec3(0.0, 1.0, 0.53);
               
               // Calculate mixing based on Y world position
               float mixVal = smoothstep(-1.0, 2.0, vWorldPos.y + 0.5);
               vec3 gradient = mix(colorBottom, colorTop, mixVal);
               
               // Procedural Starry Night overlay
               float star = smoothstep(0.98, 1.0, random(vWorldPos.xy * 25.0));
               vec3 finalColor = gradient + vec3(star * 1.5); // Add glowing stars
               
               diffuseColor = vec4(finalColor, diffuseColor.a);`
            );
          };
        }
      });
      // Ensure the model sits at origin of its group
      scene.position.set(0, 0, 0); 
    }
  }, [scene]);

  return <primitive object={scene} scale={2.5} position={[0, -0.5, 0]} />;
};

const AbstractFallbackChameleon = () => {
  const ref = useRef();
  useFrame((state) => {
    ref.current.rotation.x = state.clock.getElapsedTime() * 0.5;
    ref.current.rotation.y = state.clock.getElapsedTime() * 0.3;
  });
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial color="#00ff88" wireframe emissive="#00ff88" emissiveIntensity={2} />
    </mesh>
  );
};

const StylizedChameleon = () => {
  const meshRef = useRef();
  const [modelExists, setModelExists] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/chameleon.glb', { method: 'HEAD' })
      .then((res) => {
        if (res.ok) setModelExists(true);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!meshRef.current || loading) return;

    // We create discrete jumping arcs to match proper leap mechanics.
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "main",
        start: "top top",
        end: "bottom bottom",
        scrub: 1.5, // slightly more dampening for smooth jumps
      }
    });

    // Start Position (Hero section)
    gsap.set(meshRef.current.position, { x: 3, y: -0.5, z: 2 });
    gsap.set(meshRef.current.rotation, { x: 0, y: -0.5, z: 0 });

    // JUMP 1 : To Services (Left Side)
    tl.to(meshRef.current.position, { x: -3, z: 0, duration: 1 }, 0); // lateral move
    tl.to(meshRef.current.position, { y: 3, duration: 0.5, ease: "power2.out" }, 0); // leap up
    tl.to(meshRef.current.position, { y: 1, duration: 0.5, ease: "power2.in" }, 0.5); // land down
    tl.to(meshRef.current.rotation, { y: 0.5, x: 0.2, duration: 1 }, 0); // twist mid-air

    // JUMP 2 : To Process (Right Side)
    tl.to(meshRef.current.position, { x: 3, z: -2, duration: 1 }, 1.5);
    tl.to(meshRef.current.position, { y: 4, duration: 0.5, ease: "power2.out" }, 1.5);
    tl.to(meshRef.current.position, { y: 2, duration: 0.5, ease: "power2.in" }, 2.0);
    tl.to(meshRef.current.rotation, { y: -1, x: 0, z: -0.2, duration: 1 }, 1.5);

    // JUMP 3 : To Features (Left side)
    tl.to(meshRef.current.position, { x: -2, z: 2, duration: 1 }, 3.0);
    tl.to(meshRef.current.position, { y: 3, duration: 0.5, ease: "power2.out" }, 3.0);
    tl.to(meshRef.current.position, { y: -1, duration: 0.5, ease: "power2.in" }, 3.5);
    tl.to(meshRef.current.rotation, { y: 1.5, x: -0.2, z: 0.2, duration: 1 }, 3.0);

    // JUMP 4 : To Contact (Center Stage)
    tl.to(meshRef.current.position, { x: 0, z: 4, duration: 1 }, 4.5);
    tl.to(meshRef.current.position, { y: 5, duration: 0.5, ease: "power2.out" }, 4.5);
    tl.to(meshRef.current.position, { y: 0.5, duration: 0.5, ease: "bounce.out" }, 5.0); // Hard landing
    tl.to(meshRef.current.rotation, { y: 0, x: 0.1, z: 0, duration: 1 }, 4.5);

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [loading]);

  if (loading) return null;

  return (
    <group ref={meshRef}>
      {modelExists ? <RealChameleonModel /> : <AbstractFallbackChameleon />}
    </group>
  );
};

useGLTF.preload('/chameleon.glb');

export default StylizedChameleon;
