import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProjectsClient from "./ProjectsClient"; // Pastikan file ini sudah ada (step sebelumnya)
import { prisma } from "@/lib/prisma" // Import helper prisma kita


export default async function ProjectsPage() {
  const rawProjects = await prisma.project.findMany({
    orderBy: { id: 'asc' }
  });

  const projectsData = rawProjects.map((project) => ({
    ...project,
    // FORMATTING BARU:
    tech: project.tech.split(', '), 
    // Pecah string images jadi array. Jika null/kosong, jadikan array kosong []
    images: project.images ? project.images.split(',') : [], 
    
    link: project.link || "#",
    github: project.github || "#"
  }));

  return (
    <main className="min-h-screen bg-black text-white relative overflow-hidden flex flex-col items-center p-4 md:p-12 pt-24 md:pt-28">
      
      {/* Background Aurora */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-blue rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-blob pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-accent-purple rounded-full mix-blend-screen filter blur-[120px] opacity-20 animate-blob animation-delay-4000 pointer-events-none"></div>

      {/* HEADER SECTION */}
      <div className="w-full max-w-6xl z-10 mb-12 flex flex-col items-center text-center gap-6">
        <Link href="/">
            <button className="px-5 py-2 rounded-full glass hover:bg-white/10 flex items-center gap-2 transition-all hover:-translate-x-1 group text-sm font-bold text-glass-text-dim hover:text-white border border-white/5">
                <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform"/> Back to Home
            </button>
        </Link>
        <div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-4">
                Selected <span className="text-gradient">Projects</span>
            </h1>
            <p className="text-glass-text-dim max-w-2xl mx-auto text-lg leading-relaxed">
                Kumpulan hasil eksplorasi teknis, diambil langsung dari Database Lokal (SQLite).
            </p>
        </div>
      </div>

      {/* CLIENT COMPONENT (Kirim data yang sudah diambil ke sini) */}
      <ProjectsClient initialProjects={projectsData} />

    </main>
  );
}