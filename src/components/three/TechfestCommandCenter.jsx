import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Points, PointMaterial, Environment } from '@react-three/drei';
import * as THREE from 'three';
import { useLocation } from 'react-router-dom';
import { useSystem } from '../../contexts/SystemContext';

// 1. Camera Controller with smooth lerps and mouse-parallax sway
function CameraController() {
  const { camera } = useThree();
  const location = useLocation();
  const { systemStatus } = useSystem();
  
  const targetPos = useRef(new THREE.Vector3(0, 0, 10));
  const targetLook = useRef(new THREE.Vector3(0, 0, 0));
  const currentLook = useRef(new THREE.Vector3(0, 0, 0));

  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Map screen coordinates to -1 to 1 range
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  useEffect(() => {
    // Map path to 3D Coordinates
    // Core = [0,0,0], about = [-12,6,-15], events = [15,-4,-18], workshops = [12,8,-14]
    // competitions = [-8,-12,-22], gallery = [-18,-8,-12], accommodation = [0,-18,-25], contact = [8,14,-8]
    const path = location.pathname;
    
    if (systemStatus === 'BOOTING' || systemStatus === 'OFFLINE') {
      // Preloader camera zoom out
      targetPos.current.set(0, 0, 30);
      targetLook.current.set(0, 0, 0);
      return;
    }

    switch (path) {
      case '/': // Home (AI Core)
        targetPos.current.set(0, 0, 9);
        targetLook.current.set(0, 0, 0);
        break;
      case '/about': // About (AI Core detail)
        targetPos.current.set(-9, 5, -8);
        targetLook.current.set(-12, 6, -15);
        break;
      case '/events': // Events (Robotics District)
        targetPos.current.set(11, -3, -11);
        targetLook.current.set(15, -4, -18);
        break;
      case '/workshops': // Workshops (Labs Core)
        targetPos.current.set(8, 6, -8);
        targetLook.current.set(12, 8, -14);
        break;
      case '/competitions': // Competitions (Digital Arena)
        targetPos.current.set(-5, -10, -15);
        targetLook.current.set(-8, -12, -22);
        break;
      case '/gallery': // Gallery (Space / Nebula Detail)
        targetPos.current.set(-14, -6, -6);
        targetLook.current.set(-18, -8, -12);
        break;
      case '/accommodation': // Accommodation (Campus Blueprint)
        targetPos.current.set(0, -13, -18);
        targetLook.current.set(0, -18, -25);
        break;
      case '/contact': // Contact (Globe Terminal)
        targetPos.current.set(5, 12, -2);
        targetLook.current.set(8, 14, -8);
        break;
      default:
        targetPos.current.set(0, 0, 9);
        targetLook.current.set(0, 0, 0);
    }
  }, [location.pathname, systemStatus]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    
    // Lerp camera position
    const lerpFactor = 0.04;
    
    // Add dynamic scroll & mouse sway offsets
    const swayX = mouseRef.current.x * 1.5;
    const swayY = mouseRef.current.y * 1.0;
    
    const finalPos = new THREE.Vector3(
      targetPos.current.x + swayX,
      targetPos.current.y + swayY,
      targetPos.current.z
    );

    camera.position.lerp(finalPos, lerpFactor);

    // Lerp lookAt target
    currentLook.current.lerp(targetLook.current, lerpFactor);
    camera.lookAt(currentLook.current);
  });

  return null;
}

// 2. Swirling Nebula Particles
function ParticleField() {
  const [positions] = useState(() => {
    const count = 3000;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      // Swirling galactic spiral distribution
      const r = Math.random() * 35 + 2;
      const theta = Math.random() * Math.PI * 2 + r * 0.1;
      pos[i * 3] = Math.cos(theta) * r;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
      pos[i * 3 + 2] = Math.sin(theta) * r;
    }
    return pos;
  });

  const pointsRef = useRef();

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial 
        transparent 
        color="#00f3ff" 
        size={0.07} 
        sizeAttenuation={true} 
        depthWrite={false} 
        blending={THREE.AdditiveBlending} 
      />
    </Points>
  );
}

