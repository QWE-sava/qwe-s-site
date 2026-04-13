"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Target, Cpu, MousePointer2 } from "lucide-react";
import Link from "next/link";

export default function MioProject() {
  return (
    <div className="min-h-screen bg-white text-foreground pb-20">
      {/* Back Button */}
      <div className="p-8">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-bold opacity-40 hover:opacity-100 transition-opacity">
          <ArrowLeft size={16} /> BACK TO ORIGIN
        </Link>
      </div>

      <div className="max-w-screen-md mx-auto px-8 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <span className="text-xs font-bold tracking-[0.4em] uppercase opacity-40 mb-4 block">
            Lab Project 01
          </span>
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-8">
            澪 <span className="text-foreground/20 italic">Mio</span>
          </h1>
          <p className="text-2xl md:text-4xl font-black leading-tight mb-12">
            視線の流れで、言葉をつくる。
          </p>
        </motion.div>

        {/* Concept Visual Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          className="aspect-video bg-accent rounded-sm mb-20 flex items-center justify-center relative overflow-hidden group"
        >
          <div className="absolute inset-0 flex items-center justify-center opacity-5">
            <Target size={400} />
          </div>
          <div className="text-center z-10">
            <div className="w-12 h-12 rounded-full border-2 border-foreground/20 animate-ping mb-4 mx-auto" />
            <p className="text-sm font-bold tracking-widest opacity-20 group-hover:opacity-100 transition-opacity">
              [ INTERACTIVE DEMO PLACEHOLDER ]
            </p>
          </div>
        </motion.div>

        {/* Details */}
        <div className="space-y-20">
          <section>
            <h2 className="text-sm font-bold tracking-widest uppercase opacity-40 mb-6 border-b border-foreground/10 pb-2">Concept</h2>
            <p className="text-xl font-medium leading-relaxed opacity-80">
              従来の視線入力は“位置”を特定する必要がありました。澪（Mio）は、視線の“動き（相対ベクトル）”を解析することで、より直感的で、個人の癖に適応する入力インターフェースを実現します。
            </p>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h2 className="text-sm font-bold tracking-widest uppercase opacity-40 mb-6 border-b border-foreground/10 pb-2">Technology</h2>
              <ul className="space-y-4">
                <li className="flex items-center gap-3 font-bold">
                  <Cpu size={18} className="opacity-40" /> MediaPipe / WebGL
                </li>
                <li className="flex items-center gap-3 font-bold">
                  <MousePointer2 size={18} className="opacity-40" /> Relative Vector Tracking
                </li>
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-bold tracking-widest uppercase opacity-40 mb-6 border-b border-foreground/10 pb-2">Status</h2>
              <p className="font-bold">Experimental Phase</p>
              <p className="text-sm opacity-40 mt-2 italic">未完成を、価値にするプロセスの一部です。</p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
