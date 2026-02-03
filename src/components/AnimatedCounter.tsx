import { useEffect, useRef, useState } from "react";
import { animate, useInView, useMotionValue } from "framer-motion";

type AnimatedCounterProps = {
  value: number;
  className?: string;
};

export default function AnimatedCounter({
  value,
  className
}: AnimatedCounterProps) {
  const counter = useMotionValue(0);
  const precision = value % 1 === 0 ? 0 : 2;
  const [display, setDisplay] = useState(
    precision === 0 ? "0" : "0.00"
  );
  const ref = useRef<HTMLSpanElement | null>(null);
  const isInView = useInView(ref, { margin: "-20% 0px" });

  useEffect(() => {
    if (!isInView) {
      return;
    }
    const controls = animate(counter, value, {
      duration: 1.4,
      ease: "easeOut"
    });
    return controls.stop;
  }, [counter, isInView, value]);

  useEffect(() => {
    const unsubscribe = counter.on("change", (latest) => {
      const formatted =
        precision === 0 ? Math.round(latest).toString() : latest.toFixed(2);
      setDisplay(formatted);
    });
    return unsubscribe;
  }, [counter]);

  return (
    <span ref={ref} className={className} suppressHydrationWarning>
      {display}
    </span>
  );
}
