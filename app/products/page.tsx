"use client";

import { motion } from "framer-motion";
import MessageSection from "../components/MessageSection";
import ProductShowcase from "../components/ProductShowcase";
import { ArrowRight } from "lucide-react";

export default function ProductsPage() {
  return (
    <div className="bg-white pt-20">
      {/* Header Section */}
      <section className="px-8 py-20 bg-black text-white">
        <div className="max-w-screen-xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-xs font-bold tracking-[0.5em] uppercase opacity-40 mb-6 block">
              Qwe Core Line
            </span>
            <h1 className="text-8xl md:text-[12rem] font-black tracking-tighter leading-[0.8] mb-12">
              Pragmatic<br/>Tools.
            </h1>
            <p className="text-2xl md:text-4xl font-medium max-w-2xl leading-tight opacity-60">
              実用性、即時性、速度。AIを中核に据えた、次世代のプロダクトライン。
            </p>
          </motion.div>
        </div>
      </section>

      {/* Flagship Showcased again but with more detail */}
      <ProductShowcase />

      {/* Quality Section */}
      <section className="py-32 px-8 bg-white border-y border-foreground/5">
        <div className="max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
          <div>
            <h2 className="text-4xl font-black mb-8">「使える」ことが、最優先。</h2>
            <p className="text-lg opacity-60 leading-relaxed mb-8">
              私たちは派手なデモよりも、実際の業務フローがいかに短縮されるかを重視します。無駄なステップを一つずつ削ぎ落とし、最短距離での課題解決を実現します。
            </p>
            <div className="p-8 border border-foreground/10 bg-accent rounded-sm">
              <span className="text-xs font-bold opacity-40 mb-2 block uppercase">Design Principle</span>
              <p className="font-bold underline">Zero-Waste UI</p>
            </div>
          </div>
          <div className="flex flex-col justify-end">
            <div className="space-y-12">
              <div className="border-l-2 border-foreground pl-8">
                <h3 className="text-xl font-bold mb-2">AI-Driven Logic</h3>
                <p className="opacity-60 text-sm">LLMの推論能力をバックエンドに統合。静的な条件分岐ではなく、文脈に合わせた柔軟な実行を可能にします。</p>
              </div>
              <div className="border-l-2 border-foreground pl-8 opacity-40 hover:opacity-100 transition-opacity">
                <h3 className="text-xl font-bold mb-2">Lean Protocol</h3>
                <p className="opacity-60 text-sm">通信と処理のオーバーヘッドを極限まで削減。即座の反応こそが、ユーザーの意図を途切れさせない鍵です。</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Placeholder */}
      <section className="py-40 px-8 text-center bg-black text-white">
        <h2 className="text-5xl md:text-7xl font-black mb-12">Next Step.</h2>
        <div className="inline-flex items-center gap-4 text-xl font-bold border-b-2 border-white pb-2 hover:gap-8 transition-all cursor-pointer">
          Contact for Enterprise <ArrowRight size={24} />
        </div>
      </section>
    </div>
  );
}
