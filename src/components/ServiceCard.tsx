import type { ReactNode } from "react";

interface ServiceCardProps {
  index: string;
  title: string;
  description: string;
  icon: ReactNode;
  accent: "red" | "cyan" | "green";
}

const accentMap = {
  red: {
    border: "border-[rgba(255,30,39,0.3)]",
    hoverBorder: "hover:border-[rgba(255,30,39,0.6)]",
    text: "text-[#ff1e27]",
    corner: "border-[rgba(255,30,39,0.5)]",
    hoverTitle: "group-hover:text-[#ff1e27]",
  },
  cyan: {
    border: "border-[rgba(0,240,255,0.3)]",
    hoverBorder: "hover:border-[rgba(0,240,255,0.6)]",
    text: "text-[#00f0ff]",
    corner: "border-[rgba(0,240,255,0.5)]",
    hoverTitle: "group-hover:text-[#00f0ff]",
  },
  green: {
    border: "border-[rgba(218,255,222,0.3)]",
    hoverBorder: "hover:border-[rgba(218,255,222,0.6)]",
    text: "text-[#daffde]",
    corner: "border-[rgba(218,255,222,0.5)]",
    hoverTitle: "group-hover:text-[#daffde]",
  },
};

export default function ServiceCard({
  index,
  title,
  description,
  icon,
  accent,
}: ServiceCardProps) {
  const a = accentMap[accent];

  return (
    <div
      className={`group relative bg-[#0a0a0d] border ${a.border} ${a.hoverBorder} p-8 rounded-sm transition-all duration-300 hover:-translate-y-0.5`}
    >
      {/* Corner brackets */}
      <span
        className={`absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 ${a.corner} transition-all duration-300 group-hover:w-6 group-hover:h-6`}
      />
      <span
        className={`absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 ${a.corner} transition-all duration-300 group-hover:w-6 group-hover:h-6`}
      />

      {/* Index label */}
      <span
        className={`text-[10px] font-mono uppercase tracking-[0.2em] ${a.text} block mb-3`}
      >
        {index}
      </span>

      {/* Icon */}
      <div className={`${a.text} mb-4`}>{icon}</div>

      {/* Title */}
      <h3
        className={`text-lg font-bold text-white tracking-wider mb-3 uppercase transition-colors duration-300 ${a.hoverTitle}`}
        style={{ fontFamily: "'Orbitron', sans-serif" }}
      >
        {title}
      </h3>

      {/* Description */}
      <p className="text-[13px] text-[#8a8f98] leading-relaxed">{description}</p>

      {/* Bottom accent line */}
      <div
        className={`absolute bottom-0 left-0 right-0 h-[2px] ${
          accent === "red"
            ? "bg-[rgba(255,30,39,0.3)]"
            : accent === "cyan"
            ? "bg-[rgba(0,240,255,0.3)]"
            : "bg-[rgba(218,255,222,0.3)]"
        }`}
      />
    </div>
  );
}
