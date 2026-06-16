import React from "react";
import SpriteText from "./SpriteText";

const QueueBox = ({ position, text, isFirst, isLast, isHighlighted, isActive, onSelect }) => {
  const boxWidth = 0.7;
  const boxHeight = 0.9;
  const boxDepth = 0.9;
  const baseColor = isFirst ? "grey" : isLast ? "grey" : "yellow";
  const boxColor = isActive ? "#FF2222" : isHighlighted ? "#FFD700" : baseColor;

  return (
    <group position={position}>
      <mesh onClick={(e) => { e.stopPropagation(); onSelect?.(); }}>
        <boxGeometry args={[boxWidth, boxHeight, boxDepth]} />
        <meshStandardMaterial color={boxColor} />
      </mesh>
      <SpriteText text={text} position={[0, 0, 0]} color="black" fontSize={60} scale={[0.8, 0.3, 1]} />
      {!isLast && (
        <mesh position={[0.35, 0, 0]} scale={[0.02, 0.9, 0.9]}>
          <boxGeometry args={[1, 1, 1]} />
          <meshBasicMaterial color="black" />
        </mesh>
      )}
      {isFirst && (
        <SpriteText text="Head" position={[0, boxHeight / 2 + 0.25, 0]} color="white" fontSize={36} scale={[0.5, 0.15, 1]} single />
      )}
      {isLast && (
        <SpriteText text="Tail" position={[0, boxHeight / 2 + 0.25, 0]} color="white" fontSize={36} scale={[0.5, 0.15, 1]} single />
      )}
    </group>
  );
};

export default QueueBox;
