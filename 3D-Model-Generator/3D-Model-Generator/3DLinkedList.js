import React, { useRef, useEffect } from "react";
import * as THREE from "three";
import SpriteText from "./SpriteText";

export function CustomBox({ position, shouldRotate, text, linkedListName, isFirst, isLast, isHighlighted, isActive, onSelect }) {
  const groupRef = useRef();
  const valueColor = isActive ? "#FF2222" : isHighlighted ? "#FFD700" : "lightgrey";

  useEffect(() => {
    return () => {};
  }, [linkedListName]);

  return (
    <group ref={groupRef} position={position}>
      {linkedListName.toLowerCase() === "doubly" && (
        <>
          <mesh position={[-0.7, 0, 0]}>
            <boxGeometry args={[0.7, 0.9, 0.9]} />
            <meshStandardMaterial color="yellow" />
          </mesh>
          <mesh position={[0, 0, 0]} onClick={(e) => { e.stopPropagation(); onSelect?.(); }}>
            <boxGeometry args={[0.7, 0.9, 0.9]} />
            <meshStandardMaterial color={valueColor} />
          </mesh>
          <mesh position={[0.7, 0, 0]}>
            <boxGeometry args={[0.7, 0.9, 0.9]} />
            <meshStandardMaterial color="yellow" />
          </mesh>
          <SpriteText text={isFirst ? "Null" : "prev"} position={[-0.7, 0, 0]} color="black" fontSize={60} scale={[1.0, 0.3, 1]} />
          <SpriteText text={text} position={[0, 0, 0]} color="black" fontSize={60} scale={[1.0, 0.3, 1]} />
          <SpriteText text={isLast ? "Null" : "next"} position={[0.7, 0, 0]} color="black" fontSize={60} scale={[1.0, 0.3, 1]} />
        </>
      )}

      {linkedListName.toLowerCase() === "singly" && (
        <>
          <mesh position={[0, 0, 0]} onClick={(e) => { e.stopPropagation(); onSelect?.(); }}>
            <boxGeometry args={[0.7, 0.9, 0.9]} />
            <meshStandardMaterial color={valueColor} />
          </mesh>
          <mesh position={[0.7, 0, 0]}>
            <boxGeometry args={[0.7, 0.9, 0.9]} />
            <meshStandardMaterial color="yellow" />
          </mesh>
          <SpriteText text={text} position={[0, 0, 0]} color="black" fontSize={60} scale={[1.0, 0.3, 1]} />
          <SpriteText text={isLast ? "Null" : "next"} position={[0.7, 0, 0]} color="black" fontSize={60} scale={[1.0, 0.3, 1]} />
        </>
      )}

      {linkedListName.toLowerCase() === "queue" && (
        <>
          <mesh position={[0, 0, 0]}>
            <boxGeometry args={[0.7, 0.9, 0.9]} />
            <meshStandardMaterial color={isFirst ? "orange" : isLast ? "green" : "purple"} />
          </mesh>
          {!isLast && (
            <mesh position={[0.35, 0, 0]} scale={[0.02, 0.9, 0.9]}>
              <boxGeometry args={[1, 1, 1]} />
              <meshBasicMaterial color="black" />
            </mesh>
          )}
          <SpriteText text={text} position={[0, 0, 0.7]} color="black" fontSize={40} scale={[0.5, 0.15, 1]} />
        </>
      )}
    </group>
  );
}

export default CustomBox;

export function Arrow({ start, end, color }) {
  const arrow = useRef();

  useEffect(() => {
    const updateArrow = () => {
      if (arrow.current) {
        const dir = new THREE.Vector3();
        const distance = end.clone().sub(start);
        const length = distance.length();
        dir.copy(distance).normalize();
        arrow.current.setDirection(dir);
        arrow.current.position.copy(start).add(distance.multiplyScalar(0.5));
        arrow.current.setLength(length * 0.3, 0.1, 0.1);
      }
      requestAnimationFrame(updateArrow);
    };
    updateArrow();
    return () => {};
  }, [start, end]);

  return <arrowHelper ref={arrow} args={[new THREE.Vector3(), new THREE.Vector3(0, 1, 0), color]} />;
}

export function DoubleArrow({ start, end, color }) {
  const arrow1 = useRef();
  const arrow2 = useRef();

  useEffect(() => {
    const updateArrows = () => {
      if (arrow1.current && arrow2.current) {
        const direction = new THREE.Vector3().copy(end).sub(start).normalize();
        const length = new THREE.Vector3().copy(end).sub(start).length();
        const offset = new THREE.Vector3(0.1, 0.1, 0.1);
        arrow1.current.setDirection(direction);
        arrow1.current.position.copy(new THREE.Vector3().copy(start).add(offset));
        arrow1.current.setLength(length * 0.6, 0.1, 0.1);
        arrow2.current.setDirection(direction.clone().negate());
        arrow2.current.position.copy(new THREE.Vector3().copy(end).sub(offset));
        arrow2.current.setLength(length * 0.7, 0.1, 0.1);
      }
      requestAnimationFrame(updateArrows);
    };
    updateArrows();
    return () => {};
  }, [start, end]);

  return (
    <>
      <arrowHelper ref={arrow1} args={[new THREE.Vector3(), new THREE.Vector3(1, 0, 0), color]} />
      <arrowHelper ref={arrow2} args={[new THREE.Vector3(), new THREE.Vector3(1, 0, 0), color]} />
    </>
  );
}