// 3. Central AI Core Component
function AICore() {
  const coreRef = useRef();
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (coreRef.current) {
      coreRef.current.scale.setScalar(1 + Math.sin(t * 2) * 0.05);
    }
    if (ring1.current) ring1.current.rotation.y = t * 0.4;
    if (ring2.current) ring2.current.rotation.x = t * -0.3;
    if (ring3.current) ring3.current.rotation.z = t * 0.55;
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Pulse Glowing Sphere */}
      <mesh ref={coreRef}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshPhysicalMaterial
          color="#00f3ff"
          emissive="#00f3ff"
          emissiveIntensity={1.8}
          roughness={0.05}
          metalness={0.95}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Ring 1 - Vertical */}
      <mesh ref={ring1} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[2.0, 0.04, 8, 64]} />
        <meshBasicMaterial color="#8b00ff" wireframe />
      </mesh>

      {/* Ring 2 - Horizontal */}
      <mesh ref={ring2} rotation={[0, Math.PI / 4, 0]}>
        <torusGeometry args={[2.5, 0.03, 8, 64]} />
        <meshBasicMaterial color="#00f3ff" wireframe />
      </mesh>

      {/* Ring 3 - Tilted */}
      <mesh ref={ring3} rotation={[Math.PI / 3, Math.PI / 6, 0]}>
        <torusGeometry args={[3.0, 0.02, 8, 64]} />
        <meshBasicMaterial color="#ff007f" wireframe />
      </mesh>

      {/* Floating particles around Core */}
      <Float speed={1.5} rotationIntensity={1} floatIntensity={1}>
        <group>
          <mesh position={[2, 1, -1]}>
            <boxGeometry args={[0.2, 0.2, 0.2]} />
            <meshBasicMaterial color="#00f3ff" />
          </mesh>
          <mesh position={[-1.8, -1.2, 2.2]}>
            <octahedronGeometry args={[0.18]} />
            <meshBasicMaterial color="#ff007f" />
          </mesh>
        </group>
      </Float>
    </group>
  );
}

// 4. District Components floating in space
function LivingCityDistricts() {
  const roboRef = useRef();
  const spaceRef = useRef();
  const labsRef = useRef();
  const arenaRef = useRef();
  const campusRef = useRef();
  const contactRef = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (roboRef.current) roboRef.current.rotation.y = t * 0.15;
    if (spaceRef.current) {
      spaceRef.current.rotation.y = t * 0.08;
      spaceRef.current.rotation.z = Math.sin(t * 0.25) * 0.15;
    }
    if (labsRef.current) {
      labsRef.current.position.y = 8 + Math.sin(t * 1.5) * 0.25;
    }
    if (arenaRef.current) {
      arenaRef.current.rotation.y = t * -0.12;
    }
    if (contactRef.current) contactRef.current.rotation.y = t * 0.06;
  });

  return (
    <>
      {/* ROBOTICS DISTRICT: [15, -4, -18] (Biomechanical cage box with laser grid) */}
      <group position={[15, -4, -18]} ref={roboRef}>
        <mesh>
          <boxGeometry args={[3, 3, 3]} />
          <meshBasicMaterial color="#00ffaa" wireframe opacity={0.6} transparent />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <icosahedronGeometry args={[0.8, 1]} />
          <meshPhysicalMaterial color="#00ffaa" emissive="#00ffaa" emissiveIntensity={0.8} />
        </mesh>
      </group>

      {/* SPACE DISTRICT: [-18, -8, -12] (Planetoid rings with satellite orbit) */}
      <group position={[-18, -8, -12]} ref={spaceRef}>
        <mesh>
          <sphereGeometry args={[1.5, 16, 16]} />
          <meshBasicMaterial color="#ffaa00" wireframe opacity={0.5} transparent />
        </mesh>
        <mesh rotation={[Math.PI / 2.5, 0, 0]}>
          <torusGeometry args={[3.2, 0.03, 4, 32]} />
          <meshBasicMaterial color="#ff5500" />
        </mesh>
      </group>

      {/* WORKSHOP LABS: [12, 8, -14] (High-density holographic server grids) */}
      <group position={[12, 8, -14]} ref={labsRef}>
        <mesh>
          <boxGeometry args={[2.5, 2.5, 2.5]} />
          <meshBasicMaterial color="#ff00ff" wireframe opacity={0.4} transparent />
        </mesh>
        <group position={[0, 0, 0]}>
          {[-0.8, 0, 0.8].map((xVal, i) => (
            <mesh key={i} position={[xVal, 0, 0]}>
              <boxGeometry args={[0.3, 1.8, 0.3]} />
              <meshBasicMaterial color="#ff00ff" />
            </mesh>
          ))}
        </group>
      </group>

      {/* COMPETITION ARENA: [-8, -12, -22] (Wireframe arena cage cylinder) */}
      <group position={[-8, -12, -22]} ref={arenaRef}>
        <mesh>
          <cylinderGeometry args={[2.2, 2.2, 3, 12, 1, true]} />
          <meshBasicMaterial color="#ff0033" wireframe opacity={0.6} transparent />
        </mesh>
        {/* Volumetric center light beam */}
        <mesh position={[0, 0, 0]}>
          <cylinderGeometry args={[0.5, 1.8, 8, 16, 1, true]} />
          <meshBasicMaterial 
            color="#ff0033" 
            transparent 
            opacity={0.15} 
            blending={THREE.AdditiveBlending} 
            side={THREE.DoubleSide}
          />
        </mesh>
      </group>

      {/* ACCOMMODATION (CAMPUS BLUEPRINT): [0, -18, -25] */}
      <group position={[0, -18, -25]} ref={campusRef}>
        <gridHelper args={[8, 12, '#00f3ff', '#00f3ff']} rotation={[Math.PI / 2, 0, 0]} />
        <mesh position={[0, 0, 0.5]}>
          <boxGeometry args={[1.5, 1.5, 1]} />
          <meshBasicMaterial color="#00f3ff" wireframe />
        </mesh>
      </group>

      {/* CONTACT (GLOBE TERMINAL): [8, 14, -8] */}
      <group position={[8, 14, -8]} ref={contactRef}>
        <mesh>
          <sphereGeometry args={[1.8, 24, 24]} />
          <meshBasicMaterial color="#8b00ff" wireframe opacity={0.7} transparent />
        </mesh>
      </group>
    </>
  );
}

