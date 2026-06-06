interface PulseDotProps {
  color: "red" | "cyan" | "green";
  size?: number;
}

const colorMap = {
  red: { bg: "bg-[#ff1e27]", shadow: "rgba(255,30,39,0.7)" },
  cyan: { bg: "bg-[#00f0ff]", shadow: "rgba(0,240,255,0.7)" },
  green: { bg: "bg-[#daffde]", shadow: "rgba(218,255,222,0.7)" },
};

export default function PulseDot({ color, size = 10 }: PulseDotProps) {
  const c = colorMap[color];

  return (
    <span
      className={`inline-block rounded-full ${c.bg} relative`}
      style={{ width: size, height: size }}
    >
      <span
        className="absolute inset-0 rounded-full animate-ping"
        style={{
          backgroundColor: c.shadow,
          opacity: 0.4,
          animationDuration: "2s",
        }}
      />
    </span>
  );
}
