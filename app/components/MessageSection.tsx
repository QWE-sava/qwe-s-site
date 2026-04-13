"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

interface MessageSectionProps {
  title: string;
  subtitle?: string;
  description: string;
  background?: "white" | "black";
}

export default function MessageSection({ title, subtitle, description, background = "white" }: MessageSectionProps) {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [100, 0, 0, -100]);

  return (
    <section 
      ref={container}
      className={`h-screen flex flex-col items-center justify-center px-8 ${
        background === "black" ? "bg-black text-white" : "bg-white text-black"
      }`}
    >
      <motion.div 
        style={{ opacity, y }}
        className="max-w-screen-md text-center"
      >
        {subtitle && (
          <span className="text-sm font-bold tracking-widest uppercase opacity-40 mb-4 block">
            {subtitle}
          </span>
        )}
        <h2 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
          {title}
        </h2>
        <p className="text-xl md:text-2xl font-medium opacity-60 leading-relaxed">
          {description}
        </p>
      </motion.div>
    </section>
  );
}
