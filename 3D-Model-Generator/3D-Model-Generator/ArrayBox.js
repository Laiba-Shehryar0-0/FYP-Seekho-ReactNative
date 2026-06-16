import React from "react";
import * as THREE from "three";
import SpriteText from "./SpriteText";

const ArrayBox = ({ position, text, index, isHighlighted, isActive, onSelect, darkMode = true }) => {
  const boxWidth = 0.68;
  const boxHeight = 0.9;
  const boxDepth = 0.9;
  const spacing = 0.69;
  const totalBoxes = 10;
  const xPos = index * spacing - (totalBoxes * spacing) / 2 + spacing / 2;
  const boxColor = isActive ? "#FF2222" : isHighlighted ? "#FFD700" : "#faebd7";

  return (
    <group position={[xPos, position[1], position[2]]}>
      <mesh onClick={(e) => { e.stopPropagation(); onSelect?.(); }}>
        <boxGeometry args={[boxWidth, boxHeight, boxDepth]} />
        <meshStandardMaterial color={boxColor} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(boxWidth, boxHeight, boxDepth)]} />
        <lineBasicMaterial color="#89CFF0" linewidth={2} />
      </lineSegments>
      <SpriteText text={text} position={[0, 0, 0]} color="black" fontSize={60} scale={[0.8, 0.3, 1]} />
      <SpriteText text={String(index)} position={[0, -boxHeight / 2 - 0.2, 0]} color={darkMode ? "white" : "black"} fontSize={60} scale={[0.6, 0.2, 1]} single />
    </group>
  );
};

export default ArrayBox;
