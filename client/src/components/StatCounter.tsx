import { useEffect, useRef } from "react";
import { animate, useInView, useMotionValue } from "framer-motion";

export default function StatCounter({
  to,
  format,
  className,
}: {
  to: number;
  format?: (n: number) => string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const value = useMotionValue(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(value, to, {
      duration: 1.6,
      ease: "easeOut",
      onUpdate: (v) => {
        if (ref.current)
          ref.current.textContent = format
            ? format(Math.round(v))
            : Math.round(v).toLocaleString();
      },
    });
    return controls.stop;
  }, [inView, to]);

  return (
    <span ref={ref} className={className}>
      {format ? format(0) : "0"}
    </span>
  );
}
