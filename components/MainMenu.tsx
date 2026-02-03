"use client"; // Menandakan ini adalah Client Component (Interaktif)

import Link from "next/link";
import MenuButton from "./MenuButton";

export default function MainMenu() {
  
  // Logika interaksi didefinisikan di sini, di sisi Client
  const handleLoadGame = () => {
    alert("Error: Save file corrupted! Starting new game...");
  };

  const handleSettings = () => {
    alert("Access Denied: Admin privileges required.");
  };

  return (
    <div className="z-10 flex flex-col items-center gap-2">
      {/* Navigasi aman menggunakan Link */}
      <Link href="/projects">
        <MenuButton title="Start Game" />
      </Link>

      {/* Interaksi JavaScript aman dilakukan di sini */}
      <MenuButton title="Load Project" onClick={handleLoadGame} />
      <MenuButton title="Settings" onClick={handleSettings} />
    </div>
  );
}