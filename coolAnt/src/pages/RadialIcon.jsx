import React from "react";

export default function RadialIcon() {
  return (
    <div className="flex items-center justify-center h-screen bg-white">
      <div className="w-12 h-12 rounded-full border border-gray-400 relative">
        {/* Top Slice */}
        <div className="absolute w-1 h-5 bg-black top-1 left-1/2 transform -translate-x-1/2 rotate-0 origin-bottom" />
        {/* Bottom Right Slice */}
        <div className="absolute w-1 h-5 bg-black bottom-1 left-1/2 transform -translate-x-1/2 rotate-120 origin-bottom" />
        {/* Bottom Left Slice */}
        <div className="absolute w-1 h-5 bg-black bottom-1 left-1/2 transform -translate-x-1/2 rotate-[240deg] origin-bottom" />
      </div>
    </div>
  );
}
