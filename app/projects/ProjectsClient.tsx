"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, Github, Database, Server, Layout, Wifi, Shield, Terminal, Globe, Image as ImageIcon } from "lucide-react";

// --- 1. ICON MAPPER ---
const iconMap: Record<string, React.ReactNode> = {
  "Database": <Database size={24} className="text-accent-pink" />,
  "Wifi": <Wifi size={24} className="text-accent-blue" />,
  "Server": <Server size={24} className="text-accent-purple" />,
  "Layout": <Layout size={24} className="text-emerald-400" />,
  "Shield": <Shield size={24} className="text-accent-yellow" />,
  "Terminal": <Terminal size={24} className="text-orange-500" />,
  "Globe": <Globe size={24} className="text-cyan-400" />,
};

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  tech: string[];
  images: string[]; // Array URL Gambar
  iconName: string;
  link: string;
  github: string;
}

const categories = ["All", "Web Dev", "Networking", "DevOps"];

// --- SUB-COMPONENT: CAROUSEL GAMBAR ---
function ProjectCarousel({ images, title }: { images: string[], title: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Auto Slide setiap 3 detik
  useEffect(() => {
    if (images.length <= 1) return; // Jangan slide kalau gambar cuma 1
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length]);

  // Jika tidak ada gambar, tampilkan placeholder cantik
  if (images.length === 0) {
    return (
      <div className="w-full h-48 bg-white/5 flex items-center justify-center border-b border-white/5">
        <ImageIcon size={40} className="text-white/20" />
      </div>
    );
  }

  return (
    <div className="relative w-full h-48 overflow-hidden bg-black/20 border-b border-white/5 group-hover:h-52 transition-all duration-500">
      <AnimatePresence mode="wait">
        <motion.img
          key={currentIndex}
          src={images[currentIndex]}
          alt={`${title} screenshot ${currentIndex + 1}`}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>
      
      {/* Indikator Titik (Dots) di bawah gambar */}
      {images.length > 1 && (
        <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
          {images.map((_, idx) => (
            <div 
              key={idx} 
              className={`w-1.5 h-1.5 rounded-full transition-colors ${idx === currentIndex ? 'bg-white' : 'bg-white/30'}`}
            />
          ))}
        </div>
      )}
      
      {/* Overlay Gradient halus supaya teks title terbaca jelas nanti */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60"></div>
    </div>
  );
}

export default function ProjectsClient({ initialProjects }: { initialProjects: Project[] }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? initialProjects 
    : initialProjects.filter(project => project.category === activeCategory);

  return (
    <>
      {/* FILTER TABS */}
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
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-7xl z-10 pb-24">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((item) => (
            <motion.div
              layout
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.3 }}
              className="group glass rounded-3xl hover:bg-white/5 transition-all duration-500 hover:shadow-[0_0_40px_rgba(139,92,246,0.15)] flex flex-col h-full border border-white/10 overflow-hidden relative"
            >
                {/* --- BAGIAN BARU: IMAGE CAROUSEL --- */}
                <ProjectCarousel images={item.images} title={item.title} />

                {/* --- CONTENT CARD --- */}
                <div className="p-6 flex flex-col flex-grow relative">
                    
                    {/* Header: Icon & Category */}
                    <div className="flex justify-between items-start mb-4">
                        <div className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-white shadow-sm group-hover:bg-accent-purple/20 transition-colors">
                            {iconMap[item.iconName] || <Terminal size={20} />}
                        </div>
                        <span className="text-[10px] font-bold text-accent-purple uppercase tracking-wider px-2 py-1 rounded-md bg-white/5 border border-white/5">
                            {item.category}
                        </span>
                    </div>

                    <h3 className="text-xl font-bold mb-2 text-white group-hover:text-accent-pink transition-colors line-clamp-1">
                        {item.title}
                    </h3>
                    
                    <p className="text-glass-text-dim text-sm leading-relaxed mb-6 line-clamp-3">
                        {item.description}
                    </p>

                    {/* Footer: Tech & Links */}
                    <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                        <div className="flex -space-x-2">
                            {/* Tech stack ditampilkan sebagai 'dots' atau text kecil jika mau */}
                            {item.tech.slice(0,3).map((t, i) => (
                                <div key={i} className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[8px] text-white font-bold" title={t}>
                                    {t.charAt(0)}
                                </div>
                            ))}
                            {item.tech.length > 3 && (
                                <div className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[8px] text-white font-bold">
                                    +{item.tech.length - 3}
                                </div>
                            )}
                        </div>

                        <div className="flex gap-2">
                             <a href={item.github} className="text-white/40 hover:text-white transition-colors"><Github size={18}/></a>
                             <a href={item.link} className="text-white/40 hover:text-white transition-colors"><ExternalLink size={18}/></a>
                        </div>
                    </div>
                </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}