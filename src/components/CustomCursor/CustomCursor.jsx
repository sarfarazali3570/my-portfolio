import React, { useState, useEffect, useRef } from "react";

const NeonArrowCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const animationRef = useRef();

  useEffect(() => {
    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    const updatePosition = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const animateCursor = () => {
      cursorX += (mouseX - cursorX) * 0.5;
      cursorY += (mouseY - cursorY) * 0.5;
      setPosition({ x: cursorX, y: cursorY });
      animationRef.current = requestAnimationFrame(animateCursor);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    const handleMouseOver = (e) => {
      const target = e.target;
      const clickable =
        target.tagName === "BUTTON" ||
        target.tagName === "A" ||
        target.closest("button") ||
        target.closest("a") ||
        target.classList.contains("cursor-pointer");

      setIsPointer(!!clickable);
    };

    document.addEventListener("mousemove", updatePosition);
    document.addEventListener("mousedown", handleMouseDown);
    document.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseover", handleMouseOver);

    animationRef.current = requestAnimationFrame(animateCursor);

    return () => {
      document.removeEventListener("mousemove", updatePosition);
      document.removeEventListener("mousedown", handleMouseDown);
      document.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseover", handleMouseOver);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <>
      {/* Hide system cursor */}
      <style>{`* { cursor: none !important; }`}</style>

      {/* Neon Arrow Cursor */}
      <div
        className={`fixed top-0 left-0 pointer-events-none z-[9999] transition-transform duration-150 ${
          isClicking ? "scale-125" : "scale-100"
        }`}
        style={{
          transform: `translate(${position.x}px, ${position.y}px)`,
        }}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          className={`w-6 h-6 ${
            isPointer
              ? "text-pink-400 drop-shadow-[0_0_12px_rgba(236,72,153,1)]"
              : "text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.9)]"
          }`}
          fill="currentColor"
        >
          <path d="M3 3l18 9-7 2-2 7-9-18z" />
        </svg>
      </div>
    </>
  );
};

export default NeonArrowCursor;
