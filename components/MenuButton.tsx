"use client"; // Wajib ada karena ini interaktif (client component)
import { motion } from "framer-motion";

interface MenuButtonProps {
  title: string;
  onClick?: () => void;
}

export default function MenuButton({ title, onClick }: MenuButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05, x: 10 }} // Animasi saat hover
      whileTap={{ scale: 0.95 }}        // Animasi saat diklik
      onClick={onClick}
      className="group relative flex items-center w-72 p-4 mb-4 bg-slate-900 border-l-4 border-blue-500 hover:bg-blue-600 transition-colors overflow-hidden"
    >
      {/* Efek Glossy Background */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_infinite]" />
      
      {/* Text */}
      <span className="text-white font-mono font-bold tracking-widest uppercase text-lg z-10">
        {title}
      </span>
      
      {/* Dekorasi Kotak Pixel di Kanan */}
      <div className="absolute right-3 top-1/2 -translate-y-1/2 w-3 h-3 bg-blue-400 group-hover:bg-white transition-colors" />
    </motion.button>
  );
}