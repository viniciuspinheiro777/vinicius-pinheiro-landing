import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface BlurTextProps {
  text: string;
  as?: "span" | "h1" | "h2" | "div";
  className?: string;
  delay?: number;
  perWordDelay?: number;
}

export function BlurText({
  text,
  as: Tag = "span",
  className,
  delay = 0,
  perWordDelay = 0.08,
}: BlurTextProps) {
  const words = text.split(" ");
  const MotionTag = motion[Tag as "span"];

  return (
    <MotionTag className={cn("inline-block", className)} aria-label={text}>
      {words.map((word, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block pb-[0.15em]"
          style={{
            backgroundImage: "inherit",
            WebkitBackgroundClip: "inherit",
            backgroundClip: "inherit",
            WebkitTextFillColor: "inherit",
            color: "inherit",
            overflow: "visible",
          }}
          initial={{ filter: "blur(12px)", opacity: 0, y: 18 }}
          animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          transition={{
            duration: 0.7,
            delay: delay + i * perWordDelay,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          {word}
          {i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </MotionTag>
  );
}
