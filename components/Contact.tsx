"use client";

import { Mail, MessageSquare, ArrowUpRight, Send } from "lucide-react";
import { useState, FormEvent } from "react";

export default function Contact() {
  // State untuk menyimpan input user
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "Web Development Project", // Default value
    message: ""
  });

  // Handle perubahan input
  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle tombol kirim (Membuka Email Client)
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    
    // Format pesan untuk body email
    const mailSubject = encodeURIComponent(`[Portfolio Inquiry] ${formData.subject}`);
    const mailBody = encodeURIComponent(
      `Hi Fahmi,\n\nMy name is ${formData.name} (${formData.email}).\n\n${formData.message}`
    );

    // Membuka default email client user
    window.location.href = `mailto:mfahvvi@gmail.com?subject=${mailSubject}&body=${mailBody}`;
  };

  return (
    <section id="contact" className="w-full max-w-6xl mx-auto mb-24 px-4 relative z-10">
      
      <div className="absolute -top-40 -right-40 w-96 h-96 bg-accent-pink rounded-full mix-blend-screen filter blur-[100px] opacity-20 pointer-events-none"></div>

      {/* Padding dikurangi di mobile (p-6) agar tidak terlalu sempit */}
      <div className="glass rounded-[2rem] md:rounded-[3rem] p-6 md:p-16 overflow-hidden relative">
        <div className="flex flex-col md:flex-row gap-10 md:gap-20">
          
          {/* --- KOLOM KIRI: INFO --- */}
          <div className="flex-1 space-y-8">
            <div>
              <h2 className="text-3xl md:text-5xl font-black text-white mb-6">
                Want to <span className="text-gradient">Collaborate?</span>
              </h2>
              <p className="text-glass-text-dim text-lg leading-relaxed">
                Tertarik untuk membangun aplikasi web modern atau infrastruktur kantor anda? Mari berdiskusi.
              </p>
            </div>

            <div className="space-y-4">
              <a href="mailto:mfahvvi@gmail.com" className="group flex items-center gap-4 p-4 rounded-2xl glass hover:bg-white/10 transition-all border border-white/5">
                <div className="w-12 h-12 rounded-full bg-accent-purple/20 flex items-center justify-center text-accent-purple group-hover:scale-110 transition-transform">
                  <Mail size={24} />
                </div>
                <div className="flex-1 min-w-0"> {/* min-w-0 mencegah teks panjang merusak layout */}
                  <div className="text-sm text-glass-text-dim">Drop me an email</div>
                  <div className="text-lg font-bold text-white group-hover:text-accent-purple transition-colors truncate">
                    mfahvvi@gmail.com
                  </div>
                </div>
                <ArrowUpRight className="ml-auto text-white/20 group-hover:text-white" />
              </a>

              <a href="https://wa.me/6282260940279" target="_blank" className="group flex items-center gap-4 p-4 rounded-2xl glass hover:bg-white/10 transition-all border border-white/5">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                  <MessageSquare size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-glass-text-dim">Chat on WhatsApp</div>
                  <div className="text-lg font-bold text-white group-hover:text-emerald-400 transition-colors">
                    +62 822-6094-0279
                  </div>
                </div>
                <ArrowUpRight className="ml-auto text-white/20 group-hover:text-white" />
              </a>
            </div>
          </div>

          {/* --- KOLOM KANAN: FORM MOCKUP --- */}
          <div className="flex-1 bg-white/5 rounded-3xl p-6 md:p-8 border border-white/5 backdrop-blur-sm">
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Send size={20} className="text-accent-pink"/> Send a Message
            </h3>
            
            <form className="space-y-4" onSubmit={handleSubmit}>
              {/* PERBAIKAN RESPONSIVE: grid-cols-1 di HP, grid-cols-2 di MD */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-medium text-glass-text-dim ml-1">NAME</label>
                  <input 
                    required name="name" type="text" placeholder="John Doe" 
                    onChange={handleChange}
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-purple transition-colors placeholder:text-white/20" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-medium text-glass-text-dim ml-1">EMAIL</label>
                  <input 
                    required name="email" type="email" placeholder="john@doe.com" 
                    onChange={handleChange}
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-purple transition-colors placeholder:text-white/20" 
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <label className="text-xs font-medium text-glass-text-dim ml-1">SUBJECT</label>
                <select 
                    name="subject" onChange={handleChange}
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-purple transition-colors"
                >
                  <option className="bg-slate-900" value="Web Development Project">Web Development Project</option>
                  <option className="bg-slate-900" value="Networking/Infra Consulting">Networking/Infra Consulting</option>
                  <option className="bg-slate-900" value="General Inquiry">General Inquiry</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-glass-text-dim ml-1">MESSAGE</label>
                <textarea 
                    required name="message" rows={4} placeholder="Tell me about your project..." 
                    onChange={handleChange}
                    className="w-full bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-accent-purple transition-colors placeholder:text-white/20 resize-none"
                ></textarea>
              </div>

              <button type="submit" className="w-full py-4 rounded-xl bg-gradient-to-r from-accent-purple to-accent-pink text-white font-bold hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] transition-shadow active:scale-95 transform duration-200">
                Send Message (via Email App)
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
}