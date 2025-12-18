import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [clicked, setClicked] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", move);

    const addHover = () => setHovered(true);
    const removeHover = () => setHovered(false);

    // Add hover effects to buttons and links
    document.querySelectorAll("button, a, .cursor-hover").forEach((el) => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });

    const handleClickDown = () => setClicked(true);
    const handleClickUp = () => setClicked(false);

    window.addEventListener("mousedown", handleClickDown);
    window.addEventListener("mouseup", handleClickUp);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", handleClickDown);
      window.removeEventListener("mouseup", handleClickUp);
    };
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        className="fixed pointer-events-none z-50 rounded-full border border-[#c2a35d]"
        style={{
          top: position.y,
          left: position.x,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          width: hovered ? 40 : 20,
          height: hovered ? 40 : 20,
          backgroundColor: clicked ? "#c2a35d" : "transparent",
          opacity: hovered ? 0.8 : 0.6,
        }}
        transition={{ type: "spring", stiffness: 500, damping: 28 }}
      />
    </AnimatePresence>
  );
}
