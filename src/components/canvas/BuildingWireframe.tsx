"use client";

import { useRef, useState, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import { Edges } from '@react-three/drei';
import * as THREE from 'three';
import { useAppContext } from '@/context/AppContext';

export default function BuildingWireframe() {
  const groupRef = useRef<THREE.Group>(null);
  const { activePhaseIndex, setActivePhaseIndex } = useAppContext();
  const [hoveredFloor, setHoveredFloor] = useState<number | null>(null);

  // Subtle floating animation
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = -4 + Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  // Cleanup cursor on unmount
  useEffect(() => {
    return () => { document.body.style.cursor = 'auto'; };
  }, []);

  const floors = 6;
  const floorHeight = 3;
  const width = 12;
  const depth = 16;

  return (
    <group ref={groupRef} position={[0, -4, 0]}>
      {Array.from({ length: floors }).map((_, i) => {
        const isCompleted = i < activePhaseIndex;
        const isOngoing = i === activePhaseIndex;
        const isIncomplete = i > activePhaseIndex;
        const isHovered = i === hoveredFloor;

        let fillColor = '#333333';
        let edgeColor = '#555555';
        let opacity = 0.1;
        let isTransparent = true;

        if (isCompleted) {
          fillColor = isHovered ? '#555555' : '#444444'; // Solid grey
          edgeColor = isHovered ? '#444444' : '#222222';
          opacity = 1.0;
          isTransparent = false;
        } else if (isOngoing) {
          fillColor = '#00FF87'; // Highlight green
          edgeColor = '#00FF87';
          opacity = isHovered ? 0.8 : 0.6;
          isTransparent = true;
        } else if (isIncomplete) {
          fillColor = isHovered ? '#444444' : '#222222'; // Faint structure
          edgeColor = isHovered ? '#666666' : '#444444';
          opacity = isHovered ? 0.2 : 0.05;
          isTransparent = true;
        }

        return (
          <group 
            key={i} 
            position={[0, i * floorHeight + floorHeight / 2, 0]}
            onClick={(e) => {
              e.stopPropagation();
              setActivePhaseIndex(i);
            }}
            onPointerOver={(e) => {
              e.stopPropagation();
              setHoveredFloor(i);
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={(e) => {
              e.stopPropagation();
              setHoveredFloor(null);
              document.body.style.cursor = 'auto';
            }}
          >
            <mesh>
              <boxGeometry args={[width, floorHeight, depth]} />
              <meshBasicMaterial 
                color={fillColor} 
                transparent={isTransparent} 
                opacity={opacity} 
                depthWrite={!isTransparent}
              />
              <Edges 
                linewidth={isOngoing || isHovered ? 2 : 1} 
                threshold={15} 
                color={edgeColor} 
              />
            </mesh>
            
            {/* Inner Core / Elevator Shaft */}
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[2, floorHeight, 2]} />
              <meshBasicMaterial 
                color={isCompleted ? "#333333" : "#111111"} 
                transparent={isTransparent} 
                opacity={isCompleted ? 1 : 0.5} 
              />
               <Edges 
                linewidth={1} 
                threshold={15} 
                color={isCompleted ? "#111111" : "#333333"} 
              />
            </mesh>
          </group>
        );
      })}
      
      {/* Base Plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[20, 20]} />
        <meshBasicMaterial color="#0a0a0a" />
        <Edges linewidth={1} color="#222222" />
      </mesh>
    </group>
  );
}
