


export const HoverRadialMenu = ({ label, items }) => {
  return (
    <div className="relative w-[600px] h-[600px] mx-auto group">
      {/* Center Circle */}
      <div className="absolute top-1/2 left-1/2 w-[200px] h-[200px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gray-100 flex items-center justify-center text-center font-semibold text-sm hover:bg-gray-200 transition-all cursor-pointer">
        {label}
      </div>

      {/* Radial Sub-menu (visible on hover) */}
      <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 scale-0 group-hover:opacity-100 group-hover:scale-100 transition-all duration-500 ease-out pointer-events-none group-hover:pointer-events-auto">
        {items.map((item, i, arr) => {
          const angle = (360 / arr.length) * i;
          const radians = (angle * Math.PI) / 180;
          const x = 150 * Math.cos(radians);
          const y = 150 * Math.sin(radians);

          return (
            <button
              key={item.label}
              className="absolute w-24 h-24 -translate-x-1/2 -translate-y-1/2 transform bg-white border rounded-full shadow flex flex-col items-center justify-center text-xs text-gray-700 hover:bg-blue-100 transition-all"
              style={{
                left: `calc(50% + ${x}px)`,
                top: `calc(50% + ${y}px)`,
              }}
              onClick={item.onClick}
            >
              {item.icon}
              <span className="mt-1">{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
