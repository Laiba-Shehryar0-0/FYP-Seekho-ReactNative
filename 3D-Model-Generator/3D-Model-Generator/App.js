import React, { useEffect, useRef, useState } from "react";
import { FIRESTORE_DB } from "./firebaseConfig";
import { doc, onSnapshot } from "firebase/firestore";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei/core/OrbitControls";
import { CustomBox, Arrow, DoubleArrow } from "./3DLinkedList";
import * as THREE from "three";
import VerticalStackBox from "./VerticalStackBox";
import QueueBox from "./QueueBox";
import ArrayBox from "./ArrayBox";
import SpriteText from "./SpriteText";

function getEmailFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get("email");
}

export default function App() {
  const [linkedListName, setLinkedListName] = useState(null);
  const [totalBoxes, setTotalBoxes] = useState(0);
  const [boxValues, setBoxValues] = useState([]);
  const [error, setError] = useState(null);
  const [selectedIndex, setSelectedIndex] = useState(null);
  const [traversalIndex, setTraversalIndex] = useState(null);
  const [isTraversing, setIsTraversing] = useState(false);
  const [resetHovered, setResetHovered] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const traversalRef = useRef(null);

  const stopTraversal = () => {
    if (traversalRef.current) clearTimeout(traversalRef.current);
    traversalRef.current = null;
    setIsTraversing(false);
    setTraversalIndex(null);
  };

  const startTraversal = () => {
    if (traversalRef.current) clearTimeout(traversalRef.current);
    setSelectedIndex(null);
    setIsTraversing(true);
    setTraversalIndex(0);
  };

  const handleSelect = (i) => {
    stopTraversal();
    setSelectedIndex(i);
  };

  useEffect(() => {
    if (!isTraversing || traversalIndex === null) return;
    if (traversalIndex >= totalBoxes - 1) {
      setIsTraversing(false);
      return;
    }
    traversalRef.current = setTimeout(() => {
      setTraversalIndex((prev) => prev + 1);
    }, 800);
    return () => clearTimeout(traversalRef.current);
  }, [isTraversing, traversalIndex, totalBoxes]);

  const extractDataValues = (data) => {
    const listMatch = data.match(/^\w+:\s*(\w+)/i);
    const totalMatch = data.match(/Total_boxes:\s*(\d+)/i);
    if (!listMatch || !totalMatch)
      throw new Error("Could not parse data string: " + data);
    const linkedListName = listMatch[1].trim().toLowerCase();
    const totalBoxes = parseInt(totalMatch[1]);
    const values = [];
    for (let i = 1; i <= totalBoxes; i++) {
      const valueMatch = data.match(new RegExp(`Value_${i}:\\s*(\\d+)`, "i"));
      values.push(valueMatch ? parseInt(valueMatch[1]) : 0);
    }
    return { linkedListName, totalBoxes, values };
  };

  useEffect(() => {
    const email = getEmailFromURL();
    if (!email) {
      setError("No email in URL. Open this page as: ?email=ghazal@gmail.com");
      return;
    }

    const docRef = doc(FIRESTORE_DB, "model", email);

    const unsubscribe = onSnapshot(
      docRef,
      (docSnap) => {
        if (!docSnap.exists()) {
          setError("No document found in Firestore for: " + email);
          return;
        }
        try {
          const raw = docSnap.data();
          const { data } = raw;
          const { linkedListName, totalBoxes, values } =
            extractDataValues(data);
          setError(null);
          setLinkedListName(linkedListName);
          setTotalBoxes(totalBoxes);
          setBoxValues(values);
          stopTraversal();
          setSelectedIndex(null);
        } catch (e) {
          console.error(e);
          setError(e.message);
        }
      },
      (e) => {
        console.error("Firestore error:", e);
        setError("Firestore error: " + e.message);
      },
    );

    return () => unsubscribe();
  }, []);

  if (error) {
    return (
      <div
        style={{
          width: "100vw",
          height: "100vh",
          background: "black",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
      >
        <p
          style={{
            color: "#ff5555",
            fontFamily: "Arial, sans-serif",
            fontSize: 16,
            textAlign: "center",
            maxWidth: 480,
          }}
        >
          {error}
        </p>
      </div>
    );
  }

  if (!linkedListName) {
    return (
      <div
        style={{
          width: "100vw",
          height: "100vh",
          background: "black",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontSize: 18,
        }}
      >
        Loading...
      </div>
    );
  }

  const renderBoxesAndArrows = () => {
    const elements = [];
    const boxWidth = 3.5;
    const xOffset = -7;
    const headX = xOffset;
    const tailX = (totalBoxes - 1) * boxWidth + xOffset;

    elements.push(
      <SpriteText
        key="head-label"
        text="HEAD"
        position={[headX, 2.2, 0]}
        color={darkMode ? "#FFD700" : "#111"}
        fontSize={60}
        scale={[1.2, 0.35, 1]}
        single
      />,
      <SpriteText
        key="tail-label"
        text="TAIL"
        position={[tailX, 2.2, 0]}
        color={darkMode ? "#aaaaaa" : "#444"}
        fontSize={60}
        scale={[1.2, 0.35, 1]}
        single
      />,
    );

    for (let i = 0; i < totalBoxes; i++) {
      const xPos = i * boxWidth + xOffset;
      const isFirst = i === 0;
      const isLast = i === totalBoxes - 1;
      elements.push(
        <CustomBox
          linkedListName={linkedListName}
          key={`box-${i}`}
          position={[xPos, 0, 0]}
          shouldRotate={true}
          text={`${boxValues[i]}`}
          isFirst={isFirst}
          isLast={isLast}
          isHighlighted={selectedIndex === i}
          isActive={traversalIndex === i}
          onSelect={() => handleSelect(i)}
        />,
      );
      if (!isLast) {
        const arrowX = xPos + boxWidth;
        elements.push(
          linkedListName.toLowerCase() === "singly" ? (
            <Arrow
              key={`arrow-${i}`}
              start={new THREE.Vector3(xPos + 0.3, 0, 0)}
              end={new THREE.Vector3(arrowX, 0, 0)}
              color={i % 2 === 0 ? 0xffff00 : 0x888888}
            />
          ) : (
            <DoubleArrow
              key={`double-arrow-${i}`}
              start={new THREE.Vector3(xPos + 0.5, 0, 0)}
              end={new THREE.Vector3(arrowX, 0, 0)}
              color={i % 2 === 0 ? 0xffff00 : 0x888888}
            />
          ),
        );
      }
    }
    return elements;
  };

  const renderBoxes = () => {
    const stackHeight = totalBoxes * 0.7;
    const yPosStart = -stackHeight / 2;
    return Array.from({ length: totalBoxes }, (_, i) => (
      <VerticalStackBox
        key={`box-${i}`}
        position={[0, yPosStart + i * 0.7, 0]}
        text={`${boxValues[i]}`}
        isFirst={i === 0}
        isLast={i === totalBoxes - 1}
        totalBoxes={totalBoxes}
        isHighlighted={selectedIndex === i}
        isActive={traversalIndex === i}
        onSelect={() => handleSelect(i)}
        darkMode={darkMode}
      />
    ));
  };

  const renderQueue = () => {
    const elements = [];
    const spacing = 0.7;
    const frontX = 0;
    const rearX = (totalBoxes - 1) * spacing;

    elements.push(
      <SpriteText
        key="front-label"
        text="FRONT"
        position={[frontX, 1.8, 0]}
        color={darkMode ? "#FFD700" : "#111"}
        fontSize={60}
        scale={[1.2, 0.35, 1]}
        single
      />,
      <SpriteText
        key="rear-label"
        text="REAR"
        position={[rearX, 1.8, 0]}
        color={darkMode ? "#aaaaaa" : "#444"}
        fontSize={60}
        scale={[1.2, 0.35, 1]}
        single
      />,
    );

    for (let i = 0; i < totalBoxes; i++) {
      elements.push(
        <QueueBox
          key={`box-${i}`}
          position={[i * spacing, 0, 0]}
          text={`${boxValues[i]}`}
          isFirst={i === 0}
          isLast={i === totalBoxes - 1}
          isHighlighted={selectedIndex === i}
          isActive={traversalIndex === i}
          onSelect={() => handleSelect(i)}
        />,
      );
    }
    return elements;
  };

  const renderArray = () => {
    const totalWidth = totalBoxes * 0.7;
    return Array.from({ length: totalBoxes }, (_, i) => (
      <ArrayBox
        key={`box-${i}`}
        position={[i * (totalWidth / totalBoxes) - totalWidth / 2, 0, 0]}
        text={`${boxValues[i]}`}
        index={i}
        isHighlighted={selectedIndex === i}
        isActive={traversalIndex === i}
        onSelect={() => handleSelect(i)}
        darkMode={darkMode}
      />
    ));
  };

  const label =
    linkedListName.toLowerCase() === "singly"
      ? "Singly Linked List"
      : linkedListName.toLowerCase() === "doubly"
        ? "Doubly Linked List"
        : linkedListName.toLowerCase() === "queue"
          ? "Queue Data Structure"
          : linkedListName.toLowerCase() === "stack"
            ? "Stack Data Structure"
            : "Array Data Structure";

  const btnStyle = {
    padding: "8px 22px",
    borderRadius: 20,
    border: "none",
    cursor: "pointer",
    fontFamily: "Arial, sans-serif",
    fontSize: 14,
    fontWeight: "bold",
    letterSpacing: 0.5,
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: darkMode ? "black" : "white",
        position: "relative",
      }}
    >
      <Canvas
        camera={{ position: [0, 0, 7] }}
        onPointerMissed={() => setSelectedIndex(null)}
      >
        <color attach="background" args={[darkMode ? "black" : "white"]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} />

        {linkedListName.toLowerCase() === "stack" && renderBoxes()}
        {linkedListName.toLowerCase() === "singly" && renderBoxesAndArrows()}
        {linkedListName.toLowerCase() === "doubly" && renderBoxesAndArrows()}
        {linkedListName.toLowerCase() === "queue" && renderQueue()}
        {linkedListName.toLowerCase() === "array" && renderArray()}

        <OrbitControls />
      </Canvas>

      {/* Traversal controls */}
      <div
        style={{
          position: "absolute",
          top: 20,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          gap: 12,
        }}
      >
        <button
          onClick={startTraversal}
          disabled={isTraversing}
          style={{
            ...btnStyle,
            background: isTraversing ? "#555" : "#FF2222",
            color: "white",
          }}
        >
          ▶ Traverse
        </button>
        <button
          onClick={stopTraversal}
          onMouseEnter={() => setResetHovered(true)}
          onMouseLeave={() => setResetHovered(false)}
          style={{
            ...btnStyle,
            background: resetHovered ? "#16a34a" : "#22c55e",
            color: "white",
            transform: resetHovered ? "scale(1.08)" : "scale(1)",
            boxShadow: resetHovered ? "0 0 12px #22c55e88" : "none",
            transition: "all 0.18s ease",
          }}
        >
          ↺ Reset
        </button>
        <button
          onClick={() => setDarkMode((d) => !d)}
          style={{
            ...btnStyle,
            background: darkMode ? "#f0f0f0" : "#222",
            color: darkMode ? "#222" : "#f0f0f0",
          }}
        >
          {darkMode ? "☀ Light" : "🌙 Dark"}
        </button>
      </div>

      {/* Selected node info */}
      {selectedIndex !== null && (
        <div
          style={{
            position: "absolute",
            top: 70,
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(255,215,0,0.12)",
            border: "1px solid #FFD700",
            borderRadius: 10,
            padding: "6px 24px",
            color: "#FFD700",
            fontFamily: "Arial, sans-serif",
            fontSize: 14,
            whiteSpace: "nowrap",
          }}
        >
          Node {selectedIndex} &nbsp;·&nbsp; Value:{" "}
          <strong>{boxValues[selectedIndex]}</strong>
        </div>
      )}

      {/* Structure label */}
      <div
        style={{
          position: "absolute",
          bottom: 24,
          left: 0,
          right: 0,
          textAlign: "center",
          color: darkMode ? "white" : "black",
          fontSize: 20,
          fontFamily: "Arial, sans-serif",
          pointerEvents: "none",
        }}
      >
        {label}
      </div>
    </div>
  );
}
