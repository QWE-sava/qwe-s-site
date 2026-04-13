"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative h-screen flex flex-col items-center justify-center bg-white overflow-hidden">
      <div className="text-center px-4 max-w-screen-lg">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-6"
        >
          <span className="text-sm font-bold tracking-[0.3em] text-foreground/40 uppercase">
            AI-Native Product Line
          </span>
        </motion.div>
        
        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          className="text-[12vw] md:text-[8vw] font-black leading-[0.9] tracking-tighter mb-8"
        >
          Qwe
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.8 }}
          className="space-y-2 md:space-y-4"
        >
          <p className="text-2xl md:text-4xl font-semibold tracking-tight">
            すべては、Qから始まる。
          </p>
          <p className="text-2xl md:text-4xl font-semibold tracking-tight text-foreground/40">
            意図から、実行へ。
          </p>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10"
      >
        <div className="w-[1px] h-12 bg-foreground/10" />
      </motion.div>
    </section>
  );
}
