"use client";

import { motion } from "framer-motion";

export default function LabDisplay() {
  return (
    <section className="min-h-screen bg-accent py-32 px-8 flex flex-col justify-center overflow-hidden">
      <div className="max-w-screen-xl mx-auto w-full relative">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="mb-32 relative z-10"
        >
          <span className="text-sm font-bold tracking-widest uppercase text-foreground/40 block mb-4">
            Experimental Arena
          </span>
          <h2 className="text-7xl md:text-9xl font-black tracking-tighter mb-8 italic">
            QWE’s Lab
          </h2>
          <p className="text-3xl md:text-5xl font-black max-w-2xl leading-[1.1]">
            未完成を、価値にする。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
          {["Reboot", "Experiment", "R&D"].map((item, i) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="group cursor-pointer"
            >
              <div className="h-[1px] w-full bg-foreground/10 mb-8 group-hover:bg-foreground transition-colors duration-500" />
              <h3 className="text-2xl font-black mb-4 flex items-baseline gap-4">
                <span className="text-sm opacity-20">0{i + 1}</span>
                {item}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* Conceptual Visual for Mio */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 0.05, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 2 }}
          className="absolute -top-20 -right-20 pointer-events-none select-none"
        >
          <h4 className="text-[30vw] font-black leading-none">MIO</h4>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-32 max-w-xl"
        >
          <h3 className="text-2xl font-bold mb-6">澪 <span className="text-sm font-medium opacity-40 italic">Mio</span></h3>
          <p className="text-lg font-medium opacity-60 mb-8">
            視線の流れで、言葉をつくる。位置ではなく“動き”にフォーカスした新しいインターフェース。
          </p>
          <div className="inline-flex items-center gap-4 text-sm font-bold tracking-widest uppercase border-b border-foreground pb-2 hover:gap-6 transition-all duration-300 cursor-pointer">
            Explore Project
          </div>
        </motion.div>
      </div>
    </section>
  );
}
