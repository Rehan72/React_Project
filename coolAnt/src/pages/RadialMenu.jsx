import React, { useState } from "react";
import { motion } from "framer-motion";

export default function RadialMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const slices = [
    { angle: 0, label: "Top" },
    { angle: 120, label: "Right" },
    { angle: 240, label: "Left" },
  ];

  const radius = 80; // How far slices fly outward

  return (
    <div className="flex items-center justify-center h-screen bg-white">
      <div className="relative w-12 h-12">
        {/* Central button */}
        <button
          className="w-12 h-12 rounded-full border border-gray-400 flex items-center justify-center relative z-10"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="absolute w-1 h-5 bg-black top-1 left-1/2 transform -translate-x-1/2 rotate-0 origin-bottom" />
          <div className="absolute w-1 h-5 bg-black bottom-1 left-1/2 transform -translate-x-1/2 rotate-120 origin-bottom" />
          <div className="absolute w-1 h-5 bg-black bottom-1 left-1/2 transform -translate-x-1/2 rotate-[240deg] origin-bottom" />
        </button>

        {/* Radial arms */}
        {slices.map((slice, index) => {
          const radians = (slice.angle * Math.PI) / 180;
          const x = radius * Math.cos(radians);
          const y = radius * Math.sin(radians);

          return (
            <motion.div
              key={index}
              initial={{ x: 0, y: 0, opacity: 0 }}
              animate={
                isOpen
                  ? { x, y, opacity: 1 }
                  : { x: 0, y: 0, opacity: 0 }
              }
              transition={{ type: "spring", stiffness: 200, damping: 15 }}
              className="absolute top-1/2 left-1/2 w-8 h-8 rounded-full bg-black text-white text-xs flex items-center justify-center"
              style={{ transform: "translate(-50%, -50%)" }}
            >
              {slice.label}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
