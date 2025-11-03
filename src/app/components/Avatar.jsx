/**
 * A reusable Avatar component.
 * @param {{ type: 'human' | 'ai' }} props - The type of avatar to display.
 */

const Avatar = ({ type = "human" }) => {
  // Determine styles based on the 'type' prop
  const isHuman = type === "human";
  const headColor = isHuman ? "bg-pink-300" : "bg-cyan-300";
  const bodyColor = isHuman ? "bg-pink-400" : "bg-cyan-400";
  const ringColor = isHuman ? "border-pink-500" : "border-cyan-500";

  return (
    <div className="relative w-24 h-36 flex flex-col items-center justify-end">
      {/* Head */}
      <div
        className={`w-16 h-16 rounded-full absolute top-0 z-10 ${headColor}`}
      ></div>
      {/* Body */}
      <div className={`w-24 h-24 rounded-t-full ${bodyColor}`}></div>
      {/* Energy Ring */}
      <div
        className={`absolute -inset-2 rounded-full border-4 ${ringColor} animate-pulse`}
      ></div>
    </div>
  );
};

export default Avatar;