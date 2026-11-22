"use client";

import Image, { type ImageProps } from "next/image";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type ImageRevealProps = Omit<ImageProps, "className"> & {
  className?: string;
  imageClassName?: string;
  direction?: "up" | "left" | "right";
  delay?: number;
};

const clipFrom = {
  up: "inset(100% 0% 0% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
};

/** Clip-path image reveal with a gentle settle-in scale. Wrapper defines size. */
export function ImageReveal({
  className,
  imageClassName,
  direction = "up",
  delay = 0,
  alt,
  ...img
}: ImageRevealProps) {
  return (
    <motion.div
      className={cn("relative overflow-hidden", className)}
      initial={{ clipPath: clipFrom[direction] }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 1.3, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        className="absolute inset-0"
        initial={{ scale: 1.12 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: "0px 0px -10% 0px" }}
        transition={{ duration: 1.8, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        <Image alt={alt} fill className={cn("object-cover", imageClassName)} {...img} />
      </motion.div>
    </motion.div>
  );
}