// 5. Automated drones patrolling the grid
function Drones() {
  const drone1 = useRef();
  const drone2 = useRef();

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    
    // Patrol drone 1: orbits Core on horizontal plane
    if (drone1.current) {
      drone1.current.position.x = Math.sin(t * 0.8) * 6;
      drone1.current.position.y = Math.sin(t * 0.5) * 2;
      drone1.current.position.z = Math.cos(t * 0.8) * 6;
    }

    // Patrol drone 2: traverses between Robotics and Space districts
    if (drone2.current) {
      const start = new THREE.Vector3(15, -4, -18);
      const end = new THREE.Vector3(-18, -8, -12);
      // Interpolate back and forth using sine
      const alpha = (Math.sin(t * 0.3) + 1) / 2;
      drone2.current.position.lerpVectors(start, end, alpha);
    }
  });

  return (
    <>
      <mesh ref={drone1}>
        <sphereGeometry args={[0.08]} />
        <meshBasicMaterial color="#00f3ff" />
      </mesh>
      <mesh ref={drone2}>
        <sphereGeometry args={[0.15]} />
        <meshBasicMaterial color="#ff007f" />
      </mesh>
    </>
  );
}

export default function TechfestCommandCenter() {
  return (
    <div className="w-full h-full pointer-events-auto">
      <Canvas 
        camera={{ position: [0, 0, 30], fov: 60 }}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
      >
        <color attach="background" args={['#020205']} />
        <fog attach="fog" args={['#020205', 10, 45]} />
        
        <ambientLight intensity={0.4} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#00f3ff" />
        <pointLight position={[-10, -10, -5]} intensity={1.2} color="#8b00ff" />
        
        {/* Swirling space stars */}
        <ParticleField />

        {/* Central pulsing core */}
        <AICore />

        {/* Outer page districts */}
        <LivingCityDistricts />

        {/* Active drone meshes */}
        <Drones />

        {/* Cinematic router controller */}
        <CameraController />
      </Canvas>
    </div>
  );
}
