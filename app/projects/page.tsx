"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ExternalLink, Github, Database, Server, Layout, Wifi, Shield } from "lucide-react";

// DATA PROJECTS
const projects = [
  {
    id: 1,
    title: "Sispala Bantalawana",
    category: "Web Dev",
    description: "Sistem informasi manajemen anggota dan kegiatan organisasi pecinta alam. Fitur mencakup pendaftaran online, tracking kegiatan, dan manajemen inventaris logistik.",
    tech: ["Laravel 11", "MySQL", "Bootstrap"],
    icon: <Database size={24} className="text-accent-pink" />,
    link: "#",
    github: "#"
  },
  {
    id: 2,
    title: "MikroTik Security Shield",
    category: "Networking",
    description: "Script otomatisasi dan konfigurasi Hardening untuk RouterOS. Memblokir port scanner, manajemen bandwidth queue tree, dan integrasi firewall layer 7.",
    tech: ["RouterOS", "Scripting", "Firewall"],
    icon: <Wifi size={24} className="text-accent-blue" />,
    link: "#",
    github: "#"
  },
  {
    id: 3,
    title: "Docker Home Lab",
    category: "DevOps",
    description: "Infrastruktur mandiri menggunakan QNAP NAS. Menjalankan container UniFi Controller, Pi-hole (AdBlock), dan Reverse Proxy dengan Nginx Proxy Manager.",
    tech: ["Docker", "Portainer", "Nginx"],
    icon: <Server size={24} className="text-accent-purple" />,
    link: "#",
    github: "#"
  },
  {
    id: 4,
    title: "PLN Bill Manager",
    category: "Web Dev",
    description: "Aplikasi modern untuk monitoring dan pembayaran tagihan listrik. Terintegrasi dengan Payment Gateway (Midtrans) dan notifikasi WhatsApp otomatis.",
    tech: ["Laravel 12", "Next.js", "PostgreSQL"],
    icon: <Layout size={24} className="text-emerald-400" />,
    link: "#",
    github: "#"
  },
  {
    id: 5,
    title: "CCTV & NVR Integration",
    category: "Networking",
    description: "Instalasi dan konfigurasi sistem pemantauan terpusat (NVR) dengan akses cloud jarak jauh dan motion detection alert ke Telegram.",
    tech: ["Hikvision", "Networking", "IoT"],
    icon: <Shield size={24} className="text-accent-yellow" />,
    link: "#",
    github: "#"
  },
];

const categories = ["All", "Web Dev", "Networking", "DevOps"];

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden flex flex-col items-center p-4 md:p-12 pt-24 md:pt-28">
      
      {/* Background Aurora */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-blue rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-blob pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-purple rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-blob animation-delay-4000 pointer-events-none"></div>

      {/* HEADER SECTION (Diperbaiki) */}
      <div className="w-full max-w-6xl z-10 mb-12 flex flex-col items-center text-center gap-6">
        
        {/* 1. Tombol Back Pindah ke ATAS Judul */}
        <Link href="/">
            <button className="px-5 py-2 rounded-full glass hover:bg-white/10 flex items-center gap-2 transition-all hover:-translate-x-1 group text-sm font-bold text-glass-text-dim hover:text-white border border-white/5">
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform"/> Back to Home
            </button>
        </Link>

        {/* 2. Judul & Deskripsi */}
        <div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4">
                Selected <span className="text-gradient">Projects</span>
            </h1>
            <p className="text-glass-text-dim max-w-2xl mx-auto text-lg leading-relaxed">
                Kumpulan hasil eksplorasi teknis, mulai dari pengembangan Web App modern hingga konfigurasi infrastruktur Jaringan & Server yang kompleks.
            </p>
        </div>
      </div>

      {/* FILTER TABS (Diperbaiki: Justify Center) */}
      {/* Tambahkan 'justify-center' agar posisi di tengah */}
      <div className="w-full max-w-6xl z-10 mb-12 flex flex-wrap justify-center gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all border duration-300 ${
              activeCategory === cat 
                ? "bg-accent-purple text-white border-accent-purple shadow-[0_0_20px_rgba(139,92,246,0.4)] scale-105" 
                : "glass text-glass-text-dim border-white/5 hover:bg-white/10 hover:text-white hover:border-white/20"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* PROJECTS GRID */}
      <motion.div 
        layout 
        className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-6xl z-10 pb-24"
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="group glass rounded-[2rem] p-8 hover:bg-white/5 transition-all duration-500 hover:shadow-[0_0_50px_rgba(139,92,246,0.1)] flex flex-col h-full border border-white/5 relative overflow-hidden"
            >
                {/* Efek Glow Hover */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-accent-purple/10 blur-[60px] rounded-full translate-x-10 -translate-y-10 group-hover:translate-x-0 group-hover:-translate-y-0 transition-transform duration-700"></div>

                {/* Header Card */}
                <div className="flex justify-between items-start mb-6 relative z-10">
                    <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-white shadow-inner group-hover:scale-110 group-hover:bg-accent-purple/20 group-hover:border-accent-purple/30 transition-all duration-300">
                        {item.icon}
                    </div>
                    <div className="flex gap-2">
                        <a href={item.github} className="p-2.5 rounded-full hover:bg-white/10 text-glass-text-dim hover:text-white transition-colors border border-transparent hover:border-white/10" title="View Source">
                            <Github size={18} />
                        </a>
                        <a href={item.link} className="p-2.5 rounded-full hover:bg-white/10 text-glass-text-dim hover:text-white transition-colors border border-transparent hover:border-white/10" title="Live Demo">
                            <ExternalLink size={18} />
                        </a>
                    </div>
                </div>

                {/* Content */}
                <div className="relative z-10 flex-grow">
                  <span className="inline-block px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold text-accent-purple mb-3 uppercase tracking-widest">
                    {item.category}
                  </span>
                  <h3 className="text-2xl font-bold mb-3 text-white group-hover:text-accent-pink transition-colors">
                      {item.title}
                  </h3>
                  <p className="text-glass-text-dim text-sm leading-relaxed mb-8">
                      {item.description}
                  </p>
                </div>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mt-auto pt-6 border-t border-white/5 relative z-10">
                    {item.tech.map((tech, i) => (
                        <span key={i} className="px-3 py-1 rounded-md text-[11px] font-medium bg-accent-blue/5 text-accent-blue/80 border border-accent-blue/10 group-hover:border-accent-blue/30 transition-colors">
                            {tech}
                        </span>
                    ))}
                </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

    </main>
  );
}