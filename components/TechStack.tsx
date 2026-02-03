"use client";

import { Database, Globe, Server, Wifi, Shield } from "lucide-react";
import { motion } from "framer-motion";

const skills = [
  {
    category: "Backend & Core",
    items: ["Laravel", "PHP 8.3", "Node.js", "Go", "MySQL/PostgreSQL"],
    icon: <Database className="text-accent-purple" size={24} />,
  },
  {
    category: "Frontend Modern",
    items: ["Next.js", "React", "Tailwind CSS", "TypeScript", "Framer Motion"],
    icon: <Globe className="text-accent-pink" size={24} />,
  },
  {
    category: "DevOps & Server",
    items: ["Docker", "Linux (Ubuntu)", "Nginx", "Git/CI-CD", "QNAP & Synology"],
    icon: <Server className="text-accent-blue" size={24} />,
  },
  {
    category: "Networking & Infra",
    items: ["MikroTik", "VPN/Tunneling", "VLAN Mgmt", "Firewall", "CCTV & NVR"],
    icon: <Wifi className="text-emerald-400" size={24} />,
  },
  {
    category: "Editing & Design",
    items: ["Adobe Photoshop", "Adobe Premiere Pro", "Adobe After Effects", "Figma"],
    icon: <Shield className="text-accent-yellow" size={24} />,
  },
];

// Duplikasi data agar looping animasi mulus (Infinity Loop)
const duplicatedSkills = [...skills, ...skills];

export default function TechStack() {
  return (
    <section id="skills" className="w-full relative z-10 py-24 overflow-hidden">
      
      {/* Section Title */}
      <div className="text-center mb-16 px-4">
        <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
          Technical <span className="text-gradient">Skills</span>
        </h2>
        <p className="text-glass-text-dim max-w-2xl mx-auto text-lg">
         Beberapa keterampilan teknis yang saya kuasai dalam pengembangan perangkat lunak dan infrastruktur jaringan juga editing skills.
        </p>
      </div>

      {/* === INFINITE MARQUEE CONTAINER === */}
      {/* Masking Gradient di kiri kanan agar terlihat pudar saat keluar masuk layar */}
      <div className="relative w-full">
        <div className="absolute left-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-r from-black to-transparent z-20 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-l from-black to-transparent z-20 pointer-events-none"></div>

        {/* Track Animasi */}
        <motion.div 
          className="flex gap-6 w-max"
          animate={{ x: "-50%" }} // Bergerak ke kiri sebesar 50% dari total panjang (setengah adalah duplikat)
          transition={{ 
            ease: "linear", 
            duration: 45, // Kecepatan animasi (semakin besar semakin pelan)
            repeat: Infinity 
          }}
          whileHover={{ animationPlayState: "paused" }} // (Opsional) kalau mau pause saat hover, perlu CSS tambahan, atau biarkan jalan terus
        >
          {duplicatedSkills.map((skill, idx) => (
            <div 
              key={idx} 
              className="glass w-[300px] md:w-[350px] p-8 rounded-3xl border border-white/5 hover:bg-white/5 transition-colors flex-shrink-0"
            >
              {/* Header Icon */}
              <div className="bg-white/5 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 border border-white/5">
                {skill.icon}
              </div>
              
              {/* Category Name */}
              <h3 className="text-xl font-bold text-white mb-4">{skill.category}</h3>
              
              {/* List Item */}
              <ul className="space-y-3">
                {skill.items.map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm md:text-base text-glass-text-dim">
                    <span className="w-1.5 h-1.5 rounded-full bg-accent-purple/50"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}