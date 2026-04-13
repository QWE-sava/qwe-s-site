"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { FlaskConical, RotateCcw, Microscope, Activity, ArrowUpRight } from "lucide-react";

export default function LabPage() {
  const labSections = [
    {
      id: "reboot",
      title: "Reboot",
      desc: "既存の概念を一度解体し、AI前提で再定義、再起動する。",
      icon: <RotateCcw className="w-6 h-6" />,
      projects: ["Interface Reconstruction", "Input Logic V2"]
    },
    {
      id: "experiment",
      title: "Experiment",
      desc: "実証実験。数値に基づき、UI/UXの新しい可能性をテストする場所。",
      icon: <FlaskConical className="w-6 h-6" />,
      projects: ["澪 (Mio) - Eye Vector Tracking", "Intent Extraction Engine"]
    },
    {
      id: "rd",
      title: "R&D",
      desc: "3〜5年先のプロダクトを見据えた基礎研究とプロトタイピング。",
      icon: <Microscope className="w-6 h-6" />,
      projects: ["Bio-Signal Integration", "Autonomous Agent Nodes"]
    }
  ];

  return (
    <div className="bg-white min-h-screen pt-40 pb-20 px-8">
      <div className="max-w-screen-xl mx-auto">
        {/* Lab Header */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2 }}
          className="mb-32"
        >
          <div className="flex items-center gap-4 mb-8 opacity-20">
            <Activity size={24} />
            <span className="text-xs font-bold tracking-[0.5em] uppercase">Status: Continuous Evolution</span>
          </div>
          <h1 className="text-7xl md:text-9xl font-black tracking-tighter mb-12">
            QWE’s Lab.
          </h1>
          <p className="text-4xl md:text-6xl font-black leading-none italic opacity-10">
            Unfinished is Valuable.
          </p>
        </motion.div>

        {/* Lab Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-40">
          {labSections.map((section, i) => (
            <motion.div
              key={section.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="group"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="p-3 bg-accent rounded-sm group-hover:bg-foreground group-hover:text-white transition-colors duration-500">
                  {section.icon}
                </div>
                <h2 className="text-3xl font-black tracking-tighter">{section.title}</h2>
              </div>
              <p className="text-lg font-medium opacity-50 mb-12 leading-relaxed">
                {section.desc}
              </p>
              <div className="space-y-4 border-t border-foreground/5 pt-8">
                {section.projects.map((project) => (
                  <Link 
                    key={project}
                    href={project.includes("澪") ? "/projects/mio" : "#"}
                    className="flex items-center justify-between group/link hover:opacity-100 opacity-40 transition-opacity"
                  >
                    <span className="font-bold text-sm tracking-tight">{project}</span>
                    <ArrowUpRight size={16} className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform" />
                  </Link>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lab Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="p-12 border-2 border-foreground bg-foreground text-white rounded-sm text-center"
        >
          <h3 className="text-2xl font-black mb-4">未完成を、価値にする。</h3>
          <p className="opacity-60 max-w-xl mx-auto italic mb-0">
            QWE’s Labで生まれた欠片は、やがてQwe本体へと還元され、実用的なプロダクトへと姿を変えます。
          </p>
        </motion.div>
      </div>

      {/* Background Decorative Grid */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] overflow-hidden -z-10">
        <div className="absolute inset-0" 
          style={{ 
            backgroundImage: "radial-gradient(#000 1px, transparent 1px)", 
            backgroundSize: "40px 40px" 
          }} 
        />
      </div>
    </div>
  );
}
