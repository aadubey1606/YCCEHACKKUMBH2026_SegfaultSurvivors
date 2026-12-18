import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

function FocusedAnatomy({ activeOrganId = 'lungs' }) {
  const ref = useRef();

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.25;
  });

  const shell = {
    color: '#B8DDD2',
    transparent: true,
    opacity: 0.14,
    roughness: 0.2,
    depthWrite: false,
  };

  const organEmissive = (id, defaultIntensity = 0.35) =>
    activeOrganId === id ? 1.45 : defaultIntensity;

  return (
    <group ref={ref} position={[0, -0.1, 0]}>
      {/* Head & Torso */}
      <mesh position={[0, 1.48, 0]}>
        <sphereGeometry args={[0.32, 24, 24]} />
        <meshPhysicalMaterial {...shell} />
      </mesh>
      <mesh position={[0, 0.35, 0]} scale={[1.1, 1.4, 0.72]}>
        <capsuleGeometry args={[0.45, 0.8, 16, 24]} />
        <meshPhysicalMaterial {...shell} />
      </mesh>

      {/* Brain */}
      <mesh position={[0, 1.5, 0]} scale={[1, 0.82, 1.1]}>
        <sphereGeometry args={[0.2, 20, 20]} />
        <meshStandardMaterial
          color="#B8DDD2"
          emissive="#5EEAD4"
          emissiveIntensity={organEmissive('brain')}
        />
      </mesh>

      {/* Lungs */}
      <group position={[0, 0.65, 0.04]}>
        <mesh position={[-0.22, 0, 0]} scale={[0.9, 1.3, 0.75]}>
          <sphereGeometry args={[0.2, 20, 20]} />
          <meshStandardMaterial
            color="#119B89"
            emissive="#119B89"
            emissiveIntensity={organEmissive('lungs', 0.45)}
          />
        </mesh>
        <mesh position={[0.22, 0, 0]} scale={[0.9, 1.3, 0.75]}>
          <sphereGeometry args={[0.2, 20, 20]} />
          <meshStandardMaterial
            color="#119B89"
            emissive="#119B89"
            emissiveIntensity={organEmissive('lungs', 0.45)}
          />
        </mesh>
      </group>

      {/* Liver */}
      <mesh position={[-0.15, 0.18, 0.08]} rotation={[0.1, 0.2, -0.2]} scale={[1.3, 0.7, 0.75]}>
        <sphereGeometry args={[0.18, 18, 18]} />
        <meshStandardMaterial
          color="#34D399"
          emissive="#34D399"
          emissiveIntensity={organEmissive('liver')}
        />
      </mesh>

      {/* Gut */}
      <mesh position={[0, -0.18, 0.06]}>
        <torusKnotGeometry args={[0.18, 0.055, 56, 10, 2, 3]} />
        <meshStandardMaterial
          color="#5EEAD4"
          emissive="#5EEAD4"
          emissiveIntensity={organEmissive('gut')}
        />
      </mesh>
    </group>
  );
}

export function AnatomicalOrganScene({ activeOrganId = 'lungs' }) {
  return (
    <>
      <ambientLight intensity={0.48} color="#B8DDD2" />
      <directionalLight position={[3, 5, 4]} intensity={1.2} color="#F7FAF8" />
      <pointLight position={[-2, 1, 3]} intensity={1.8} color="#119B89" />
      <FocusedAnatomy activeOrganId={activeOrganId} />
      <OrbitControls enableZoom={false} enablePan={false} />
    </>
  );
}
