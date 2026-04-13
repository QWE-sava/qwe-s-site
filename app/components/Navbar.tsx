"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 mix-blend-difference"
    >
      <nav className="max-w-screen-xl mx-auto flex items-center justify-between p-8">
        <Link href="/" className="text-2xl font-black tracking-tighter text-white">
          Qwe
        </Link>
        <div className="flex gap-8 text-sm font-medium tracking-tight text-white/80">
          <Link href="/products" className="hover:text-white transition-colors">
            Products
          </Link>
          <Link href="/lab" className="hover:text-white transition-colors">
            Lab
          </Link>
        </div>
      </nav>
    </motion.header>
  );
}
