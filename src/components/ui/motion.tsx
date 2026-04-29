import { motion } from "motion/react";
import type { ReactNode } from "react";

type Direction = "up" | "left" | "right" | "none";

function getInitial(direction: Direction, distance: number) {
  switch (direction) {
    case "up":
      return { opacity: 0, y: distance };
    case "left":
      return { opacity: 0, x: -distance };
    case "right":
      return { opacity: 0, x: distance };
    case "none":
      return { opacity: 0 };
  }
}

function getTarget(direction: Direction) {
  switch (direction) {
    case "up":
      return { opacity: 1, y: 0 };
    case "left":
      return { opacity: 1, x: 0 };
    case "right":
      return { opacity: 1, x: 0 };
    case "none":
      return { opacity: 1 };
  }
}

interface FadeProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  direction?: Direction;
  distance?: number;
}

/**
 * FadeIn — animates on mount.
 * Use for hero sections and page-level elements.
 */
export function FadeIn({
  children,
  className,
  delay = 0,
  duration = 0.6,
  direction = "up",
  distance = 20,
}: FadeProps) {
  return (
    <motion.div
      initial={getInitial(direction, distance)}
      animate={getTarget(direction)}
      transition={{ delay, duration }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * FadeInView — animates when scrolled into view.
 * Use for section content.
 */
export function FadeInView({
  children,
  className,
  delay = 0,
  duration = 0.6,
  direction = "up",
  distance = 30,
}: FadeProps) {
  return (
    <motion.div
      initial={getInitial(direction, distance)}
      whileInView={getTarget(direction)}
      viewport={{ once: true }}
      transition={{ delay, duration }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
