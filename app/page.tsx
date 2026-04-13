import HeroSection from "./components/HeroSection";
import MessageSection from "./components/MessageSection";
import ProductShowcase from "./components/ProductShowcase";
import LabDisplay from "./components/LabDisplay";

export default function Home() {
  return (
    <div className="bg-white">
      {/* 01. Hero - The Origin */}
      <HeroSection />

      {/* 02. Philosophy - Minimalism & Pragmatism */}
      <MessageSection 
        title="最短距離での問題解決"
        subtitle="Our Philosophy"
        description="ユーザーの「意図」から「実行」までを、最小のステップで繋ぐ。無駄を削ぎ落とし、本質だけを輝かせる。"
      />

      {/* 03. Core Value - AI Native */}
      <MessageSection 
        title="AIは、中核である。"
        subtitle="AI Native"
        description="補助的なツールではありません。すべてのプロダクトは、LLMの推論能力を前提に設計されています。"
        background="black"
      />

      {/* 04. Flagship Product - Ritsu */}
      <ProductShowcase />

      {/* 05. The Lab - Future & Experiments */}
      <LabDisplay />

      {/* 06. Conclusion - The Start of Q */}
      <MessageSection 
        title="すべては、Qから始まる。"
        subtitle="Start with Q"
        description="問いは、現実を動かす起点。Qweは、あなたの問いを価値に変える。"
      />

      <footer className="py-20 px-8 text-center border-t border-foreground/5 bg-accent">
        <p className="text-sm font-bold tracking-tighter opacity-20">
          &copy; 2024 Qwe. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
