import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

function VirusParticle({ position, scale = 1, color = '#087F73', speed = 0.55 }) {
  const groupRef = useRef();

  const spikeDirections = useMemo(() => {
    const dirs = [];
    const phi = Math.PI * (3 - Math.sqrt(5));
    const count = 20;
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = phi * i;
      dirs.push(new THREE.Vector3(Math.cos(theta) * radius, y, Math.sin(theta) * radius));
    }
    return dirs;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * speed;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * speed * 0.6) * 0.35;
  });

  return (
    <Float speed={1.6} rotationIntensity={0.45} floatIntensity={0.65}>
      <group ref={groupRef} position={position} scale={scale}>
        <mesh>
          <icosahedronGeometry args={[0.26, 2]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.65}
            roughness={0.25}
            metalness={0.2}
          />
        </mesh>
        {spikeDirections.map((dir, idx) => {
          const tip = dir.clone().multiplyScalar(0.37);
          const quat = new THREE.Quaternion().setFromUnitVectors(
            new THREE.Vector3(0, 1, 0),
            dir.clone().normalize()
          );
          return (
            <group key={idx} position={tip} quaternion={quat}>
              <mesh position={[0, -0.05, 0]}>
                <cylinderGeometry args={[0.013, 0.02, 0.12, 6]} />
                <meshStandardMaterial color="#BDE5DC" emissive="#087F73" emissiveIntensity={0.45} />
              </mesh>
              <mesh position={[0, 0.02, 0]}>
                <sphereGeometry args={[0.036, 10, 10]} />
                <meshStandardMaterial color="#EAF5F1" emissive="#BDE5DC" emissiveIntensity={0.75} />
              </mesh>
            </group>
          );
        })}
      </group>
    </Float>
  );
}

function BacteriaRod({ position, rotation = [0.4, 0.2, 0.6], scale = 1 }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.z += 0.004;
    ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 1.1 + position[0]) * 0.1;
  });

  return (
    <group ref={ref} position={position} rotation={rotation} scale={scale}>
      <mesh>
        <capsuleGeometry args={[0.1, 0.36, 8, 16]} />
        <meshStandardMaterial
          color="#087F73"
          emissive="#119B89"
          emissiveIntensity={0.5}
          roughness={0.28}
          transparent
          opacity={0.92}
        />
      </mesh>
      <mesh position={[0, -0.28, 0]} rotation={[0.3, 0, 0.2]}>
        <torusGeometry args={[0.095, 0.011, 6, 20, Math.PI * 1.35]} />
        <meshStandardMaterial color="#BDE5DC" emissive="#BDE5DC" emissiveIntensity={0.45} />
      </mesh>
    </group>
  );
}

