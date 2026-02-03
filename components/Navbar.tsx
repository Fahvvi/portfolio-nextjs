"use client";

import Link from "next/link";
import { Terminal, Github, Linkedin } from "lucide-react";

export default function Navbar() {
  return (
    // Tambahkan 'px-2' agar di HP tidak terlalu mepet pinggir
    <nav className="fixed top-4 left-0 right-0 z-50 flex justify-center px-2 md:px-4">
      
      {/* Glass Container */}
      {/* 'overflow-x-auto' = Bisa scroll samping di HP */}
      {/* 'no-scrollbar' = Scrollbar disembunyikan (nanti kita tambah CSS-nya) */}
      <div className="glass rounded-full px-4 py-3 md:px-6 flex items-center justify-between gap-4 md:gap-12 bg-black/40 backdrop-blur-md border border-white/10 shadow-lg max-w-full overflow-x-auto no-scrollbar">
        
        {/* Logo - Sembunyikan tulisan 'Portfolio' di HP, sisakan Ikon saja */}
        <Link href="/#home" className="flex items-center gap-2 font-bold text-white hover:text-accent-purple transition-colors shrink-0">
          <Terminal size={20} className="text-accent-pink" />
          {/* 'hidden md:inline' = Hilang di HP, Muncul di Laptop */}
          <span className="hidden md:inline">Fahvvi.</span>
        </Link>

        {/* Menu Links */}
        {/* 'whitespace-nowrap' = Teks dilarang turun baris */}
        <div className="flex items-center gap-4 md:gap-6 text-sm font-medium text-white/80 whitespace-nowrap">
          <Link href="/#home" className="hover:text-white transition-colors px-2 py-1">Home</Link>
          <Link href="/projects" className="hover:text-white transition-colors px-2 py-1">Projects</Link>
          <Link href="/#skills" className="hover:text-white transition-colors px-2 py-1">Skills</Link>
          <Link href="/#contact" className="hover:text-white transition-colors px-2 py-1">Contact</Link>
        </div>

        {/* Social Icons - Sembunyikan total di HP biar fokus ke menu */}
        <div className="hidden md:flex items-center gap-4 pl-4 border-l border-white/10 shrink-0">
          <a href="https://github.com/fahvvi" target="_blank" className="text-white/60 hover:text-white transition-colors"><Github size={18} /></a>
          <a href="https://www.linkedin.com/in/fahvvi/" target="_blank" className="text-white/60 hover:text-blue-400 transition-colors"><Linkedin size={18} /></a>
        </div>

      </div>
    </nav>
  );
}