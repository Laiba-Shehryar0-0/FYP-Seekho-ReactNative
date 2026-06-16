import React, { useMemo } from "react";
import * as THREE from "three";

export default function SpriteText({
  text,
  position = [0, 0, 0],
  color = "white",
  fontSize = 48,
  scale = [1, 0.3, 1],
  single = false,
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, 512, 128);
    ctx.fillStyle = color;
    ctx.font = `bold ${fontSize}px Arial, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(text), 256, 64);
    const tex = new THREE.CanvasTexture(canvas);
    return tex;
  }, [text, fontSize, color]);

  if (single) {
    return (
      <sprite position={position} scale={scale}>
        <spriteMaterial map={texture} transparent depthWrite={false} depthTest={false} />
      </sprite>
    );
  }

  return (
    <group position={position}>
      <sprite position={[0, 0, 0.46]} scale={scale}>
        <spriteMaterial map={texture} transparent depthWrite={false} />
      </sprite>
      <sprite position={[0, 0, -0.46]} scale={scale}>
        <spriteMaterial map={texture} transparent depthWrite={false} />
      </sprite>
    </group>
  );
}