function DnaHelix({ position = [-1.95, 0.1, -0.25], scale = 0.92 }) {
  const ref = useRef();
  const rungs = useMemo(() => Array.from({ length: 15 }, (_, i) => i), []);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.55;
  });

  return (
    <group ref={ref} position={position} scale={scale} rotation={[0.15, 0, 0.2]}>
      {rungs.map((i) => {
        const y = (i - 7) * 0.19;
        const angle = i * 0.52;
        const x1 = Math.cos(angle) * 0.26;
        const z1 = Math.sin(angle) * 0.26;
        const x2 = -x1;
        const z2 = -z1;
        return (
          <group key={i} position={[0, y, 0]}>
            <mesh position={[x1, 0, z1]}>
              <sphereGeometry args={[0.046, 10, 10]} />
              <meshStandardMaterial color="#BDE5DC" emissive="#087F73" emissiveIntensity={0.75} />
            </mesh>
            <mesh position={[x2, 0, z2]}>
              <sphereGeometry args={[0.046, 10, 10]} />
              <meshStandardMaterial color="#5EEAD4" emissive="#087F73" emissiveIntensity={0.65} />
            </mesh>
            <mesh rotation={[0, -angle, Math.PI / 2]}>
              <cylinderGeometry args={[0.013, 0.013, 0.52, 6]} />
              <meshStandardMaterial color="#EAF5F1" transparent opacity={0.72} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function DoctorWhiteCoatFigure() {
  const doctorRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (doctorRef.current) {
      doctorRef.current.rotation.y = Math.sin(t * 0.35) * 0.24;
      doctorRef.current.position.y = -0.18 + Math.sin(t * 1.1) * 0.06;
    }
  });

  return (
    <group ref={doctorRef} position={[0, -0.18, 0]}>
      {/* Head */}
      <mesh position={[0, 1.68, 0]}>
        <sphereGeometry args={[0.31, 32, 32]} />
        <meshStandardMaterial color="#F1D6C5" roughness={0.55} metalness={0.05} />
      </mesh>
      {/* Hair */}
      <mesh position={[0, 1.79, -0.04]} scale={[1.04, 0.86, 1.04]}>
        <sphereGeometry args={[0.31, 24, 24, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color="#173C3A" roughness={0.7} />
      </mesh>
      {/* Neck */}
      <mesh position={[0, 1.33, 0]}>
        <cylinderGeometry args={[0.11, 0.13, 0.24, 20]} />
        <meshStandardMaterial color="#E6C3AE" roughness={0.55} />
      </mesh>

      {/* Inner Teal Medical Shirt */}
      <mesh position={[0, 0.72, 0.02]} scale={[0.92, 1.25, 0.62]}>
        <capsuleGeometry args={[0.38, 0.68, 16, 28]} />
        <meshStandardMaterial color="#087F73" roughness={0.45} />
      </mesh>

      {/* White Lab Coat — Left & Right Panels */}
      <mesh position={[-0.2, 0.42, 0.04]} scale={[0.62, 1.52, 0.68]}>
        <capsuleGeometry args={[0.36, 0.92, 16, 28]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.32} metalness={0.04} />
      </mesh>
      <mesh position={[0.2, 0.42, 0.04]} scale={[0.62, 1.52, 0.68]}>
        <capsuleGeometry args={[0.36, 0.92, 16, 28]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.32} metalness={0.04} />
      </mesh>
      {/* Coat Back */}
      <mesh position={[0, 0.44, -0.1]} scale={[1.06, 1.5, 0.46]}>
        <capsuleGeometry args={[0.42, 0.92, 16, 28]} />
        <meshStandardMaterial color="#F4FAF8" roughness={0.35} />
      </mesh>

      {/* Coat Collar / Lapels */}
      <mesh position={[-0.14, 1.14, 0.22]} rotation={[0.2, 0.1, -0.25]}>
        <boxGeometry args={[0.14, 0.34, 0.05]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
      </mesh>
      <mesh position={[0.14, 1.14, 0.22]} rotation={[0.2, -0.1, 0.25]}>
        <boxGeometry args={[0.14, 0.34, 0.05]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.3} />
      </mesh>

      {/* White Coat Sleeves & Hands */}
      <mesh position={[-0.58, 0.68, 0.02]} rotation={[0, 0, 0.2]}>
        <capsuleGeometry args={[0.13, 0.82, 12, 20]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.34} />
      </mesh>
      <mesh position={[0.58, 0.68, 0.02]} rotation={[0, 0, -0.2]}>
        <capsuleGeometry args={[0.13, 0.82, 12, 20]} />
        <meshStandardMaterial color="#FFFFFF" roughness={0.34} />
      </mesh>

      {/* Stethoscope around neck */}
      <mesh position={[0, 1.18, 0.05]} rotation={[Math.PI * 0.42, 0, 0]}>
        <torusGeometry args={[0.23, 0.024, 12, 36, Math.PI * 1.45]} />
        <meshStandardMaterial color="#173C3A" roughness={0.35} metalness={0.3} />
      </mesh>
      {/* Stethoscope Chestpiece */}
      <mesh position={[0.16, 0.78, 0.31]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.065, 0.065, 0.03, 20]} />
        <meshStandardMaterial color="#BDE5DC" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Research ID Badge */}
      <mesh position={[-0.26, 0.86, 0.3]}>
        <boxGeometry args={[0.13, 0.17, 0.02]} />
        <meshStandardMaterial color="#BDE5DC" emissive="#087F73" emissiveIntensity={0.35} />
      </mesh>

      {/* Trousers */}
      <mesh position={[-0.2, -0.82, 0]}>
        <capsuleGeometry args={[0.15, 0.92, 10, 18]} />
        <meshStandardMaterial color="#173C3A" roughness={0.6} />
      </mesh>
      <mesh position={[0.2, -0.82, 0]}>
        <capsuleGeometry args={[0.15, 0.92, 10, 18]} />
        <meshStandardMaterial color="#173C3A" roughness={0.6} />
      </mesh>

      {/* Orbital Bio-Scan Ring */}
      <mesh position={[0, 0.55, 0]} rotation={[Math.PI / 2.2, 0.15, 0]}>
        <torusGeometry args={[0.92, 0.01, 8, 64]} />
        <meshBasicMaterial color="#BDE5DC" transparent opacity={0.32} />
      </mesh>
    </group>
  );
}

export function HeroAnatomyScene() {
  return (
    <>
      <ambientLight intensity={0.65} color="#EAF5F1" />
      <directionalLight position={[4, 6, 5]} intensity={1.45} color="#FFFFFF" />
      <pointLight position={[-3, 2, 3]} intensity={1.9} color="#087F73" distance={11} />
      <pointLight position={[3, -1, 2.5]} intensity={1.5} color="#BDE5DC" distance={10} />
      <spotLight position={[0, 5, -3]} intensity={1.8} angle={0.6} penumbra={1} color="#075B55" />

      <DoctorWhiteCoatFigure />

      {/* Virus Particles (inspired by 360 pathogen reference) */}
      <VirusParticle position={[1.7, 1.45, 0.55]} scale={1.05} color="#087F73" speed={0.5} />
      <VirusParticle position={[-1.65, -0.95, 0.78]} scale={0.82} color="#5EEAD4" speed={0.7} />
      <VirusParticle position={[1.65, -1.15, -0.4]} scale={0.72} color="#075B55" speed={0.58} />

      {/* Bacteria Elements */}
      <BacteriaRod position={[-1.55, 1.45, 0.45]} rotation={[0.5, 0.3, 0.9]} scale={0.95} />
      <BacteriaRod position={[1.95, -0.15, 0.85]} rotation={[-0.4, 0.8, 0.2]} scale={0.82} />

      {/* DNA Double Helix */}
      <DnaHelix position={[-2.05, 0.15, -0.25]} scale={0.9} />

      <Sparkles
        count={44}
        scale={[5.5, 5.2, 3.2]}
        size={2.1}
        speed={0.32}
        opacity={0.55}
        color="#BDE5DC"
      />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.65}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={(Math.PI * 2) / 3}
      />
    </>
  );
}
