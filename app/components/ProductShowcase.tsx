"use client";

import { motion } from "framer-motion";

export default function ProductShowcase() {
  const features = [
    { title: "予約管理", desc: "対話から自動でスケジュールを構築" },
    { title: "商品案内", desc: "店舗の全知識をエージェントが共有" },
    { title: "忘れ物検知", desc: "視覚AIによる自動検知と通知" },
    { title: "顧客分析", desc: "振る舞いから最適な提案を導出" },
  ];

  return (
    <section className="min-h-screen bg-black text-white py-32 px-8 flex flex-col justify-center">
      <div className="max-w-screen-xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mb-24"
        >
          <span className="text-sm font-bold tracking-widest uppercase text-white/40 block mb-4">
            Main Product
          </span>
          <h2 className="text-7xl md:text-9xl font-black tracking-tighter mb-8">
            律 <span className="text-white/20">Ritsu</span>
          </h2>
          <p className="text-2xl md:text-4xl font-medium max-w-2xl leading-tight">
            店舗の「記憶」を扱うデジタルコンシェルジュ。フロント業務のすべてをAIが担う。
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              className="border-t border-white/10 pt-8"
            >
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-white/40 leading-relaxed italic">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
