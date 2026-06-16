import React from "react";
import SpriteText from "./SpriteText";

const VerticalStackBox = ({ position, text, isFirst, isLast, isHighlighted, isActive, onSelect, darkMode = true }) => {
  const boxWidth = 0.9;
  const boxHeight = 0.7;
  const boxDepth = 0.9;
  const boxColor = isActive ? "#FF2222" : isHighlighted ? "#FFD700" : "yellow";

  return (
    <group position={position}>
      <mesh onClick={(e) => { e.stopPropagation(); onSelect?.(); }}>
        <boxGeometry args={[boxWidth, boxHeight, boxDepth]} />
        <meshStandardMaterial color={boxColor} />
      </mesh>
      <SpriteText text={text} position={[0, 0, 0]} color="black" fontSize={60} scale={[1.0, 0.3, 1]} />
      <mesh position={[0, -boxHeight / 2, 0]}>
        <boxGeometry args={[boxWidth, 0.02, boxDepth]} />
        <meshBasicMaterial color="black" />
      </mesh>
      {isLast && (
        <SpriteText text="Top" position={[boxWidth / 2 + 0.6, 0, 0]} color={darkMode ? "white" : "#111"} fontSize={80} scale={[1.0, 0.35, 1]} single />
      )}
      {isFirst && (
        <SpriteText text="Bottom" position={[boxWidth / 2 + 0.6, 0, 0]} color={darkMode ? "white" : "#111"} fontSize={80} scale={[1.2, 0.35, 1]} single />
      )}
    </group>
  );
};

export default VerticalStackBox;
