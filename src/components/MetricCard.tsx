import { useRef, useEffect, useState } from "react";

interface MetricCardProps {
  value: number;
  suffix?: string;
  label: string;
  color?: "red" | "cyan" | "green";
}

const colorMap = {
  red: "text-[#ff1e27]",
  cyan: "text-[#00f0ff]",
  green: "text-[#daffde]",
};

export default function MetricCard({
  value,
  suffix = "+",
  label,
  color = "red",
}: MetricCardProps) {
  const [display, setDisplay] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          const duration = 2000;
          const start = performance.now();

          const tick = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.floor(eased * value));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div
      ref={ref}
      className="relative border border-[rgba(255,30,39,0.2)] bg-[#0a0a0d] p-6 text-center"
    >
      {/* Corner brackets */}
      <span className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[rgba(255,30,39,0.4)]" />
      <span className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[rgba(255,30,39,0.4)]" />

      <div
        className={`text-4xl md:text-5xl font-black tracking-wider font-mono ${colorMap[color]}`}
        style={{ fontFamily: "'Orbitron', sans-serif" }}
      >
        {suffix}
        {display}
      </div>
      <p className="text-[10px] text-[#8a8f98] font-bold uppercase tracking-[0.15em] mt-2">
        {label}
      </p>
    </div>
  );
}
