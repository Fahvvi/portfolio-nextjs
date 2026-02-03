import { Github, Linkedin, Twitter } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="w-full p-6 border-t-2 border-retro-purple/50 bg-retro-dark text-center font-pixel relative z-10">
      
      {/* Social Icons */}
      <div className="flex justify-center gap-6 mb-4 text-retro-purple">
        <a href="#" className="hover:text-retro-pink hover:scale-110 transition-transform"><Github size={24} /></a>
        <a href="#" className="hover:text-retro-pink hover:scale-110 transition-transform"><Linkedin size={24} /></a>
        <a href="#" className="hover:text-retro-pink hover:scale-110 transition-transform"><Twitter size={24} /></a>
      </div>

      <p className="text-retro-purple/70 tracking-wider">
        COPYRIGHT 2026 FAHVVI. MADE WITH NEXT.JS
      </p>
      <p className="text-retro-pink animate-pulse mt-2 text-xl">
        INSERT COIN TO CONTINUE
      </p>
    </footer>
  );
}