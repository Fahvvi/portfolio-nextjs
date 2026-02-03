import Navbar from "@/components/Navbar";
import TechStack from "@/components/TechStack";
import Contact from "@/components/Contact"; // <--- Import ini
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Download, Sparkles } from "lucide-react";

export default function Home() {
  return (
    <main id="home" className="min-h-screen relative overflow-hidden bg-black flex flex-col items-center">
      
      <Navbar />

      {/* ... (Bagian Background Aurora biarkan sama) ... */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-accent-purple rounded-full mix-blend-screen filter blur-[120px] opacity-40 animate-blob"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-accent-pink rounded-full mix-blend-screen filter blur-[120px] opacity-40 animate-blob animation-delay-2000"></div>
      <div className="absolute top-[30%] left-[30%] w-[400px] h-[400px] bg-accent-blue rounded-full mix-blend-screen filter blur-[150px] opacity-30 animate-blob animation-delay-4000"></div>

      <div className="relative z-10 w-full flex flex-col items-center pt-44 md:pt-36 pb-12 px-4 md:px-8">
        
        {/* ... (Bagian Profile Card biarkan sama) ... */}
        <div className="glass w-full max-w-6xl rounded-[3rem] p-8 md:p-16 flex flex-col md:flex-row gap-12 md:gap-16 items-center relative group overflow-hidden mb-12">
            {/* ... isi profile ... */}
             <Sparkles className="absolute top-6 right-6 text-accent-pink animate-pulse opacity-70 z-20" />
          
            {/* Avatar Section */}
            <div className="relative shrink-0 order-1 md:order-none">
                <div className="absolute -inset-4 bg-gradient-to-r from-accent-purple via-accent-pink to-accent-blue rounded-full blur-2xl opacity-40 group-hover:opacity-70 transition duration-1000 animate-spin-slow"></div>
                <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden relative border-[6px] border-white/10 z-10 shadow-2xl">
                    <Image 
                    src="/avatar2.png" 
                    alt="Profile Avatar"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                    priority
                    />
                </div>
            </div>

            {/* Text Section */}
            <div className="flex-1 text-center md:text-left space-y-8 order-2 md:order-none max-w-2xl">
                <div>
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-accent-purple/30 text-sm font-medium text-accent-purple mb-2 backdrop-blur-md">
                        <span className="relative flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-purple opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-accent-purple"></span>
                        </span>
                        Available for Projects,.
                    </span>
                    
                    <h1 className="text-5xl md:text-7xl font-black text-glass-text/80 tracking-tight leading-none mb-4">
                    Hi, saya <br className="hidden md:block"/> <span className="text-gradient">Muhammad Fahmi</span>
                    </h1>
                    <h2 className="text-2xl md:text-3xl text-glass-text/80 font-medium">
                    IT Professional & Editor
                    </h2>
                </div>

                <p className="text-lg text-glass-text-dim leading-relaxed">
                IT Staff Fulltime. Spesialisasi dalam membangun website modern, mampu mengelola infrastruktur jaringan kantor, server, manage CCTV & NAS, serta memastikan keamanan data perusahaan. Berpengalaman dalam berbagai teknologi web dan jaringan.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start">
                    <Link href="/projects" className="group/btn w-full sm:w-auto">
                        <button className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white text-black font-bold text-lg flex items-center justify-center gap-3 transition-all hover:bg-accent-purple hover:text-white hover:shadow-[0_0_30px_rgba(139,92,246,0.4)] active:scale-95">
                            Explore Work <ArrowRight className="group-hover/btn:translate-x-1 transition-transform"/>
                        </button>
                    </Link>
                   <a href="/CV.pdf" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
    <button className="w-full px-8 py-4 rounded-2xl glass hover:bg-white/10 text-white font-bold text-lg flex items-center justify-center gap-3 transition-all hover:scale-105 active:scale-95 border-white/10 cursor-pointer">
        Download CV ATS<Download size={20}/>
    </button>
</a>
                </div>
            </div>
        </div>

        {/* --- TAMBAHKAN TECH STACK SECTION DI SINI --- */}
        <TechStack />

        {/* --- TAMBAHKAN CONTACT SECTION DI SINI --- */}
        <Contact />

        <footer className="mt-8 text-glass-text-dim text-sm text-center pb-8">
            © 2026. Built with Next.js, Tailwind & Passion by Fahvvi
        </footer>

      </div>
    </main>
  );
}